import { type WhoVideoKey } from "./videos";

/*
 * VIDEO SLOTS — every video on the page is wired to a fixed file path.
 * Canonical map: `lib/videos.ts` (generated from `scripts/video-slots.mjs`).
 * Full inventory: `public/videos/README.md`.
 *
 * To swap a placeholder for a real clip: export H.264 MP4, no audio,
 * 720p–1080p, aim 2–4 MB, and overwrite the file at the same path.
 * Refresh — no code change needed. Regenerate posters: `npm run posters`.
 */

export type VideoSlotDef = {
  label: string;
  ratio: string;
  src: string;
};

export type VideoSlotData = VideoSlotDef;

export type FanCard = {
  label: string;
  ratio: string;
  left: number;
  top: number;
  rotate: number;
};

export type FanBadge = {
  text: string;
  tone: "accent" | "dark" | "soft";
  left: number;
  top: number;
  rotate: number;
  float: number;
  live?: boolean;
};

export type AudienceCard = {
  index: string;
  title: string;
  blurb: string;
  tag: string;
  slot: VideoSlotDef;
};

export const site = {
  brand: "Vision Media",
  email: "[EMAIL]",
  emailHref: "mailto:hello@example.com",
  location: "[LOCATION]",
  year: new Date().getFullYear().toString(),
  availability: "[AVAILABILITY LINE]",
  // TODO: replace with your production domain (used for canonical, sitemap, OG, JSON-LD).
  url: "https://visionmedia.example",
};

export const nav = {
  brand: "Vision Media",
  links: [
    { label: "Why AI", href: "#why" },
    { label: "Work", href: "#work" },
  ],
  cta: { label: "Start a project", href: "#contact" },
};

export const hero = {
  kickerLeft: "AI UGC + PRODUCT ADS",
  kickerRight: "KOSOVO / WORLDWIDE REMOTE",
  line1: "Ads that feel real,",
  line2Before: "",
  line2Accent: "made in days,",
  line2After: "",
  line3: "not months.",
  h1Lines: ["Ads that feel real,", "made in days,", "not months."] as [
    string,
    string,
    string,
  ],
  accentLineIndex: 1,
  lede: "I make scroll-stopping UGC testimonials and clean product ads with AI. Real-looking creators, sharp product shots and fast edits that are ready for TikTok, Reels and Meta.",
  support:
    "Vision Media is a one-person AI video studio for e-commerce, DTC and local brands. You get every ad in 9:16 and 16:9, with revisions included.",
  primary: { label: "Book a free call", href: "#contact" },
  secondary: { label: "See pricing", href: "#contact" },
  primaryCta: { label: "Book a free call", href: "#contact" },
  secondaryCta: { label: "See pricing", href: "#contact" },
  // Fan of tilted 9:14 cards. left/top are % of the fan box (620x520 at 1440), rotate in degrees.
  // Add or remove entries; the cursor parallax adapts to the count. Set `src` to swap a real clip.
  fan: [
    { label: "HERO VIDEO 1 of 6 — 9:14", ratio: "9 / 14", left: 2, top: 55, rotate: -18 },
    { label: "HERO VIDEO 2 of 6 — 9:14", ratio: "9 / 14", left: 16, top: 30, rotate: -9 },
    { label: "HERO VIDEO 3 of 6 — 9:14", ratio: "9 / 14", left: 32, top: 14, rotate: -2 },
    { label: "HERO VIDEO 4 of 6 — 9:14", ratio: "9 / 14", left: 48, top: 8, rotate: 5 },
    { label: "HERO VIDEO 5 of 6 — 9:14", ratio: "9 / 14", left: 64, top: 18, rotate: 13 },
    { label: "HERO VIDEO 6 of 6 — 9:14", ratio: "9 / 14", left: 78, top: 38, rotate: 22 },
  ] as FanCard[],
  // Floating tags (no metrics). Empty the array to hide them.
  badges: [
    { text: "HOOK A", tone: "accent", left: 82, top: -4, rotate: 6, float: 5 },
    { text: "● live · scaling", tone: "dark", left: 96, top: 62, rotate: 6, float: 6 },
    { text: "+212% CTR", tone: "soft", left: 55, top: 92, rotate: -3, float: 7 },
  ] as FanBadge[],
};

