// Regenerates every poster from the CURRENT video files (frame at 1s, .webp).
// Run after swapping in real clips: `npm run posters`
// Also imported by make-mock-videos.mjs (runs after mock generation).

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";
import { SLOTS } from "./video-slots.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function makePosters() {
  let ok = 0;
  for (const s of SLOTS) {
    const src = resolve(ROOT, s.file);
    const out = resolve(ROOT, s.poster);
    if (!existsSync(src)) {
      console.warn(`skip (missing video): ${s.file}`);
      continue;
    }
    mkdirSync(dirname(out), { recursive: true });
    execFileSync(
      ffmpegPath,
      ["-y", "-ss", "1", "-i", src, "-frames:v", "1", "-c:v", "libwebp", "-q:v", "80", out],
      { stdio: "ignore" },
    );
    ok++;
  }
  console.log(`posters: ${ok}/${SLOTS.length} written`);
}

const invokedAs = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedAs.endsWith("make-posters.mjs")) {
  makePosters();
}
