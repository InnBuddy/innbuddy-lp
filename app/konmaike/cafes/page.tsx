import type { Metadata } from "next";
import Link from "next/link";
import "../[prefecture]/prefecture.css";
import {
  KONMAIKE_STATS,
  PREFECTURES_BY_REGION,
  toPrefectureSlug,
} from "@/data/konmaike-prefectures";

const SITE_URL = "https://innbuddy-japan.com";
const PAGE_URL = `${SITE_URL}/konmaike/cafes/`;
const SEO_TITLE = "Japanese Cafes & Kissaten Guide: 47 Prefectures | KONMAIKE";
const SEO_DESCRIPTION =
  "Discover classic Showa kissaten, neighborhood coffee roasteries, and traditional tea houses across all 47 prefectures of Japan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "KONMAIKE | InnBuddy",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [{ url: "/library/konmaike/photo-02.jpg", alt: SEO_TITLE }],
  },
  robots: { index: true, follow: true },
};

const embed = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

export default function KonmaikeCafesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: SEO_TITLE,
        description: SEO_DESCRIPTION,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "KONMAIKE", item: `${SITE_URL}/konmaike/` },
          { "@type": "ListItem", position: 3, name: "Cafes & Kissaten", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <div className="pref-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: embed(jsonLd) }}
      />

      <header className="pref-header">
        <div className="pref-container pref-header-inner">
          <Link href="/konmaike/" className="pref-brand notranslate" translate="no">
            <span className="pref-brand-mark" aria-hidden="true">K</span>
            <span>Konmaike</span>
          </Link>
          <nav className="pref-nav" aria-label="Cafes hub navigation">
            <Link href="/konmaike/">← All 47 Prefectures</Link>
            <Link href="/konmaike/food/">Regional Food</Link>
            <Link href="/konmaike/festivals/">Festivals</Link>
          </nav>
        </div>
      </header>

      <main>
        <div className="pref-container">
          <nav className="pref-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/konmaike/">KONMAIKE</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Cafes &amp; Kissaten</span>
          </nav>

          <section className="pref-hero">
            <div className="pref-badges">
              <span className="pref-badge">{KONMAIKE_STATS.cafes} Venues</span>
              <span className="pref-badge pref-badge-soft">47 Prefectures</span>
            </div>
            <h1 className="pref-h1">Japanese Cafes, Kissaten &amp; Tea Houses</h1>
            <p className="pref-overview">
              From retro Showa kissaten and specialty roasteries to garden tea
              pavilions across all seven regions of Japan. Check opening hours
              and any posted photography guidelines locally before visiting.
            </p>
            <div className="pref-badges" style={{ marginTop: "20px", marginBottom: 0 }}>
              {PREFECTURES_BY_REGION.map((group) => (
                <a
                  key={group.region}
                  href={`#${toPrefectureSlug(group.region)}`}
                  className="pref-badge pref-badge-soft"
                  style={{ textDecoration: "none" }}
                >
                  {group.label} ({group.items.length})
                </a>
              ))}
            </div>
          </section>

          {PREFECTURES_BY_REGION.map((group) => (
            <section
              className="pref-section"
              id={toPrefectureSlug(group.region)}
              key={group.region}
            >
              <h2>{group.label}</h2>
              <div className="pref-card-grid">
                {group.items.map((p) => (
                  <article className="pref-card" key={p.id}>
                    <span className="pref-card-tag">{p.id}</span>
                    <h3>
                      <Link
                        href={`/konmaike/${p.slug}/`}
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        {p.name}{" "}
                        <span className="pref-related-ja notranslate" translate="no" lang="ja">
                          {p.ja}
                        </span>
                      </Link>
                    </h3>
                    <ul className="pref-list">
                      {p.cafes.map((cafe) => (
                        <li key={cafe}>{cafe}</li>
                      ))}
                    </ul>
                    <p className="pref-note">
                      <Link href={`/konmaike/${p.slug}/`}>
                        Open {p.name} guide →
                      </Link>
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="pref-footer">
        <div className="pref-container pref-footer-inner">
          <span>© 2026 Konmaike — Japan 47 Prefectures Travel Atlas</span>
          <Link href="/konmaike/">Back to Atlas</Link>
        </div>
      </footer>
    </div>
  );
}