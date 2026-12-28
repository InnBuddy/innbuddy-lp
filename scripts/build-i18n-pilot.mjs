import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://innbuddy-japan.com";
const OUT_DIR = "out";
const DATA_PATH = "data/i18n/zh-tw.sample.json";

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const { locale, ui, pages } = data;
const translatedPaths = new Set(Object.keys(pages));
const today = new Date().toISOString().slice(0, 10);

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const embedJson = (v) => JSON.stringify(v).replace(/</g, "\\u003c");

const toAbs = (urlPath) => `${SITE_URL}${urlPath}`;
const toLocPath = (enPath) => `/${locale.slug}${enPath}`;
const toOutFile = (urlPath) =>
  path.join(OUT_DIR, urlPath.replace(/^\/+/, ""), "index.html");

const resolveHref = (enPath) =>
  translatedPaths.has(enPath)
    ? { href: toLocPath(enPath), fallback: false }
    : { href: enPath, fallback: true };

const renderLinkCard = (item) => {
  const { href, fallback } = resolveHref(item.path);
  const badge = fallback
    ? `<span class="i18n-en-badge">${esc(ui.enFallbackBadge)}</span>`
    : "";
  const desc = item.desc ? `<span class="i18n-card-desc">${esc(item.desc)}</span>` : "";
  return `<a class="i18n-card" href="${esc(href)}"><span class="i18n-card-title">${esc(item.label)}${badge}</span>${desc}</a>`;
};

const css = `:root{--bg:#ffffff;--soft:#fbf6e8;--ink:#171717;--muted:#525252;--line:rgba(23,23,23,.12);--accent:#f0b429}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Noto Sans TC","Noto Sans JP",system-ui,sans-serif;line-height:1.7}
.i18n-wrap{max-width:980px;margin:0 auto;padding:0 20px}
.i18n-header{border-bottom:1px solid var(--line);background:#fff;position:sticky;top:0;z-index:10}
.i18n-header-inner{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0;flex-wrap:wrap}
.i18n-brand{font-weight:800;color:var(--ink);text-decoration:none;letter-spacing:.04em}
.i18n-nav{display:flex;align-items:center;gap:16px;flex-wrap:wrap;font-size:.9rem}
.i18n-nav a{color:var(--muted);text-decoration:none;font-weight:600}
.i18n-nav a:hover{color:var(--ink);text-decoration:underline}
.i18n-crumb{display:flex;gap:8px;flex-wrap:wrap;font-size:.84rem;color:var(--muted);padding:18px 0 8px}
.i18n-crumb a{color:var(--muted);text-decoration:none}
.i18n-hero{background:var(--soft);border:1px solid var(--line);border-radius:18px;padding:28px;margin:10px 0 28px}
.i18n-hero h1{margin:0 0 12px;font-size:clamp(1.6rem,3vw,2.2rem);line-height:1.25}
.i18n-hero p{margin:0;color:var(--muted)}
.i18n-section{margin:28px 0}
.i18n-section h2{font-size:1.2rem;margin:0 0 12px;border-left:4px solid var(--accent);padding-left:10px}
.i18n-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.i18n-card{display:flex;flex-direction:column;gap:4px;padding:16px;border:1px solid var(--line);border-radius:12px;text-decoration:none;color:var(--ink);background:#fff}
.i18n-card:hover{border-color:var(--ink)}
.i18n-card-title{font-weight:700;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.i18n-card-desc{font-size:.88rem;color:var(--muted)}
.i18n-en-badge{font-size:.7rem;font-weight:700;padding:2px 6px;border-radius:999px;border:1px solid var(--line);color:var(--muted);background:#f5f5f5}
.i18n-cross{background:#171717;color:#fff;border-radius:16px;padding:22px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:28px 0}
.i18n-cross h2{margin:0 0 6px;font-size:1.15rem;border:none;padding:0;color:#fff}
.i18n-cross p{margin:0;color:rgba(255,255,255,.82);font-size:.94rem}
.i18n-btn{display:inline-flex;padding:10px 18px;border-radius:999px;background:var(--accent);color:#171717;font-weight:800;text-decoration:none;font-size:.9rem}
.i18n-tips{padding-left:20px;color:var(--muted)}
.i18n-footer{border-top:1px solid var(--line);padding:24px 0 36px;margin-top:40px;font-size:.84rem;color:var(--muted)}
`;

