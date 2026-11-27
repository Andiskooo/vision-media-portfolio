"use client";

import { deal } from "@/lib/content";
import { useDealCountdown } from "./useDealCountdown";
import Magnetic from "./Magnetic";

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
        <Magnetic>
          <a href="#contact" className="deal-btn">
            Claim offer
            <svg
              className="m-arrow"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7h9M8 3.5 11.5 7 8 10.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </Magnetic>
      </div>
    </div>
  );
}
