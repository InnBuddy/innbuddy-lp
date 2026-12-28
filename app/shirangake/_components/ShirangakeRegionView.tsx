import Link from "next/link";
import "./region.css";
import {
  SHIRANGAKE_REGIONS,
  getDialectDisplayName,
  getDialectsForRegion,
  getPrefecturesForShirangakeRegion,
  getShirangakeRegionBySlug,
  type ShirangakeRegionSlug,
} from "@/data/shirangake-regions";

const SITE_URL = "https://innbuddy-japan.com";
const embed = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

export default function ShirangakeRegionView({
  slug,
}: {
  slug: ShirangakeRegionSlug;
}) {
  const def = getShirangakeRegionBySlug(slug);
  const dialects = getDialectsForRegion(def.regionKey);
  const prefectures = getPrefecturesForShirangakeRegion(slug);
  const otherRegions = SHIRANGAKE_REGIONS.filter((r) => r.slug !== slug);
  const pageUrl = `${SITE_URL}/shirangake/${def.slug}/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: def.title,
        description: def.description,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "SHIRANGAKE",
            item: `${SITE_URL}/shirangake/`,
          },
          { "@type": "ListItem", position: 3, name: def.label, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div className="sr-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: embed(jsonLd) }}
      />

      <header className="sr-header">
        <div className="sr-container sr-header-inner">
          <Link href="/shirangake/" className="sr-brand notranslate" translate="no">
            <span className="sr-brand-dot" aria-hidden="true" />
            <span>SHIRANGAKE</span>
          </Link>
          <nav className="sr-nav" aria-label="Regional dialect navigation">
            <Link href="/shirangake/">← All 9 Regions</Link>
            <Link href="/konmaike/">KONMAIKE Travel Guide</Link>
          </nav>
        </div>
      </header>

      <main className="sr-container">
        <nav className="sr-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shirangake/">SHIRANGAKE</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{def.label}</span>
        </nav>

        <section className="sr-hero">
          <div className="sr-badges">
            <span className="sr-badge">{def.label} Region</span>
            <span className="sr-badge sr-badge-soft">
              {dialects.length}{" "}
              {dialects.length === 1 ? "Dialect Featured" : "Dialects Featured"}
            </span>
          </div>
          <h1 className="sr-h1">{def.h1}</h1>
          <p className="sr-intro">{def.intro}</p>
          {def.coverageNote && (
            <p className="sr-coverage-note">{def.coverageNote}</p>
          )}
          {dialects.length > 1 && (
            <div className="sr-jump-row" aria-label="Jump to dialect">
              {dialects.map((d) => (
                <a key={d.id} href={`#${d.id}`} className="sr-jump-pill">
                  <span
                    className="sr-swatch"
                    style={{ backgroundColor: d.color }}
                    aria-hidden="true"
                  />
                  <span>
                    {getDialectDisplayName(d.id)} ({d.city})
                  </span>
                </a>
              ))}
            </div>
          )}
        </section>

        {dialects.map((d) => {
          const addLex = d.additionalLexicon ?? [];
          const friendList = d.friendPhrases ?? [];
          const workList = d.workPhrases ?? [];
          const hasJaNotes =
            addLex.length > 0 || friendList.length > 0 || workList.length > 0;

          return (
            <section
              key={d.id}
              id={d.id}
              className="sr-dialect-section"
              style={{ borderTopColor: d.color }}
            >
              <p className="sr-dialect-eyebrow">
                {d.city} · {d.vibe}
              </p>
              <h2 className="sr-h2">{getDialectDisplayName(d.id)}</h2>

              <div className="sr-hero-word-card">
                <p className="sr-hero-word">
                  <span>{d.heroWord.word}</span>
                  <span
                    className="sr-hero-ja notranslate"
                    translate="no"
                    lang="ja"
                  >
                    {d.heroWord.japanese}
                  </span>
                </p>
                <p className="sr-hero-en">{d.heroWord.english}</p>
              </div>

              <h3 className="sr-h3">Textbook vs. Local Reality</h3>
              <div className="sr-phrases-grid">
                {d.phrases.map((ph, idx) => (
                  <article className="sr-phrase-card" key={idx}>
                    <span className="sr-phrase-label">Textbook</span>
                    <p className="sr-phrase-textbook">{ph.textbook}</p>
                    <span className="sr-phrase-label">Local Reality</span>
                    <p className="sr-phrase-reality">{ph.reality}</p>
                  </article>
                ))}
              </div>

              <h3 className="sr-h3">Core Local Vocabulary</h3>
              <ul className="sr-lexicon-grid">
                {d.lexicon.map((item, idx) => (
                  <li className="sr-lexicon-item" key={idx}>
                    <span className="sr-lexicon-word">{item.word}</span>
                    <span className="sr-lexicon-meaning">{item.meaning}</span>
                  </li>
                ))}
              </ul>

              {hasJaNotes && (
                <details className="sr-details">
                  <summary>
                    Bonus Vocabulary &amp; Casual / Work Examples (日本語解説)
                  </summary>
                  <div className="sr-details-grid" lang="ja">
                    {addLex.length > 0 && (
                      <div>
                        <h4 className="sr-h3" style={{ marginTop: "4px" }}>
                          Additional Words (補足語彙)
                        </h4>
                        <ul className="sr-ja-list">
                          {addLex.map((item, idx) => (
                            <li key={idx}>
                              <span className="sr-ja-phrase">{item.word}</span>
                              <span className="sr-ja-meaning">
                                {item.meaning}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {friendList.length > 0 && (
                      <div>
                        <h4 className="sr-h3" style={{ marginTop: "4px" }}>
                          With Friends (友だちとの会話)
                        </h4>
                        <ul className="sr-ja-list">
                          {friendList.map((item, idx) => (
                            <li key={idx}>
                              <span className="sr-ja-phrase">{item.phrase}</span>
                              <span className="sr-ja-meaning">
                                {item.meaning}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {workList.length > 0 && (
                      <div>
                        <h4 className="sr-h3" style={{ marginTop: "4px" }}>
                          At Work (仕事での会話)
                        </h4>
                        <ul className="sr-ja-list">
                          {workList.map((item, idx) => (
                            <li key={idx}>
                              <span className="sr-ja-phrase">{item.phrase}</span>
                              <span className="sr-ja-meaning">
                                {item.meaning}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </details>
              )}
            </section>
          );
        })}

        <section className="sr-section" id="travel-guides">
          <h2 className="sr-h2">
            KONMAIKE Travel Guides in {def.label}
          </h2>
          <p className="sr-section-sub">
            Pair regional expressions with practical prefecture travel guides,
            local food, festivals, and access tips.
          </p>
          <div className="sr-link-grid">
            {prefectures.map((p) => (
              <Link
                key={p.id}
                href={`/konmaike/${p.slug}/`}
                className="sr-link-card"
              >
                <span className="sr-link-title">
                  {p.name}
                  <span
                    className="sr-link-ja notranslate"
                    translate="no"
                    lang="ja"
                  >
                    {p.ja}
                  </span>
                </span>
                <span className="sr-link-meta">{p.catchphrase}</span>
              </Link>
            ))}
          </div>
          <div className="sr-cta-row">
            <Link href="/konmaike/" className="sr-btn">
              Explore All 47 Prefectures →
            </Link>
            <Link href="/shirangake/" className="sr-btn sr-btn-ghost">
              Back to SHIRANGAKE Hub
            </Link>
          </div>
        </section>

        <section className="sr-section" id="other-regions">
          <h2 className="sr-h2">Explore Other Dialect Regions</h2>
          <div className="sr-link-grid">
            {otherRegions.map((r) => (
              <Link
                key={r.slug}
                href={`/shirangake/${r.slug}/`}
                className="sr-link-card"
              >
                <span className="sr-link-title">{r.label} Dialect →</span>
                <span className="sr-link-meta">{r.description}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="sr-footer">
        <div className="sr-container sr-footer-inner">
          <span>© 2026 SHIRANGAKE | InnBuddy</span>
          <Link href="/shirangake/">All 9 Regions</Link>
        </div>
      </footer>
    </div>
  );
}
