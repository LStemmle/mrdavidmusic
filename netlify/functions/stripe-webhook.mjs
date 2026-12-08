// Stripe -> Google Sheets for Notes from Mr. David.
//
// Stripe calls this address after each order:
//   https://<site>/.netlify/functions/stripe-webhook
//
// What it does:
//   Gift paid            -> adds a row to the "Gifts" tab
//   New subscription     -> adds a row to the "Subscribers" tab
//                           (status "Active (digital)" for the digital plan)
//   Subscription ended   -> marks that subscriber row "Canceled"
//   Gift refunded        -> marks that gift row "Refunded"
//
// It is safe if Stripe sends the same event twice: each row carries a
// Stripe ID, and a row is only added if that ID is not already there.
//
// Keys live in Netlify environment variables, never in this file:
//   STRIPE_WEBHOOK_SECRET          signing secret from the Stripe webhook
//   STRIPE_RESTRICTED_KEY          restricted key, read-only on Checkout Sessions
//   GOOGLE_SERVICE_ACCOUNT_EMAIL   the service account's email address
//   GOOGLE_PRIVATE_KEY             the private_key value from its JSON file
//   ORDERS_SHEET_ID                the long ID in the Google Sheet's address

import crypto from "node:crypto";

const GIFT_TAB = "Gifts";
const SUB_TAB = "Subscribers";

const GIFT_HEADERS = [
  "Order date", "Buyer name", "Buyer email", "Recipient name",
  "Address 1", "Address 2", "City", "State", "Postal code", "Country",
  "Gift message", "Signed from", "When to start", "Months",
  "Note written", "Status", "Stripe ID",
];
const GIFT_STATUS_COL = "P";
const GIFT_LAST_COL = "Q";

const SUB_HEADERS = [
  "Signup date", "Name", "Email", "Ship to name",
  "Address 1", "Address 2", "City", "State", "Postal code", "Country",
  "Status", "End date", "Stripe ID",
];
const SUB_STATUS_COL = "K";
const SUB_LAST_COL = "M";

export default async (req) => {
  if (req.method !== "POST") return new Response("Not found", { status: 404 });

  const body = await req.text();
  if (!signatureIsValid(body, req.headers.get("stripe-signature"))) {
    return new Response("Bad signature", { status: 400 });
  }

  const event = JSON.parse(body);
  const obj = event.data.object;

  try {
    if (event.type === "checkout.session.completed") {
      if (obj.payment_status === "unpaid") return ok("unpaid, skipped");
      if (obj.mode === "payment") await addGift(obj);
      else if (obj.mode === "subscription") await addSubscriber(obj);
    } else if (event.type === "customer.subscription.deleted") {
      await markRow(SUB_TAB, SUB_LAST_COL, SUB_STATUS_COL, obj.id, [
        "Canceled", day(obj.ended_at || event.created),
      ]);
    } else if (event.type === "charge.refunded") {
      if (obj.payment_intent) {
        await markRow(GIFT_TAB, GIFT_LAST_COL, GIFT_STATUS_COL, obj.payment_intent, [
          obj.refunded ? "Refunded" : "Partly refunded",
        ]);
      }
    }
    return ok("done");
  } catch (err) {
    // A 500 tells Stripe to try again later.
    console.error("stripe-webhook failed:", event.type, event.id, err);
    return new Response("Error", { status: 500 });
  }
};

function ok(msg) {
  return new Response(msg, { status: 200 });
}

// ---------- Stripe ----------

