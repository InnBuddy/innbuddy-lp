import type { Metadata } from "next";
import "./shirangake.css";
import dialectsAll from "@/data/dialects.json";
import i18nAll from "@/data/i18n.json";
import activeIds from "@/data/active-dialects.json";
import { BODY_MARKUP } from "./body-markup";
import Boot from "./boot";

export const metadata: Metadata = {
  metadataBase: new URL("https://innbuddy-japan.com"),
  title: {
    absolute:
      "SHIRANGAKE — Real vs Textbook Japanese Dialects & Local Slang for Travelers",
  },
  description:
    "Discover authentic Japanese dialects and regional slang beyond the textbook. Learn real local phrases from Osaka, Kyoto, Fukuoka, Hokkaido, and across Japan to make your travels more exciting.",
  keywords: [
    "Japanese dialects",
    "Japanese slang",
    "Real vs textbook Japanese",
    "Osaka dialect",
    "Kyoto dialect",
    "Japan travel phrases",
    "SHIRANGAKE",
  ],
  alternates: {
    canonical: "https://innbuddy-japan.com/shirangake/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://innbuddy-japan.com/shirangake/",
    siteName: "SHIRANGAKE | InnBuddy",
    title:
      "SHIRANGAKE — Real vs Textbook Japanese Dialects & Local Slang for Travelers",
    description:
      "Discover authentic Japanese dialects beyond the textbook and make your travels in Japan even more exciting.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "SHIRANGAKE — Real vs Textbook Japanese Dialects & Local Slang for Travelers",
    description:
      "Discover authentic Japanese dialects beyond the textbook and make your travels in Japan even more exciting.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* SHIRANGAKE - フラット軽量バージョン (Next.js) */
const ACTIVE: string[] | null = activeIds as string[];
const dialects = ACTIVE
  ? (dialectsAll as any[]).filter((d) => ACTIVE.includes(d.id))
  : (dialectsAll as any[]);

const i18n = {
  ui: (i18nAll as any).ui,
  d: Object.fromEntries(
    Object.entries((i18nAll as any).d).filter(([id]) =>
      dialects.some((d: any) => d.id === id)
    )
  ),
};

// JSON を <script> に埋め込むときに "</script>" で壊れないようエスケープ
const embed = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SHIRANGAKE — Real vs Textbook Japanese Dialects",
    description:
      "Discover authentic Japanese dialects and regional slang beyond the textbook to make your travels in Japan more exciting.",
    url: "https://innbuddy-japan.com/shirangake/",
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: "InnBuddy",
      url: "https://innbuddy-japan.com/",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: BODY_MARKUP.replace("{{COUNT}}", String(dialects.length)),
        }}
      />
      <script
        id="data"
        type="application/json"
        dangerouslySetInnerHTML={{ __html: embed(dialects) }}
      />
      <script
        id="i18n"
        type="application/json"
        dangerouslySetInnerHTML={{ __html: embed(i18n) }}
      />
      <Boot />

      <footer className="site-footer">
        <div className="wrap footer-wrap">
          <p className="copyright">
            © {new Date().getFullYear()} SHIRANGAKE. All rights reserved.
          </p>
          <a
            href="https://innbuddy-japan.com/library/"
            target="_blank"
            rel="noopener noreferrer"
            className="lib-link"
          >
            InnBuddy Library ↗
          </a>
        </div>
      </footer>
    </>
  );
}