fs.writeFileSync(path.join(OUT_DIR, "i18n-static.css"), css, "utf8");

function buildHreflangBlock(enPath) {
  const enUrl = toAbs(enPath);
  const locUrl = toAbs(toLocPath(enPath));
  return [
    `<link rel="alternate" hreflang="en" href="${esc(enUrl)}" data-i18n-hreflang="1" />`,
    `<link rel="alternate" hreflang="${esc(locale.hreflang)}" href="${esc(locUrl)}" data-i18n-hreflang="1" />`,
    `<link rel="alternate" hreflang="x-default" href="${esc(enUrl)}" data-i18n-hreflang="1" />`,
  ].join("\n");
}

function buildBody(enPath, page) {
  if (page.type === "hub") {
    return `<section class="i18n-section"><h2>${esc(ui.relatedHeading)}</h2><div class="i18n-grid">${page.featuredLinks.map(renderLinkCard).join("")}</div></section>`;
  }
  if (page.type === "prefecture") {
    const cross = resolveHref(page.crosslink.path);
    return [
      `<section class="i18n-section"><h2>${esc(ui.spotsHeading)}</h2><div class="i18n-grid">${page.spots.map((s) => `<article class="i18n-card"><span class="i18n-card-title">${esc(s.name)}</span><span class="i18n-card-desc">${esc(s.note)}</span></article>`).join("")}</div></section>`,
      `<section class="i18n-section"><h2>${esc(ui.foodsHeading)}</h2><div class="i18n-grid">${page.foods.map((f) => `<article class="i18n-card"><span class="i18n-card-title">${esc(f.name)}</span><span class="i18n-card-desc">${esc(f.note)}</span></article>`).join("")}</div></section>`,
      `<section class="i18n-section"><h2>${esc(ui.tipsHeading)}</h2><ul class="i18n-tips">${page.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></section>`,
      `<section class="i18n-cross"><div><h2>${esc(ui.dialectHeading)}</h2><p>${esc(page.crosslink.text)}</p></div><a class="i18n-btn" href="${esc(cross.href)}">${esc(page.crosslink.button)}</a></section>`,
      `<section class="i18n-section"><h2>${esc(ui.relatedHeading)}</h2><div class="i18n-grid">${page.relatedLinks.map(renderLinkCard).join("")}</div></section>`,
    ].join("\n");
  }
  return [
    `<section class="i18n-section"><h2>${esc(ui.phrasesHeading)}</h2><div class="i18n-grid">${page.phrases.map((p) => `<article class="i18n-card"><span class="i18n-card-title" lang="ja">${esc(p.term)}</span><span class="i18n-card-desc">${esc(p.meaning)}</span></article>`).join("")}</div></section>`,
    `<section class="i18n-section"><h2>${esc(ui.relatedHeading)}</h2><div class="i18n-grid">${page.relatedLinks.map(renderLinkCard).join("")}</div></section>`,
  ].join("\n");
}

function buildJsonLd(enPath, page, locUrl) {
  const isRegion = page.type === "region";
  const crumbs = [{ "@type": "ListItem", position: 1, name: ui.home, item: `${SITE_URL}/` }];
  if (enPath === "/konmaike/") {
    crumbs.push({ "@type": "ListItem", position: 2, name: ui.konmaikeBrand, item: locUrl });
  } else if (isRegion) {
    const srHub = resolveHref("/shirangake/");
    crumbs.push({ "@type": "ListItem", position: 2, name: ui.shirangakeBrand, item: toAbs(srHub.href) });
    crumbs.push({ "@type": "ListItem", position: 3, name: page.h1, item: locUrl });
  } else {
    const kmHub = resolveHref("/konmaike/");
    crumbs.push({ "@type": "ListItem", position: 2, name: ui.konmaikeBrand, item: toAbs(kmHub.href) });
    crumbs.push({ "@type": "ListItem", position: 3, name: page.h1, item: locUrl });
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${locUrl}#webpage`,
        url: locUrl,
        name: page.title,
        description: page.description,
        inLanguage: locale.htmlLang,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs,
      },
    ],
  };
}

