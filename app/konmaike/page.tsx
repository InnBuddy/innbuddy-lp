import type { Metadata } from "next";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import KonmaikeLegacyLoader from "./KonmaikeLegacyLoader";
import {
  KONMAIKE_STATS,
  PREFECTURES_BY_REGION,
} from "@/data/konmaike-prefectures";

const SITE_URL = "https://innbuddy-japan.com";
const PAGE_URL = `${SITE_URL}/konmaike/`;

const SEO_TITLE = "Japan Travel Guide: 47 Prefectures & Local Food | KONMAIKE";
const SEO_DESCRIPTION =
  "Explore all 47 prefectures of Japan with our complete travel guide. Discover landmarks, local food, cafes and kissaten, festivals, manners, and travel tips.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    absolute: SEO_TITLE,
  },
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    // Phase 5: 翻訳済みHTMLルート（/zh/konmaike/ 等）を公開してから有効化してください
    // languages: {
    //   en: PAGE_URL,
    //   zh: `${SITE_URL}/zh/konmaike/`,
    //   vi: `${SITE_URL}/vi/konmaike/`,
    //   id: `${SITE_URL}/id/konmaike/`,
    //   "x-default": PAGE_URL,
    // },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "KONMAIKE | InnBuddy",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: "/library/konmaike/photo-02.jpg",
        alt: "Dramatic rugged sea cliffs and crashing ocean waves at twilight in Japan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/library/konmaike/photo-02.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// JSON を <script> に埋め込むときに "</script>" で壊れないようエスケープ
const embed = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c");

