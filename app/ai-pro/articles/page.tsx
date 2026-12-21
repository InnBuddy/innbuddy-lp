import Link from 'next/link';
import type { Metadata } from 'next';
import ArticleFilterGrid from '../_components/ArticleFilterGrid';
import FireflyCanvas from '../_components/FireflyCanvas';
import { getArticleSummaries, getUniqueCategoriesFromData } from '@/lib/aipro';

export const metadata: Metadata = {
  title: '全200記事一覧・検索｜ホテル×AI・宿×AI',
  description:
    'ホテル・旅館・宿泊施設向けAI活用記事 全200本を、キーワード・5カテゴリ・レベル（LV01〜LV03）で横断検索できます。',
  alternates: {
    canonical: '/ai-pro/articles/',
  },
  openGraph: {
    type: 'website',
    url: 'https://innbuddy-japan.com/ai-pro/articles/',
    title: '全200記事一覧・検索｜ホテル×AI・宿×AI',
    description:
      'ホテル・旅館・宿泊施設向けAI活用記事 全200本を、キーワード・5カテゴリ・レベル（LV01〜LV03）で横断検索できます。',
    images: [
      {
        url: '/library/aipro/featured-bg.png',
        width: 1200,
        height: 630,
        alt: '宿とAI Pro｜全200記事一覧・検索',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '全200記事一覧・検索｜ホテル×AI・宿×AI',
    description:
      'ホテル・旅館・宿泊施設向けAI活用記事 全200本を、キーワード・5カテゴリ・レベル（LV01〜LV03）で横断検索できます。',
    images: ['/library/aipro/featured-bg.png'],
  },
};

export default function AiProAllArticlesPage() {
  const articles = getArticleSummaries();
  const categories = getUniqueCategoriesFromData();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://innbuddy-japan.com/ai-pro/articles/#webpage',
        url: 'https://innbuddy-japan.com/ai-pro/articles/',
        name: `全${articles.length}記事一覧・検索｜宿とAI Pro`,
        description:
          'ホテル・旅館・宿泊施設向けAI活用記事 全200本を、キーワード・5カテゴリ・レベル（LV01〜LV03）で横断検索できる一覧ページ。',
        inLanguage: 'ja',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: '宿とAI Pro',
            item: 'https://innbuddy-japan.com/ai-pro/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: `全${articles.length}記事一覧・検索`,
            item: 'https://innbuddy-japan.com/ai-pro/articles/',
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#04070F] text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <section className="aipro-subhero-bg overflow-hidden border-b border-white/10 py-14">
        <FireflyCanvas count={20} />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/ai-pro#categories"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/65 px-4 py-2 text-xs font-bold text-sky-200 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white"
            >
              ← カテゴリ一覧に戻る
            </Link>
            <div className="flex items-center gap-3">
              <a
                href="https://innbuddy-japan.com/ai/"
                className="rounded-full border border-teal-300/35 bg-teal-950/55 px-3.5 py-1.5 text-xs font-semibold text-teal-200 transition hover:border-teal-300/75"
              >
                基礎編（宿とAI）へ →
              </a>
              <span className="font-mono text-xs font-bold text-slate-300">
                {articles.length} ARTICLES
              </span>
            </div>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            全{articles.length}記事一覧・検索
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200/90">
            ホテル・旅館の集客、業務効率化、AIの検証技術、情報管理まで、キーワード・分野・レベルで絞り込めます。
          </p>

          <nav className="mt-6 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.meta.slug}
                href={`/ai-pro/category/${c.meta.slug}`}
                className="rounded-full border border-white/20 bg-slate-950/65 px-3.5 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-md transition hover:border-sky-400/60 hover:text-sky-200"
              >
                {c.meta.label}（{c.count}）
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <ArticleFilterGrid articles={articles} categories={categories} />

        <div className="mt-12 flex justify-center">
          <Link
            href="/ai-pro#categories"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-bold text-slate-100 transition hover:border-sky-400/60 hover:text-sky-200"
          >
            ← カテゴリ一覧に戻る
          </Link>
        </div>
      </main>
    </div>
  );
}