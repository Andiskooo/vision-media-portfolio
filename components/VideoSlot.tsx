"use client";

import { useEffect, useRef, useState } from "react";
import { DEFAULT_VIDEO } from "@/lib/videos";

type VideoSlotProps = {
  label: string;
  ratio: string;
  src?: string;
  className?: string;
  blurred?: boolean;
  /** @deprecated Use `blurred` instead. Kept for existing callers. */
  dimLabel?: boolean;
  /** "visible" plays while on screen (default). "hover" plays only while the pointer is over the slot on devices with a real hover pointer; touch devices fall back to "visible". */
  playMode?: "visible" | "hover";
  preload?: "none" | "metadata" | "auto";
};

export function VideoSlot({
  label,
  ratio,
  src,
  className = "",
  blurred = false,
  dimLabel = false,
  playMode = "visible",
  preload = "none",
}: VideoSlotProps) {
  const source = src && src.length > 0 ? src : DEFAULT_VIDEO;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    const box = el?.parentElement;
    if (!el || !box || failed) return;

    const hoverMode =
      playMode === "hover" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const ensureSrc = () => {
      if (!el.getAttribute("src")) {
        el.src = source;
        el.load();
      }
    };
    const play = () => {
      ensureSrc();
      void el.play().catch(() => {
        /* Autoplay can be rejected; the poster/fallback still shows the slot. */
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (hoverMode) ensureSrc();
            else play();
          } else {
            el.pause();
          }
        }
      },
      { rootMargin: "300px 0px", threshold: 0 },
    );
    io.observe(el);

    const onEnter = () => play();
    const onLeave = () => el.pause();
    if (hoverMode) {
      box.addEventListener("mouseenter", onEnter);
      box.addEventListener("mouseleave", onLeave);
    }
    return () => {
      io.disconnect();
      box.removeEventListener("mouseenter", onEnter);
      box.removeEventListener("mouseleave", onLeave);
    };
  }, [source, failed, playMode]);

  return (
    <figure
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ aspectRatio: ratio }}
      aria-label={label}
    >
      {!failed ? (
        <video
          ref={videoRef}
          muted
          autoPlay={playMode !== "hover"}
          loop
          playsInline
          preload={preload}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover object-center ${
            blurred ? "scale-[1.08] blur-[6px]" : ""
          }`}
          aria-label={label}
        />
      ) : (
        <div className="vid-fallback" aria-hidden="true" />
      )}
      <span className={`vid-label${dimLabel ? " is-dim" : ""}`}>{label}</span>
    </figure>
  );
}

export default VideoSlot;
