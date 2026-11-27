"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3 | 4 | 5;
  as?: "div" | "article" | "li" | "span";
};

const delayClass = ["", "d1", "d2", "d3", "d4", "d5"] as const;

const OBSERVER_OPTS: IntersectionObserverInit = {
  rootMargin: "-6% 0px -8% 0px",
  threshold: 0.05,
};

/** State-driven reveal flag — the `in` class always comes from React props, never DOM mutation. */
export function useRevealIn<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(id);
    }
    const obs = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(entry.target);
        }
      }
    }, OBSERVER_OPTS);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, inView };
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: RevealProps) {
  const { ref, inView } = useRevealIn<HTMLDivElement>();
  const Tag = as as "div";

  return (
    <Tag
      ref={ref}
      className={`reveal ${delayClass[delay]}${inView ? " in" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
