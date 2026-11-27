"use client";

import Image from "next/image";
import { testimonials } from "@/lib/content";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";

function QuoteMark() {
  return (
    <svg
      className="t-quote"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 7H6a3 3 0 0 0-3 3v7h7v-7H6.5A1.5 1.5 0 0 1 8 8.5V7h2Zm11 0h-4a3 3 0 0 0-3 3v7h7v-7h-3.5a1.5 1.5 0 0 1 1.5-1.5V7h2Z"
        fill="#0f9d8f"
      />
    </svg>
  );
}

export default function Testimonials() {
  const row = [...testimonials.cards, ...testimonials.cards];
  return (
    <section id="testimonials" aria-label="Testimonials">
      <div className="wrap">
        <Reveal>
          <div className="section-label">
            <span className="kicker">
              <span className="dot" aria-hidden="true" />
              {testimonials.kicker}
            </span>
            <hr />
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="h-display h-2 t-title">
            <SplitWords
              parts={[
                { text: testimonials.titleBefore },
                { text: testimonials.titleAccent, accent: true },
                { text: testimonials.titleAfter },
              ]}
            />
          </h2>
        </Reveal>
      </div>
      <Reveal delay={2}>
        <div className="t-viewport">
          <div className="t-track">
            {row.map((t, i) => (
              <article
                key={`${t.name}-${i}`}
                className="t-card"
                aria-hidden={i >= testimonials.cards.length}
              >
                <QuoteMark />
                <p className="t-quote-text">{t.quote}</p>
                <div className="t-person">
                  <Image
                    src={t.avatar}
                    alt=""
                    width={36}
                    height={36}
                    loading="lazy"
                    className="t-avatar"
                  />
                  <span className="t-who">
                    <span className="t-name">{t.name}</span>
                    <span className="t-role">{t.role}</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
