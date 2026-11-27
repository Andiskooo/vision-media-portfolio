import type { Metadata } from "next";
import {
  Archivo,
  Bricolage_Grotesque,
  Geist,
  JetBrains_Mono,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { hero, site } from "@/lib/content";
import SmoothScroll from "@/components/SmoothScroll";
import VideoLightbox from "@/components/VideoLightbox";
import FloatingCta from "@/components/FloatingCta";
import Intro from "@/components/Intro";
import SideRails from "@/components/SideRails";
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
  preload: false,
});

const brand = Archivo({
  subsets: ["latin"],
  weight: ["900"],
  style: ["italic"],
  variable: "--f-brand",
  display: "swap",
  preload: false,
});

const description =
  "AI UGC video ads that feel real, made in days. Scroll-stopping testimonials and product ads for DTC brands on TikTok, Reels and Meta.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Vision Media | AI UGC Video Ads",
  description,
  keywords: [
    "AI UGC",
    "AI video ads",
    "product ads",
    "TikTok ads",
    "Meta ads",
    "UGC testimonials",
    "Vision Media",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.brand,
    title: "Vision Media | AI UGC Video Ads",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Vision Media | AI UGC Video Ads",
    description,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-icon.png",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.brand,
  url: site.url,
  logo: `${site.url}/logo.png`,
  location: "Kosovo",
  description: hero.lede,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${brand.variable}`}
    >
      <body className="font-body min-h-full antialiased">
        <SmoothScroll />
        <Intro />
        <SideRails />
        <VideoLightbox />
        <FloatingCta />
        {children}
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
