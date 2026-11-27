"use client";

import { useEffect, useRef } from "react";
import { howItWorks } from "@/lib/content";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const draws = Array.from(
      section.querySelectorAll<SVGPathElement>(".how-draw"),
    );
    if (draws.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draws.forEach((line) => {
        line.style.strokeDashoffset = "0";
      });
      return;
    }
    const lens = draws.map((line) => {
      try {
        return line.getTotalLength();
      } catch {
        return 0;
      }
    });
    draws.forEach((line, i) => {
      if (lens[i] > 0) {
        line.style.strokeDasharray = `${lens[i]}`;
        line.style.strokeDashoffset = `${lens[i]}`;
      }
    });

    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + vh;
      const passed = vh - r.top;
      const p = Math.min(1, Math.max(0, passed / total));
      draws.forEach((line, i) => {
        if (lens[i] > 0) line.style.strokeDashoffset = `${lens[i] * (1 - p)}`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} id="how" className="how">
      <div className="wrap">
        <Reveal>
          <div className="section-label">
            <span className="kicker">
              <span className="dot" aria-hidden="true" />
              {howItWorks.kicker}
            </span>
            <hr />
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="h-display h-2 how-title">
            <SplitWords
              parts={[
                { text: howItWorks.titleBefore },
                { text: howItWorks.titleAccent, accent: true },
                { text: howItWorks.titleAfter },
              ]}
            />
          </h2>
        </Reveal>
        <div className="how-grid">
          <svg
            className="how-line how-line-h"
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 20 H1000"
              fill="none"
              stroke="#0f9d8f"
              strokeOpacity="0.3"
              strokeWidth="2"
              strokeDasharray="8 8"
            />
            <path
              className="how-draw"
              d="M0 20 H1000"
              fill="none"
              stroke="#0f9d8f"
              strokeWidth="2"
            />
          </svg>
          <svg
            className="how-line how-line-v"
            viewBox="0 0 40 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M20 0 V1000"
              fill="none"
              stroke="#0f9d8f"
              strokeOpacity="0.3"
              strokeWidth="2"
              strokeDasharray="8 8"
            />
            <path
              className="how-draw"
              d="M20 0 V1000"
              fill="none"
              stroke="#0f9d8f"
              strokeWidth="2"
            />
          </svg>
          {howItWorks.steps.map((s, i) => (
            <Reveal key={s.num} delay={(i % 3 + 1) as 1 | 2 | 3}>
              <article className="how-card">
                <span className="how-num" aria-hidden="true">
                  {s.num}
                </span>
                <h3 className="how-step-title">{s.title}</h3>
                <p className="how-step-text">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
