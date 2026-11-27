import { socials } from "@/lib/content";

function ChipIcon({ label }: { label: string }) {
  const common = {
    width: 14,
    height: 14,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  } as const;
  if (label === "WhatsApp")
    return (
      <svg {...common}>
        <path d="M21 12a9 9 0 1 1-16.5 5L3 21l4.2-1.4A9 9 0 0 1 21 12Z" />
        <path d="M9 9.5c.5 2.5 3 5 5.5 5.5l1-1.5 2 1c-.5 1.5-1.5 2-3 1.5-3-1-6.5-4.5-7.5-7.5-.5-1.5 0-2.5 1.5-3l1 2L9 9.5Z" />
      </svg>
    );
  if (label === "Telegram")
    return (
      <svg {...common}>
        <path d="M21 4 3 11l7 2 2 7 4-5 5-11Z" />
        <path d="M10 13 21 4" />
      </svg>
    );
  if (label === "Messenger")
    return (
      <svg {...common}>
        <path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z" />
        <path d="M13 7l-4 6h3l-1 4 4-6h-3l1-4Z" />
      </svg>
    );
  if (label === "Email")
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  if (label === "Instagram DM")
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export default function SocialChips({ tone }: { tone: "light" | "dark" }) {
  return (
    <div className={`chip-row ${tone === "dark" ? "is-dark" : ""}`}>
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          className={`schip${s.book ? " is-book" : ""}`}
          style={{ ["--brand" as string]: s.brand }}
        >
          <ChipIcon label={s.label} />
          {s.label}
        </a>
      ))}
    </div>
  );
}
