import type { Metadata } from "next";
import Link from "next/link";
import "../../[prefecture]/prefecture.css";
import { PREFECTURES } from "@/data/konmaike-prefectures";

const SITE_URL = "https://innbuddy-japan.com";
const PAGE_URL = `${SITE_URL}/konmaike/themes/hidden-gems/`;
const SEO_TITLE = "Japan Hidden Gems: 47 Lesser-Known Spots | KONMAIKE";
const SEO_DESCRIPTION =
  "Go beyond the crowds with 47 lesser-known destinations, quiet nature escapes, and historic backstreets across every prefecture in Japan.";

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
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/library/konmaike/photo-02.jpg"],
  },
  robots: { index: true, follow: true },
};

const embed = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

export default function HiddenGemsPage() {
  const items = PREFECTURES.filter((p) => Boolean(p.hiddenGem));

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
          { "@type": "ListItem", position: 3, name: "Hidden Gems", item: PAGE_URL },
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
          <nav className="pref-nav" aria-label="Hidden gems navigation">
            <Link href="/konmaike/">← All 47 Prefectures</Link>
            <Link href="/konmaike/food/">Food</Link>
            <Link href="/konmaike/cafes/">Cafes</Link>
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
            <span aria-current="page">Hidden Gems</span>
          </nav>

          <section className="pref-hero">
            <div className="pref-badges">
              <span className="pref-badge">{items.length} Prefectures</span>
              <span className="pref-badge pref-badge-soft">Hidden Gems</span>
            </div>
            <h1 className="pref-h1">
              Japan Hidden Gems: One Quiet Escape per Prefecture
            </h1>
            <p className="pref-overview">
              Pair Japan&apos;s headline sights with quieter valleys, island
              trails, mossy shrines, and historic towns—one curated hidden gem
              from each of the 47 prefectures.
            </p>
          </section>

          <section className="pref-section">
            <div className="pref-card-grid">
              {items.map((p) => (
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
                  <p>{p.hiddenGem}</p>
                  <p className="pref-note">
                    <Link href={`/konmaike/${p.slug}/`}>
                      Open {p.name} guide →
                    </Link>
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="pref-section pref-crosslink">
            <div>
              <h2>Explore Signature Panoramas Too</h2>
              <p>
                Discover 47 sunrise coasts, twilight nightscapes, snow
                corridors, and mountain viewpoints across every prefecture.
              </p>
            </div>
            <Link href="/konmaike/themes/scenic-views/" className="pref-btn">
              All 47 Scenic Views →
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