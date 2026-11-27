"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Intro() {
  const [phase, setPhase] = useState<"fill" | "leave" | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (window.sessionStorage.getItem("vm-intro-seen")) return;
    } catch {
      return;
    }
    document.documentElement.classList.add("is-intro");
    // Defer first paint of the overlay by a frame so we never setState
    // synchronously inside the effect body.
    const t0 = window.setTimeout(() => setPhase("fill"), 30);
    const t1 = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem("vm-intro-seen", "1");
      } catch {
        /* ignore */
      }
      document.documentElement.classList.remove("is-intro");
      setPhase("leave");
    }, 1030);
    const t2 = window.setTimeout(() => setPhase(null), 1780);
    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.documentElement.classList.remove("is-intro");
    };
  }, []);

  if (!phase) return null;

  return (
    <div
      aria-hidden="true"
      className={`intro-overlay${phase === "leave" ? " is-leaving" : ""}`}
    >
      <div className="intro-inner">
        <Image
          src="/logo.png"
          alt=""
          width={102}
          height={44}
          priority
          className="intro-logo"
        />
        <span className="intro-line">
          <span className="intro-fill" />
        </span>
      </div>
    </div>
  );
}
