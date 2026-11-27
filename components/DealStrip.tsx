"use client";

import { deal } from "@/lib/content";
import { useDealCountdown } from "./useDealCountdown";

export default function DealStrip() {
  const { mmss, expired } = useDealCountdown();
  if (expired) return null;
  return (
    <div className="deal-strip" role="note" aria-label="Limited offer">
      <div className="wrap deal-inner">
        <span className="deal-tag">{deal.tag}</span>
        <span className="deal-text">
          {deal.text} <span className="deal-clock">{mmss}</span>
        </span>
      </div>
    </div>
  );
}
