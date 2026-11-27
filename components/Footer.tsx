"use client";

import { footer } from "@/lib/content";
import Logo from "@/components/Logo";
import { useRevealIn } from "@/components/Reveal";

export default function Footer() {
  const { ref, inView } = useRevealIn<HTMLElement>();

  function toTop() {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer ref={ref} className={`site-footer reveal${inView ? " in" : ""}`}>
      <div className="grain" aria-hidden="true" />
      <div className="wrap sf-row">
        <div className="sf-col">
          <Logo variant="white" />
          <span>{footer.copyright}</span>
        </div>
        <nav className="sf-col sf-links" aria-label="Footer">
          {footer.links.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="sf-col">
          <span>{footer.right}</span>
          <button
            type="button"
            onClick={toTop}
            className="to-top"
            aria-label="Back to top"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M7 12V2M3.5 5.5 7 2l3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
