import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "../../SimplePage";

export const metadata: Metadata = {
  title: "Thank you | Notes from Mr. David",
  robots: { index: false },
};

export default function GiftThanksPage() {
  return (
    <SimplePage>
      <div className="np-label">Thank you!</div>
      <h1 className="np-title">Your gift is in good hands</h1>
      <div className="np-divider"></div>

      <p className="np-body">
        We have your order, and a receipt is on its way to your email.
      </p>
      <p className="np-body">
        David will write out your gift message by hand and tuck it into a
        welcome package. If you chose to start right away, it goes in the mail
        within a few days. If you picked a later month, it mails at the start
        of that month. After that, a new envelope mails on the 1st of each
        month.
      </p>
      <p className="np-body">
        Need to fix an address or change your message? Write to{" "}
        <a href="mailto:hello@mrdavidmusic.com">hello@mrdavidmusic.com</a> and
        we will take care of it.
      </p>
      <p className="np-body">
        <Link href="/notes">Back to Notes from Mr. David</Link>
      </p>
    </SimplePage>
  );
}
