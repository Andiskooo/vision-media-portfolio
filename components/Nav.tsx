"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav aria-label="Primary" className="fixed inset-x-0 top-[18px] z-30">
      <div className="mx-auto w-[min(calc(100vw-32px),1200px)]">
        <div
          className="flex items-center justify-between rounded-full border bg-white/85 py-[10px] pr-[14px] pl-[22px] shadow-[0_8px_24px_-16px_rgba(0,0,0,0.12)] backdrop-blur-[18px] backdrop-saturate-[140%]"
          style={{ borderColor: "var(--line)" }}
        >
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="relative block h-6 w-6 rounded-[7px] bg-[#111]"
            >
              <span
                aria-hidden="true"
                className="absolute top-[7px] left-[7px] block h-[10px] w-[10px] rounded-full bg-[#d24034]"
              />
              <span
                aria-hidden="true"
                className="absolute top-[5px] right-[5px] block h-[5px] w-[5px] rounded-full bg-white"
              />
            </span>
            {nav.brand}
          </a>

          <div className="hidden items-center gap-1 min-[881px]:flex">
            {nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-[14px] py-[9px] text-[14px] leading-[21px] text-[#444] transition-colors duration-200 hover:bg-[#f3f3ef] hover:text-[#111]"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-[41px] w-[41px] items-center justify-center rounded-full border text-[14px] min-[881px]:hidden"
              style={{ borderColor: "var(--line)" }}
            >
              <span aria-hidden="true" className="flex flex-col gap-[5px]">
                <span className="block h-[1.5px] w-[16px] bg-[#111]" />
                <span className="block h-[1.5px] w-[16px] bg-[#111]" />
              </span>
            </button>
            <a
              href={nav.cta.href}
              className="inline-flex h-[41px] shrink-0 items-center gap-2 rounded-full bg-[#111] px-4 text-[14px] font-medium whitespace-nowrap text-white transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#d24034]"
            >
              {nav.cta.label}
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7h9M8 3.5 11.5 7 8 10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {open && (
          <div
            className="mt-2 rounded-[20px] border bg-white p-2 shadow-[0_14px_30px_-18px_rgba(17,17,17,0.22)] min-[881px]:hidden"
            style={{ borderColor: "var(--line)" }}
          >
            {nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-[12px] px-4 py-3 text-[14px] text-[#444] hover:bg-[#f3f3ef] hover:text-[#111]"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
