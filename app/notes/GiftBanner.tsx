"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Holiday gift banner at the very top of /notes.
// Shows December 1 through December 24. The rest of the year it shows nothing.
// Through December 15 it gives the order-by date for Christmas delivery.
export function GiftBanner() {
  const [day, setDay] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    if (now.getMonth() === 11 && now.getDate() <= 24) setDay(now.getDate());
  }, []);

  if (day === null) return null;

  return (
    <div className="gift-banner">
      <span className="gift-banner-text">
        {day <= 15
          ? "Give the gift of music this Christmas. Order by December 15 to arrive in time."
          : "Give the gift of music this Christmas. Every gift starts with a handwritten note from Mr. David."}
      </span>
      <Link href="/notes/gift" className="gift-banner-link">Give a Gift</Link>
    </div>
  );
}
