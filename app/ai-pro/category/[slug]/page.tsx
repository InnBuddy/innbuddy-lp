import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ArticleFilterGrid from '../../_components/ArticleFilterGrid';
import FireflyCanvas from '../../_components/FireflyCanvas';
import {
  getArticlesByCategorySlug,
  getUniqueCategoriesFromData,
  type ArticleSummary,
} from '@/lib/aipro';

export async function generateStaticParams() {
  return getUniqueCategoriesFromData().map((c) => ({ slug: c.meta.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getArticlesByCategorySlug(slug);
  if (!data) return {};

  const categoryUrl = `https://innbuddy-japan.com/ai-pro/category/${data.category.slug}/`;

  return {
    title: data.category.seoTitle,
    description: data.category.description,
    alternates: {
      canonical: `/ai-pro/category/${data.category.slug}/`,
    },
    openGraph: {
      type: 'website',
      url: categoryUrl,
      title: data.category.seoTitle,
      description: data.category.description,
      images: [
        {
          url: '/library/aipro/featured-bg.png',
          width: 1200,
          height: 630,
          alt: data.category.seoTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.category.seoTitle,
      description: data.category.description,
      images: ['/library/aipro/featured-bg.png'],
    },
  };
}

export default async function AiProCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getArticlesByCategorySlug(slug);
  if (!data) notFound();

  const { category, articles } = data;
  const allCategories = getUniqueCategoriesFromData();
  const otherCategories = allCategories.filter(
    (c) => c.meta.slug !== category.slug
  );

  const summaries: ArticleSummary[] = articles.map((a) => ({
    n: a.n,
    id: a.id,
    cat: a.cat,
    lv: a.lv,
    title: a.title,
    desc: a.desc,
    rt: a.rt,
    conclusion: a.c.conclusion ?? '',
  }));

  const categoryUrl = `https://innbuddy-japan.com/ai-pro/category/${category.slug}/`;
  const categoryJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${categoryUrl}#webpage`,
        url: categoryUrl,
        name: category.seoTitle,
        description: category.description,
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
            name: category.label,
            item: categoryUrl,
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
          __html: JSON.stringify(categoryJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <section className="aipro-subhero-bg overflow-hidden border-b border-white/10 py-14">
        <FireflyCanvas count={22} />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/ai-pro#categories"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/65 px-4 py-2 text-xs font-bold text-sky-200 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white"
            >
              ← カテゴリ一覧に戻る
            </Link>
            <Link
              href="/ai-pro/articles"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/55 px-4 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:border-sky-400/50 hover:text-sky-200"
            >
              全記事検索へ →
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-sky-400/35 bg-sky-400/15 px-3 py-1 font-mono text-xs font-bold tracking-widest text-sky-200">
              {category.code} / {category.catName}
            </span>
            <span className="rounded-full border border-white/20 bg-white/[0.08] px-3 py-1 font-mono text-xs font-bold text-white">
              {articles.length} ARTICLES
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            {category.label}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200/90 md:text-base">
            {category.description}
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <ArticleFilterGrid
          articles={summaries}
          categories={allCategories}
          hideCategoryFilter
        />

        <section className="mt-16 border-t border-white/10 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-white">他のカテゴリを見る</h2>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/ai-pro#categories"
                className="rounded-full border border-white/20 bg-white/[0.05] px-4 py-1.5 text-xs font-bold text-slate-100 transition hover:border-sky-400/60"
              >
                ← カテゴリ一覧に戻る
              </Link>
              <Link
                href="/ai-pro/articles"
                className="rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-1.5 text-xs font-bold text-sky-200 transition hover:bg-sky-400 hover:text-[#04070F]"
              >
                全記事一覧・検索へ →
              </Link>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherCategories.map((c) => (
              <Link
                key={c.meta.slug}
                href={`/ai-pro/category/${c.meta.slug}`}
                className="aipro-glass-card rounded-xl p-4"
              >
                <span className="font-mono text-[10px] font-bold text-sky-400">
                  {c.meta.code} · {c.count}本
                </span>
                <p className="mt-1 text-sm font-bold text-white">
                  {c.meta.label}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}