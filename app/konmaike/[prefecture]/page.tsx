import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "./prefecture.css";
import {
  FOOD_CATEGORY_LABELS,
  PREFECTURES,
  PREFECTURE_BY_SLUG,
  SEASON_LABELS,
  getRelatedPrefectures,
  isPrefectureReadyForIndex,
} from "@/data/konmaike-prefectures";
import { getShirangakeTarget } from "@/data/shirangake-links";

const SITE_URL = "https://innbuddy-japan.com";

export const dynamicParams = false;

const embed = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

function buildTitle(name: string): string {
  return `${name} Travel Guide: Attractions & Food | KONMAIKE`;
}

function buildDescription(name: string, catchphrase: string): string {
  return `Plan your trip to ${name}, Japan. Explore ${catchphrase.toLowerCase()}, plus local dishes, cafes, seasonal festivals, and culture notes.`;
}

export function generateStaticParams() {
  return PREFECTURES.map((p) => ({ prefecture: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ prefecture: string }>;
}): Promise<Metadata> {
  const { prefecture } = await params;
  const pref = PREFECTURE_BY_SLUG.get(prefecture);
  if (!pref) return {};

  const url = `${SITE_URL}/konmaike/${pref.slug}/`;
  const title = buildTitle(pref.name);
  const description = buildDescription(pref.name, pref.catchphrase);
  const ready = isPrefectureReadyForIndex(pref);

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "en_US",
      url,
      siteName: "KONMAIKE | InnBuddy",
      title,
      description,
      images: [
        {
          url: "/library/konmaike/photo-02.jpg",
          alt: `${pref.name} (${pref.ja}) Travel Guide — KONMAIKE`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/library/konmaike/photo-02.jpg"],
    },
    robots: {
      index: ready,
      follow: true,
    },
  };
}

export default async function PrefecturePage({
  params,
}: {
  params: Promise<{ prefecture: string }>;
}) {
  const { prefecture } = await params;
  const pref = PREFECTURE_BY_SLUG.get(prefecture);
  if (!pref) notFound();

  const url = `${SITE_URL}/konmaike/${pref.slug}/`;
  const related = getRelatedPrefectures(pref);
  const dialect = getShirangakeTarget(pref);
  const idx = PREFECTURES.findIndex((p) => p.id === pref.id);
  const prevPref = PREFECTURES[(idx - 1 + PREFECTURES.length) % PREFECTURES.length];
  const nextPref = PREFECTURES[(idx + 1) % PREFECTURES.length];
  const foodLabel = FOOD_CATEGORY_LABELS[pref.foodCat] || pref.foodCat;
  const seasonLabel = SEASON_LABELS[pref.event.season] || pref.event.season;
  const ed = pref.editorial;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: buildTitle(pref.name),
        description: buildDescription(pref.name, pref.catchphrase),
        inLanguage: "en",
      },
      {
        "@type": "TouristDestination",
        name: pref.name,
        alternateName: pref.ja,
        description: ed?.overview ?? pref.catchphrase,
        url,
        containedInPlace: {
          "@type": "Country",
          name: "Japan",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "KONMAIKE",
            item: `${SITE_URL}/konmaike/`,
          },
          { "@type": "ListItem", position: 3, name: pref.name, item: url },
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
          <nav className="pref-nav" aria-label="Prefecture navigation">
            <Link href="/konmaike/">← All 47 Prefectures</Link>
            <Link href="/shirangake/">Japanese Dialects</Link>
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
            <span aria-current="page">{pref.name}</span>
          </nav>

          <section className="pref-hero">
            <div className="pref-badges">
              <span className="pref-badge">{pref.id}</span>
              <span
                className="pref-badge pref-badge-region"
                style={{ background: pref.regionColor }}
              >
                {pref.region}
              </span>
              {foodLabel && (
                <span className="pref-badge pref-badge-soft">{foodLabel}</span>
              )}
            </div>

            <h1 className="pref-h1">
              {pref.name} Travel Guide{" "}
              <span className="pref-h1-ja notranslate" translate="no" lang="ja">
                {pref.ja}
              </span>
            </h1>

            <p className="pref-catchphrase">{pref.catchphrase}</p>

            {ed?.overview ? (
              <p className="pref-overview">{ed.overview}</p>
            ) : (
              <p className="pref-overview">{pref.culture}</p>
            )}

            <dl className="pref-quick-facts">
              <div>
                <dt>Key Cities &amp; Areas</dt>
                <dd>{pref.cities.join(" · ")}</dd>
              </div>
              <div>
                <dt>Best Time / Festival Peak</dt>
                <dd>{ed?.bestSeason ?? `${pref.event.month} (${seasonLabel})`}</dd>
              </div>
              {ed?.accessSummary ? (
                <div>
                  <dt>Access</dt>
                  <dd>{ed.accessSummary}</dd>
                </div>
              ) : (
                <div>
                  <dt>Region</dt>
                  <dd>{pref.region}</dd>
                </div>
              )}
            </dl>
          </section>

          <section className="pref-section" id="attractions">
            <h2>Top Attractions in {pref.name}</h2>
            <div className="pref-card-grid">
              {pref.spots.map((spot) => (
                <article className="pref-card" key={spot}>
                  <span className="pref-card-tag">Must-See</span>
                  <h3>{spot}</h3>
                  {ed?.spotNotes?.[spot] && <p>{ed.spotNotes[spot]}</p>}
                </article>
              ))}
            </div>

            <div className="pref-feature-pair">
              <article className="pref-feature-box">
                <span className="pref-card-tag">Hidden Gem &amp; Nature</span>
                <h3>Quiet Escape</h3>
                <p>{pref.hiddenGem}</p>
              </article>
              <article className="pref-feature-box">
                <span className="pref-card-tag">Scenic Vista</span>
                <h3>Signature View</h3>
                <p>{pref.scenic}</p>
              </article>
            </div>
          </section>

          <section className="pref-section" id="local-food">
            <h2>Local Food &amp; Cafes in {pref.name}</h2>
            <div className="pref-two-col">
              <div className="pref-panel">
                <span className="pref-card-tag">{foodLabel}</span>
                <h3>Regional Specialties</h3>
                <ul className="pref-list">
                  {pref.foods.map((food) => (
                    <li key={food}>
                      <strong>{food}</strong>
                      {ed?.foodNotes?.[food] ? ` — ${ed.foodNotes[food]}` : ""}
                    </li>
                  ))}
                </ul>
                <p className="pref-note">
                  Confirm ingredients and allergens directly with restaurant staff.
                  See full <Link href="/konmaike/#food-section">dietary notes</Link>.
                </p>
              </div>

              <div className="pref-panel">
                <span className="pref-card-tag">Cafes &amp; Kissaten</span>
                <h3>Local Coffee &amp; Tea Rooms</h3>
                <ul className="pref-list">
                  {pref.cafes.map((cafe) => (
                    <li key={cafe}>{cafe}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="pref-section" id="festivals">
            <h2>Festivals &amp; Local Culture</h2>
            <div className="pref-two-col">
              <article className="pref-panel">
                <span className="pref-card-tag">
                  {seasonLabel} · {pref.event.month}
                </span>
                <h3>{pref.event.title}</h3>
                <p>{pref.event.desc}</p>
                <p className="pref-note">
                  Dates can vary yearly; confirm schedules with official organizers.
                </p>
              </article>

              <article className="pref-panel">
                <span className="pref-card-tag">Heritage &amp; Crafts</span>
                <h3>Local Spirit</h3>
                <p>{pref.culture}</p>
                {ed?.travelTips?.length ? (
                  <ul className="pref-list pref-tips-list">
                    {ed.travelTips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </div>
            {ed?.lastVerified && (
              <p className="pref-verified">Last verified: {ed.lastVerified}</p>
            )}
          </section>

          <section className="pref-section pref-crosslink">
            <div>
              <h2>Hear the Local Language</h2>
              <p>
                Discover regional Japanese dialects, local slang, and everyday
                phrases locals actually use before you travel to {pref.name}.
              </p>
            </div>
            <Link href={dialect.href} className="pref-btn">
              Explore {dialect.label} →
            </Link>
          </section>

          <section className="pref-section" id="nearby">
            <h2>More in {pref.region}</h2>
            <div className="pref-related-grid">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/konmaike/${p.slug}/`}
                  className="pref-related-card"
                >
                  <span className="pref-related-code">{p.id}</span>
                  <strong>
                    {p.name}{" "}
                    <span className="pref-related-ja notranslate" translate="no" lang="ja">
                      {p.ja}
                    </span>
                  </strong>
                  <span className="pref-related-desc">{p.catchphrase}</span>
                </Link>
              ))}
            </div>
          </section>

          <nav className="pref-pager" aria-label="Previous and next prefecture">
            <Link href={`/konmaike/${prevPref.slug}/`}>
              ← {prevPref.name} ({prevPref.id})
            </Link>
            <Link href="/konmaike/">All 47 Prefectures</Link>
            <Link href={`/konmaike/${nextPref.slug}/`}>
              {nextPref.name} ({nextPref.id}) →
            </Link>
          </nav>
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