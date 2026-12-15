'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import SidebarMediaBanners from '../SidebarMediaBanners';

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

export default function Sidebar({
  articles,
  currentBaseId,
  currentCategory,
}: {
  articles: Article[];
  currentBaseId?: string;
  currentCategory?: string;
}) {
  const groupedByCategory = articles.reduce((acc, article) => {
    const cat = article.category || 'その他';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(article);
    return acc;
  }, {} as Record<string, Article[]>);

  const categories = Object.keys(groupedByCategory);
  const [openCategory, setOpenCategory] = useState<string | null>(
    currentCategory || null
  );

  const toggleCategory = (cat: string) => {
    setOpenCategory((prev) => (prev === cat ? null : cat));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-[#3a5a40]/15 overflow-hidden">
        <div className="bg-gradient-to-r from-[#3a5a40] to-[#2b4531] px-5 py-4 border-b-2 border-[#D3E173]">
          <span className="block text-[9px] font-bold tracking-[0.2em] text-[#D3E173] uppercase mb-0.5">
            CATEGORIES
          </span>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            カテゴリから探す
          </h3>
        </div>

        <div className="p-5">
          <ul className="space-y-1.5">
            {categories.map((cat, idx) => {
              const isOpen = openCategory === cat;
              const isCurrentCat = currentCategory === cat;
              return (
                <li
                  key={idx}
                  className="border-b border-[#F3F5F0] last:border-0 pb-1.5 last:pb-0"
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`w-full text-left text-[12.5px] font-bold py-2 px-2.5 rounded-lg flex items-center justify-between transition-colors ${
                      isCurrentCat
                        ? 'bg-[#e8eedd] text-[#3a5a40]'
                        : 'text-[#36423a] hover:bg-[#f4f6f1] hover:text-[#3a5a40]'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isCurrentCat ? 'bg-[#3a5a40]' : 'bg-[#C7DC68]'
                        }`}
                      />
                      <span className="truncate">{cat}</span>
                    </span>
                    <span
                      className={`text-[10px] text-[#627264] transform transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      ▼
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? 'max-h-[420px] mt-1.5 mb-2 overflow-y-auto pr-1'
                        : 'max-h-0'
                    }`}
                  >
                    <ul className="space-y-1 pl-2 border-l-2 border-[#C7DC68] ml-2">
                      {groupedByCategory[cat].map((article: Article) => {
                        const isActive = article.base_id === currentBaseId;
                        return (
                          <li key={article.id}>
                            <Link
                              href={`/wellbeing/articles/${article.base_id}/`}
                              className={`block text-[11px] py-1.5 px-2.5 rounded transition-colors truncate ${
                                isActive
                                  ? 'bg-[#3a5a40] text-white font-bold'
                                  : 'font-medium text-[#526155] hover:text-[#3a5a40] hover:bg-[#F3F5F0]'
                              }`}
                            >
                              {article.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* 自社メディア5連バナー */}
      <SidebarMediaBanners />
    </div>
  );
}