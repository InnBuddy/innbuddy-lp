import type { Metadata } from "next";
import Link from "next/link";
import "../[prefecture]/prefecture.css";
import {
  KONMAIKE_STATS,
  PREFECTURES,
  SEASON_LABELS,
} from "@/data/konmaike-prefectures";

const SITE_URL = "https://innbuddy-japan.com";
const PAGE_URL = `${SITE_URL}/konmaike/festivals/`;
const SEO_TITLE = "Japanese Festivals Calendar by Season | KONMAIKE";
const SEO_DESCRIPTION =
  "Plan your trip around 47 signature Japanese matsuri and seasonal events—organized across spring, summer, autumn, and winter from Hokkaido to Okinawa.";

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
const SEASON_ORDER = ["spring", "summer", "autumn", "winter"];

export default function KonmaikeFestivalsPage() {
  const groups = SEASON_ORDER.map((season) => ({
    key: season,
    label: SEASON_LABELS[season] || season,
    items: PREFECTURES.filter((p) => p.event.season === season),
  })).filter((g) => g.items.length > 0);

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
          { "@type": "ListItem", position: 3, name: "Festivals", item: PAGE_URL },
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
          <nav className="pref-nav" aria-label="Festivals hub navigation">
            <Link href="/konmaike/">← All 47 Prefectures</Link>
            <Link href="/konmaike/food/">Regional Food</Link>
            <Link href="/konmaike/cafes/">Cafes &amp; Kissaten</Link>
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
            <span aria-current="page">Festivals</span>
          </nav>

          <section className="pref-hero">
            <div className="pref-badges">
              <span className="pref-badge">{KONMAIKE_STATS.events} Matsuri</span>
              <span className="pref-badge pref-badge-soft">4 Seasons</span>
            </div>
            <h1 className="pref-h1">Japanese Festivals Calendar by Season</h1>
            <p className="pref-overview">
              Discover one signature festival from every prefecture in Japan.
              Many matsuri follow weekends, lunar dates, or local schedules—always
              confirm exact yearly dates with official municipal or shrine
              organizers before finalizing travel plans.
            </p>
            <div className="pref-badges" style={{ marginTop: "20px", marginBottom: 0 }}>
              {groups.map((g) => (
                <a
                  key={g.key}
                  href={`#${g.key}`}
                  className="pref-badge pref-badge-soft"
                  style={{ textDecoration: "none" }}
                >
                  {g.label} ({g.items.length})
                </a>
              ))}
            </div>
          </section>

          {groups.map((group) => (
            <section className="pref-section" id={group.key} key={group.key}>
              <h2>
                {group.label} Festivals ({group.items.length})
              </h2>
              <div className="pref-card-grid">
                {group.items.map((p) => (
                  <article className="pref-card" key={p.id}>
                    <span className="pref-card-tag">
                      {p.event.month} · {p.name}
                    </span>
                    <h3>{p.event.title}</h3>
                    <p>{p.event.desc}</p>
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