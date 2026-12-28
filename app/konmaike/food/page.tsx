import type { Metadata } from "next";
import Link from "next/link";
import "../[prefecture]/prefecture.css";
import {
  FOOD_CATEGORY_LABELS,
  KONMAIKE_STATS,
  PREFECTURES,
} from "@/data/konmaike-prefectures";

const SITE_URL = "https://innbuddy-japan.com";
const PAGE_URL = `${SITE_URL}/konmaike/food/`;
const SEO_TITLE = "Japan Regional Food Guide: 47 Prefectures | KONMAIKE";
const SEO_DESCRIPTION =
  "Explore regional Japanese cuisine across all 47 prefectures—ramen, seafood, wagyu, street food, and local sweets organized by category and prefecture.";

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
const CATEGORY_ORDER = ["noodles", "seafood", "meat", "street", "sweets"];

export default function KonmaikeFoodPage() {
  const groups = CATEGORY_ORDER.map((cat) => ({
    key: cat,
    label: FOOD_CATEGORY_LABELS[cat] || cat,
    items: PREFECTURES.filter((p) => p.foodCat === cat),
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
          { "@type": "ListItem", position: 3, name: "Regional Food", item: PAGE_URL },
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
          <nav className="pref-nav" aria-label="Food hub navigation">
            <Link href="/konmaike/">← All 47 Prefectures</Link>
            <Link href="/konmaike/cafes/">Cafes &amp; Kissaten</Link>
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
            <span aria-current="page">Regional Food</span>
          </nav>

          <section className="pref-hero">
            <div className="pref-badges">
              <span className="pref-badge">{KONMAIKE_STATS.foods} Dishes</span>
              <span className="pref-badge pref-badge-soft">47 Prefectures</span>
            </div>
            <h1 className="pref-h1">Japan Regional Food Guide</h1>
            <p className="pref-overview">
              Browse signature local dishes from Hokkaido to Okinawa grouped by
              culinary style. Under Japan&apos;s Food Labeling Act, mandatory
              allergen disclosures apply to packaged goods rather than
              restaurant menus—always confirm ingredients and potential
              cross-contact (such as dashi, soy sauce, or shared fryers) with
              staff before ordering.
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
                {group.label} ({group.items.length} Prefectures)
              </h2>
              <div className="pref-card-grid">
                {group.items.map((p) => (
                  <article className="pref-card" key={p.id}>
                    <span className="pref-card-tag">
                      {p.id} · {p.region}
                    </span>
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
                      {p.foods.map((food) => (
                        <li key={food}>{food}</li>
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

          <section className="pref-section pref-crosslink">
            <div>
              <h2>Pair Regional Food with Local Cafes</h2>
              <p>
                Explore {KONMAIKE_STATS.cafes} classic kissaten, coffee
                roasteries, and wagashi tea houses across all 47 prefectures.
              </p>
            </div>
            <Link href="/konmaike/cafes/" className="pref-btn">
              Browse Cafes &amp; Kissaten →
            </Link>
          </section>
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