export const marqueeItems = [
  { name: "Seedance", version: "2.0" },
  { name: "Kling", version: "3.0" },
  { name: "Nano-Banana", version: "2" },
  { name: "Runway", version: "Gen-4" },
  { name: "Veo", version: "3" },
  { name: "Pika", version: "2" },
  { name: "ElevenLabs", version: "v3" },
  { name: "Higgsfield", version: "" },
] as { name: string; version: string }[];

export const why = {
  kicker: "WHY AI UGC",
  titleLine1: "AI UGC ad creatives.",
  titleAccent: "A fraction",
  titleRest: " of the agency rate.",
  bad: {
    label: "TRADITIONAL INFLUENCER ROUTE",
    price: "$3,000",
    suffix: "/video",
    body: "One creator, one face, one shoot day. Want a second hook? Pay again. Want a different angle? Pay again.",
  },
  good: {
    label: "VISION MEDIA",
    price: "from $140",
    suffix: "/video",
    body: "Custom creators, your brand DNA, every hook and angle you want — at the cost of a coffee meeting with an influencer agent.",
    pill: "≈ 95% CHEAPER · 100% ON-BRAND",
  },
  divider: "VS.",
};

export type WhoForCard = {
  num: string;
  title: string;
  text: string;
  tag: string;
  label: string;
  key: WhoVideoKey;
};

export const whoFor = {
  kicker: "WHO IS IT FOR?",
  cards: [
    {
      num: "01",
      title: "Campaign testers",
      text: "Want to find a winning hook before betting big? Test 10 ideas at the cost of one influencer video.",
      tag: "AD TESTING",
      label: "WHO · 01 CAMPAIGN TESTERS — 16:9",
      key: "campaignTesters",
    },
    {
      num: "02",
      title: "SaaS founders",
      text: "Launching several products at once and need ads fast — without burning runway on shoots.",
      tag: "SAAS · B2B",
      label: "WHO · 02 SAAS FOUNDERS — 16:9",
      key: "saasFounders",
    },
    {
      num: "03",
      title: "E-commerce brands",
      text: "Launching a new product? Test 5 angles immediately — before committing to one face or one story.",
      tag: "DTC · SHOPIFY",
      label: "WHO · 03 ECOMMERCE BRANDS — 16:9",
      key: "ecommerceBrands",
    },
    {
      num: "04",
      title: "Seasonal campaigners",
      text: "Black Friday, Christmas, Valentine's Day — get a full ad set for every sale moment without scrambling for creators.",
      tag: "BFCM · HOLIDAY",
      label: "WHO · 04 SEASONAL CAMPAIGNERS — 16:9",
      key: "seasonalCampaigners",
    },
  ] as WhoForCard[],
};

export type WorkPlatform = "meta" | "amazon" | "tiktok";

export type WorkFilter = "all" | WorkPlatform;

export type WorkCategory = "ugc" | "product" | "app" | "lifestyle";

export type WorkItem = {
  id: string;
  title: string;
  sub: string;
  platform: WorkPlatform;
  category: WorkCategory;
  tag: string;
  format: string;
  variant: 1 | 2 | 3 | 4 | 5 | 6;
  wide: boolean;
  more?: boolean;
  kpi?: { value: string; label: string };
  slug: string;
  label: string;
};

export const platformNames: Record<WorkPlatform, string> = {
  meta: "Meta",
  amazon: "Amazon",
  tiktok: "TikTok",
};

export const workFilters: { id: WorkCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ugc", label: "UGC" },
  { id: "product", label: "Product" },
  { id: "app", label: "App launch" },
  { id: "lifestyle", label: "Lifestyle" },
];

