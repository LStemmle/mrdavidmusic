import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "../SimplePage";
import { STRIPE_LINKS } from "../stripeLinks";

export const metadata: Metadata = {
  title: "Welcome to the club | Notes from Mr. David",
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <SimplePage>
      <div className="np-label">You&apos;re in!</div>
      <h1 className="np-title">Welcome to the club</h1>
      <div className="np-divider"></div>

      <p className="np-body">
        Thank you for joining. A receipt is on its way to your email.
      </p>

      <p className="np-body">
        Your welcome package goes out this week. After that, a new envelope
        mails on the 1st of each month.
      </p>

      <h2 className="np-h2">Good to know</h2>
      <p className="np-body">
        Your subscription renews each month on the day you signed up. You can
        update your card or cancel any time from{" "}
        <a href={STRIPE_LINKS.portal}>Manage my subscription</a>. Questions?
        Write to{" "}
        <a href="mailto:hello@mrdavidmusic.com">hello@mrdavidmusic.com</a>.
      </p>
      <p className="np-body">
        <Link href="/notes">Back to Notes from Mr. David</Link>
      </p>
    </SimplePage>
  );
}
