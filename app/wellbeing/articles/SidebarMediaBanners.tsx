'use client';

import React, { useState, useEffect, useRef } from 'react';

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
    id: 'analysis',
    tag: 'MARKET DATA',
    title: '宿泊市場分析・無料レポート',
    sub: '全7エリアの稼働・単価データ＆ガイド無料DL',
    href: 'https://innbuddy-japan.com/analysis/',
    imageBase: '/library/wellbeing/banners/banner-analysis',
  },
  {
    id: 'ota',
    tag: 'CAMPAIGN',
    title: 'OTA運用代行サービス',
    sub: '初月キャンペーン実施中・集客＆単価改善',
    href: 'https://innbuddy-japan.com/ota/',
    imageBase: '/library/wellbeing/banners/banner-ota',
  },
  {
    id: 'inbound',
    tag: 'INBOUND',
    title: 'インバウンド集客・受入対策',
    sub: '訪日客の獲得戦略・多言語＆OTA最適化',
    href: 'https://innbuddy-japan.com/inbound/',
    imageBase: '/library/wellbeing/banners/banner-inbound',
  },
  {
    id: 'halal',
    tag: 'HALAL TOURISM',
    title: 'ハラル・ムスリム対応支援',
    sub: '急増するムスリム旅行者の受入環境づくり',
    href: 'https://innbuddy-japan.com/halal/',
    imageBase: '/library/wellbeing/banners/banner-halal',
  },
  {
    id: 'sustainable',
    tag: 'SDGs 500 CASES',
    title: '宿のSDGs・実践事例アーカイブ',
    sub: 'コスト削減と選ばれる価値を両立する500事例',
    href: 'https://innbuddy-japan.com/sustainable/articles/',
    imageBase: '/library/wellbeing/banners/banner-sustainable',
  },
];

const EXTS = ['jpg', 'png', 'webp', 'jpeg'] as const;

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
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#C7DC68] via-[#a8c74a] to-[#5e8238]"
        aria-hidden="true"
      />
    );
  }

  return (
    <img
      ref={imgRef}
      src={`${base}.${EXTS[extIdx]}`}
      alt={alt}
      className={`w-full h-full object-cover block transition-all duration-500 group-hover:scale-105 ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}
      onLoad={() => setLoaded(true)}
      onError={() => {
        setLoaded(false);
        setExtIdx((prev) => prev + 1);
      }}
    />
  );
}

export default function SidebarMediaBanners({
  variant = 'sidebar',
}: {
  variant?: 'sidebar' | 'grid';
}) {
  const isGrid = variant === 'grid';

  return (
    <section
      className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-[#9ec244]/35 overflow-hidden"
      aria-label="InnBuddy 関連メディア・サービス"
    >
      <div className="bg-gradient-to-r from-[#D3E173] to-[#C7DC68] px-5 sm:px-6 py-4 border-b border-[#3a5a40]/15 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="block text-[9px] font-extrabold tracking-[0.2em] text-[#2c4732] uppercase mb-0.5">
            INNBUDDY SOLUTIONS
          </span>
          <h2 className="text-sm sm:text-base font-extrabold text-[#1a231c] tracking-wide">
            宿の経営・集客・組織支援メディア一覧
          </h2>
        </div>
        {isGrid && (
          <span className="text-[11px] font-bold text-[#2c4732]">
            課題に合わせて他の専門メディアもご覧いただけます
          </span>
        )}
      </div>

      <div
        className={
          isGrid
            ? 'p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4'
            : 'p-4 sm:p-5 flex flex-col gap-3.5'
        }
      >
        {MEDIA_BANNERS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-xl border border-[#9ec244]/35 bg-[#f7fbf0] hover:bg-white hover:border-[#3a5a40] overflow-hidden shadow-xs hover:shadow-md transition-all duration-250 hover:-translate-y-0.5"
          >
            <div className="relative w-full aspect-[16/9] bg-[#dce8c2] overflow-hidden">
              <BannerThumb base={item.imageBase} alt={item.title} />
              <span className="absolute top-2 left-2 bg-[#1a231c]/85 backdrop-blur-xs border border-[#D3E173]/60 text-[#D3E173] text-[8.5px] font-bold tracking-[0.14em] px-2 py-0.5 rounded">
                {item.tag}
              </span>
            </div>

            <div className="p-3.5 flex-1 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[13px] font-bold text-[#1a231c] group-hover:text-[#2e4933] leading-snug">
                  {item.title}
                </span>
                <span className="text-xs font-extrabold text-[#1a231c] bg-[#D3E173] group-hover:bg-[#3a5a40] group-hover:text-white w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all group-hover:translate-x-0.5">
                  →
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-[#4d5e50] leading-relaxed">
                {item.sub}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}