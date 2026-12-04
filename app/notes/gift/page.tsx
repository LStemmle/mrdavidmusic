import type { Metadata } from "next";
import { SimplePage } from "../SimplePage";
import { STRIPE_LINKS } from "../stripeLinks";
import { ChristmasNote } from "./ChristmasNote";

export const metadata: Metadata = {
  title: "Give Notes from Mr. David | A Musical Snail Mail Gift",
  description:
    "Give a gift of Notes from Mr. David: a monthly letter, a collectible instrument card, and a playlist, sent by mail for 1 to 12 months.",
};

export default function GiftPage() {
  return (
    <SimplePage>
      <div className="np-label">Give a gift</div>
      <h1 className="np-title">Send someone a little music in the mail</h1>
      <div className="np-divider"></div>

      <p className="np-body">
        A gift of Notes from Mr. David is real mail, once a month, for as many
        months as you like. You tell us where it goes and what you want to say.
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
        <li>
          Pick 1 to 12 months. On the checkout page, tap the quantity to set
          the number of months.
        </li>
        <li>
          Enter their name and mailing address as the shipping address, then
          type your gift message and how you want it signed.
        </li>
        <li>
          Choose when to start: right away, or pick a later month if you are
          timing it for a birthday or a holiday. Monthly letters mail on the
          1st.
        </li>
        <li>You pay once. Nothing renews, so there is nothing to cancel.</li>
      </ul>

      <div className="np-buttons">
        <div className="np-option">
          <span className="np-option-label">US address</span>
          <span className="np-price">
            $12<span> per month</span>
          </span>
          <a href={STRIPE_LINKS.giftUS} className="np-btn np-btn-olive">
            Give a gift (US)
          </a>
        </div>
        <div className="np-option">
          <span className="np-option-label">International address</span>
          <span className="np-price">
            $14<span> per month</span>
          </span>
          <a
            href={STRIPE_LINKS.giftInternational}
            className="np-btn np-btn-olive"
          >
            Give a gift (International)
          </a>
        </div>
      </div>

      <p className="np-fine">
        Questions, or need to change an address later? Write to{" "}
        <a href="mailto:hello@mrdavidmusic.com">hello@mrdavidmusic.com</a>.
      </p>
    </SimplePage>
  );
}
