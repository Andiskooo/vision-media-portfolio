"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "why", num: "01" },
  { id: "how", num: "02" },
  { id: "work", num: "03" },
  { id: "testimonials", num: "04" },
  { id: "results", num: "05" },
  { id: "faq", num: "06" },
  { id: "contact", num: "07" },
];

export default function SideRails() {
  const fillRef = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState("01");
  const [light, setLight] = useState(false);

  useEffect(() => {
    // NOTE: this effect only ever writes to this component's OWN elements
    // (fillRef) or its own state. It must never touch other components' DOM:
    // layout-level effects run before page sections hydrate, so any write to
    // their nodes shows up as a hydration mismatch. Blob drift is pure CSS
    // (animation-timeline: view()) for the same reason.
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${p})`;
      }
    };

    let raf = 0;
    let ticking = false;
    const request = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(() => {
          ticking = false;
          onScroll();
        });
      }
    };

    onScroll();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = SECTIONS.find((s) => s.id === entry.target.id);
            if (found) setCurrent(found.num);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) spy.observe(el);
    });

    const contact = document.getElementById("contact");
    const footer = document.querySelector(".site-footer");
    const darkSpy = new IntersectionObserver(
      (entries) => {
        setLight(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.05 },
    );
    if (contact) darkSpy.observe(contact);
    if (footer) darkSpy.observe(footer);

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(raf);
      spy.disconnect();
      darkSpy.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className={`side-rails${light ? " is-light" : ""}`}>
      <span className="rail-left">VISION MEDIA · AI UGC STUDIO · KOSOVO</span>
      <span className="rail-right">
        <span className="rail-track">
          <span ref={fillRef} className="rail-fill" />
        </span>
        <span className="rail-num">{current}</span>
      </span>
    </div>
  );
}
