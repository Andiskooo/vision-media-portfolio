"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  work,
  workFilters,
  platformNames,
  type WorkFilter,
  type WorkItem,
} from "@/lib/content";
import VideoSlot from "./VideoSlot";
import Reveal from "./Reveal";
import SocialChips from "./SocialChips";
import { useDealCountdown } from "./useDealCountdown";

function matches(card: WorkItem, filter: WorkFilter): boolean {
  return filter === "all" || card.platform === filter;
}

function labelFor(card: WorkItem): string {
  return `WORK ${card.id}`;
}

export default function Work() {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [expanded, setExpanded] = useState(false);
  const [concealed, setConcealed] = useState<string[]>([]);
  const [dimmed, setDimmed] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const timer = useRef<number | null>(null);
  const deal = useDealCountdown();

  const openCard: WorkItem | null =
    work.cards.find((c) => c.id === openId) ?? null;

  function applyFilter(next: WorkFilter) {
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
  }

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  useEffect(() => {
    if (!openCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openCard]);

  const visible = work.cards.filter((c) => matches(c, filter));
  const paged =
    filter === "all" && !expanded ? visible.filter((c) => !c.more) : visible;
  const pagedIds = new Set(paged.map((c) => c.id));
  const showToggle = filter === "all" && visible.some((c) => c.more);

  const mobileVertical = visible.filter((c) => !c.wide).slice(0, 4);
  const mobileWide = visible.filter((c) => c.wide).slice(0, 2);

  function openModal(e: MouseEvent, id: string) {
    e.preventDefault();
    setOpenId(id);
  }

  function cardClass(c: WorkItem): string {
    const gone = concealed.includes(c.id) || !pagedIds.has(c.id);
    const dim = dimmed.includes(c.id);
    return `card${c.wide ? " span-8 wide" : " span-4"}${dim ? " is-dim" : ""}${
      gone ? " is-gone" : ""
    }`;
  }

  return (
    <section id="work">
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
                {work.titleBefore}
                <span className="accent">{work.titleAccent}</span>
                {work.titleAfter}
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
                    className={`wf-pill${filter === f.id ? " is-active" : ""}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid-work">
            {work.cards.map((c, i) => (
              <a
                key={c.id}
                href={`#work-${c.id}`}
                onClick={(e) => openModal(e, c.id)}
                className={`${cardClass(c)} reveal${i % 3 === 1 ? " d1" : i % 3 === 2 ? " d2" : ""}`}
                aria-label={`${c.title} — ${platformNames[c.platform]}`}
              >
                  <span className={`frame fv${c.variant}`}>
                    <VideoSlot
                      label={labelFor(c)}
                      ratio={c.wide ? "16 / 9" : "4 / 5"}
                      src={c.video}
                      playMode="hover"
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
                </a>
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
              <a
                key={c.id}
                href={`#work-${c.id}`}
                onClick={(e) => openModal(e, c.id)}
                className="mcard"
                aria-label={`${c.title} — ${platformNames[c.platform]}`}
              >
                <span className={`mframe fv${c.variant}`}>
                  <VideoSlot
                    label={labelFor(c)}
                    ratio="4 / 5"
                    src={c.video}
                    playMode="hover"
                  />
                  <span className="mplay" aria-hidden="true">
                    <span className="mplay-tri" />
                  </span>
                  <span className="mscrim" aria-hidden="true" />
                  <span className="mtitle">{c.title}</span>
                </span>
              </a>
            ))}
            {mobileWide.map((c) => (
              <a
                key={c.id}
                href={`#work-${c.id}`}
                onClick={(e) => openModal(e, c.id)}
                className="mcard is-wide"
                aria-label={`${c.title} — ${platformNames[c.platform]}`}
              >
                <span className={`mframe fv${c.variant}`}>
                  <VideoSlot
                    label={labelFor(c)}
                    ratio="16 / 9"
                    src={c.video}
                    playMode="hover"
                  />
                  <span className="mplay" aria-hidden="true">
                    <span className="mplay-tri" />
                  </span>
                  <span className="mscrim" aria-hidden="true" />
                  <span className="mtitle">{c.title}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {openCard && (
        <div
          className="wm-overlay"
          onClick={() => setOpenId(null)}
          role="presentation"
        >
          <div
            className={`wm-player${openCard.wide ? " is-wide" : ""}`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={openCard.title}
          >
            <button
              type="button"
              className="wm-close"
              onClick={() => setOpenId(null)}
              aria-label="Close video"
              autoFocus
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 3l10 10M13 3 3 13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <video
              className="wm-video"
              src={openCard.video}
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}
    </section>
  );
}