export const work = {
  kicker: "SELECTED WORK",
  titleBefore: "A few ",
  titleAccent: "recent",
  titleAfter: " spots.",
  lede: "Real UGC ad creatives shipped for DTC brands running on Meta and TikTok.",
  moreLabel: "See more work",
  lessLabel: "Show less",
  mobileKicker: "RECENT SPOTS",
  mobileTitleBefore: "A few ",
  mobileTitleAccent: "recent",
  mobileTitleAfter: " ones.",
  socialLabel: "See something that fits your brand? Let's talk.",
  deal: { arrow: "→", off: "10% off", text: "your first package", dash: "—" },
  cards: [
    {
      id: "01",
      category: "ugc",
      title: "Vision Media — AI UGC Ad",
      sub: "Creator-style · AI generated",
      platform: "meta",
      tag: "Meta",
      format: "AI UGC · VISION MEDIA",
      variant: 2,
      wide: false,
      slug: "01-vision-media-ai-ugc-ad",
      label: "WORK 01",
    },
    {
      id: "02",
      category: "app",
      title: "Nexus — App Ad",
      sub: "App launch · Meta feed",
      platform: "meta",
      tag: "Meta",
      format: "APP AD · AI UGC",
      variant: 3,
      wide: false,
      slug: "02-nexus-app-ad",
      label: "WORK 02",
    },
    {
      id: "03",
      category: "lifestyle",
      title: "Wood Smoked BBQ kit — Father's Day",
      sub: "Honest Father's Review · Realistic",
      platform: "meta",
      tag: "Meta",
      format: "FULL CAMPAIGN · 6 MODELS",
      variant: 6,
      wide: false,
      more: true,
      kpi: { value: "1.4M", label: "views" },
      slug: "03-wood-smoked-bbq-kit-fathers-day",
      label: "WORK 03",
    },
    {
      id: "04",
      category: "ugc",
      title: "SugarLips — \"The Loyalty Hook\"",
      sub: "Honest review",
      platform: "tiktok",
      tag: "TikTok",
      format: "SEEDANCE 2.0",
      variant: 1,
      wide: false,
      kpi: { value: "+89%", label: "thumbstop" },
      slug: "04-sugarlips-the-loyalty-hook",
      label: "WORK 04",
    },
    {
      id: "05",
      category: "lifestyle",
      title: "Amerix Cancer Hospital",
      sub: "Clinic Ad",
      platform: "tiktok",
      tag: "TikTok",
      format: "KLING 3.0",
      variant: 2,
      wide: false,
      kpi: { value: "−38%", label: "CPL" },
      slug: "05-amerix-cancer-hospital",
      label: "WORK 05",
    },
    {
      id: "06",
      category: "product",
      title: "Ravioli Kit",
      sub: "Cold-press launch",
      platform: "meta",
      tag: "Meta",
      format: "NANO-BANANA 2 + KLING",
      variant: 3,
      wide: false,
      kpi: { value: "+212%", label: "CTR" },
      slug: "06-ravioli-kit",
      label: "WORK 06",
    },
    {
      id: "07",
      category: "ugc",
      title: "LAWSHARKS",
      sub: "\"Realistic Crash\"",
      platform: "meta",
      tag: "Meta",
      format: "KLING3",
      variant: 4,
      wide: false,
      more: true,
      kpi: { value: "2.7×", label: "ROAS" },
      slug: "07-lawsharks",
      label: "WORK 07",
    },
    {
      id: "08",
      category: "ugc",
      title: "SugarLips — \"The Cycle Breaker Hook\"",
      sub: "Honest review format",
      platform: "tiktok",
      tag: "TikTok",
      format: "KLING 3.0 + NANO-BANANA 2",
      variant: 5,
      wide: false,
      more: true,
      kpi: { value: "+154%", label: "CTR" },
      slug: "08-sugarlips-the-cycle-breaker-hook",
      label: "WORK 08",
    },
    {
      id: "09",
      category: "product",
      title: "SugarLips — Product Infographic + Talking head",
      sub: "Amazon listing · A+ content",
      platform: "amazon",
      tag: "AMAZON",
      format: "NANO-BANANA 2 · INFOGRAPHIC",
      variant: 3,
      wide: true,
      kpi: { value: "+34%", label: "conversion" },
      slug: "09-sugarlips-product-infographic-talking-head",
      label: "WORK 09",
    },
    {
      id: "10",
      category: "app",
      title: "WebArm ERP API — PR Spot",
      sub: "SaaS launch · Meta feed",
      platform: "meta",
      tag: "Meta",
      format: "SAAS · PR SPOT",
      variant: 5,
      wide: false,
      slug: "10-webarm-erp-api-pr-spot",
      label: "WORK 10",
    },
    {
      id: "11",
      category: "app",
      title: "WebArm ERP API — B-roll",
      sub: "Product motion · Meta feed",
      platform: "meta",
      tag: "Meta",
      format: "B-ROLL · MOTION + UI",
      variant: 5,
      wide: false,
      more: true,
      slug: "11-webarm-erp-api-b-roll",
      label: "WORK 11",
    },
    {
      id: "12",
      category: "ugc",
      title: "SugarLips — \"The Unboxing Hook\"",
      sub: "Honest review",
      platform: "tiktok",
      tag: "TikTok",
      format: "SEEDANCE 2.0 + ELEVENLABS",
      variant: 1,
      wide: false,
      more: true,
      kpi: { value: "4.1×", label: "ROAS at scale" },
      slug: "12-sugarlips-the-unboxing-hook",
      label: "WORK 12",
    },
    {
      id: "13",
      category: "lifestyle",
      title: "Wood Smoked BBQ kit - Father's Day",
      sub: "Personal review",
      platform: "meta",
      tag: "Meta",
      format: "SEEDANCE 2.0 + KLING",
      variant: 3,
      wide: false,
      more: true,
      kpi: { value: "+178%", label: "CTR" },
      slug: "13-wood-smoked-bbq-kit-fathers-day",
      label: "WORK 13",
    },
    {
      id: "14",
      category: "ugc",
      title: "LAWSHARKS — \"Group Chat\"",
      sub: "iMessage-style viral hook",
      platform: "meta",
      tag: "Meta",
      format: "VIRAL MESSAGES AD · KLING 3.0",
      variant: 1,
      wide: false,
      more: true,
      kpi: { value: "3.1×", label: "CTR" },
      slug: "14-lawsharks-group-chat",
      label: "WORK 14",
    },
    {
      id: "15",
      category: "lifestyle",
      title: "Gym Coach — Whey Protein Ad",
      sub: "Coach testimonial · Reels",
      platform: "meta",
      tag: "Meta",
      format: "SEEDANCE 2.0 + KLING",
      variant: 4,
      wide: false,
      more: true,
      kpi: { value: "2.4×", label: "ROAS" },
      slug: "15-gym-coach-whey-protein-ad",
      label: "WORK 15",
    },
    {
      id: "16",
      category: "product",
      title: "Amazon — Full Product Info Video",
      sub: "Amazon listing · Full info",
      platform: "amazon",
      tag: "AMAZON",
      format: "FULL INFO · AMAZON LISTING",
      variant: 4,
      wide: true,
      slug: "16-amazon-full-product-info-video",
      label: "WORK 16",
    },
    {
      id: "17",
      category: "app",
      title: "WebArm KSeF — Talking Head",
      sub: "SaaS launch · e-invoicing",
      platform: "meta",
      tag: "Meta",
      format: "TALKING HEAD · SEEDANCE 2.0",
      variant: 2,
      wide: false,
      slug: "17-webarm-ksef-talking-head",
      label: "WORK 17",
    },
    {
      id: "18",
      category: "app",
      title: "WebArm ERP API — Talking Head",
      sub: "SaaS launch · developer product",
      platform: "meta",
      tag: "Meta",
      format: "TALKING HEAD · KLING 3.0",
      variant: 3,
      wide: false,
      more: true,
      slug: "18-webarm-erp-api-talking-head",
      label: "WORK 18",
    },
    {
      id: "19",
      category: "app",
      title: "WebArm KSeF — B-roll",
      sub: "Product motion · Meta feed",
      platform: "meta",
      tag: "Meta",
      format: "B-ROLL · MOTION + UI",
      variant: 4,
      wide: false,
      more: true,
      slug: "19-webarm-ksef-b-roll",
      label: "WORK 19",
    },
    {
      id: "20",
      category: "ugc",
      title: "UGC \"After Holiday\"",
      sub: "Creator-style · AI generated",
      platform: "meta",
      tag: "Meta",
      format: "AI UGC · VISION MEDIA",
      variant: 3,
      wide: false,
      slug: "20-ugc-after-holiday",
      label: "WORK 20",
    },
    {
      id: "21",
      category: "app",
      title: "SaaS Product Demo",
      sub: "Walkthrough · Meta feed",
      platform: "meta",
      tag: "Meta",
      format: "PRODUCT DEMO · SAAS",
      variant: 2,
      wide: true,
      slug: "21-saas-product-demo",
      label: "WORK 21",
    },
    {
      id: "22",
      category: "ugc",
      title: "\"Nobody Tells You This\" Hook",
      sub: "Viral hook · Horizontal",
      platform: "tiktok",
      tag: "TikTok",
      format: "HOOK FORMAT · AI UGC",
      variant: 1,
      wide: true,
      slug: "22-nobody-tells-you-this-hook",
      label: "WORK 22",
    },
    {
      id: "23",
      category: "ugc",
      title: "Interview Ad",
      sub: "Hook format · Meta feed",
      platform: "meta",
      tag: "Meta",
      format: "AI UGC · VISION MEDIA",
      variant: 5,
      wide: false,
      slug: "23-interview-ad",
      label: "WORK 23",
    },
    {
      id: "24",
      category: "ugc",
      title: "Creator Ad — Talking Head",
      sub: "AI UGC · Horizontal format",
      platform: "meta",
      tag: "Meta",
      format: "TALKING HEAD · AI UGC",
      variant: 6,
      wide: true,
      slug: "24-creator-ad-talking-head",
      label: "WORK 24",
    },
  ] as WorkItem[]
};

