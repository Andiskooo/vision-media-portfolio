# Videos — replace a clip by overwriting its file

Every video slot on the site is wired to a fixed path in `lib/videos.ts` (generated from `scripts/video-slots.mjs`).
To replace a mock: export your clip as **H.264 MP4 + AAC audio (128 kbps, stereo), 720p–1080p, aim 3–6 MB**, give it the **exact same file name**, and overwrite the mock. Refresh — no code change needed.

To regenerate posters from the current videos run `npm run posters` (frame at 1s, `.webp`, mirrored in `public/posters/`).

| Section | Slot key | File | Aspect | Resolution | Max size |
| ------- | -------- | ---- | ------ | ---------- | -------- |
| hero | `card1` | `/videos/hero/hero-card-1.mp4` | 9:14 | 540×840 | 3–6 MB |
| hero | `card2` | `/videos/hero/hero-card-2.mp4` | 9:14 | 540×840 | 3–6 MB |
| hero | `card3` | `/videos/hero/hero-card-3.mp4` | 9:14 | 540×840 | 3–6 MB |
| hero | `card4` | `/videos/hero/hero-card-4.mp4` | 9:14 | 540×840 | 3–6 MB |
| hero | `card5` | `/videos/hero/hero-card-5.mp4` | 9:14 | 540×840 | 3–6 MB |
| hero | `card6` | `/videos/hero/hero-card-6.mp4` | 9:14 | 540×840 | 3–6 MB |
| who | `campaignTesters` | `/videos/who/who-1-campaign-testers.mp4` | 4:5 | 864×1080 | 3–6 MB |
| who | `saasFounders` | `/videos/who/who-2-saas-founders.mp4` | 4:5 | 864×1080 | 3–6 MB |
| who | `ecommerceBrands` | `/videos/who/who-3-ecommerce-brands.mp4` | 4:5 | 864×1080 | 3–6 MB |
| who | `seasonalCampaigners` | `/videos/who/who-4-seasonal-campaigners.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `01-vision-media-ai-ugc-ad` | `/videos/work/work-01-vision-media-ai-ugc-ad.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `02-nexus-app-ad` | `/videos/work/work-02-nexus-app-ad.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `03-wood-smoked-bbq-kit-fathers-day` | `/videos/work/work-03-wood-smoked-bbq-kit-fathers-day.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `04-sugarlips-the-loyalty-hook` | `/videos/work/work-04-sugarlips-the-loyalty-hook.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `05-amerix-cancer-hospital` | `/videos/work/work-05-amerix-cancer-hospital.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `06-ravioli-kit` | `/videos/work/work-06-ravioli-kit.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `07-lawsharks` | `/videos/work/work-07-lawsharks.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `08-sugarlips-the-cycle-breaker-hook` | `/videos/work/work-08-sugarlips-the-cycle-breaker-hook.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `09-sugarlips-product-infographic-talking-head` | `/videos/work/work-09-sugarlips-product-infographic-talking-head.mp4` | 16:9 | 1920×1080 | 3–6 MB |
| work | `10-webarm-erp-api-pr-spot` | `/videos/work/work-10-webarm-erp-api-pr-spot.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `11-webarm-erp-api-b-roll` | `/videos/work/work-11-webarm-erp-api-b-roll.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `12-sugarlips-the-unboxing-hook` | `/videos/work/work-12-sugarlips-the-unboxing-hook.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `13-wood-smoked-bbq-kit-fathers-day` | `/videos/work/work-13-wood-smoked-bbq-kit-fathers-day.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `14-lawsharks-group-chat` | `/videos/work/work-14-lawsharks-group-chat.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `15-gym-coach-whey-protein-ad` | `/videos/work/work-15-gym-coach-whey-protein-ad.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `16-amazon-full-product-info-video` | `/videos/work/work-16-amazon-full-product-info-video.mp4` | 16:9 | 1920×1080 | 3–6 MB |
| work | `17-webarm-ksef-talking-head` | `/videos/work/work-17-webarm-ksef-talking-head.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `18-webarm-erp-api-talking-head` | `/videos/work/work-18-webarm-erp-api-talking-head.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `19-webarm-ksef-b-roll` | `/videos/work/work-19-webarm-ksef-b-roll.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `20-ugc-after-holiday` | `/videos/work/work-20-ugc-after-holiday.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `21-saas-product-demo` | `/videos/work/work-21-saas-product-demo.mp4` | 16:9 | 1920×1080 | 3–6 MB |
| work | `22-nobody-tells-you-this-hook` | `/videos/work/work-22-nobody-tells-you-this-hook.mp4` | 16:9 | 1920×1080 | 3–6 MB |
| work | `23-interview-ad` | `/videos/work/work-23-interview-ad.mp4` | 4:5 | 864×1080 | 3–6 MB |
| work | `24-creator-ad-talking-head` | `/videos/work/work-24-creator-ad-talking-head.mp4` | 16:9 | 1920×1080 | 3–6 MB |
