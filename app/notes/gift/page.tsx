import type { Metadata } from "next";
import { SimplePage } from "../SimplePage";
import { STRIPE_LINKS } from "../stripeLinks";
import { ChristmasNote } from "./ChristmasNote";

export const metadata: Metadata = {
  title: "Give Notes from Mr. David | A Musical Snail Mail Gift",
  description:
    "Give a gift of Notes from Mr. David: a monthly letter, a collectible instrument card, and a playlist, sent by mail for 3, 6, or 12 months.",
};

export default function GiftPage() {
  return (
    <SimplePage>
      <div className="np-label">Give a gift</div>
      <h1 className="np-title">Send someone a little music in the mail</h1>
      <div className="np-divider"></div>

      <p className="np-body">
        A gift of Notes from Mr. David is real mail, once a month, for 3, 6, or
        12 months. You tell us where it goes and what you want to say.
        The person you are giving it to does not have to do a thing.
      </p>

      <ChristmasNote />

      <h2 className="np-h2">What they get</h2>
      <ul className="np-list">
        <li>
          A welcome package first, with your gift message inside. David
          writes it out by hand.
        </li>
        <li>
          Then an envelope each month: a letter from David full of music
          stories, a collectible instrument card, and a playlist to listen to
          while they read.
        </li>
      </ul>

      <h2 className="np-h2">How it works</h2>
      <ul className="np-list">
        <li>Pick 3, 6, or 12 months below.</li>
        <li>
          On the next page, enter their name and mailing address as the
          shipping address, then type your gift message and how you want it
          signed.
        </li>
        <li>
          Choose when to start: right away, or pick a later month if you are
          timing it for a birthday or a holiday. Monthly letters mail on the
          1st.
        </li>
        <li>You pay once. Nothing renews, so there is nothing to cancel.</li>
      </ul>

      <h2 className="np-h2">Sending to a US address</h2>
      <p className="np-body">$12 per month</p>
      <div className="np-buttons">
        <a href={STRIPE_LINKS.giftUS3} className="np-btn np-btn-olive">
          3 months &middot; $36
        </a>
        <a href={STRIPE_LINKS.giftUS6} className="np-btn np-btn-olive">
          6 months &middot; $72
        </a>
        <a href={STRIPE_LINKS.giftUS12} className="np-btn np-btn-olive">
          12 months &middot; $144
        </a>
      </div>

      <h2 className="np-h2">Sending to an international address</h2>
      <p className="np-body">$14 per month</p>
      <div className="np-buttons">
        <a
          href={STRIPE_LINKS.giftInternational3}
          className="np-btn np-btn-olive"
        >
          3 months &middot; $42
        </a>
        <a
          href={STRIPE_LINKS.giftInternational6}
          className="np-btn np-btn-olive"
        >
          6 months &middot; $84
        </a>
        <a
          href={STRIPE_LINKS.giftInternational12}
          className="np-btn np-btn-olive"
        >
          12 months &middot; $168
        </a>
      </div>

      <p className="np-fine">
        Questions, or need to change an address later? Write to{" "}
        <a href="mailto:hello@mrdavidmusic.com">hello@mrdavidmusic.com</a>.
      </p>
    </SimplePage>
  );
}
