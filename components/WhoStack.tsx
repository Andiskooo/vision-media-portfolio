"use client";

import { useEffect, useRef, useState } from "react";
import { whoFor } from "@/lib/content";
import VideoSlot from "./VideoSlot";

const THEMES = ["is-dark", "is-teal", "is-light", "is-deep"] as const;

const DETAILS = ["detail-0", "detail-1", "detail-2", "detail-3"] as const;

export default function WhoStack() {
  const shellRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const stuckSeen = useRef<Set<number>>(new Set());

  const total = whoFor.cards.length;

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (cards.length === 0) return;

    let raf = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const n = cards.length;
      let currentActive = 0;

      for (let i = 0; i < n; i++) {
        const card = cards[i];
        const rect = card.getBoundingClientRect();
        const isMobile = window.innerWidth < 768;
        const stepDesktop =
          window.innerWidth >= 1024 ? 18 : window.innerWidth >= 768 ? 12 : 0;
        const stuckTop = 96 + i * stepDesktop;

        // Active: last card whose top has reached its stuck position (+slack)
        if (rect.top <= stuckTop + 120) currentActive = i;

        // Entry animation: first time stuck (mobile: reveal on sight)
        if (isMobile) {
          if (rect.top < window.innerHeight * 0.9) {
            if (!stuckSeen.current.has(i)) {
              stuckSeen.current.add(i);
              card.classList.add("is-stuck");
              card
                .querySelectorAll(".reveal")
                .forEach((el) => el.classList.add("in"));
            }
          }
        } else if (rect.top <= stuckTop + 4) {
          if (!stuckSeen.current.has(i)) {
            stuckSeen.current.add(i);
            card.classList.add("is-stuck");
            card
              .querySelectorAll(".reveal")
              .forEach((el) => el.classList.add("in"));
          }
        }

        // Scroll progress driven by NEXT card overlap
        if (i < n - 1) {
          const next = cards[i + 1];
          const nextRect = next.getBoundingClientRect();
          const denom = Math.max(rect.height - stepDesktop - 18, 1);
          let p =
            (rect.bottom - nextRect.top) / denom;
          p = Math.min(1, Math.max(0, p));
          card.style.setProperty("--p", p.toFixed(4));

          // Pause covered videos, resume when uncovered
          const video = card.querySelector("video");
          if (video) {
            if (p > 0.95) {
              if (!video.paused) video.pause();
            } else {
              const ioVisible = rect.bottom > 0 && rect.top < window.innerHeight;
              if (ioVisible && video.paused) {
                void video.play().catch(() => {});
              }
            }
          }
        } else {
          card.style.setProperty("--p", "0");
        }
      }

      setActive((prev) => (prev === currentActive ? prev : currentActive));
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

  function goTo(i: number) {
    const card = cardRefs.current[i];
    if (!card) return;
    const stepDesktop =
      window.innerWidth >= 1024 ? 18 : window.innerWidth >= 768 ? 12 : 0;
    const stuckTop = 96 + i * stepDesktop;
    const y =
      window.scrollY + card.getBoundingClientRect().top - stuckTop - 8;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  return (
    <div ref={shellRef} className="who-stack-shell">
      <div className="stack">
        {whoFor.cards.map((c, i) => {
          const theme = THEMES[i % THEMES.length];
          const odd = i % 2 === 1;
          return (
            <article
              key={c.num}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`stack-card ${theme}${odd ? " is-flip" : ""}`}
              style={{ ["--i" as string]: i, ["--p" as string]: 0 }}
              aria-label={`${c.num} — ${c.title}`}
            >
              <div className="stack-grid">
                <div className="stack-text">
                  <div className="reveal d1 stack-top">
                    <span className="stack-index">
                      {c.num} / {String(total).padStart(2, "0")}
                    </span>
                    <span className="stack-short">{c.tag}</span>
                  </div>
                  <div className="stack-middle">
                    <h3 className="reveal d2 stack-title">
                      <span>{c.title}</span>
                    </h3>
                    <p className="reveal d3 stack-desc">{c.text}</p>
                  </div>
                  <div className="reveal d4 stack-bottom">
                    <div className="stack-pills">
                      <span className="stack-pill">{c.tag}</span>
                    </div>
                    <a href="#work" className="stack-link">
                      See examples <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
                <div
                  className="stack-media-wrap"
                >
                  <div className={`stack-media ${DETAILS[i % DETAILS.length]}`}>
                    <div className="frame-holder">
                      {(i % DETAILS.length) === 1 && (
                        <div className="frame-outline" aria-hidden="true" />
                      )}
                      <div
                        className="frame"
                        data-video-src={c.video}
                        data-video-title={c.title}
                        data-video-category={c.tag}
                      >
                        <VideoSlot
                          label={c.label}
                          ratio="16 / 9"
                          src={c.video}
                          playMode="visible"
                        />
                        <span className="stack-glass">
                          {c.tag} · AI generated
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="stack-nav" aria-label="Who cards">
        {whoFor.cards.map((c, i) => (
          <button
            key={c.num}
            type="button"
            onClick={() => goTo(i)}
            className={`stack-dot${i === active ? " is-active" : ""}`}
            aria-label={`Go to card ${c.num}`}
            aria-current={i === active ? "true" : undefined}
          >
            <span className="stack-dot-bar" aria-hidden="true" />
            <span className="stack-dot-num" aria-hidden="true">
              {c.num}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
