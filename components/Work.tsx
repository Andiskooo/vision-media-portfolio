"use client";

import { useEffect, useRef, useState, type ComponentProps, type MouseEvent } from "react";
import {
  work,
  workFilters,
  platformNames,
  type WorkCategory,
  type WorkItem,
} from "@/lib/content";
import { workVideo } from "@/lib/videos";
import Reveal from "./Reveal";
import { useRevealIn } from "./Reveal";
import SplitWords from "./SplitWords";
import SocialChips from "./SocialChips";
import { useDealCountdown } from "./useDealCountdown";
import { openVideoLightbox, type LightboxItem } from "./VideoLightbox";
import SpeakerButton from "./SpeakerButton";

type CategoryFilter = WorkCategory | "all";

function matches(card: WorkItem, filter: CategoryFilter): boolean {
  return filter === "all" || card.category === filter;
}

function labelFor(card: WorkItem): string {
  return `WORK ${card.id}`;
}

function RevealCard({
  delay = "",
  className,
  children,
  ...rest
}: ComponentProps<"a"> & { delay?: string }) {
  const { ref, inView } = useRevealIn<HTMLAnchorElement>();
  return (
    <a
      ref={ref}
      {...rest}
      className={`${className ?? ""} reveal${delay}${inView ? " in" : ""}`}
    >
      {children}
    </a>
  );
}

