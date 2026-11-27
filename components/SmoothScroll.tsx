"use client";

import { useEffect, useRef } from "react";

export default function SmoothScroll() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let raf = 0;
    let stopped = false;
    let destroyed = false;
    let lenis: { destroy: () => void } | null = null;
    let cancelLoop = () => {};

    const updateBar = () => {
      const bar = barRef.current;
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
      }
    };

    const onScroll = () => {
      if (stopped) return;
      stopped = true;
      raf = requestAnimationFrame(() => {
        stopped = false;
        updateBar();
      });
    };

    (async () => {
      try {
        const { default: Lenis } = await import("lenis");
        if (destroyed) return;
        const instance = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
        (window as unknown as { __lenis?: unknown }).__lenis = instance;
        lenis = instance;
        let loopId = 0;
        const loop = (time: number) => {
          instance.raf(time);
          loopId = requestAnimationFrame(loop);
        };
        loopId = requestAnimationFrame(loop);
        cancelLoop = () => cancelAnimationFrame(loopId);
        instance.on("scroll", updateBar);
      } catch {
        /* lenis failed — native scroll stays */
      }
    })();

    updateBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateBar);
    return () => {
      destroyed = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateBar);
      cancelAnimationFrame(raf);
      cancelLoop();
      lenis?.destroy();
      delete (window as unknown as { __lenis?: unknown }).__lenis;
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="scroll-progress"
    />
  );
}
