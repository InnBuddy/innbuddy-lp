'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import FireflyCanvas from './FireflyCanvas';
import type { CategoryMeta } from '@/lib/aipro';

interface HeroDeckProps {
  categories: { meta: CategoryMeta; count: number }[];
}

const ACCENT_BY_SLUG: Record<
  string,
  {
    color: string;
    cardClass: string;
    pillClass: string;
    glowBg: string;
    lineClass: string;
    summary: string;
  }
> = {
  'ai-technique': {
    color: '#38BDF8',
    cardClass:
      'border-sky-400/30 bg-gradient-to-b from-sky-950/90 via-[#071122]/95 to-[#040914]/95',
    pillClass: 'border-sky-400/35 bg-sky-400/15 text-sky-200',
    glowBg: 'radial-gradient(circle at 75% 20%, rgba(56, 189, 248, 0.28), transparent 60%)',
    lineClass: 'from-sky-400 via-cyan-300 to-transparent',
    summary: '質問設計・条件整理・回答の検証など、精度を高める技術。',
  },
  'ai-work': {
    color: '#2DD4BF',
    cardClass:
      'border-teal-400/30 bg-gradient-to-b from-teal-950/90 via-[#06141a]/95 to-[#040a0f]/95',
    pillClass: 'border-teal-400/35 bg-teal-400/15 text-teal-200',
    glowBg: 'radial-gradient(circle at 75% 20%, rgba(45, 212, 191, 0.26), transparent 60%)',
    lineClass: 'from-teal-300 via-emerald-300 to-transparent',
    summary: '文書・企画・マニュアルなど、宿の日常業務への組み込み。',
  },
  'ai-knowledge': {
    color: '#A5B4FC',
    cardClass:
      'border-indigo-400/35 bg-gradient-to-b from-indigo-950/90 via-[#091028]/95 to-[#040814]/95',
    pillClass: 'border-indigo-300/40 bg-indigo-400/15 text-indigo-200',
    glowBg: 'radial-gradient(circle at 50% 18%, rgba(129, 140, 248, 0.34), transparent 62%)',
    lineClass: 'from-indigo-300 via-sky-300 to-transparent',
    summary: '情報管理・著作権・人の判断基準など、安全に使う土台。',
  },
  'ai-team': {
    color: '#60A5FA',
    cardClass:
      'border-blue-400/30 bg-gradient-to-b from-blue-950/90 via-[#071126]/95 to-[#040812]/95',
    pillClass: 'border-blue-400/35 bg-blue-400/15 text-blue-200',
    glowBg: 'radial-gradient(circle at 28% 22%, rgba(96, 165, 250, 0.28), transparent 60%)',
    lineClass: 'from-blue-300 via-sky-300 to-transparent',
    summary: '複数AIの役割分担と、スタッフ間で共有する運用設計。',
  },
  'case-study': {
    color: '#A3E635',
    cardClass:
      'border-lime-300/30 bg-gradient-to-b from-[#172812]/92 via-[#091410]/95 to-[#040908]/95',
    pillClass: 'border-lime-300/35 bg-lime-300/15 text-lime-200',
    glowBg: 'radial-gradient(circle at 28% 20%, rgba(163, 230, 53, 0.24), transparent 60%)',
    lineClass: 'from-lime-300 via-emerald-300 to-transparent',
    summary: '自社予約・OTA・採用・原価など、現場課題別の実践例。',
  },
};

const DEFAULT_ACCENT = {
  color: '#38BDF8',
  cardClass:
    'border-sky-400/30 bg-gradient-to-b from-sky-950/90 via-[#071122]/95 to-[#040914]/95',
  pillClass: 'border-sky-400/35 bg-sky-400/15 text-sky-200',
  glowBg: 'radial-gradient(circle at 50% 20%, rgba(56, 189, 248, 0.26), transparent 60%)',
  lineClass: 'from-sky-400 via-cyan-300 to-transparent',
  summary: '宿泊施設向けのAI活用ノウハウをまとめたカテゴリです。',
};

// 下部の余白（lg:pb-6 = 24px）と合わせて、初期表示でカードがちょうど半分だけ見えるように計算
const BOTTOM_PAD = 24;

const START_POSE = [
  { x: 52, yFactor: 0.58, r: -14, s: 0.88 },
  { x: 26, yFactor: 0.54, r: -7, s: 0.93 },
  { x: 0, yFactor: 0.50, r: 0, s: 0.97 },
  { x: -26, yFactor: 0.54, r: 7, s: 0.93 },
  { x: -52, yFactor: 0.58, r: 14, s: 0.88 },
];

