"use client";

import { marqueeItems } from "@/lib/content";
import { useRevealIn } from "./Reveal";

export default function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];
  const { ref, inView } = useRevealIn<HTMLDivElement>();
  return (
    <div ref={ref} className={`marquee reveal${inView ? " in" : ""}`} aria-label="AI tools">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div
            key={half}
            className="marquee-half"
            aria-hidden={half === 1}
          >
            {doubled
              .slice(
                half * marqueeItems.length,
                half * marqueeItems.length + marqueeItems.length,
              )
              .map((item) => (
                <span key={`${half}-${item.name}`} className="marquee-item">
                  {item.name}
                  {item.version && <em>{item.version}</em>}
                  <span aria-hidden="true" className="marquee-sep">
                    ✺
                  </span>
                </span>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