export const howItWorks = {
  kicker: "HOW IT WORKS",
  titleBefore: "From brief to ads ",
  titleAccent: "in 72 hours.",
  titleAfter: "",
  steps: [
    {
      num: "01",
      title: "Send your brief",
      text: "Product, audience and the vibe you want. 10 minutes, tops.",
    },
    {
      num: "02",
      title: "We script & generate",
      text: "Hooks, scripts and AI creators produced and edited in-house.",
    },
    {
      num: "03",
      title: "Get ready-to-run ads",
      text: "Formatted for TikTok, Reels and Shorts, with revisions included.",
    },
  ] as { num: string; title: string; text: string }[],
};

export const results = {
  kicker: "RESULTS",
  stats: [
    { value: 120, suffix: "+", label: "ads delivered" },
    { value: 72, suffix: "h", label: "average turnaround" },
    { value: 10, suffix: "x", label: "cheaper than influencers" },
    { value: 4, suffix: "", label: "languages" },
  ] as { value: number; suffix: string; label: string }[],
};

export const socialProof = {
  // Editable social-proof line under the hero CTA.
  text: "Trusted by 40+ brands & founders",
  avatars: [
    { src: "/avatars/a1.svg", alt: "Client 1" },
    { src: "/avatars/a2.svg", alt: "Client 2" },
    { src: "/avatars/a3.svg", alt: "Client 3" },
    { src: "/avatars/a4.svg", alt: "Client 4" },
    { src: "/avatars/a5.svg", alt: "Client 5" },
  ] as { src: string; alt: string }[],
};

