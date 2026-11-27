"use client";

import { useEffect, useRef, useState } from "react";
import { whoFor } from "@/lib/content";
import VideoSlot from "./VideoSlot";
import Reveal from "./Reveal";

export default function WhoFor() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.querySelector<HTMLElement>(".who-card");
      const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.82 + 20;
      setActive(Math.max(0, Math.min(whoFor.cards.length - 1, Math.round(el.scrollLeft / step))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  function goTo(i: number) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelectorAll<HTMLElement>(".who-card")[i];
    if (card) card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  return (
    <div className="who-section">
      <Reveal>
        <div className="section-label">
          <span className="kicker">
            <span className="dot" aria-hidden="true" />
            {whoFor.kicker}
          </span>
          <hr />
        </div>
      </Reveal>
      <div ref={trackRef} className="who-grid">
        {whoFor.cards.map((c, i) => (
          <Reveal key={c.num} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
            <article className="who-card">
              <div className="who-media">
                <VideoSlot label={c.label} ratio="4 / 5" src={c.video} playMode="hover" />
              </div>
              <div className="who-body">
                <span className="who-num">{c.num}</span>
                <h3 className="who-title">
                  <span>{c.title}</span>
                </h3>
                <p className="who-text">{c.text}</p>
                <span className="who-tag">{c.tag}</span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="who-dots" role="tablist" aria-label="Who cards">
        {whoFor.cards.map((c, i) => (
          <button
            key={c.num}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Go to card ${c.num}`}
            onClick={() => goTo(i)}
            className={`who-dot${i === active ? " is-active" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
