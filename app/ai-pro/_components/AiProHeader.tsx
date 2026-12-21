import Link from 'next/link';
import {
  getArticleSummaries,
  getUniqueCategoriesFromData,
} from '@/lib/aipro';

export default function AiProHeader() {
  const categories = getUniqueCategoriesFromData();
  const totalCount = getArticleSummaries().length;

  return (
    <header className="sticky top-0 z-50 h-[65px] border-b border-white/10 bg-[#04070F]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/ai-pro" className="flex shrink-0 items-center gap-2.5">
          <span className="inline-flex items-baseline text-[20px] leading-none tracking-[-0.02em] text-white md:text-[22px]">
            <span className="pr-[0.04em] font-serif font-normal italic">Inn</span>
            <span className="font-sans font-medium">Buddy</span>
            <span
              aria-hidden="true"
              className="ml-[0.06em] inline-block h-[0.2em] w-[0.2em] rounded-full bg-[#EA580C]"
            />
            <span className="sr-only">.</span>
          </span>
          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-white/20 sm:inline-block"
          />
          <span className="hidden text-sm font-extrabold tracking-tight text-slate-200 sm:inline md:text-base">
            宿とAI <span className="text-sky-400">Pro</span>
          </span>
        </Link>

        <nav
          aria-label="カテゴリナビゲーション"
          className="hidden items-center gap-5 text-xs font-semibold text-slate-300 xl:flex"
        >
          <Link
            href="/ai-pro#categories"
            className="whitespace-nowrap transition hover:text-sky-300"
          >
            カテゴリ一覧
          </Link>
          {categories.map((c) => (
            <Link
              key={c.meta.slug}
              href={`/ai-pro/category/${c.meta.slug}`}
              className="whitespace-nowrap transition hover:text-sky-300"
            >
              {c.meta.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/ai-pro#categories"
            className="hidden whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-sky-200 sm:inline-flex xl:hidden"
          >
            カテゴリ一覧
          </Link>
          <a
            href="https://innbuddy-japan.com/ai/"
            className="hidden whitespace-nowrap rounded-full border border-teal-300/30 bg-teal-950/50 px-3.5 py-1.5 text-xs font-bold text-teal-200 transition hover:border-teal-300/70 sm:inline-flex"
          >
            基礎編へ
          </a>
          <Link
            href="/ai-pro/articles"
            className="whitespace-nowrap rounded-full border border-sky-400/40 bg-sky-400/15 px-3.5 py-1.5 text-xs font-bold text-sky-200 transition hover:bg-sky-400 hover:text-[#04070F]"
          >
            全{totalCount}記事検索 →
          </Link>
        </div>
      </div>
    </header>
  );
}