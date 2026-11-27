// Single source of truth for every video slot on the site.
// `scripts/make-mock-videos.mjs` reads this manifest to generate the mock
// MP4s, and (re)generates `lib/videos.ts` + `public/videos/README.md` from it,
// so paths, labels and aspects can never drift out of sync.
//
// Export spec for replacement clips: H.264 MP4 + AAC audio (128 kbps,
// stereo), 720p–1080p, aim 3–6 MB. Keep the exact file name.
//
// To replace a mock with a real clip: export H.264 MP4 + AAC audio
// (128 kbps, stereo), 720p–1080p, aim 3–6 MB, and overwrite the file at
// `file` below. No code change needed.

export const FONT_CANDIDATES = [
  "C:/Windows/Fonts/arial.ttf",
  "C:/Windows/Fonts/Arial.ttf",
  "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
  "/System/Library/Fonts/Helvetica.ttc",
];

/**
 * @typedef {Object} Slot
 * @property {string} section  "hero" | "who" | "work"
 * @property {string} key      key inside `videos[section]` in lib/videos.ts
 * @property {string} file     repo-relative mp4 path (under public/)
 * @property {string} poster   repo-relative webp poster path (under public/)
 * @property {number} w        mock width
 * @property {number} h        mock height
 * @property {string} ratio    human-readable aspect, e.g. "9:14"
 * @property {string} line1    big centered label drawn on the mock
 * @property {string} line2    small centered line drawn on the mock
 */

/** @type {Slot[]} */
export const SLOTS = [
  ...[1, 2, 3, 4, 5, 6].map((n) => ({
    section: "hero",
    key: `card${n}`,
    file: `public/videos/hero/hero-card-${n}.mp4`,
    poster: `public/posters/hero/hero-card-${n}.webp`,
    w: 540,
    h: 840,
    ratio: "9:14",
    line1: `HERO · CARD ${n}`,
    line2: `Replace: public/videos/hero/hero-card-${n}.mp4 · 540×840 (9:14)`,
  })),
  {
    section: "who",
    key: "campaignTesters",
    file: "public/videos/who/who-1-campaign-testers.mp4",
    poster: "public/posters/who/who-1-campaign-testers.webp",
    w: 864,
    h: 1080,
    ratio: "4:5",
    line1: "WHO · CAMPAIGN TESTERS",
    line2:
      "Replace: public/videos/who/who-1-campaign-testers.mp4 · 864×1080 (4:5)",
  },
  {
    section: "who",
    key: "saasFounders",
    file: "public/videos/who/who-2-saas-founders.mp4",
    poster: "public/posters/who/who-2-saas-founders.webp",
    w: 864,
    h: 1080,
    ratio: "4:5",
    line1: "WHO · SAAS FOUNDERS",
    line2:
      "Replace: public/videos/who/who-2-saas-founders.mp4 · 864×1080 (4:5)",
  },
  {
    section: "who",
    key: "ecommerceBrands",
    file: "public/videos/who/who-3-ecommerce-brands.mp4",
    poster: "public/posters/who/who-3-ecommerce-brands.webp",
    w: 864,
    h: 1080,
    ratio: "4:5",
    line1: "WHO · ECOMMERCE BRANDS",
    line2:
      "Replace: public/videos/who/who-3-ecommerce-brands.mp4 · 864×1080 (4:5)",
  },
  {
    section: "who",
    key: "seasonalCampaigners",
    file: "public/videos/who/who-4-seasonal-campaigners.mp4",
    poster: "public/posters/who/who-4-seasonal-campaigners.webp",
    w: 864,
    h: 1080,
    ratio: "4:5",
    line1: "WHO · SEASONAL CAMPAIGNERS",
    line2:
      "Replace: public/videos/who/who-4-seasonal-campaigners.mp4 · 864×1080 (4:5)",
  },
  ...[
    ["01", "Vision Media — AI UGC Ad", false, "vision-media-ai-ugc-ad"],
    ["02", "Nexus — App Ad", false, "nexus-app-ad"],
    ["03", "Wood Smoked BBQ kit — Father's Day", false, "wood-smoked-bbq-kit-fathers-day"],
    ["04", 'SugarLips — "The Loyalty Hook"', false, "sugarlips-the-loyalty-hook"],
    ["05", "Amerix Cancer Hospital", false, "amerix-cancer-hospital"],
    ["06", "Ravioli Kit", false, "ravioli-kit"],
    ["07", "LAWSHARKS", false, "lawsharks"],
    ["08", 'SugarLips — "The Cycle Breaker Hook"', false, "sugarlips-the-cycle-breaker-hook"],
    ["09", "SugarLips — Product Infographic + Talking head", true, "sugarlips-product-infographic-talking-head"],
    ["10", "WebArm ERP API — PR Spot", false, "webarm-erp-api-pr-spot"],
    ["11", "WebArm ERP API — B-roll", false, "webarm-erp-api-b-roll"],
    ["12", 'SugarLips — "The Unboxing Hook"', false, "sugarlips-the-unboxing-hook"],
    ["13", "Wood Smoked BBQ kit - Father's Day", false, "wood-smoked-bbq-kit-fathers-day"],
    ["14", 'LAWSHARKS — "Group Chat"', false, "lawsharks-group-chat"],
    ["15", "Gym Coach — Whey Protein Ad", false, "gym-coach-whey-protein-ad"],
    ["16", "Amazon — Full Product Info Video", true, "amazon-full-product-info-video"],
    ["17", "WebArm KSeF — Talking Head", false, "webarm-ksef-talking-head"],
    ["18", "WebArm ERP API — Talking Head", false, "webarm-erp-api-talking-head"],
    ["19", "WebArm KSeF — B-roll", false, "webarm-ksef-b-roll"],
    ["20", 'UGC "After Holiday"', false, "ugc-after-holiday"],
    ["21", "SaaS Product Demo", true, "saas-product-demo"],
    ["22", '"Nobody Tells You This" Hook', true, "nobody-tells-you-this-hook"],
    ["23", "Interview Ad", false, "interview-ad"],
    ["24", "Creator Ad — Talking Head", true, "creator-ad-talking-head"],
  ].map(([id, title, wide, slug]) => {
    const key = `${id}-${slug}`;
    const w = wide ? 1920 : 864;
    const h = 1080;
    const ratio = wide ? "16:9" : "4:5";
    return {
      section: "work",
      key,
      file: `public/videos/work/work-${key}.mp4`,
      poster: `public/posters/work/work-${key}.webp`,
      w,
      h,
      ratio,
      line1: `WORK ${id} · ${title}`,
      line2: `Replace: public/videos/work/work-${key}.mp4 · ${w}×${h} (${ratio})`,
    };
  }),
];
