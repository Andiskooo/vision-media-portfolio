"use client";

import { useState } from "react";
import { faq } from "@/lib/content";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id="faq" className="faq has-blob">
      <span className="glow-blob glow-left" aria-hidden="true" />
      <div className="wrap">
        <Reveal>
          <div className="section-label">
            <span className="kicker">
              <span className="dot" aria-hidden="true" />
              {faq.kicker}
            </span>
            <hr />
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="h-display h-2 faq-title">
            <SplitWords parts={[{ text: faq.title }]} />
          </h2>
        </Reveal>
        <div className="faq-list">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className={`faq-item${isOpen ? " is-open" : ""}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M7 1v12M1 7h12"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    className="faq-a-wrap"
                  >
                    <p className="faq-a">{item.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
