'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { ArticleSummary, CategorySummary } from '@/lib/aipro';

interface ArticleFilterGridProps {
  articles: ArticleSummary[];
  categories: CategorySummary[];
  hideCategoryFilter?: boolean;
}

export default function ArticleFilterGrid({
  articles,
  categories,
  hideCategoryFilter = false,
}: ArticleFilterGridProps) {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [selectedLv, setSelectedLv] = useState('');

  const levels = useMemo(
    () => Array.from(new Set(articles.map((a) => a.lv))).sort(),
    [articles]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (!hideCategoryFilter && selectedCat && a.cat !== selectedCat) {
        return false;
      }
      if (selectedLv && a.lv !== selectedLv) return false;
      if (!q) return true;
      return `${a.id} ${a.title} ${a.desc} ${a.conclusion}`
        .toLowerCase()
        .includes(q);
    });
  }, [articles, query, selectedCat, selectedLv, hideCategoryFilter]);

  const hasFilter = Boolean(
    query.trim() || (!hideCategoryFilter && selectedCat) || selectedLv
  );

  const clearFilters = () => {
    setQuery('');
    setSelectedCat('');
    setSelectedLv('');
  };

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-white/10 bg-slate-900/70 p-4 backdrop-blur-md">
        <div
          className={`grid gap-3 ${
            hideCategoryFilter
              ? 'md:grid-cols-[1fr_180px]'
              : 'md:grid-cols-[1fr_220px_160px]'
          }`}
        >
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="キーワード・記事番号で検索（例：025、OTA、質問）"
            aria-label="記事を検索"
            className="h-11 w-full rounded-xl border border-white/15 bg-slate-950/80 px-4 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
          />
          {!hideCategoryFilter && (
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              aria-label="カテゴリで絞り込む"
              className="h-11 w-full rounded-xl border border-white/15 bg-slate-950/80 px-3 text-sm text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            >
              <option value="">分野：すべて</option>
              {categories.map((c) => (
                <option key={c.meta.catName} value={c.meta.catName}>
                  {c.meta.label}（{c.count}）
                </option>
              ))}
            </select>
          )}
          <select
            value={selectedLv}
            onChange={(e) => setSelectedLv(e.target.value)}
            aria-label="レベルで絞り込む"
            className="h-11 w-full rounded-xl border border-white/15 bg-slate-950/80 px-3 text-sm text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
          >
            <option value="">レベル：すべて</option>
            {levels.map((lv) => (
              <option key={lv} value={lv}>
                {lv}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-400">
          <span className="font-mono font-semibold text-slate-300">
            表示中：{filtered.length} / {articles.length} 件
          </span>
          {hasFilter && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 font-bold text-white transition hover:border-sky-400/60"
            >
              条件をクリア
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-slate-900/40 px-6 py-16 text-center text-sm text-slate-400">
          条件に一致する記事が見つかりませんでした。
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.id}
              href={`/ai-pro/articles/${article.id}`}
              className="aipro-glass-card group flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold">
                  <span className="rounded-md border border-white/15 bg-white/[0.06] px-2 py-0.5 text-slate-200">
                    #{article.id}
                  </span>
                  <span className="rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-sky-300">
                    {article.lv}
                  </span>
                  <span className="text-slate-400">{article.cat}</span>
                </div>
                <h3 className="text-base font-bold leading-snug text-white group-hover:text-sky-300">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {article.desc}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium text-slate-400">
                <span>読了目安 {article.rt}</span>
                <span className="font-bold text-sky-300 transition-transform group-hover:translate-x-0.5">
                  読む →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}