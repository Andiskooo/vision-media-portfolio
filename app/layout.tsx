import type { Metadata } from "next";
import {
  Archivo,
  Bricolage_Grotesque,
  Geist,
  JetBrains_Mono,
} from "next/font/google";
import { hero } from "@/lib/content";
import RevealObserver from "@/components/RevealObserver";
import SmoothScroll from "@/components/SmoothScroll";
import VideoLightbox from "@/components/VideoLightbox";
import FloatingCta from "@/components/FloatingCta";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--f-display",
  display: "swap",
});

const body = Geist({
  subsets: ["latin"],
  variable: "--f-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--f-mono",
  display: "swap",
});

const brand = Archivo({
  subsets: ["latin"],
  weight: ["900"],
  style: ["italic"],
  variable: "--f-brand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vision Media | AI UGC & Product Ads",
  description: hero.lede,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${brand.variable}`}
    >
      <body className="font-body min-h-full antialiased">
        <RevealObserver />
        <SmoothScroll />
        <VideoLightbox />
        <FloatingCta />
        {children}
      </body>
    </html>
  );
}