// PLACEHOLDER testimonials — replace with real client quotes before launch.
export const testimonials = {
  kicker: "TESTIMONIALS",
  titleBefore: "Loved by ",
  titleAccent: "founders.",
  titleAfter: "",
  cards: [
    {
      quote: "Placeholder quote — the first ad paid for itself in a week.",
      name: "Placeholder Name",
      role: "DTC Founder",
      avatar: "/avatars/a1.svg",
    },
    {
      quote: "Placeholder quote — hooks we never would have tested ourselves.",
      name: "Placeholder Name",
      role: "E-commerce Owner",
      avatar: "/avatars/a2.svg",
    },
    {
      quote: "Placeholder quote — turnaround was genuinely 72 hours.",
      name: "Placeholder Name",
      role: "SaaS Marketer",
      avatar: "/avatars/a3.svg",
    },
    {
      quote: "Placeholder quote — our CTR doubled on the second batch.",
      name: "Placeholder Name",
      role: "Shopify Merchant",
      avatar: "/avatars/a4.svg",
    },
    {
      quote: "Placeholder quote — feels like an in-house creative team.",
      name: "Placeholder Name",
      role: "Brand Manager",
      avatar: "/avatars/a5.svg",
    },
    {
      quote: "Placeholder quote — cheapest testing loop we have ever run.",
      name: "Placeholder Name",
      role: "Growth Lead",
      avatar: "/avatars/a1.svg",
    },
  ] as { quote: string; name: string; role: string; avatar: string }[],
};

