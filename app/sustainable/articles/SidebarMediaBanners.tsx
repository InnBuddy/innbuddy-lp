"use client";

import { useState, useEffect, useRef } from "react";

interface MediaBannerItem {
  id: string;
  tag: string;
  title: string;
  sub: string;
  href: string;
  imageBase: string;
}

const MEDIA_BANNERS: MediaBannerItem[] = [
  {
    id: "analysis",
    tag: "MARKET DATA",
    title: "宿泊市場分析・無料レポート",
    sub: "全7エリアの稼働・単価データ＆ガイド無料DL",
    href: "https://innbuddy-japan.com/analysis/",
    imageBase: "/library/sustainable/banners/banner-analysis",
  },
  {
    id: "ota",
    tag: "CAMPAIGN",
    title: "OTA運用代行サービス",
    sub: "初月キャンペーン実施中・集客＆単価改善",
    href: "https://innbuddy-japan.com/ota/",
    imageBase: "/library/sustainable/banners/banner-ota",
  },
  {
    id: "inbound",
    tag: "INBOUND",
    title: "インバウンド集客・受入対策",
    sub: "訪日客の獲得戦略・多言語＆OTA最適化",
    href: "https://innbuddy-japan.com/inbound/",
    imageBase: "/library/sustainable/banners/banner-inbound",
  },
  {
    id: "halal",
    tag: "HALAL TOURISM",
    title: "ハラル・ムスリム対応支援",
    sub: "急増するムスリム旅行者の受入環境づくり",
    href: "https://innbuddy-japan.com/halal/",
    imageBase: "/library/sustainable/banners/banner-halal",
  },
  {
    id: "wellbeing",
    tag: "ORGANIZATION",
    title: "採用＆組織ウェルビーイング",
    sub: "宿泊業界の人手不足解消・定着率向上",
    href: "https://innbuddy-japan.com/wellbeing/",
    imageBase: "/library/sustainable/banners/banner-wellbeing",
  },
];

const EXTS = ["jpg", "png", "webp", "jpeg"] as const;

function BannerThumb({ base, alt }: { base: string; alt: string }) {
  const [extIdx, setExtIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setLoaded(false);
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      if (img.naturalWidth > 0) {
        setLoaded(true);
      } else {
        setExtIdx((prev) => prev + 1);
      }
    }
  }, [extIdx, base]);

  if (extIdx >= EXTS.length) {
    return <div className="sidebar-banner-fallback" aria-hidden="true" />;
  }

  return (
    <img
      ref={imgRef}
      src={`${base}.${EXTS[extIdx]}`}
      alt={alt}
      className={`sidebar-banner-img ${loaded ? "is-loaded" : ""}`}
      onLoad={() => setLoaded(true)}
      onError={() => {
        setLoaded(false);
        setExtIdx((prev) => prev + 1);
      }}
    />
  );
}

export default function SidebarMediaBanners() {
  return (
    <section className="sidebar-banners-wrap" aria-label="InnBuddy 関連メディア・サービス">
      <div className="sidebar-banners-head">
        <span className="sidebar-banners-eyebrow">INNBUDDY SOLUTIONS</span>
        <h4 className="sidebar-banners-heading">宿の経営・集客支援メディア</h4>
      </div>
      <div className="sidebar-banners-list">
        {MEDIA_BANNERS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-banner-card"
          >
            <div className="sidebar-banner-media">
              <BannerThumb base={item.imageBase} alt={item.title} />
              <span className="sidebar-banner-tag">{item.tag}</span>
            </div>
            <div className="sidebar-banner-body">
              <div className="sidebar-banner-title-row">
                <span className="sidebar-banner-title">{item.title}</span>
                <span className="sidebar-banner-arrow" aria-hidden="true">
                  →
                </span>
              </div>
              <p className="sidebar-banner-sub">{item.sub}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}