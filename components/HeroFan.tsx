"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { hero } from "@/lib/content";
import { videos } from "@/lib/videos";
import { VideoSlot } from "@/components/VideoSlot";

export function HeroFan() {
  const fanRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fan = fanRef.current;
    const area = document.getElementById("top");
    if (!fan || !area || !fine.matches || reduced.matches) return;

    const cards = cardRefs.current.filter((c): c is HTMLDivElement => c !== null);
    const mid = (cards.length - 1) / 2;

    const onMove = (e: MouseEvent) => {
      const r = fan.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      cards.forEach((card, i) => {
        const k = (i - mid) * 2;
        // The individual `translate` property is separate from `transform`,
        // so parallax follows the cursor instantly while hover/rotate eases.
        card.style.translate = `${x * k * 1.2}px ${y * k * 0.8}px`;
      });
    };

    area.addEventListener("mousemove", onMove);
    return () => area.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={fanRef} className="fan" aria-hidden="true">
      {hero.fan.map((card, i) => (
        <div
          key={card.label}
          ref={(el) => {
            cardRefs.current[i] = el;
          }}
          className="fan-card"
          data-video-src={videos.hero[i].src}
          data-video-poster={videos.hero[i].poster}
          data-video-title={card.label}
          data-video-category="AI UGC"
          style={
            {
              "--l": `${card.left}%`,
              "--t": `${card.top}%`,
              "--r": `${card.rotate}deg`,
            } as CSSProperties
          }
        >
          <VideoSlot label={card.label} ratio={card.ratio} src={videos.hero[i].src} poster={videos.hero[i].poster} playMode="hover" />
        </div>
      ))}
      {hero.badges.map((b) => (
        <span
          key={b.text}
          className={`fan-badge fan-badge-${b.tone}`}
          style={
            {
              "--l": `${b.left}%`,
              "--t": `${b.top}%`,
              "--r": `${b.rotate}deg`,
              "--f": `${b.float}s`,
            } as CSSProperties
          }
        >
          {b.live === true && <span className="fan-badge-dot" aria-hidden="true" />}
          {b.text}
        </span>
      ))}
    </div>
  );
}