function GridVideo({
  src,
  poster,
  ratio,
  label,
}: {
  src: string;
  poster: string;
  ratio: string;
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const quiet = () => {
      el.pause();
      if (!el.muted) el.muted = true;
    };
    if (!fine) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) void el.play().catch(() => {});
            else quiet();
          }
        },
        { threshold: 0.6 },
      );
      io.observe(el);
      return () => io.disconnect();
    }
    const box = el.closest(".frame") ?? el.parentElement;
    if (!box) return;
    const onEnter = () => void el.play().catch(() => {});
    const onLeave = () => quiet();
    box.addEventListener("mouseenter", onEnter);
    box.addEventListener("mouseleave", onLeave);
    return () => {
      box.removeEventListener("mouseenter", onEnter);
      box.removeEventListener("mouseleave", onLeave);
    };
  }, [src]);

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-label={label}
        onLoadedData={() => setReady(true)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (barRef.current && v.duration) {
            barRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
          }
        }}
        className={`grid-video${ready ? " is-ready" : ""}`}
        style={{ aspectRatio: ratio }}
      />
      <span ref={barRef} className="v-progress" aria-hidden="true" />
      <SpeakerButton videoRef={videoRef} />
    </>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [expanded, setExpanded] = useState(false);
  const [concealed, setConcealed] = useState<string[]>([]);
  const [dimmed, setDimmed] = useState<string[]>([]);
  const timer = useRef<number | null>(null);
  const deal = useDealCountdown();

  function applyFilter(next: CategoryFilter) {
    setFilter(next);
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    const keep = new Set(
      work.cards.filter((c) => matches(c, next)).map((c) => c.id),
    );
    setConcealed((prev) => prev.filter((id) => keep.has(id)));
    setDimmed((prev) => {
      const nextSet = new Set(prev);
      for (const c of work.cards) {
        if (!keep.has(c.id)) nextSet.add(c.id);
      }
      return [...nextSet];
    });
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setDimmed((prev) => prev.filter((id) => !keep.has(id)));
      }),
    );
    timer.current = window.setTimeout(() => {
      const gone = work.cards.filter((c) => !keep.has(c.id)).map((c) => c.id);
      setConcealed(gone);
      setDimmed(gone);
      timer.current = null;
    }, 300);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          document
            .querySelectorAll("#work .grid-work .card:not(.is-gone)")
            .forEach((el, i) => {
              (el as HTMLElement).animate(
                [
                  { opacity: 0, transform: "scale(0.96)" },
                  { opacity: 1, transform: "scale(1)" },
                ],
                {
                  duration: 450,
                  delay: i * 40,
                  easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
                  fill: "backwards",
                },
              );
            });
        }),
      );
    }
  }

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const visible = work.cards.filter((c) => matches(c, filter));
  const paged =
    filter === "all" && !expanded ? visible.filter((c) => !c.more) : visible;
  const pagedIds = new Set(paged.map((c) => c.id));
  const showToggle = filter === "all" && visible.some((c) => c.more);

  const mobileVertical = visible.filter((c) => !c.wide).slice(0, 4);
  const mobileWide = visible.filter((c) => c.wide).slice(0, 2);

  function openModal(e: MouseEvent, id: string) {
    e.preventDefault();
    (e.nativeEvent as unknown as { vmHandled?: boolean }).vmHandled = true;
    const found = paged.find((c) => c.id === id);
    const list: LightboxItem[] = paged.map((c) => ({
      src: workVideo(c.slug).src,
      poster: workVideo(c.slug).poster,
      title: c.title,
      category: platformNames[c.platform],
    }));
    openVideoLightbox({
      src: found ? workVideo(found.slug).src : "",
      poster: found ? workVideo(found.slug).poster : "",
      title: found?.title ?? "",
      category: found ? platformNames[found.platform] : "",
      playlist: list,
      index: Math.max(
        0,
        paged.findIndex((c) => c.id === id),
      ),
    });
  }

  function cardClass(c: WorkItem): string {
    const gone = concealed.includes(c.id) || !pagedIds.has(c.id);
    const dim = dimmed.includes(c.id);
    return `card${c.wide ? " span-8 wide" : " span-4"}${dim ? " is-dim" : ""}${
      gone ? " is-gone" : ""
    }`;
  }

  return (
    <section id="work" className="has-blob">
      <span className="glow-blob glow-right" aria-hidden="true" />
      <div className="wrap">
        <div className="work-desktop">
          <Reveal>
            <div className="section-label">
              <span className="kicker">
                <span className="dot" aria-hidden="true" />
                {work.kicker}
              </span>
              <hr />
            </div>
          </Reveal>
          <div className="work-head">
            <Reveal delay={1}>
              <h2 className="work-title">
                <SplitWords
                  parts={[
                    { text: work.titleBefore },
                    { text: work.titleAccent, accent: true },
                    { text: work.titleAfter },
                  ]}
                />
              </h2>
            </Reveal>
          </div>
          <div className="work-row">
            <Reveal delay={2}>
              <p className="lede work-lede">{work.lede}</p>
            </Reveal>
            <Reveal delay={2}>
              <div className="work-filters" role="tablist" aria-label="Filter work">
                {workFilters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === f.id}
                    onClick={() => applyFilter(f.id)}
                    className={`wf-pill wf-cat${filter === f.id ? " is-active" : ""}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid-work">
            {work.cards.map((c, i) => (
              <RevealCard
                key={c.id}
                href={`#work-${c.id}`}
                onClick={(e) => openModal(e, c.id)}
                delay={i % 3 === 1 ? " d1" : i % 3 === 2 ? " d2" : ""}
                className={cardClass(c)}
                aria-label={`${c.title} — ${platformNames[c.platform]}`}
              >
                  <span
                    className={`frame fv${c.variant}`}
                    data-video-src={workVideo(c.slug).src}
                    data-video-poster={workVideo(c.slug).poster}
                    data-video-title={c.title}
                    data-video-category={platformNames[c.platform]}
                  >
                    <GridVideo
                      label={labelFor(c)}
                      ratio={c.wide ? "16 / 9" : "4 / 5"}
                      src={workVideo(c.slug).src}
                      poster={workVideo(c.slug).poster}
                    />
                    <span className="tag">{c.tag}</span>
                    <span className="play" aria-hidden="true">
                      <span className="play-tri" />
                    </span>
                      <span className="dur">{c.format}</span>
                  </span>
                  <span className="meta">
                    <span>
                      <span className="title">{c.title}</span>
                      <span className="sub">{c.sub}</span>
                    </span>
                    {c.kpi && (
                      <span className="kpi">
                        <b>{c.kpi.value}</b>
                        <span>{c.kpi.label}</span>
                      </span>
                    )}
                  </span>
                </RevealCard>
              ))}
          </div>

          {showToggle && (
            <Reveal>
              <div className="work-more">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className={`wm-toggle${expanded ? " is-open" : ""}`}
                aria-expanded={expanded}
              >
                {expanded ? work.lessLabel : work.moreLabel}
                <svg
                  className="wm-chev"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 4.5 6 8l3.5-3.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              </div>
            </Reveal>
          )}

          <Reveal>
            <div className="social-msg">
              <p className="social-label">{work.socialLabel}</p>
              <SocialChips tone="light" />
              {!deal.expired && (
                <p className="deal-note">
                  <span aria-hidden="true">{work.deal.arrow}</span>{" "}
                  <b>{work.deal.off}</b> {work.deal.text} {work.deal.dash}{" "}
                  <span className="deal-clock">{deal.mmss}</span>
                </p>
              )}
            </div>
          </Reveal>
        </div>

        <div className="work-mobile">
          <p className="m-kicker">{work.mobileKicker}</p>
          <h2 className="m-title">
            {work.mobileTitleBefore}
            <em>{work.mobileTitleAccent}</em>
            {work.mobileTitleAfter}
          </h2>
          <div className="m-row">
            {mobileVertical.map((c) => (
              <RevealCard
                key={c.id}
                href={`#work-${c.id}`}
                onClick={(e) => openModal(e, c.id)}
                className="mcard"
                aria-label={`${c.title} — ${platformNames[c.platform]}`}
              >
                <span className={`mframe fv${c.variant}`}>
                  <GridVideo
                    label={labelFor(c)}
                    ratio="4 / 5"
                    src={workVideo(c.slug).src}
                    poster={workVideo(c.slug).poster}
                  />
                  <span className="mplay" aria-hidden="true">
                    <span className="mplay-tri" />
                  </span>
                  <span className="mscrim" aria-hidden="true" />
                  <span className="mtitle">{c.title}</span>
                </span>
              </RevealCard>
            ))}
            {mobileWide.map((c) => (
              <RevealCard
                key={c.id}
                href={`#work-${c.id}`}
                onClick={(e) => openModal(e, c.id)}
                className="mcard is-wide"
                aria-label={`${c.title} — ${platformNames[c.platform]}`}
              >
                <span className={`mframe fv${c.variant}`}>
                  <GridVideo
                    label={labelFor(c)}
                    ratio="16 / 9"
                    src={workVideo(c.slug).src}
                    poster={workVideo(c.slug).poster}
                  />
                  <span className="mplay" aria-hidden="true">
                    <span className="mplay-tri" />
                  </span>
                  <span className="mscrim" aria-hidden="true" />
                  <span className="mtitle">{c.title}</span>
                </span>
              </RevealCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
