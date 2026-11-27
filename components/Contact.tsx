"use client";

import { useEffect, useRef } from "react";
import { contact } from "@/lib/content";
import Reveal from "./Reveal";
import SocialChips from "./SocialChips";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      section.style.setProperty("--x", `${e.clientX - r.left}px`);
      section.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    section.addEventListener("mousemove", onMove, { passive: true });
    return () => section.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="contact" ref={sectionRef}>
      <div className="contact-spotlight" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="wrap">
        <Reveal>
          <div className="section-label">
            <span className="kicker">
              <span className="dot" aria-hidden="true" />
              {contact.kicker}
            </span>
            <hr />
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="contact-title">
            <span className="ct-line">{contact.line1}</span>
            <span className="ct-line">
              {contact.line2Before}
              <span className="stamp">{contact.line2Stamp}</span>
            </span>
            <span className="ct-line">
              {contact.line3Before}
              <em>{contact.line3Em}</em>
              {contact.line3After}
            </span>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="contact-lede">{contact.lede}</p>
          <p className="contact-reply">{contact.reply}</p>
        </Reveal>
        <div className="contact-grid">
          <Reveal>
            <div>
              <p className="contact-left-label">{contact.leftLabel}</p>
              <SocialChips tone="dark" />
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div>
              <dl className="contact-dl">
                {contact.rows.map((r) => (
                  <div key={r.dt} className="contact-row">
                    <dt>{r.dt}</dt>
                    <dd>{r.dd}</dd>
                  </div>
                ))}
              </dl>
              <p className="contact-avail">
                <span className="avail-dot" aria-hidden="true" />
                {contact.availability}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