for (const [enPath, page] of Object.entries(pages)) {
  const enFile = toOutFile(enPath);
  if (!fs.existsSync(enFile)) {
    throw new Error(`English base HTML missing: ${enFile}`);
  }
  const locPath = toLocPath(enPath);
  const locUrl = toAbs(locPath);
  const isRegion = page.type === "region";
  const backLink = isRegion ? resolveHref("/shirangake/") : resolveHref("/konmaike/");
  const backLabel = isRegion ? ui.allRegions : ui.allPrefectures;
  const brandHref = isRegion ? backLink.href : resolveHref("/konmaike/").href;
  const brandText = isRegion ? ui.shirangakeBrand : ui.konmaikeBrand;

  const html = `<!doctype html>
<html lang="${esc(locale.htmlLang)}" dir="${esc(locale.dir)}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}" />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="${esc(locUrl)}" />
${buildHreflangBlock(enPath)}
<meta property="og:type" content="website" />
<meta property="og:locale" content="${esc(locale.ogLocale)}" />
<meta property="og:url" content="${esc(locUrl)}" />
<meta property="og:title" content="${esc(page.title)}" />
<meta property="og:description" content="${esc(page.description)}" />
<link rel="stylesheet" href="/i18n-static.css" />
<script type="application/ld+json">${embedJson(buildJsonLd(enPath, page, locUrl))}</script>
</head>
<body>
<header class="i18n-header">
  <div class="i18n-wrap i18n-header-inner">
    <a class="i18n-brand" href="${esc(brandHref)}">${esc(brandText)}</a>
    <nav class="i18n-nav">
      <a href="${esc(backLink.href)}">${esc(backLabel)}</a>
      <a href="${esc(enPath)}" hreflang="en">${esc(ui.englishSwitch)}</a>
    </nav>
  </div>
</header>
<main class="i18n-wrap">
  <nav class="i18n-crumb" aria-label="Breadcrumb">
    <a href="/">${esc(ui.home)}</a>
    <span aria-hidden="true">/</span>
    <span aria-current="page">${esc(page.h1)}</span>
  </nav>
  <section class="i18n-hero">
    <h1>${esc(page.h1)}</h1>
    <p>${esc(page.lead)}</p>
  </section>
  ${buildBody(enPath, page)}
</main>
<footer class="i18n-footer">
  <div class="i18n-wrap">${esc(ui.footerCopy)}</div>
</footer>
</body>
</html>
`;

  const locFile = toOutFile(locPath);
  fs.mkdirSync(path.dirname(locFile), { recursive: true });
  fs.writeFileSync(locFile, html, "utf8");
  console.log("generated:", locFile);

  let enHtml = fs.readFileSync(enFile, "utf8");
  enHtml = enHtml.replace(/\s*<link\b[^>]*\bdata-i18n-hreflang="1"[^>]*>/gi, "");
  const headClose = /<\/head>/i;
  if (!headClose.test(enHtml)) throw new Error(`Missing </head> in ${enFile}`);
  enHtml = enHtml.replace(headClose, `\n${buildHreflangBlock(enPath)}\n</head>`);
  fs.writeFileSync(enFile, enHtml, "utf8");
  console.log("injected hreflang into EN:", enFile);
}

const sitemapEntries = Object.keys(pages).map((enPath) => {
  const enUrl = toAbs(enPath);
  const locUrl = toAbs(toLocPath(enPath));
  return [
    "  <url>",
    `    <loc>${esc(locUrl)}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${esc(enUrl)}" />`,
    `    <xhtml:link rel="alternate" hreflang="${esc(locale.hreflang)}" href="${esc(locUrl)}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(enUrl)}" />`,
    "  </url>",
  ].join("\n");
});

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...sitemapEntries,
  "</urlset>",
  "",
].join("\n");

fs.writeFileSync(path.join(OUT_DIR, "sitemap-i18n.xml"), sitemapXml, "utf8");
console.log("generated: out/sitemap-i18n.xml");

const robotsPath = path.join(OUT_DIR, "robots.txt");
const sitemapLine = `Sitemap: ${SITE_URL}/sitemap-i18n.xml`;
if (fs.existsSync(robotsPath)) {
  let robots = fs.readFileSync(robotsPath, "utf8");
  if (!robots.includes(sitemapLine)) {
    robots = `${robots.trimEnd()}\n${sitemapLine}\n`;
    fs.writeFileSync(robotsPath, robots, "utf8");
    console.log("appended sitemap-i18n.xml to out/robots.txt");
  } else {
    console.log("out/robots.txt already lists sitemap-i18n.xml");
  }
} else {
  console.log("NOTE: out/robots.txt not found");
}