// 前回比2倍以上のアニメーション幅（左右展開・上下浮沈・回転・拡大）
const BURST_OFFSET = [
  { x: -56, y: -42, r: -7, s: 0.05 },
  { x: -28, y: 20, r: -3, s: 0.025 },
  { x: 0, y: -32, r: 0, s: 0.055 },
  { x: 28, y: 20, r: 3, s: 0.025 },
  { x: 56, y: -42, r: 7, s: 0.05 },
];

const END_POSE = [
  { x: 0, y: 18, r: -6, s: 0.96 },
  { x: 0, y: 6, r: -3, s: 0.985 },
  { x: 0, y: 0, r: 0, s: 1.02 },
  { x: 0, y: 6, r: 3, s: 0.985 },
  { x: 0, y: 18, r: 6, s: 0.96 },
];

function TechIcon({ slug, color }: { slug: string; color: string }) {
  switch (slug) {
    case 'ai-technique':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
        </svg>
      );
    case 'ai-work':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'ai-knowledge':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'ai-team':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="7" r="3.5" />
          <path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6" />
          <circle cx="17.5" cy="9" r="2.5" />
          <path d="M18 14.5c2.4.5 4 2.4 4 4.8" />
        </svg>
      );
    case 'case-study':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
  }
}

export default function HeroDeck({ categories }: HeroDeckProps) {
  const totalCount = categories.reduce((sum, item) => sum + item.count, 0);
  const trackRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hintRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const resetStyles = () => {
      cardRefs.current.forEach((el) => {
        if (el) el.style.transform = '';
      });
      if (hintRef.current) hintRef.current.style.opacity = '';
    };

    const applyProgress = () => {
      rafId = 0;
      const track = trackRef.current;
      if (!track || !mqDesktop.matches) {
        resetStyles();
        return;
      }

      if (mqReduced.matches) {
        cardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const end = END_POSE[idx] ?? END_POSE[2];
          el.style.transform = `translate3d(${end.x}px, ${end.y}px, 0) rotate(${end.r}deg) scale(${end.s})`;
        });
        if (hintRef.current) hintRef.current.style.opacity = '0';
        return;
      }

      const headerHeight = 65;
      const stageHeight = Math.max(1, window.innerHeight - headerHeight);
      const maxScroll = Math.max(1, track.offsetHeight - stageHeight);
      const rect = track.getBoundingClientRect();
      const raw = (headerHeight - rect.top) / maxScroll;
      const p = Math.min(1, Math.max(0, raw));

      // 0〜0.82 で大きく展開→5枚アーチ着地、0.82〜1.0 はクリックしやすい静止区間
      const t = Math.min(1, p / 0.82);
      const eased = 1 - Math.pow(1 - t, 3);
      const burst = Math.sin(t * Math.PI);
      const xAmp = Math.min(1.15, Math.max(0.55, window.innerWidth / 1320));

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const start = START_POSE[idx] ?? START_POSE[2];
        const end = END_POSE[idx] ?? END_POSE[2];
        const b = BURST_OFFSET[idx] ?? BURST_OFFSET[2];

        const cardHeight = el.offsetHeight || 260;
        const startY = cardHeight * start.yFactor + BOTTOM_PAD;

        const x = (start.x + (end.x - start.x) * eased + b.x * burst) * xAmp;
        const y = startY + (end.y - startY) * eased + b.y * burst;
        const r = start.r + (end.r - start.r) * eased + b.r * burst;
        const s = start.s + (end.s - start.s) * eased + b.s * burst;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;
      });

      if (hintRef.current) {
        hintRef.current.style.opacity = String(Math.max(0, 1 - p * 4));
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(applyProgress);
    };

    applyProgress();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    mqDesktop.addEventListener('change', schedule);
    mqReduced.addEventListener('change', schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mqDesktop.removeEventListener('change', schedule);
      mqReduced.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      className="aipro-hero-base aipro-deck-track border-b border-white/10 lg:h-[210vh]"
    >
      <div className="relative flex flex-col justify-between lg:sticky lg:top-[65px] lg:h-[calc(100vh-65px)] lg:min-h-[580px] lg:overflow-hidden">
        <div aria-hidden="true" className="aipro-hero-photo" />
        <div aria-hidden="true" className="aipro-hero-scrim" />
        <FireflyCanvas count={44} />

        {/* 上部：メインメッセージを大きく拡大したヒーローテキスト */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 pt-12 text-center lg:pt-[clamp(1.75rem,5vh,4rem)]">
          <p className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-sky-400/35 bg-slate-950/75 px-4 py-1.5 text-xs font-semibold tracking-wider text-sky-200 backdrop-blur-md lg:mb-5 lg:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_8px_#a3e635]" />
            <span>HOTEL × AI / 宿×AI 実践ライブラリ</span>
            <span className="text-slate-600">|</span>
            <span className="font-mono text-white">PRO · {totalCount} ARTICLES</span>
          </p>

          <h1 className="aipro-hero-title flex flex-col items-center gap-1.5 font-extrabold text-white">
            <span className="aipro-hero-title-white">宿×AIの標準装備。</span>
            <span className="aipro-hero-title-accent bg-gradient-to-r from-sky-300 via-cyan-200 to-lime-200 bg-clip-text py-1 text-transparent lg:whitespace-nowrap">
              ホテル経営を動かす{totalCount}の実践型。
            </span>
          </h1>

          <p className="aipro-hero-lead mx-auto mt-5 max-w-4xl font-semibold text-white/95 lg:mt-6">
            基礎の先へ。OTA対策、業務標準化、複数AI運用、リスク検証まで。
            <br className="hidden sm:block" />
            宿泊現場でそのまま使える設計図とプロンプトを5領域で収録。
          </p>

          <p
            ref={hintRef}
            className="pointer-events-none mt-4 hidden font-mono text-[11px] font-semibold tracking-widest text-sky-200/85 transition-opacity lg:block"
          >
            ↓ SCROLL TO EXPLORE 5 CATEGORIES
          </p>
        </div>

        {/* 下部：初期表示は半分だけ覗き、スクロールで全貌が展開される5枚の縦型カード */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-12 pb-12 lg:pt-0 lg:pb-6">
          {/* モバイルはカード直上、PCは5枚展開完了地点（p = 1.0）に #categories を配置 */}
          <div
            id="categories"
            aria-hidden="true"
            className="pointer-events-none scroll-mt-[76px] lg:absolute lg:bottom-[calc(100vh-65px)] lg:left-0 lg:h-px lg:w-full lg:scroll-mt-[65px]"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:flex lg:items-end lg:justify-center lg:gap-3 xl:gap-4">
            {categories.map((item, idx) => {
              const accent = ACCENT_BY_SLUG[item.meta.slug] ?? DEFAULT_ACCENT;
              return (
                <div
                  key={item.meta.slug}
                  data-index={idx}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="aipro-deck-slot mx-auto w-full max-w-[300px] sm:max-w-none lg:mx-0"
                >
                  <Link
                    href={`/ai-pro/category/${item.meta.slug}`}
                    className={`aipro-deck-card group relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 lg:aspect-auto xl:rounded-3xl xl:p-5 ${accent.cardClass}`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{ backgroundImage: accent.glowBg }}
                    />
                    <div
                      aria-hidden="true"
                      className="aipro-grid-subtle pointer-events-none absolute inset-0 opacity-70"
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accent.lineClass}`}
                    />

                    {/* 上段：コード＆アイコン */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest xl:px-2.5 xl:text-[10px] ${accent.pillClass}`}
                      >
                        {item.meta.code}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] transition-transform duration-200 group-hover:scale-110 xl:h-9 xl:w-9">
                        <TechIcon slug={item.meta.slug} color={accent.color} />
                      </div>
                    </div>

                    {/* 中段：英語カテゴリ名・見出し・説明 */}
                    <div className="relative z-10 my-auto pt-2">
                      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-300/80 xl:text-[10px]">
                        {item.meta.catName}
                      </p>
                      <h2 className="mt-1 text-lg font-extrabold leading-snug tracking-tight text-white group-hover:text-sky-200 lg:text-[15px] xl:text-[17px]">
                        {item.meta.label}
                      </h2>
                      <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-300/85 lg:line-clamp-2 lg:text-[11px] xl:line-clamp-3 xl:text-xs">
                        {accent.summary}
                      </p>
                    </div>

                    {/* 下段：記事本数＆開く */}
                    <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] font-bold xl:pt-3 xl:text-xs">
                      <span className="font-mono text-white/90">
                        {item.count} ARTICLES
                      </span>
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-sky-200 transition-transform duration-200 group-hover:translate-x-1 group-hover:border-sky-300/60 xl:h-7 xl:w-7">
                        →
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}