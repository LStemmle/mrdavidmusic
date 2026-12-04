"use client";

import { useEffect, useState } from "react";

// Shows the Christmas order-by line from December 1 through December 15.
// The rest of the year it shows nothing.
export function ChristmasNote() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const now = new Date();
    setShow(now.getMonth() === 11 && now.getDate() <= 15);
  }, []);

  if (!show) return null;

  return (
    <p className="np-note">
      Order by December 15 to arrive before Christmas.
    </p>
  );
}
