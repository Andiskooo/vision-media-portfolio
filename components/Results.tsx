"use client";

import { useEffect, useRef } from "react";
import { results } from "@/lib/content";
import Reveal from "./Reveal";

function Stat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const numRef = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    if (done.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = `${value}${suffix}`;
      done.current = true;
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || done.current) continue;
          done.current = true;
          const start = performance.now();
          const dur = 1400;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(value * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, suffix]);

  return (
    <div className="stat">
      <span ref={numRef} className="stat-num">
        0{suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function Results() {
  return (
    <section id="results" aria-label={results.kicker}>
      <div className="wrap">
        <Reveal>
          <div className="results-row">
            {results.stats.map((s) => (
              <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