function signatureIsValid(body, header) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !header) return false;
  let t = "";
  const sigs = [];
  for (const part of header.split(",")) {
    const [k, v] = part.split("=");
    if (k === "t") t = v;
    if (k === "v1") sigs.push(v);
  }
  if (!t || sigs.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${body}`).digest("hex");
  return sigs.some(
    (s) => s.length === expected.length &&
      crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected))
  );
}

async function giftMonths(sessionId) {
  const res = await fetch(
    `https://api.stripe.com/v1/checkout/sessions/${sessionId}/line_items?limit=10`,
    { headers: { Authorization: `Bearer ${process.env.STRIPE_RESTRICTED_KEY}` } }
  );
  if (!res.ok) throw new Error(`Stripe line items ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.data.reduce((sum, item) => sum + (item.quantity || 0), 0);
}

function customField(session, labelStart) {
  const f = (session.custom_fields || []).find((x) =>
    (x.label?.custom || "").toLowerCase().startsWith(labelStart)
  );
  if (!f) return "";
  if (f.type === "dropdown") {
    const opt = (f.dropdown?.options || []).find((o) => o.value === f.dropdown?.value);
    return opt?.label || f.dropdown?.value || "";
  }
  return f.text?.value || f.numeric?.value || "";
}

function shipping(session) {
  const s = session.collected_information?.shipping_details || session.shipping_details || {};
  const a = s.address || {};
  return [
    s.name || "", a.line1 || "", a.line2 || "", a.city || "",
    a.state || "", a.postal_code || "", a.country || "",
  ];
}

function day(unixSeconds) {
  return new Date(unixSeconds * 1000).toLocaleDateString("en-US", {
    timeZone: "America/New_York",
  });
}

async function addGift(session) {
  const id = session.payment_intent || session.id;
  const months = await giftMonths(session.id);
  const buyer = session.customer_details || {};
  await addRowOnce(GIFT_TAB, GIFT_HEADERS, GIFT_LAST_COL, id, [
    day(session.created), buyer.name || "", buyer.email || "",
    ...shipping(session),
    customField(session, "gift message"),
    customField(session, "sign the message"),
    customField(session, "when to start"),
    months, "", "Paid", id,
  ]);
}

async function addSubscriber(session) {
  const id = session.subscription || session.id;
  const buyer = session.customer_details || {};
  const ship = shipping(session);
  // Paper links require a mailing address. No address means the digital plan,
  // so David knows there is nothing to mail.
  const isDigital = ship.every((v) => !v);
  await addRowOnce(SUB_TAB, SUB_HEADERS, SUB_LAST_COL, id, [
    day(session.created), buyer.name || "", buyer.email || "",
    ...ship,
    isDigital ? "Active (digital)" : "Active", "", id,
  ]);
}

// ---------- Google Sheets ----------

let cachedToken = null;

async function googleToken() {
  if (cachedToken && cachedToken.expires > Date.now() + 60000) return cachedToken.value;
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n").replace(/^"|"$/g, "");
  const now = Math.floor(Date.now() / 1000);
  const enc = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned =
    enc({ alg: "RS256", typ: "JWT" }) + "." +
    enc({
      iss: email,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    });
  const signature = crypto.createSign("RSA-SHA256").update(unsigned).sign(key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  if (!res.ok) throw new Error(`Google token ${res.status}: ${await res.text()}`);
  const data = await res.json();
  cachedToken = { value: data.access_token, expires: Date.now() + data.expires_in * 1000 };
  return cachedToken.value;
}

async function sheets(method, path, body) {
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${process.env.ORDERS_SHEET_ID}/values/${path}`,
    {
      method,
      headers: {
        Authorization: `Bearer ${await googleToken()}`,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    }
  );
  if (!res.ok) throw new Error(`Google Sheets ${res.status}: ${await res.text()}`);
  return res.json();
}

const range = (tab, a1) => encodeURIComponent(`'${tab}'!${a1}`);

// Returns the row number holding this Stripe ID, or 0 if it is not there.
async function findRow(tab, idCol, id) {
  const data = await sheets("GET", range(tab, `${idCol}:${idCol}`));
  const rows = data.values || [];
  const i = rows.findIndex((r) => r[0] === id);
  return { row: i + 1, empty: rows.length === 0 };
}

async function addRowOnce(tab, headers, idCol, id, values) {
  const found = await findRow(tab, idCol, id);
  if (found.row > 0) return; // already added, Stripe sent it twice
  if (found.empty) {
    await sheets("PUT", `${range(tab, "A1")}?valueInputOption=RAW`, { values: [headers] });
  }
  // RAW means a message starting with "=" is stored as text, not run as a formula.
  await sheets(
    "POST",
    `${range(tab, "A1")}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    { values: [values] }
  );
}

async function markRow(tab, idCol, statusCol, id, values) {
  const found = await findRow(tab, idCol, id);
  if (found.row === 0) return; // not one of ours
  await sheets("PUT", `${range(tab, `${statusCol}${found.row}`)}?valueInputOption=RAW`, {
    values: [values],
  });
}
