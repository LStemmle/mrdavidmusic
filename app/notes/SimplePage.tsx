import Link from "next/link";
import { STRIPE_LINKS } from "./stripeLinks";

// Shared frame for the small Notes pages (gift, thanks).
// Same palette and fonts as /notes.

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Caveat:wght@600&family=Abril+Fatface&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Libre Baskerville', serif;
    background-color: #FAF3E8;
    color: #3E2723;
  }

  .np-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 56px;
    background-color: #3E2723;
  }

  .np-nav a {
    font-size: 14px;
    color: #FAF3E8;
    text-decoration: none;
    letter-spacing: 0.02em;
  }

  .np-nav a:hover { color: #fff; }

  .np-main {
    max-width: 720px;
    margin: 0 auto;
    padding: 72px 24px 88px;
  }

  .np-label {
    font-family: 'Caveat', cursive;
    font-size: 32px;
    color: #6B7A3A;
    margin-bottom: 10px;
  }

  .np-title {
    font-family: 'Abril Fatface', serif;
    font-size: 40px;
    line-height: 1.15;
    color: #3E2723;
    margin-bottom: 8px;
  }

  .np-divider {
    width: 48px;
    height: 3px;
    background-color: #C8842A;
    margin: 16px 0 32px;
  }

  .np-body {
    font-size: 16px;
    line-height: 1.9;
    color: #7A6E5D;
    margin-bottom: 20px;
  }

  .np-body a { color: #B85C38; }

  .np-h2 {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: #3E2723;
    margin: 40px 0 14px;
  }

  .np-list {
    margin: 0 0 20px 22px;
    font-size: 16px;
    line-height: 1.9;
    color: #7A6E5D;
  }

  .np-list li { margin-bottom: 8px; }

  .np-note {
    background-color: #F0E6D0;
    border-left: 4px solid #C8842A;
    padding: 16px 20px;
    font-size: 15px;
    line-height: 1.7;
    color: #3E2723;
    margin: 28px 0;
  }

  .np-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
    margin-top: 36px;
  }

  .np-option {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .np-option-label {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #7A6E5D;
  }

  .np-price {
    font-size: 28px;
    font-weight: 700;
    color: #3E2723;
  }

  .np-price span { font-size: 15px; font-weight: 400; }

  .np-btn {
    display: inline-block;
    background-color: #B85C38;
    color: #fff;
    font-family: 'Libre Baskerville', serif;
    font-size: 15px;
    font-weight: 700;
    padding: 16px 36px;
    letter-spacing: 0.06em;
    text-decoration: none;
    transition: background-color 0.2s;
  }

  .np-btn:hover { background-color: #a04e2c; }

  .np-btn-olive { background-color: #505A2E; }
  .np-btn-olive:hover { background-color: #3F471F; }

  .np-fine {
    font-size: 13px;
    font-style: italic;
    color: #7A6E5D;
    margin-top: 28px;
    line-height: 1.7;
  }

  .np-footer {
    background-color: #3E2723;
    padding: 28px 56px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    color: #A89880;
    font-size: 12px;
    letter-spacing: 0.06em;
  }

  .np-footer a { color: #E8D5B5; }

  @media (max-width: 768px) {
    .np-nav { padding: 14px 24px; }
    .np-main { padding: 48px 24px 64px; }
    .np-title { font-size: 30px; }
    .np-footer { flex-direction: column; padding: 20px 24px; text-align: center; }
  }
`;

export function SimplePage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{styles}</style>
      <nav className="np-nav">
        <Link href="/notes">&larr; Notes from Mr. David</Link>
      </nav>
      <main className="np-main">{children}</main>
      <footer className="np-footer">
        <span>Notes from Mr. David &nbsp;&middot;&nbsp; Durham, NC</span>
        <a href={STRIPE_LINKS.portal}>Manage my subscription</a>
        <span>hello@mrdavidmusic.com</span>
      </footer>
    </>
  );
}