export default function KonmaikePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${PAGE_URL}#website`,
        name: "KONMAIKE — Japan Travel Guide",
        url: PAGE_URL,
        inLanguage: "en",
        description: SEO_DESCRIPTION,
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
          { "@type": "ListItem", position: 2, name: "KONMAIKE", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <div className="konmaike-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: embed(structuredData) }}
      />
      <KonmaikeLegacyLoader />

      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Konmaike Home">
            <svg
              className="brand-seal"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect width="40" height="40" rx="10" fill="#C84231" />
              <path
                d="M9 13.5H31M11.5 18.5H28.5M14.5 13.5V30.5M25.5 13.5V30.5"
                stroke="#FAF8F4"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle cx="20" cy="10" r="2.2" fill="#F9DF9F" />
            </svg>
            <div className="brand-text">
              <span className="brand-title">Konmaike</span>
              <span className="brand-sub">Japan Prefecture Guide</span>
            </div>
          </a>

          <nav className="main-nav" aria-label="Primary Navigation">
            <a href="#map-section" className="nav-link active">
              Explore Prefectures
            </a>
            <a href="#sightseeing-section" className="nav-link">
              Sightseeing
            </a>
            <a href="#food-section" className="nav-link">
              Local Food
            </a>
            <a href="#events-section" className="nav-link">
              Events
            </a>
            <a href="#manners-section" className="nav-link">
              Japanese Manners
            </a>
            <a href="#help-section" className="nav-link">
              Help / SOS
            </a>
          </nav>

          <div className="header-actions">
            <LanguageSwitcher />
            <button
              type="button"
              className="btn-pill"
              id="open-saved-btn"
              aria-label="View saved trip prefectures"
            >
              <span>★</span>
              <span className="hide-sm">My Trip</span>
              <span className="saved-count-badge" id="saved-count">
                0
              </span>
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              id="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded="false"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        className="mobile-drawer"
        id="mobile-drawer"
        aria-label="Mobile Navigation"
      >
        <a href="#map-section" className="nav-link">
          Explore Prefectures (都道府県から探す)
        </a>
        <a href="#sightseeing-section" className="nav-link">
          Recommended Sightseeing
        </a>
        <a href="#food-section" className="nav-link">
          Recommended Food
        </a>
        <a href="#events-section" className="nav-link">
          Recommended Events
        </a>
        <a href="#manners-section" className="nav-link">
          Japanese Manners &amp; Etiquette
        </a>
        <a href="#help-section" className="nav-link">
          Help &amp; Emergency Contacts (困った時の連絡先)
        </a>
        <a href="#prefecture-index" className="nav-link">
          All 47 Prefectures Index
        </a>
      </div>

      {/* HERO */}
      <main id="top">
        <section className="hero seigaiha-band has-photo-bg">
          <div
            className="photo-bg-slot photo-bg-hero has-photo"
            data-photo-wrap="photo-01"
            aria-hidden="true"
          >
            <img
              className="photo-slot-img"
              data-photo-slot="photo-01"
              data-src="/library/konmaike/photo-01.jpg"
              src="/library/konmaike/photo-01.jpg"
              alt=""
            />
          </div>

          <div className="container hero-grid">
            <div>
              <div className="hero-eyebrow">
                <span>KONMAIKE · JAPAN TRAVEL ATLAS</span>
              </div>
              <h1 className="hero-title">
                Japan Travel Guide: Explore All 47 <em>Prefectures</em>
              </h1>
              <p className="hero-tagline">
                Discover Every Corner of Japan, Prefecture by Prefecture.
              </p>
              <p className="hero-desc">
                Your enduring guide to Japan&apos;s 47 prefectures—from powder
                snow peaks in Hokkaido and ancient temples in Kyoto to bustling
                food stalls in Fukuoka and tropical reefs in Okinawa.
              </p>

              <div className="hero-search-wrap">
                <div className="hero-search-box">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6B7280"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                  <input
                    type="search"
                    id="global-search"
                    className="hero-search-input"
                    placeholder="Search prefectures, cities, ramen, temples, onsen..."
                    aria-label="Search Japan's 47 prefectures"
                  />
                  <button
                    type="button"
                    className="btn-primary"
                    id="hero-jump-map"
                    style={{ padding: "9px 18px" }}
                  >
                    Explore
                  </button>
                </div>
                <div
                  className="search-dropdown"
                  id="search-dropdown"
                  role="listbox"
                  aria-label="Search results"
                ></div>
              </div>

              <div className="hero-cta-row">
                <a href="#map-section" className="btn-primary">
                  Explore 47 Prefectures
                </a>
                <a href="#manners-section" className="btn-secondary">
                  First-Timer Etiquette Guide
                </a>
              </div>

              <div className="hero-quick-chips">
                <span>Popular jumps: </span>
                <button type="button" className="quick-chip" data-open-pref="JP-13">
                  Tokyo 東京
                </button>
                <button type="button" className="quick-chip" data-open-pref="JP-26">
                  Kyoto 京都
                </button>
                <button type="button" className="quick-chip" data-open-pref="JP-27">
                  Osaka 大阪
                </button>
                <button type="button" className="quick-chip" data-open-pref="JP-01">
                  Hokkaido 北海道
                </button>
                <button type="button" className="quick-chip" data-open-pref="JP-34">
                  Hiroshima 広島
                </button>
                <button type="button" className="quick-chip" data-open-pref="JP-47">
                  Okinawa 沖縄
                </button>
              </div>
            </div>

            <div className="hero-art-card">
              <figure
                className="photo-slot hero-photo-slot has-photo"
                data-photo-wrap="photo-02"
              >
                <img
                  className="photo-slot-img"
                  data-photo-slot="photo-02"
                  data-src="/library/konmaike/photo-02.jpg"
                  src="/library/konmaike/photo-02.jpg"
                  alt="Dramatic rugged sea cliffs and crashing ocean waves at twilight in Japan"
                  fetchPriority="high"
                />
                <figcaption
                  className="photo-slot-caption"
                  data-photo-caption="photo-02"
                ></figcaption>
              </figure>

              <div className="hero-stats">
                <div className="stat-box">
                  <div className="stat-num">{KONMAIKE_STATS.prefectures}</div>
                  <div className="stat-lbl">Prefectures</div>
                </div>
                <div className="stat-box">
                  <div className="stat-num">{KONMAIKE_STATS.regions}</div>
                  <div className="stat-lbl">Regions</div>
                </div>
                <div className="stat-box">
                  <div className="stat-num" id="stat-landmarks">
                    {KONMAIKE_STATS.spots}
                  </div>
                  <div className="stat-lbl">Landmarks</div>
                </div>
                <div className="stat-box">
                  <div className="stat-num" id="stat-foods">
                    {KONMAIKE_STATS.foods}
                  </div>
                  <div className="stat-lbl">Local Foods</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: 47 PREFECTURES DIRECTORY & INSPECTOR */}
        <section className="section" id="map-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-eyebrow">
                  01. INTERACTIVE ATLAS (47都道府県から探す)
                </div>
                <h2 className="section-title">Explore Japan by Prefecture</h2>
                <p className="section-subtitle">
                  Filter by region and select any of Japan&apos;s 47 prefectures
                  below to preview key cities, landmarks, soul food, and open its
                  complete travel guide.
                </p>
              </div>
            </div>

            <div
              className="filter-bar"
              id="map-region-filters"
              role="tablist"
              aria-label="Filter prefectures by Japanese region"
            >
              <button type="button" className="filter-btn active" data-region="ALL">
                All 47 Prefectures
              </button>
              <button type="button" className="filter-btn" data-region="Hokkaido/Tohoku">
                <span className="region-dot" style={{ background: "var(--reg-hokkaido)" }}></span>
                Hokkaido / Tohoku (7)
              </button>
              <button type="button" className="filter-btn" data-region="Kanto">
                <span className="region-dot" style={{ background: "var(--reg-kanto)" }}></span>
                Kanto (7)
              </button>
              <button type="button" className="filter-btn" data-region="Chubu/Hokuriku">
                <span className="region-dot" style={{ background: "var(--reg-chubu)" }}></span>
                Chubu / Hokuriku (9)
              </button>
              <button type="button" className="filter-btn" data-region="Kansai">
                <span className="region-dot" style={{ background: "var(--reg-kansai)" }}></span>
                Kansai (7)
              </button>
              <button type="button" className="filter-btn" data-region="Chugoku">
                <span className="region-dot" style={{ background: "var(--reg-chugoku)" }}></span>
                Chugoku (5)
              </button>
              <button type="button" className="filter-btn" data-region="Shikoku">
                <span className="region-dot" style={{ background: "var(--reg-shikoku)" }}></span>
                Shikoku (4)
              </button>
              <button type="button" className="filter-btn" data-region="Kyushu/Okinawa">
                <span className="region-dot" style={{ background: "var(--reg-kyushu)" }}></span>
                Kyushu / Okinawa (8)
              </button>
            </div>

            {/* 1. 先に「All 47 Prefectures Directory (ピル一覧)」を表示 */}
            <div className="directory-box">
              <div className="directory-head">
                <strong
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: "1.05rem",
                    color: "var(--indigo-dark)",
                  }}
                >
                  All 47 Prefectures Directory{" "}
                  <span
                    id="dir-count-label"
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "0.84rem",
                      color: "var(--ink-muted)",
                      fontWeight: 500,
                    }}
                  >
                    (Showing 47)
                  </span>
                </strong>
                <span style={{ fontSize: "0.8rem", color: "var(--ink-muted)" }}>
                  Click any pill to inspect details
                </span>
              </div>
              <div className="directory-grid" id="pref-directory-grid"></div>
            </div>

            {/* 2. その下に「選択中の都道府県詳細カード」を表示 */}
            <div
              className="map-workbench"
              style={{ display: "block", marginTop: "20px" }}
            >
              <aside
                className="inspector-card"
                id="pref-inspector"
                aria-live="polite"
              ></aside>
            </div>
          </div>
        </section>

        {/* SCENIC GALLERY STRIP (PHOTOS 03-05) */}
        <div className="scenic-strip-band" aria-label="Scenic Japan Photo Gallery">
          <div className="container">
            <div className="scenic-strip-head">
              <h3>Scenic Japan Highlights</h3>
              <span>Regional scenery across Japan</span>
            </div>
            <div className="scenic-triptych-grid">
              <figure
                className="photo-slot scenic-triptych-slot has-photo"
                data-photo-wrap="photo-03"
              >
                <img
                  className="photo-slot-img"
                  data-photo-slot="photo-03"
                  data-src="/library/konmaike/photo-03.jpg"
                  src="/library/konmaike/photo-03.jpg"
                  alt="Suspension bridge over a clear river framed by snow-capped mountains in Japan"
                  loading="lazy"
                />
                <figcaption
                  className="photo-slot-caption"
                  data-photo-caption="photo-03"
                ></figcaption>
              </figure>
              <figure
                className="photo-slot scenic-triptych-slot has-photo"
                data-photo-wrap="photo-04"
              >
                <img
                  className="photo-slot-img"
                  data-photo-slot="photo-04"
                  data-src="/library/konmaike/photo-04.jpg"
                  src="/library/konmaike/photo-04.jpg"
                  alt="Long low bridge spanning a calm river surrounded by forested hills in Japan"
                  loading="lazy"
                />
                <figcaption
                  className="photo-slot-caption"
                  data-photo-caption="photo-04"
                ></figcaption>
              </figure>
              <figure
                className="photo-slot scenic-triptych-slot has-photo"
                data-photo-wrap="photo-05"
              >
                <img
                  className="photo-slot-img"
                  data-photo-slot="photo-05"
                  data-src="/library/konmaike/photo-05.jpg"
                  src="/library/konmaike/photo-05.jpg"
                  alt="Calm turquoise cove with pine-topped rocky islets along the coast of Japan at dusk"
                  loading="lazy"
                />
                <figcaption
                  className="photo-slot-caption"
                  data-photo-caption="photo-05"
                ></figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* SECTION 2: RECOMMENDED SIGHTSEEING */}
        <section className="section section-alt" id="sightseeing-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-eyebrow">
                  02. RECOMMENDED DESTINATIONS (お勧め観光地)
                </div>
                <h2 className="section-title">Recommended Sightseeing Spots</h2>
                <p className="section-subtitle">
                  From iconic UNESCO shrines and samurai castles to hidden
                  mountain ravines and panoramic night views across Japan.
                </p>
              </div>
            </div>

            <div className="filter-bar" id="sight-type-filters">
              <button type="button" className="filter-btn active" data-sight-mode="all">
                All Featured
              </button>
              <button type="button" className="filter-btn" data-sight-mode="full">
                All 47 Prefecture Guides
              </button>
              <button type="button" className="filter-btn" data-sight-mode="hidden">
                Hidden Gems &amp; Nature
              </button>
              <button type="button" className="filter-btn" data-sight-mode="scenic">
                Sunrise / Sunset / Night Views
              </button>
            </div>

            <div className="filter-bar" id="sight-region-filters">
              <button type="button" className="filter-btn active" data-sight-region="ALL">
                All Regions
              </button>
              <button type="button" className="filter-btn" data-sight-region="Hokkaido/Tohoku">
                Hokkaido/Tohoku
              </button>
              <button type="button" className="filter-btn" data-sight-region="Kanto">
                Kanto
              </button>
              <button type="button" className="filter-btn" data-sight-region="Chubu/Hokuriku">
                Chubu/Hokuriku
              </button>
              <button type="button" className="filter-btn" data-sight-region="Kansai">
                Kansai
              </button>
              <button type="button" className="filter-btn" data-sight-region="Chugoku">
                Chugoku
              </button>
              <button type="button" className="filter-btn" data-sight-region="Shikoku">
                Shikoku
              </button>
              <button type="button" className="filter-btn" data-sight-region="Kyushu/Okinawa">
                Kyushu/Okinawa
              </button>
            </div>

            <div className="cards-grid" id="sightseeing-grid"></div>
            <div className="load-more-wrap" id="sightseeing-more-wrap">
              <button type="button" className="btn-secondary" id="sightseeing-toggle-all">
                Show All 47 Prefectures
              </button>
            </div>

            {/* Phase 4 完了後にコメント解除してテーマハブへの導線を表示 */}
                        <div className="hero-cta-row" style={{ marginTop: "24px", justifyContent: "center" }}>
              <Link href="/konmaike/themes/hidden-gems/" className="btn-secondary">
                All 47 Hidden Gems →
              </Link>
              <Link href="/konmaike/themes/scenic-views/" className="btn-secondary">
                All 47 Scenic Views →
              </Link>
            </div>

            <figure
              className="photo-slot scenic-panorama-slot has-photo"
              data-photo-wrap="photo-06"
            >
              <img
                className="photo-slot-img"
                data-photo-slot="photo-06"
                data-src="/library/konmaike/photo-06.jpg"
                src="/library/konmaike/photo-06.jpg"
                alt="Rolling coastal sand dunes overlooking the sea at sunset in Japan"
                loading="lazy"
              />
              <figcaption
                className="photo-slot-caption"
                data-photo-caption="photo-06"
              ></figcaption>
            </figure>
          </div>
        </section>

        {/* SECTION 3: RECOMMENDED FOOD */}
        <section className="section" id="food-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-eyebrow">
                  03. REGIONAL SOUL CUISINE (お勧めフード)
                </div>
                <h2 className="section-title">
                  Recommended Local Food, Cafes &amp; Tea Houses
                </h2>
                <p className="section-subtitle">
                  Explore regional dishes from Hokkaido to Okinawa—with
                  practical ingredient context—plus {KONMAIKE_STATS.cafes} local
                  kissaten, coffee roasteries, tea rooms, and classic cafes
                  across all 47 prefectures.
                </p>
              </div>
            </div>

            <div className="filter-bar" id="food-cat-filters">
              <button type="button" className="filter-btn active" data-food-cat="all">
                All Local Food
              </button>
              <button type="button" className="filter-btn" data-food-cat="noodles">
                Ramen &amp; Noodles
              </button>
              <button type="button" className="filter-btn" data-food-cat="seafood">
                Seafood &amp; Sushi
              </button>
              <button type="button" className="filter-btn" data-food-cat="meat">
                Wagyu, Pork &amp; Grill
              </button>
              <button type="button" className="filter-btn" data-food-cat="street">
                Street Food &amp; Savory
              </button>
              <button type="button" className="filter-btn" data-food-cat="sweets">
                Sweets, Tea &amp; Drinks
              </button>
              <button
                type="button"
                className="filter-btn"
                data-food-cat="cafes"
                id="cafes-filter-btn"
              >
                Cafes, Kissaten &amp; Tea Houses ({KONMAIKE_STATS.cafes})
              </button>
            </div>

            <div className="advisory-strip" id="food-safety-banner">
              <strong>Dietary &amp; Ingredient Note:</strong> Tags highlight
              prominent dish ingredients for quick browsing—they are{" "}
              <strong>not a complete allergen list</strong> and cannot verify
              safety for severe allergies. Under Japan&apos;s Food Labeling Act,
              mandatory allergen disclosure (including wheat, buckwheat, dairy,
              egg, peanut, shrimp, crab, walnut, and cashew added in 2026)
              applies to packaged foods rather than restaurant menus, where
              kelp-bonito <em>dashi</em>, soy sauce (wheat), and shared
              fryers/utensils pose cross-contact risks. Always confirm
              ingredients directly with restaurant staff. Japan&apos;s Ministry
              of Health advises avoiding raw poultry (<em>torisashi</em>) due to{" "}
              <em>Campylobacter</em> risk; legal drinking age is{" "}
              <strong>20+</strong>.
            </div>

            <div className="cards-grid" id="food-grid"></div>
            <div id="cafe-panel-wrap" style={{ display: "none" }}>
              <div className="cafe-note-banner">
                <strong>
                  Local Cafes, Kissaten &amp; Tea Houses ({KONMAIKE_STATS.cafes}{" "}
                  Venues):
                </strong>{" "}
                A mix of classic Showa <em>kissaten</em>, neighborhood coffee
                roasteries, traditional wagashi tea salons, and cafe-restaurants
                across all 47 prefectures. Founding dates appear only where
                confirmed; check local hours and any posted photography
                guidelines upon arrival.
              </div>
              <div className="cafe-grid" id="cafe-grid"></div>
            </div>

            <div className="load-more-wrap" id="food-more-wrap">
              <button type="button" className="btn-secondary" id="food-toggle-all">
                Show All 47 Prefectures
              </button>
            </div>

            {/* Phase 3 完了後にコメント解除して独立ハブページへ接続 */}
                        <div className="hero-cta-row" style={{ marginTop: "24px", justifyContent: "center" }}>
              <Link href="/konmaike/food/" className="btn-secondary">
                Full Regional Food Index ({KONMAIKE_STATS.foods}) →
              </Link>
              <Link href="/konmaike/cafes/" className="btn-secondary">
                Full Cafes &amp; Kissaten Index ({KONMAIKE_STATS.cafes}) →
              </Link>
            </div>

            <div className="scenic-pair-grid">
              <figure
                className="photo-slot scenic-pair-slot has-photo"
                data-photo-wrap="photo-07"
              >
                <img
                  className="photo-slot-img"
                  data-photo-slot="photo-07"
                  data-src="/library/konmaike/photo-07.jpg"
                  src="/library/konmaike/photo-07.jpg"
                  alt="Illuminated multi-story traditional wooden inn nestled among trees at dusk in Japan"
                  loading="lazy"
                />
                <figcaption
                  className="photo-slot-caption"
                  data-photo-caption="photo-07"
                ></figcaption>
              </figure>
              <figure
                className="photo-slot scenic-pair-slot has-photo"
                data-photo-wrap="photo-08"
              >
                <img
                  className="photo-slot-img"
                  data-photo-slot="photo-08"
                  data-src="/library/konmaike/photo-08.jpg"
                  src="/library/konmaike/photo-08.jpg"
                  alt="Vermilion three-story pagoda overlooking a tall waterfall in misty mountains in Japan"
                  loading="lazy"
                />
                <figcaption
                  className="photo-slot-caption"
                  data-photo-caption="photo-08"
                ></figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* SECTION 4: RECOMMENDED EVENTS */}
        <section className="section section-alt has-photo-bg" id="events-section">
          <div
            className="photo-bg-slot photo-bg-events has-photo"
            data-photo-wrap="photo-09"
            aria-hidden="true"
          >
            <img
              className="photo-slot-img"
              data-photo-slot="photo-09"
              data-src="/library/konmaike/photo-09.jpg"
              src="/library/konmaike/photo-09.jpg"
              alt=""
              loading="lazy"
            />
          </div>

          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-eyebrow">
                  04. SEASONAL MATSURI CALENDAR (おすすめイベント)
                </div>
                <h2 className="section-title">
                  Recommended Festivals &amp; Events
                </h2>
                <p className="section-subtitle">
                  Plan your journey around Japan&apos;s unforgettable seasonal
                  matsuri—giant glowing Nebuta floats, winter snow sculptures,
                  ancient fire rituals, and summer parades.
                </p>
              </div>
            </div>

            <div className="section-disclaimer">
              <strong>Seasonal Timing:</strong> Many matsuri follow weekends,
              lunar dates, or local trial schedules; always confirm exact
              yearly dates with municipal or shrine organizers before travel.
            </div>

            <div className="filter-bar" id="event-season-filters">
              <button type="button" className="filter-btn active" data-season="all">
                All Seasons
              </button>
              <button type="button" className="filter-btn" data-season="spring">
                Spring (Mar–May)
              </button>
              <button type="button" className="filter-btn" data-season="summer">
                Summer (Jun–Aug)
              </button>
              <button type="button" className="filter-btn" data-season="autumn">
                Autumn (Sep–Nov)
              </button>
              <button type="button" className="filter-btn" data-season="winter">
                Winter (Dec–Feb)
              </button>
            </div>

            <div className="cards-grid" id="events-grid"></div>
            <div className="load-more-wrap" id="events-more-wrap">
              <button type="button" className="btn-secondary" id="events-toggle-all">
                Show All Festivals
              </button>
            </div>

            {/* Phase 3 完了後にコメント解除して独立ハブページへ接続 */}
                        <div className="hero-cta-row" style={{ marginTop: "20px", justifyContent: "center" }}>
              <Link href="/konmaike/festivals/" className="btn-secondary">
                Full Seasonal Festivals Calendar ({KONMAIKE_STATS.events}) →
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 5: JAPANESE MANNERS & ETIQUETTE */}
        <section className="section" id="manners-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-eyebrow">
                  05. TRAVEL WITH RESPECT (日本のマナー紹介)
                </div>
                <h2 className="section-title">
                  Japanese Manners &amp; Etiquette Guide
                </h2>
                <p className="section-subtitle">
                  Simple, thoughtful customs make traveling across Japan smooth
                  and deeply rewarding. Locals genuinely appreciate visitors who
                  make a small effort.
                </p>
              </div>
            </div>

            <div className="manners-grid manners-grid-9">
              <article className="manner-card">
                <div className="manner-icon-wrap">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M3 6h18M5 9h14M7 6v14M17 6v14M12 6v3" />
                  </svg>
                </div>
                <h3 className="manner-title">Shrines &amp; Temples</h3>
                <p className="manner-desc">
                  At Shinto shrines, bow lightly before walking under the torii
                  gate and walk along the side—not the center of the path.
                </p>
                <div className="manner-tips">
                  <div className="tip-do">
                    <strong>Do:</strong> Rinse hands &amp; mouth via cupped palm
                    at the <em>temizuya</em> basin; bow twice, clap twice, bow
                    once at most shrines (note exceptions like Izumo Taisha
                    &amp; Usa Jingu use <strong>4 claps</strong>—follow posted
                    boards).
                  </div>
                  <div className="tip-avoid">
                    <strong>Avoid:</strong> Putting your mouth directly on the
                    wooden ladle, or clapping at quiet Buddhist temples.
                  </div>
                </div>
              </article>

              <article className="manner-card">
                <div className="manner-icon-wrap">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M8 10c0-2 2-3 2-5M12 10c0-2 2-3 2-5M16 10c0-2 2-3 2-5M3 16c2.5-1.5 5 1.5 7.5 0s5 1.5 7.5 0 3 0 3 0M4 20h16" />
                  </svg>
                </div>
                <h3 className="manner-title">Onsen &amp; Hot Springs</h3>
                <p className="manner-desc">
                  Japanese hot springs are shared spaces for soaking, not
                  washing. Cleanliness before entering the bath is essential.
                </p>
                <div className="manner-tips">
                  <div className="tip-do">
                    <strong>Do:</strong> Wash &amp; rinse thoroughly at the
                    seated shower stations before stepping into the hot water.
                  </div>
                  <div className="tip-avoid">
                    <strong>Avoid:</strong> Wearing swimsuits, dipping your
                    small modesty towel into the bath, or splashing. Check
                    tattoo policies in advance.
                  </div>
                </div>
              </article>

              <article className="manner-card">
                <div className="manner-icon-wrap">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M4 20L19 4M9 21L21 8M4 13c0 4 3 7 8 7s8-3 8-7H4z" />
                  </svg>
                </div>
                <h3 className="manner-title">Dining, Tipping &amp; Chopsticks</h3>
                <p className="manner-desc">
                  Tipping is not customary in Japan; service charges are
                  generally included. In rare cases like private guides, a
                  discreet gratuity may be accepted, though never obligatory.
                </p>
                <div className="manner-tips">
                  <div className="tip-do">
                    <strong>Do:</strong> Say <em>Itadakimasu</em> before eating,
                    slurp noodles naturally, and rest chopsticks on the holder.
                  </div>
                  <div className="tip-avoid">
                    <strong>Avoid:</strong> Never stick chopsticks upright in a
                    bowl of rice or pass food directly chopstick-to-chopstick.
                  </div>
                </div>
              </article>

              <article className="manner-card">
                <div className="manner-icon-wrap">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="3" width="14" height="15" rx="3" />
                    <path d="M5 11h14M8 21l2-3M16 21l-2-3" />
                    <circle cx="9" cy="14.5" r="1" />
                    <circle cx="15" cy="14.5" r="1" />
                  </svg>
                </div>
                <h3 className="manner-title">Trains &amp; Public Transit</h3>
                <p className="manner-desc">
                  Japanese trains run with remarkable punctuality and calm
                  silence. Keep shared carriages peaceful for commuters.
                </p>
                <div className="manner-tips">
                  <div className="tip-do">
                    <strong>Do:</strong> Switch phones to silent mode, wear
                    backpacks in front when crowded, and queue at platform floor
                    markers.
                  </div>
                  <div className="tip-avoid">
                    <strong>Avoid:</strong> Taking phone calls on trains,
                    playing audio without headphones, or eating on regular
                    commuter lines.
                  </div>
                </div>
              </article>

              <article className="manner-card">
                <div className="manner-icon-wrap">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M3 16c0-2 2-3 5-3h3l3-5 4 2c1.5 1 3 3 3 6v2H3v-2z" />
                  </svg>
                </div>
                <h3 className="manner-title">Shoes, Tatami &amp; Slippers</h3>
                <p className="manner-desc">
                  Homes, ryokan inns, original castle keeps, certain temple
                  halls, and tatami dining rooms separate outdoor shoes from
                  clean indoor floors.
                </p>
                <div className="manner-tips">
                  <div className="tip-do">
                    <strong>Do:</strong> Remove shoes at the <em>genkan</em>{" "}
                    entryway, point toes toward the door, and wear provided
                    slippers indoors.
                  </div>
                  <div className="tip-avoid">
                    <strong>Avoid:</strong> Wearing indoor slippers onto woven{" "}
                    <em>tatami</em> mats, or wearing dedicated bathroom slippers
                    back into rooms!
                  </div>
                </div>
              </article>

              <article className="manner-card">
                <div className="manner-icon-wrap">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                  </svg>
                </div>
                <h3 className="manner-title">Trash, Streets &amp; Cash</h3>
                <p className="manner-desc">
                  Street trash bins are rare outside transit stations,
                  convenience stores, and festival booths, helping neighborhoods
                  stay clean.
                </p>
                <div className="manner-tips">
                  <div className="tip-do">
                    <strong>Do:</strong> Keep a small bag handy for wrappers
                    until you reach a bin or hotel, finish snacks near the
                    vendor, and carry yen cash in rural areas.
                  </div>
                  <div className="tip-avoid">
                    <strong>Avoid:</strong> Walking while eating (
                    <em>tabearuki</em>) on crowded shopping streets or smoking
                    outside designated zones.
                  </div>
                </div>
              </article>

              <article className="manner-card">
                <div className="manner-icon-wrap">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M4 18h5l8-10h3M4 14h3l8-10h5" />
                    <circle cx="15" cy="18" r="2" />
                  </svg>
                </div>
                <h3 className="manner-title">Queues &amp; Escalators</h3>
                <p className="manner-desc">
                  Orderly lines are respected everywhere—at train doors, ramen
                  counters, and bus stops. On escalators, safety comes first.
                </p>
                <div className="manner-tips">
                  <div className="tip-do">
                    <strong>Do:</strong> Stand still and hold the handrail.
                    Official safety guidance encourages standing on both sides
                    rather than walking.
                  </div>
                  <div className="tip-avoid">
                    <strong>Avoid:</strong> Walking or rushing up moving
                    escalators, cutting queues, or ignoring station staff signs.
                  </div>
                </div>
              </article>

              <article className="manner-card">
                <div className="manner-icon-wrap">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h3l2-2h6l2 2h3v12H4V7z" />
                    <circle cx="12" cy="13" r="3.5" />
                  </svg>
                </div>
                <h3 className="manner-title">Photography &amp; Privacy</h3>
                <p className="manner-desc">
                  Privacy is deeply valued in Japan. Respect sacred spaces,
                  museum restrictions, and historic residential neighborhoods.
                </p>
                <div className="manner-tips">
                  <div className="tip-do">
                    <strong>Do:</strong> Ask permission before photographing
                    people, and look for camera-crossed signs inside temple
                    halls.
                  </div>
                  <div className="tip-avoid">
                    <strong>Avoid:</strong> Chasing or blocking Geiko/Maiko in
                    Kyoto&apos;s Gion, or entering marked private alleys for
                    photos.
                  </div>
                </div>
              </article>

              <article className="manner-card">
                <div className="manner-icon-wrap">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
                    <path d="M12 8v4m0 4h.01" />
                  </svg>
                </div>
                <h3 className="manner-title">
                  Allergens, Packing &amp; Quarantine
                </h3>
                <p className="manner-desc">
                  Menu items frequently use soy sauce (wheat), fish{" "}
                  <em>dashi</em>, or shared cooking tools, while culinary
                  souvenirs follow air-safety and border quarantine rules.
                </p>
                <div className="manner-tips">
                  <div className="tip-do">
                    <strong>Do:</strong> Confirm severe allergies directly with
                    kitchen staff; pack knives &amp; &gt; 100ml liquids in
                    checked bags; check MAFF export certificates &amp;
                    home-country rules before taking meat products abroad.
                  </div>
                  <div className="tip-avoid">
                    <strong>Avoid:</strong> Assuming unbadged dishes are
                    allergen-free, eating raw poultry (<em>torisashi</em>—MHLW
                    advises avoiding raw chicken due to <em>Campylobacter</em>),
                    or packing blades in cabin luggage.
                  </div>
                </div>
              </article>
            </div>

            <div className="phrases-bar">
              <div className="phrases-head">
                <h3>Five Everyday Phrases That Go a Long Way</h3>
                <span>
                  Polite Japanese expressions any traveler can use effortlessly
                </span>
              </div>
              <div className="phrases-grid">
                <div className="phrase-box">
                  <div className="phrase-romaji">Sumimasen</div>
                  <div className="phrase-ja">すみません</div>
                  <div className="phrase-en">
                    Excuse me / Sorry — perfect for getting attention politely.
                  </div>
                </div>
                <div className="phrase-box">
                  <div className="phrase-romaji">Arigato gozaimasu</div>
                  <div className="phrase-ja">ありがとうございます</div>
                  <div className="phrase-en">
                    Thank you very much — pairs naturally with a slight nod.
                  </div>
                </div>
                <div className="phrase-box">
                  <div className="phrase-romaji">Onegaishimasu</div>
                  <div className="phrase-ja">お願いします</div>
                  <div className="phrase-en">
                    Please — ideal when ordering food or handing over payment.
                  </div>
                </div>
                <div className="phrase-box">
                  <div className="phrase-romaji">Itadakimasu</div>
                  <div className="phrase-ja">いただきます</div>
                  <div className="phrase-en">
                    Thank you for this meal — spoken gently before eating.
                  </div>
                </div>
                <div className="phrase-box">
                  <div className="phrase-romaji">Gochisousama</div>
                  <div className="phrase-ja">ごちそうさまでした</div>
                  <div className="phrase-en">
                    Thank you for the delicious meal — say as you leave a
                    restaurant.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: HELP & EMERGENCY CONTACTS */}
        <section className="section section-alt" id="help-section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-eyebrow">
                  06. HELP &amp; EMERGENCY CONTACTS (困った時の連絡先)
                </div>
                <h2 className="section-title">
                  Emergency Contacts &amp; Key Travel Rules
                </h2>
                <p className="section-subtitle">
                  Save these essential numbers and quick rules before you go—for
                  medical emergencies, disasters, trains, and airport customs.
                </p>
              </div>
            </div>

            <div className="help-grid">
              <article className="help-card help-card-emergency">
                <div className="help-card-header">
                  <div className="help-icon">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <h3 className="help-card-title">Emergency &amp; 24/7 Support</h3>
                </div>
                <div className="sos-numbers">
                  <a href="tel:110" className="sos-box">
                    <span className="sos-label">Police (警察)</span>
                    <span className="sos-tel notranslate" translate="no">
                      110
                    </span>
                  </a>
                  <a href="tel:119" className="sos-box">
                    <span className="sos-label">Fire / Ambulance (救急)</span>
                    <span className="sos-tel notranslate" translate="no">
                      119
                    </span>
                  </a>
                  <a href="tel:05038162787" className="sos-box hotline">
                    <span className="sos-label">JNTO 24/7 Multilingual</span>
                    <span className="sos-tel notranslate" translate="no">
                      050-3816-2787
                    </span>
                  </a>
                </div>
                <p className="help-note">
                  <strong>Disaster Alerts:</strong> Download the free
                  15-language <strong>Safety tips</strong> app for real-time
                  earthquake, tsunami, volcano, and typhoon warnings.
                </p>
              </article>

              <article className="help-card">
                <div className="help-card-header">
                  <div className="help-icon">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <rect x="5" y="3" width="14" height="15" rx="3" />
                      <path d="M5 11h14M8 21l2-3M16 21l-2-3" />
                    </svg>
                  </div>
                  <h3 className="help-card-title">Trains &amp; IC Cards</h3>
                </div>
                <ul className="help-list">
                  <li>
                    <strong>Major Cities:</strong> Tap{" "}
                    <strong>Suica, PASMO, or ICOCA</strong> across
                    participating urban rail and bus networks.
                  </li>
                  <li>
                    <strong>Zone Limit:</strong> You cannot use an IC card for a
                    single trip that crosses between separate IC regions.
                  </li>
                  <li>
                    <strong>Rural Areas:</strong> Keep <strong>yen cash</strong>{" "}
                    handy—many local buses and countryside trains are cash-only.
                  </li>
                </ul>
              </article>

              <article className="help-card">
                <div className="help-card-header">
                  <div className="help-icon">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                      <line x1="7" y1="7" x2="7.01" y2="7" />
                    </svg>
                  </div>
                  <h3 className="help-card-title">
                    Tax-Free Shopping (Rules Effective Nov 2026)
                  </h3>
                </div>
                <ul className="help-list">
                  <li>
                    <strong>Pay Tax-Included First:</strong> Spend{" "}
                    <strong>¥5,000+</strong> (before tax) per store/day.
                    Special sealed bags are no longer required.
                  </li>
                  <li>
                    <strong>Scan Before Check-In:</strong> Confirm items at
                    airport customs (kiosk or Visit Japan Web){" "}
                    <strong>before checking bags</strong> within 90 days.
                  </li>
                  <li>
                    <strong>Receive Refund Later:</strong> Customs inspection is
                    selective; confirmed tax refunds are remitted afterward.
                  </li>
                </ul>
                <p className="help-note">Last verified: Nov 2026</p>
              </article>

              <article className="help-card">
                <div className="help-card-header">
                  <div className="help-icon">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1.3.5 1.7L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                    </svg>
                  </div>
                  <h3 className="help-card-title">
                    Airport Baggage &amp; Souvenirs
                  </h3>
                </div>
                <ul className="help-list">
                  <li>
                    <strong>Knives &amp; Blades:</strong> Must go in{" "}
                    <strong>checked luggage only</strong> (carrying blades
                    onboard carries up to a ¥500,000 fine).
                  </li>
                  <li>
                    <strong>Meat Souvenirs:</strong> Pork buns and retort meat
                    curries may require MAFF export certificates and are
                    strictly banned at many destination borders.
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 7: ACCESSIBLE 47-PREFECTURE DIRECTORY */}
        <section className="section" id="prefecture-index">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-eyebrow">
                  07. COMPLETE REGIONAL DIRECTORY (47都道府県一覧)
                </div>
                <h2 className="section-title">
                  All 47 Prefectures Quick Reference
                </h2>
                <p className="section-subtitle">
                  A crawlable directory across Japan&apos;s seven regions
                  linking directly to each prefecture&apos;s standalone travel
                  guide page.
                </p>
              </div>
            </div>

            <div className="pref-index-grid">
              {PREFECTURES_BY_REGION.map((group, idx) => (
                <details
                  className="region-details"
                  key={group.region}
                  open={idx === 0}
                >
                  <summary>
                    {group.label} ({group.items.length} Prefectures)
                    <span className="region-summary-meta">
                      Browse {group.items.length} prefectures
                    </span>
                  </summary>
                  <div className="region-pref-list">
                    {group.items.map((p) => (
                      <div
                        className="index-pref-row"
                        id={`pref-${p.id.toLowerCase()}`}
                        key={p.id}
                      >
                        <span>
                          <strong>
                            {p.name} ({p.ja})
                          </strong>{" "}
                          — {p.catchphrase}
                        </span>
                        <Link
                          className="index-open-btn"
                          href={`/konmaike/${p.slug}/`}
                        >
                          Open Guide
                        </Link>
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer has-photo-bg">
        <div
          className="photo-bg-slot photo-bg-footer has-photo"
          data-photo-wrap="photo-10"
          aria-hidden="true"
        >
          <img
            className="photo-slot-img"
            data-photo-slot="photo-10"
            data-src="/library/konmaike/photo-10.jpg"
            src="/library/konmaike/photo-10.jpg"
            alt=""
            loading="lazy"
          />
        </div>

        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">Konmaike</div>
              <p className="footer-text">
                An editorial English travel atlas designed for international
                visitors exploring all 47 prefectures of Japan—from northern
                snow country to tropical Okinawa.
              </p>
              <span style={{ fontSize: "0.78rem", color: "#90A8C0" }}>
                Japan Prefecture Travel &amp; Culture Guide
              </span>
            </div>

            <div>
              <h4 className="footer-heading">Explore Sections</h4>
              <ul className="footer-links">
                <li><a href="#map-section">Explore 47 Prefectures</a></li>
                <li><a href="#sightseeing-section">Recommended Sightseeing</a></li>
                <li><a href="#food-section">Recommended Food &amp; Cafes</a></li>
                <li><a href="#events-section">Recommended Events</a></li>
                <li><a href="#manners-section">Japanese Manners Guide</a></li>
                <li><a href="#help-section">Help &amp; Emergency Contacts</a></li>
                <li><a href="#prefecture-index">All 47 Prefectures Index</a></li>
                <li><Link href="/konmaike/food/">Regional Food Hub</Link></li>
                <li><Link href="/konmaike/cafes/">Cafes &amp; Kissaten Hub</Link></li>
                <li><Link href="/konmaike/festivals/">Seasonal Festivals Hub</Link></li>
                <li><Link href="/konmaike/themes/hidden-gems/">Japan Hidden Gems</Link></li>
                <li><Link href="/konmaike/themes/scenic-views/">Scenic Views of Japan</Link></li>
              </ul>

              <h4 className="footer-heading" style={{ marginTop: "20px" }}>
                InnBuddy
              </h4>
              <ul className="footer-links">
                <li><a href="/">InnBuddy Home</a></li>
                <li>
                  <a href="/shirangake/">
                    SHIRANGAKE — Japanese Dialects &amp; Local Slang
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Browse by Region</h4>
              <ul className="footer-links">
                <li>
                  <button type="button" data-footer-region="Hokkaido/Tohoku">
                    Hokkaido / Tohoku (7)
                  </button>
                </li>
                <li>
                  <button type="button" data-footer-region="Kanto">
                    Kanto (7)
                  </button>
                </li>
                <li>
                  <button type="button" data-footer-region="Chubu/Hokuriku">
                    Chubu / Hokuriku (9)
                  </button>
                </li>
                <li>
                  <button type="button" data-footer-region="Kansai">
                    Kansai (7)
                  </button>
                </li>
                <li>
                  <button type="button" data-footer-region="Chugoku">
                    Chugoku (5)
                  </button>
                </li>
                <li>
                  <button type="button" data-footer-region="Shikoku">
                    Shikoku (4)
                  </button>
                </li>
                <li>
                  <button type="button" data-footer-region="Kyushu/Okinawa">
                    Kyushu / Okinawa (8)
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Need Help in Japan?</h4>
              <ul className="essentials-list">
                <li>
                  <strong>Police:</strong>{" "}
                  <span className="notranslate" translate="no">110</span>{" "}
                  <strong>Ambulance / Fire:</strong>{" "}
                  <span className="notranslate" translate="no">119</span>
                </li>
                <li>
                  <strong>JNTO 24/7 Hotline:</strong>{" "}
                  <span className="notranslate" translate="no">050-3816-2787</span>
                </li>
                <li>
                  <a
                    href="#help-section"
                    style={{ color: "#F2C97D", textDecoration: "underline" }}
                  >
                    View Emergency Contacts, Tax-Free &amp; Baggage Rules
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © 2026 Konmaike — Japan 47 Prefectures Travel Atlas (Major
              Advisories &amp; Highlighted Claims Verified Nov 2026)
            </span>
          </div>
        </div>
      </footer>

      {/* FULL PREFECTURE MODAL */}
      <div
        className="modal-backdrop"
        id="pref-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-pref-title"
      >
        <div className="modal-dialog">
          <div className="modal-header">
            <div>
              <div className="pref-badges" id="modal-badges"></div>
              <h2 className="inspector-name-en" id="modal-pref-title">
                Tokyo <span className="inspector-name-ja">東京都</span>
              </h2>
              <p
                id="modal-catchphrase"
                style={{
                  margin: "6px 0 0",
                  fontSize: "0.92rem",
                  color: "var(--ink-muted)",
                }}
              ></p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                type="button"
                className="btn-bookmark"
                id="modal-bookmark-btn"
              >
                ☆ Save
              </button>
              <button
                type="button"
                className="modal-close"
                id="modal-close-btn"
                aria-label="Close prefecture guide"
              >
                ×
              </button>
            </div>
          </div>

          <div className="modal-tabs" role="tablist" id="modal-tabs">
            <button type="button" className="modal-tab active" data-mtab="overview">
              Overview &amp; Spots
            </button>
            <button type="button" className="modal-tab" data-mtab="food">
              Food &amp; Local Cafes
            </button>
            <button type="button" className="modal-tab" data-mtab="culture">
              Culture, Nature &amp; Crafts
            </button>
            <button type="button" className="modal-tab" data-mtab="events">
              Festivals &amp; Views
            </button>
          </div>

          <div className="modal-body" id="modal-body"></div>

          <div className="modal-footer">
            <button type="button" className="nav-pref-btn" id="modal-prev-btn">
              ← Previous
            </button>
            <span
              id="modal-counter"
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.8rem",
                color: "var(--ink-muted)",
              }}
            >
              JP-13/47
            </span>
            <button type="button" className="nav-pref-btn" id="modal-next-btn">
              Next →
            </button>
          </div>
        </div>
      </div>

      {/* SAVED TRIP MODAL */}
      <div
        className="modal-backdrop"
        id="saved-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="saved-modal-title"
      >
        <div className="modal-dialog" style={{ maxWidth: 640 }}>
          <div className="modal-header">
            <div>
              <div className="section-eyebrow" style={{ marginBottom: "4px" }}>
                PERSONAL BUCKET LIST
              </div>
              <h2
                className="inspector-name-en"
                id="saved-modal-title"
                style={{ fontSize: "1.45rem" }}
              >
                My Japan Trip List
              </h2>
            </div>
            <button
              type="button"
              className="modal-close"
              id="saved-close-btn"
              aria-label="Close saved trip modal"
            >
              ×
            </button>
          </div>
          <div className="modal-body" id="saved-modal-body"></div>
          <div className="modal-footer">
            <button type="button" className="nav-pref-btn" id="clear-saved-btn">
              Clear Saved List
            </button>
            <button
              type="button"
              className="btn-primary"
              id="saved-done-btn"
              style={{ padding: "8px 18px" }}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}