// PLACEHOLDER FAQ answers — edit freely in this file.
export const faq = {
  kicker: "FAQ",
  title: "Questions, answered.",
  items: [
    {
      q: "Are the creators real people?",
      a: "Placeholder answer — every creator you see is AI-generated, licensed for commercial ad use on any platform.",
    },
    {
      q: "How fast do I get my ads?",
      a: "Placeholder answer — first drafts land within 72 hours of your brief, in most cases.",
    },
    {
      q: "How many revisions are included?",
      a: "Placeholder answer — every package includes revisions so the final cut feels on-brand.",
    },
    {
      q: "Can I use the ads on any platform?",
      a: "Placeholder answer — yes, you get 9:16 and 16:9 cuts ready for TikTok, Reels, Shorts and Meta.",
    },
    {
      q: "Do you write the scripts?",
      a: "Placeholder answer — yes, hooks and scripts are written in-house from your brief.",
    },
    {
      q: "What do you need from me to start?",
      a: "Placeholder answer — your product, audience and the vibe you want. Ten minutes, tops.",
    },
  ] as { q: string; a: string }[],
};

export const contact = {
  kicker: "GET IN TOUCH",
  line1: "Every day without",
  line2Before: "a tested ",
  line2Stamp: "ad",
  line3Before: "is ",
  line3Em: "lost revenue",
  line3After: ".",
  lede: "Pick a channel below, send a message — I'll come back with a brief, a concept, and a quote. First draft lands in 5 days.",
  reply: "↩ REPLY WITHIN 2 HOURS",
  leftLabel: "Message me directly — pick your platform.",
  rows: [
    { dt: "Location", dd: "Kosovo / Worldwide remote" },
    { dt: "Response", dd: "Usually within 2 hours." },
  ] as { dt: string; dd: string }[],
  availability: "Currently booking — 2 free slots",
};

export type SocialLink = {
  label: string;
  href: string;
  brand: string;
  book?: boolean;
};

export const socials: SocialLink[] = [
  { label: "WhatsApp", href: "#", brand: "#25d366" },
  { label: "Telegram", href: "#", brand: "#26a5e4" },
  { label: "Messenger", href: "#", brand: "#0084ff" },
  { label: "Email", href: "#", brand: "#ea4335" },
  { label: "Instagram DM", href: "#", brand: "#e1306c" },
  { label: "Book a free call", href: "#contact", brand: "#0f9d8f", book: true },
];

export const newsletter = {
  kicker: "STAY IN THE LOOP",
  title: "Get updates from Vision Media",
  text: "Drop your email and I'll reach out with new case studies, offers, and AI UGC tips. No spam, unsubscribe any time.",
  placeholder: "your@email.com",
  button: "Notify me",
  done: "Got it — I'll be in touch soon!",
};

export const deal = {
  tag: "10% OFF",
  text: "First package — offer expires in",
};

export const footer = {
  word: "VISION MEDIA",
  copyright: "© 2026",
  links: [
    { label: "Home", href: "#" },
    { label: "Clients", href: "#" },
    { label: "Resources", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Content Dashboard", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "@visionmedia", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ] as { label: string; href: string }[],
  right: "AI UGC Studio · Kosovo / Worldwide Remote",
};
