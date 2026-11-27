"use client";

import { useEffect, useState } from "react";

export type LightboxItem = {
  src: string;
  poster?: string;
  title: string;
  category: string;
};

type OpenDetail = {
  src: string;
  poster?: string;
  title: string;
  category: string;
  playlist?: LightboxItem[];
  index?: number;
};

export function openVideoLightbox(detail: OpenDetail) {
  window.dispatchEvent(new CustomEvent<OpenDetail>("vm:open-lightbox", { detail }));
}

export default function VideoLightbox() {
  const [items, setItems] = useState<LightboxItem[] | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<OpenDetail>).detail;
      const list = d.playlist?.length
        ? d.playlist
        : [{ src: d.src, poster: d.poster, title: d.title, category: d.category }];
      setItems(list);
      setIndex(Math.min(Math.max(d.index ?? 0, 0), list.length - 1));
    };
    const onClick = (e: MouseEvent) => {
      // Buttons inside a frame (e.g. the speaker toggle) handle themselves.
      if ((e.target as HTMLElement).closest?.("button")) return;
      const el = (e.target as HTMLElement).closest?.("[data-video-src]");
      if (!el || !(el instanceof HTMLElement)) return;
      // Let explicit handlers (work grid) win if they already opened it.
      if ((e as MouseEvent & { vmHandled?: boolean }).vmHandled) return;
      e.preventDefault();
      const src = el.dataset.videoSrc ?? "";
      if (!src) return;
      const poster = el.dataset.videoPoster ?? "";
      const title = el.dataset.videoTitle ?? "";
      const category = el.dataset.videoCategory ?? "";
      const scope = el.closest("#work");
      if (scope) {
        const nodes = Array.from(scope.querySelectorAll<HTMLElement>("[data-video-src]"));
        const list = nodes.map((n) => ({
          src: n.dataset.videoSrc ?? "",
          poster: n.dataset.videoPoster ?? "",
          title: n.dataset.videoTitle ?? "",
          category: n.dataset.videoCategory ?? "",
        }));
        setItems(list);
        setIndex(Math.max(0, nodes.indexOf(el)));
      } else {
        setItems([{ src, poster, title, category }]);
        setIndex(0);
      }
    };
    window.addEventListener("vm:open-lightbox", onOpen);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("vm:open-lightbox", onOpen);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (!items) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setItems(null);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [items]);

  if (!items) return null;
  const current = items[index];

  return (
    <div
      className="vl-overlay"
      onClick={() => setItems(null)}
      role="presentation"
    >
      <div
        className="vl-box"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={current.title}
      >
        {(current.title || current.category) && (
          <p className="vl-meta">
            {current.title}
            {current.title && current.category ? " — " : ""}
            {current.category}
          </p>
        )}
        <video
          key={current.src + index}
          className="vl-video"
          src={current.src}
          poster={current.poster}
          controls
          autoPlay
          playsInline
        />
        <button
          type="button"
          className="vl-close"
          onClick={() => setItems(null)}
          aria-label="Close video"
          autoFocus
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 3l10 10M13 3 3 13"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
        {items.length > 1 && (
          <>
            <button
              type="button"
              className="vl-arrow vl-prev"
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              aria-label="Previous video"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3 5 8l5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className="vl-arrow vl-next"
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              aria-label="Next video"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
