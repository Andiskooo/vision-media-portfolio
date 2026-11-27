import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  JetBrains_Mono,
} from "next/font/google";
import { hero } from "@/lib/content";
import RevealObserver from "@/components/RevealObserver";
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

export const metadata: Metadata = {
  title: "Vision Media | AI UGC & Product Ads",
  description: hero.lede,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="font-body min-h-full antialiased">
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}
