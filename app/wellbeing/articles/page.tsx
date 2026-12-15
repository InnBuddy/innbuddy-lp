'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import articlesData from '@/data/wellbeingarticles.json';
import SidebarMediaBanners from './SidebarMediaBanners';

interface Article {
  filename: string;
  base_id: string;
  no: string;
  id: string;
  title: string;
  category: string;
  subcategory: string;
  type: string;
  intent: string;
  reader: string;
  wb_theme: string;
  mg_theme: string;
  html: string;
}

export default function ArticlesIndexPage() {
  const articles = articlesData as Article[];

  // 大分類（category）でグループ化
  const groupedByCategory = useMemo(() => {
    return articles.reduce((acc, article) => {
      const cat = article.category || 'その他';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(article);
      return acc;
    }, {} as Record<string, Article[]>);
  }, [articles]);

  const categories = Object.keys(groupedByCategory);
  const [activeCategory, setActiveCategory] = useState(categories[0] || '');
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // URLのクエリパラメータ(?cat=...)で指定されたカテゴリーを初期選択
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('cat');
      if (catParam && categories.includes(catParam)) {
        setActiveCategory(catParam);
      }
    }
  }, [categories]);

  // 選択中の大カテゴリに属するサブカテゴリ一覧を抽出
  const currentSubcategories = useMemo(() => {
    const currentArticles = groupedByCategory[activeCategory] || [];
    const subs = new Set(currentArticles.map((a) => a.subcategory).filter(Boolean));
    return Array.from(subs);
  }, [activeCategory, groupedByCategory]);

  // 表示する記事をフィルタリング（キーワード検索時は全500記事から横断検索）
  const displayedArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return articles.filter((a) => {
        return (
          (a.title ?? '').toLowerCase().includes(q) ||
          (a.no ?? '').toLowerCase().includes(q) ||
          (a.category ?? '').toLowerCase().includes(q) ||
          (a.subcategory ?? '').toLowerCase().includes(q) ||
          (a.wb_theme ?? '').toLowerCase().includes(q) ||
          (a.mg_theme ?? '').toLowerCase().includes(q)
        );
      });
    }

    const baseArticles = groupedByCategory[activeCategory] || [];
    if (activeSubcategory) {
      return baseArticles.filter((a) => a.subcategory === activeSubcategory);
    }
    return baseArticles;
  }, [articles, activeCategory, activeSubcategory, groupedByCategory, searchQuery]);

  const handleCategoryChange = (cat: string) => {
    setSearchQuery('');
    setActiveCategory(cat);
    setActiveSubcategory(null);
  };

  return (
    <div className="bg-[#f2f4ef] min-h-screen text-[#1a231c] font-sans flex flex-col">
      {/* #C7DC68 アクセントヘッダー */}
      <header className="bg-[#C7DC68] sticky top-0 z-50 shadow-sm border-b border-[#3a5a40]/20 py-3.5 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/wellbeing"
              className="text-xs md:text-sm font-bold text-[#1a231c] hover:text-[#3a5a40] flex items-center gap-1.5 transition-colors bg-white/85 hover:bg-white px-3.5 py-1.5 rounded-full shadow-xs shrink-0"
            >
              <span>←</span> LPトップへ戻る
            </Link>
            <span className="hidden sm:inline-block text-[#1a231c]/20 font-light">|</span>
            <Link
              href="/wellbeing"
              className="hidden sm:inline-block text-base font-bold text-[#1a231c] tracking-tight"
            >
              InnBuddy <span className="font-light opacity-80">Well-being</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#3a5a40] bg-white/90 px-3.5 py-1 rounded-full shadow-xs border border-[#3a5a40]/15 whitespace-nowrap">
              宿泊業HR実践ガイド（全{articles.length}記事）
            </span>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-6 md:pt-10 pb-24 px-4 md:px-6">
        <div className="max-w-[1200px] mx-auto">
          {/* SEO・AIO対応 カバーヒーロー（深緑×ライムアクセント） */}
          <section className="bg-gradient-to-br from-[#3a5a40] via-[#2e4933] to-[#223826] text-white rounded-3xl p-6 sm:p-9 md:p-11 mb-8 shadow-md border-b-4 border-[#D3E173] relative overflow-hidden">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <span className="inline-block text-[10px] font-extrabold tracking-[0.2em] text-[#D3E173] bg-white/10 border border-[#D3E173]/30 px-3 py-1 rounded-full uppercase mb-3">
                  HOSPITALITY HR &amp; ORGANIZATION ARCHIVE
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-white tracking-tight leading-snug mb-3">
                  宿泊業界の採用・定着・組織づくり実践ガイド
                  <span className="inline-block sm:ml-2 text-lg sm:text-xl text-[#D3E173] font-bold">
                    （全{articles.length}記事）
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-white/85 font-medium leading-relaxed">
                  ホテル・旅館の人手不足解消、スタッフ定着率向上、外国人採用、評価制度、シフト・労務改善の実践ノウハウを12の専門領域から体系化。現場の課題に合わせてすぐ使える知識をお探しいただけます。
                </p>
              </div>

              <div className="flex sm:flex-row lg:flex-col gap-3 shrink-0">
                <div className="bg-white/10 backdrop-blur-xs border border-[#D3E173]/30 rounded-2xl px-4 py-3 min-w-[155px]">
                  <span className="block text-2xl font-extrabold text-[#D3E173] leading-none">
                    {articles.length}
                  </span>
                  <span className="block text-[10px] text-white/80 font-semibold mt-1">
                    収録ノウハウ記事数
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-xs border border-[#D3E173]/30 rounded-2xl px-4 py-3 min-w-[155px]">
                  <span className="block text-2xl font-extrabold text-[#D3E173] leading-none">
                    12
                  </span>
                  <span className="block text-[10px] text-white/80 font-semibold mt-1">
                    専門HRカテゴリー
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* カテゴリー選択＆キーワード検索コンソール */}
          <section
            className="bg-white rounded-3xl p-5 md:p-7 border border-[#3a5a40]/15 shadow-sm mb-8"
            aria-label="記事検索・カテゴリー絞り込み"
          >
            {/* キーワード検索バー */}
            <div className="mb-6">
              <label
                htmlFor="wb-article-search"
                className="block text-[11px] font-bold text-[#3a5a40] uppercase tracking-wider mb-2 px-1"
              >
                キーワードで全{articles.length}記事から探す
              </label>
              <div className="relative">
                <svg
                  className="w-4 h-4 text-[#3a5a40] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  id="wb-article-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="例：人件費率、離職率、求人票、外国人採用、シフト、A001"
                  className="w-full pl-11 pr-4 py-3 text-sm bg-[#fbfaf6] border border-[#3a5a40]/20 rounded-2xl focus:outline-none focus:border-[#3a5a40] focus:bg-white focus:ring-3 focus:ring-[#D3E173]/40 transition-all"
                />
              </div>
            </div>

            <div className="text-[11px] font-bold text-[#3a5a40] uppercase tracking-wider mb-3 px-1">
              カテゴリーを選択（全12カテゴリー）
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {categories.map((cat: string) => {
                const isActive = !searchQuery.trim() && activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-3.5 py-3 text-xs font-bold rounded-2xl transition-all duration-200 flex flex-col justify-between items-start text-left border ${
                      isActive
                        ? 'bg-[#3a5a40] text-white shadow-md border-[#3a5a40] ring-2 ring-[#D3E173]'
                        : 'bg-[#f7f9f4] text-[#263329] hover:bg-[#e8eedd] hover:text-[#3a5a40] border-[#3a5a40]/15'
                    }`}
                  >
                    <span className="line-clamp-2 leading-snug mb-2">{cat}</span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-[#D3E173] text-[#1a231c]'
                          : 'bg-[#e8eedd] text-[#3a5a40]'
                      }`}
                    >
                      {groupedByCategory[cat].length}件
                    </span>
                  </button>
                );
              })}
            </div>

            {/* サブカテゴリの絞り込み */}
            {!searchQuery.trim() && currentSubcategories.length > 0 && (
              <div className="mt-5 pt-4 border-t border-[#e8eedd] flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-[11px] font-bold text-[#3a5a40] shrink-0 mr-1">
                  テーマ絞り込み:
                </span>
                <button
                  type="button"
                  onClick={() => setActiveSubcategory(null)}
                  className={`whitespace-nowrap px-3.5 py-1.5 text-xs font-bold rounded-full transition-all shrink-0 ${
                    activeSubcategory === null
                      ? 'bg-[#3a5a40] text-white shadow-xs'
                      : 'bg-[#f7f9f4] text-[#526155] border border-[#3a5a40]/15 hover:border-[#3a5a40] hover:text-[#3a5a40]'
                  }`}
                >
                  すべて
                </button>
                {currentSubcategories.map((sub: string) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setActiveSubcategory(sub)}
                    className={`whitespace-nowrap px-3.5 py-1.5 text-xs font-bold rounded-full transition-all shrink-0 ${
                      activeSubcategory === sub
                        ? 'bg-[#3a5a40] text-white shadow-xs'
                        : 'bg-[#f7f9f4] text-[#526155] border border-[#3a5a40]/15 hover:border-[#3a5a40] hover:text-[#3a5a40]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* 現在の表示件数バー */}
          <div className="flex items-center justify-between mb-5 px-1">
            <p className="text-xs sm:text-sm font-bold text-[#3a5a40]">
              {searchQuery.trim() ? (
                <>
                  「{searchQuery.trim()}」の検索結果：
                  <span className="text-base ml-1">{displayedArticles.length}件</span>
                </>
              ) : (
                <>
                  {activeCategory}
                  {activeSubcategory ? ` › ${activeSubcategory}` : ''}（
                  {displayedArticles.length}件）
                </>
              )}
            </p>
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[#3a5a40] underline hover:opacity-75"
              >
                検索をクリア
              </button>
            )}
          </div>

          {/* 記事一覧グリッド（視認性を高めた色分けカード） */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {displayedArticles.map((article: Article) => (
              <Link
                key={article.base_id}
                href={`/wellbeing/articles/${article.base_id}`}
                className="flex flex-col bg-white rounded-2xl border border-[#3a5a40]/15 border-t-4 border-t-[#3a5a40] hover:border-t-[#C7DC68] hover:border-[#3a5a40]/40 hover:bg-[#fbfcf8] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="text-[10.5px] font-extrabold text-white bg-[#3a5a40] group-hover:bg-[#C7DC68] group-hover:text-[#1a231c] px-2.5 py-0.5 rounded-md transition-colors duration-200">
                      {article.no}
                    </span>
                    <span className="text-[10.5px] font-bold text-[#3a5a40] bg-[#e8eedd] px-2.5 py-0.5 rounded-full truncate max-w-[65%]">
                      {article.subcategory}
                    </span>
                  </div>

                  <h2 className="text-[15px] md:text-base font-bold text-[#1a231c] leading-relaxed group-hover:text-[#3a5a40] transition-colors flex-grow mb-4">
                    {article.title}
                  </h2>

                  <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3.5 border-t border-[#e8eedd]">
                    <span className="text-[10px] font-semibold text-[#3a5a40] bg-[#f4f1de] px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3a5a40]" />
                      {article.wb_theme}
                    </span>
                    <span className="text-[10px] font-semibold text-[#526155] bg-[#f2f4ef] px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6D8346]" />
                      {article.mg_theme}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* 自社メディア5連バナー */}
          <SidebarMediaBanners variant="grid" />
        </div>
      </main>

      {/* フッター */}
      <footer className="bg-[#3a5a40] text-white pt-16 pb-14 px-6 relative mt-auto overflow-hidden border-t-4 border-[#D3E173]">
        <div className="absolute right-[-40px] md:right-8 bottom-[-20px] w-[340px] md:w-[480px] h-[300px] md:h-[400px] pointer-events-none opacity-15 select-none z-0">
          <svg
            viewBox="0 0 400 320"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-full h-full"
          >
            <path d="M200 320 V110" />
            <path d="M200 110 L160 70 M200 110 L240 70" />
            <path d="M200 150 L150 110 M200 150 L250 110" />
            <path d="M200 190 L140 150 M200 190 L260 150" />
            <path d="M200 230 L130 190 M200 230 L270 190" />
            <path d="M200 70 L200 40 M200 40 L180 20 M200 40 L220 20" />
            <path d="M90 320 V150" />
            <path d="M90 150 L60 120 M90 150 L120 120" />
            <path d="M90 190 L50 160 M90 190 L130 160" />
            <path d="M90 230 L45 200 M90 230 L135 200" />
            <path d="M310 320 V140" />
            <path d="M310 140 L280 110 M310 140 L340 110" />
            <path d="M310 180 L270 150 M310 180 L350 150" />
            <path d="M310 220 L265 190 M310 220 L355 190" />
            <path
              d="M10 320 C100 300, 250 310, 390 320"
              strokeWidth="1"
              opacity="0.6"
            />
          </svg>
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                href="/wellbeing#top"
                className="text-2xl font-bold text-[#f4f1de] flex items-center gap-2 mb-4"
              >
                <span>
                  InnBuddy <span className="font-light opacity-80">Well-being</span>
                </span>
              </Link>
              <p className="text-xs sm:text-sm text-gray-200 max-w-sm mb-6 font-medium leading-relaxed">
                宿泊業界の未来を創る、HRと組織づくりのための専門メディア。スタッフの充足感が、最高のサービスを生み出します。
              </p>
            </div>
            <div className="pt-2 text-[10px] sm:text-xs text-white/50 font-medium">
              &copy; 2026 InnBuddy Well-being. All rights reserved.
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 text-xs font-semibold">
            <div>
              <h4 className="font-bold text-[#f4f1de] mb-4 uppercase tracking-wider border-b border-[#f4f1de]/30 pb-2 inline-block">
                MENU
              </h4>
              <ul className="space-y-3 font-medium text-gray-200">
                <li>
                  <a
                    href="https://innbuddy-japan.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    InnBuddyとは
                  </a>
                </li>
                <li>
                  <a
                    href="https://innbuddy-japan.com/team"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    運営チーム
                  </a>
                </li>
                <li>
                  <a
                    href="https://innbuddy-japan.com/library"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    他のメディアも見る
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#f4f1de] mb-4 uppercase tracking-wider border-b border-[#f4f1de]/30 pb-2 inline-block">
                SUPPORT
              </h4>
              <ul className="space-y-3 font-medium text-gray-200">
                <li>
                  <a
                    href="https://innbuddy-japan.com/contact"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    お問い合わせ
                  </a>
                </li>
              </ul>
            </div>
            <div className="flex flex-col justify-start items-start">
              <h4 className="font-bold text-[#f4f1de] mb-4 uppercase tracking-wider border-b border-[#f4f1de]/30 pb-2 inline-block">
                AUDIT
              </h4>
              <Link
                href="/wellbeing#top"
                className="inline-block bg-[#f4f1de] text-[#3a5a40] border-2 border-[#f4f1de] hover:bg-[#3a5a40] hover:text-[#f4f1de] px-6 py-2.5 rounded-full font-bold transition-all text-xs shadow-md"
              >
                無料診断を受ける
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}