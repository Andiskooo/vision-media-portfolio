"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function FloatingCta() {
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const past = window.scrollY > window.innerHeight * 0.7;
      setVisible(past);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const contact = document.getElementById("contact");
    const deal = document.querySelector(".deal-strip");
    if (!contact && !deal) return;
    const io = new IntersectionObserver(
      (entries) => {
        setHidden(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.05 },
    );
    if (contact) io.observe(contact);
    if (deal) io.observe(deal);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={barRef}
      className={`floating-cta${visible && !hidden ? " is-visible" : ""}`}
      aria-hidden={!(visible && !hidden)}
    >
      <a href="#contact" tabIndex={visible && !hidden ? 0 : -1} className="floating-pill">
        <span className="floating-brand" aria-hidden="true">
          <Image
            src="/logo-white.png"
            alt=""
            width={51}
            height={22}
          />
        </span>
        <span className="floating-text">Book a free call</span>
        <span className="floating-arrow" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M2 7h9M8 3.5 11.5 7 8 10.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </a>
    </div>
  );
}
