import type { Metadata } from "next";
import "./shirangake.css";
import dialectsAll from "@/data/dialects.json";
import i18nAll from "@/data/i18n.json";
import activeIds from "@/data/active-dialects.json";
import { BODY_MARKUP } from "./body-markup";
import Link from "next/link";
import { SHIRANGAKE_REGIONS } from "@/data/shirangake-regions";
import "./_components/region.css";
import Boot from "./boot";

const SITE_URL = "https://innbuddy-japan.com";
const PAGE_URL = `${SITE_URL}/shirangake/`;

const SEO_TITLE = "Japanese Dialects by Region & Local Slang | SHIRANGAKE";
const SEO_DESCRIPTION =
  "Discover Japanese dialects, local slang, and untranslatable expressions from nine regions of Japan. Explore real everyday words and phrases beyond the textbook.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute: SEO_TITLE,
  },
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    // 多言語URLを独立ページとして公開したタイミングで有効化してください
    // languages: {
    //   en: PAGE_URL,
    //   zh: `${SITE_URL}/zh/shirangake/`,
    //   vi: `${SITE_URL}/vi/shirangake/`,
    //   id: `${SITE_URL}/id/shirangake/`,
    //   "x-default": PAGE_URL,
    // },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "SHIRANGAKE | InnBuddy",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    // OGP専用画像（1200x630推奨）を用意したら有効化してください
    // images: [
    //   {
    //     url: "/library/shirangake/og-image.jpg",
    //     width: 1200,
    //     height: 630,
    //     alt: "SHIRANGAKE — Japanese Dialects by Region & Local Slang",
    //   },
    // ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    // images: ["/library/shirangake/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* SHIRANGAKE - フラット軽量バージョン (Next.js) */
const ACTIVE: string[] | null = activeIds as string[] | null;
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

const FAQ_ITEMS = [
  {
    q: "What are Japanese dialects?",
    a: "Japanese dialects (方言, hōgen) are regional varieties of Japanese spoken across the country. They differ from standard Tokyo Japanese in vocabulary, pronunciation, pitch accent, and grammar endings—often reflecting centuries of local history and culture.",
  },
  {
    q: "How many dialects are there in Japan?",
    a: "Japan does not have one fixed official count because dialects blend gradually from town to town. Linguists commonly group them into major regional families—such as Hokkaido, Tohoku, Kanto, Chubu, Kansai, Chugoku, Shikoku, Kyushu, and the Ryukyuan languages of Okinawa—covering dozens of distinct local speech areas.",
  },
  {
    q: "What is the difference between Tokyo Japanese and regional dialects?",
    a: 'Standard Japanese taught in textbooks is based on Tokyo speech. Regional dialects change everyday words (for example, "very" becomes namara in Hokkaido, meccha in Kansai, or buchi in Hiroshima), sentence-ending particles, and intonation—making local conversation sound warmer and distinct.',
  },
  {
    q: "Can tourists use Japanese dialects?",
    a: "Yes, locals usually appreciate travelers trying a friendly regional word or greeting like ōkini (thank you in Kansai) or mensōre (welcome in Okinawa). Stick to polite forms in formal settings, and save playful slang for casual chats, izakaya, and shops.",
  },
  {
    q: 'What does "Namara" mean in Hokkaido dialect?',
    a: 'Namara (なまら) means "very," "extremely," or "super" in Hokkaido dialect. Locals say phrases like "Namara umai!" (Extremely delicious!) or "Namara samui!" (It\'s freezing cold!).',
  },
  {
    q: "Is Kansai dialect different from standard Japanese?",
    a: "Yes. Kansai dialect (Kansai-ben)—spoken in Osaka, Kyoto, and Kobe—is the most widely recognized regional variety in Japan. It uses distinct words like meccha (very) and ōkini (thank you), softer or livelier intonation, and different verb endings than standard Tokyo Japanese.",
  },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${PAGE_URL}#website`,
        name: "SHIRANGAKE — Japanese Dialects by Region & Local Slang",
        description: SEO_DESCRIPTION,
        url: PAGE_URL,
        inLanguage: "en",
        publisher: {
          "@type": "Organization",
          name: "InnBuddy",
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: SEO_TITLE,
        description: SEO_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": `${PAGE_URL}#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "SHIRANGAKE", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: embed(jsonLd) }}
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

      <section className="sr-hub-strip" aria-label="Browse Japanese dialects by region">
        <div className="sr-hub-strip-inner">
          <h2 className="sr-hub-strip-title">Browse Dialects by Region</h2>
          <p className="sr-hub-strip-desc">
            Jump to dedicated regional guides with local vocabulary, textbook-vs-reality phrases, and matching KONMAIKE travel pages.
          </p>
          <div className="sr-hub-grid">
            {SHIRANGAKE_REGIONS.map((region) => (
              <Link
                key={region.slug}
                href={`/shirangake/${region.slug}/`}
                className="sr-hub-link"
              >
                <span>{region.label} Dialect</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
          <p className="sr-hub-footer-links">
            Planning a trip? <Link href="/konmaike/">Explore all 47 prefectures on KONMAIKE →</Link>
          </p>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap footer-wrap">
          <p className="copyright">
            © {new Date().getFullYear()} SHIRANGAKE. All rights reserved.
          </p>
          <a href="https://innbuddy-japan.com/library/" className="lib-link">
            InnBuddy Library ↗
          </a>
        </div>
      </footer>
    </>
  );
}