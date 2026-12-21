import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CopyButton from '../../_components/CopyButton';
import FireflyCanvas from '../../_components/FireflyCanvas';
import ReadingProgress from '../../_components/ReadingProgress';
import {
  getAdjacentArticles,
  getAllArticles,
  getArticleById,
  getCategoryMetaByName,
  getRelatedArticles,
} from '@/lib/aipro';

function splitStep(step: string): { heading: string | null; body: string } {
  const idx = step.indexOf('\n');
  if (idx === -1) return { heading: null, body: step };
  return {
    heading: step.slice(0, idx).trim(),
    body: step.slice(idx + 1).trim(),
  };
}

export async function generateStaticParams() {
  return getAllArticles().map((a) => ({ id: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) return {};

  const articleUrl = `https://innbuddy-japan.com/ai-pro/articles/${article.id}/`;

  return {
    title: `${article.title}｜ホテル×AI・宿×AI`,
    description: article.desc,
    alternates: {
      canonical: `/ai-pro/articles/${article.id}/`,
    },
    openGraph: {
      type: 'article',
      url: articleUrl,
      title: article.title,
      description: article.desc,
      images: [
        {
          url: '/library/aipro/featured-bg.png',
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.desc,
      images: ['/library/aipro/featured-bg.png'],
    },
  };
}

export default async function AiProArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) notFound();

  const { c } = article;
  const catMeta = getCategoryMetaByName(article.cat);
  const related = getRelatedArticles(c.related ?? []);
  const { prev, next } = getAdjacentArticles(article.id);
  const deepdiveFlow = c.deepdive?.flow ?? [];

  const tocItems: { id: string; label: string }[] = [];
  if (c.when) tocItems.push({ id: 'when', label: 'こんなときに' });
  if (c.takeaways && c.takeaways.length > 0)
    tocItems.push({ id: 'takeaways', label: 'この記事のポイント' });
  if (c.why) tocItems.push({ id: 'why', label: 'なぜそうするのか' });
  if (c.steps && c.steps.length > 0)
    tocItems.push({ id: 'steps', label: '実践ステップ' });
  if (c.prompt || c.samplePrompt)
    tocItems.push({ id: 'prompt', label: 'コピペ用プロンプト' });
  if (c.scenario) tocItems.push({ id: 'scenario', label: '現場シナリオ例' });
  if (c.qa && c.qa.length > 0) tocItems.push({ id: 'qa', label: 'よくある疑問 Q&A' });
  if (
    c.deepdive &&
    ((c.deepdive.paras && c.deepdive.paras.length > 0) ||
      deepdiveFlow.length > 0)
  ) {
    tocItems.push({ id: 'deepdive', label: '深掘り・思考フロー' });
  }
  if (c.challenge)
    tocItems.push({ id: 'challenge', label: '点検・深掘りプロンプト' });
  if (c.next || c.team || c.decision)
    tocItems.push({ id: 'action', label: '次の一歩・チーム・判断基準' });
  if (c.caution) tocItems.push({ id: 'caution', label: '注意点・リスク' });
  if (c.references && c.references.length > 0)
    tocItems.push({ id: 'references', label: '参考資料' });
  if (related.length > 0) tocItems.push({ id: 'related', label: '関連記事' });

  const categoryHref = catMeta
    ? `/ai-pro/category/${catMeta.slug}`
    : '/ai-pro#categories';

  const articleUrl = `https://innbuddy-japan.com/ai-pro/articles/${article.id}/`;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.desc,
        inLanguage: 'ja',
        articleSection: catMeta ? catMeta.label : article.cat,
        mainEntityOfPage: articleUrl,
        image: ['https://innbuddy-japan.com/library/aipro/featured-bg.png'],
        publisher: {
          '@type': 'Organization',
          name: 'InnBuddy Japan',
          url: 'https://innbuddy-japan.com/',
        },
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
          ...(catMeta
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: catMeta.label,
                  item: `https://innbuddy-japan.com/ai-pro/category/${catMeta.slug}/`,
                },
              ]
            : []),
          {
            '@type': 'ListItem',
            position: catMeta ? 3 : 2,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
      ...(c.qa && c.qa.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: c.qa.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.a,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="min-h-screen bg-[#070C18] text-slate-100">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* 記事ダークヒーロー（背景画像＋蛍光ホタル） */}
      <section className="aipro-subhero-bg overflow-hidden border-b border-white/10 py-10 md:py-14">
        <FireflyCanvas count={22} />
        <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
          {/* パンくず＆戻るボタンバー */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={categoryHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-slate-950/70 px-4 py-2 text-xs font-bold text-sky-200 backdrop-blur-md transition hover:border-sky-300 hover:bg-sky-400 hover:text-[#04070F]"
              >
                ← {catMeta ? `${catMeta.label}一覧に戻る` : 'カテゴリ一覧に戻る'}
              </Link>
              <Link
                href="/ai-pro#categories"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/60 px-3.5 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:border-white/50 hover:text-white"
              >
                全カテゴリ一覧
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/ai-pro/articles"
                className="inline-flex items-center rounded-full border border-white/15 bg-slate-950/55 px-3.5 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:border-sky-400/50 hover:text-sky-200"
              >
                全記事検索
              </Link>
              {(c.prompt || c.samplePrompt) && (
                <a
                  href="#prompt"
                  className="inline-flex items-center gap-1 rounded-full bg-lime-300 px-3.5 py-2 text-xs font-bold text-[#04070F] transition hover:bg-lime-200"
                >
                  プロンプトへ ↓
                </a>
              )}
            </div>
          </div>

          {/* バッジ */}
          <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
            <span className="rounded-md bg-white px-2.5 py-1 text-[#04070F]">
              #{article.id}
            </span>
            <span className="rounded-md border border-lime-300/40 bg-lime-300/15 px-2.5 py-1 text-lime-200">
              {article.lv}
            </span>
            <span className="rounded-md border border-sky-400/40 bg-sky-400/15 px-2.5 py-1 text-sky-200">
              {catMeta ? catMeta.label : article.cat}
            </span>
            <span className="rounded-md border border-white/20 bg-white/[0.06] px-2.5 py-1 text-slate-200">
              読了目安 {article.rt}
            </span>
          </div>

          <h1 className="aipro-glow-text mt-4 max-w-4xl text-2xl font-extrabold leading-[1.3] tracking-tight text-white md:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200/90 md:text-base">
            {article.desc}
          </p>
        </div>
      </section>

      {/* メイン2カラム（本文カード＋右サイド目次） */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:px-6 md:py-12 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 text-slate-800 shadow-[0_24px_60px_-24px_rgba(2,6,23,0.75)] md:p-10 lg:p-12">
          {/* 結論コールアウト */}
          {c.conclusion && (
            <div className="relative overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-cyan-50/70 p-6 md:p-7">
              <div
                aria-hidden
                className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-sky-500 via-cyan-400 to-lime-400"
              />
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-sky-600">
                CONCLUSION
              </p>
              <p className="mt-2 whitespace-pre-line text-xl font-extrabold leading-relaxed text-slate-900 md:text-2xl">
                {c.conclusion}
              </p>
            </div>
          )}

          {/* モバイル用目次 */}
          {tocItems.length > 0 && (
            <nav
              aria-label="記事の目次"
              className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:hidden"
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-500">
                CONTENTS
              </p>
              <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-center gap-2 rounded-lg px-2 py-1 font-medium text-slate-700 transition hover:bg-sky-50 hover:text-sky-700"
                    >
                      <span className="font-mono text-[11px] font-bold text-sky-600">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="mt-10 space-y-11 text-[15px] leading-[1.9] text-slate-800">
            {/* こんなときに */}
            {c.when && (
              <section id="when" className="aipro-anchor-target">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600">
                      WHEN TO USE
                    </p>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      こんなときに
                    </h2>
                  </div>
                </div>
                <p className="whitespace-pre-line text-slate-700">{c.when}</p>
              </section>
            )}

            {/* ポイント */}
            {c.takeaways && c.takeaways.length > 0 && (
              <section
                id="takeaways"
                className="aipro-anchor-target rounded-2xl border border-slate-800 bg-gradient-to-br from-[#081020] to-[#0f172a] p-6 text-white shadow-lg md:p-7"
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-lime-300">
                  KEY TAKEAWAYS
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-white">
                  この記事でわかること
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-200">
                  {c.takeaways.map((t, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-300/20 text-[11px] font-bold text-lime-300">
                        ✓
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* なぜそうするのか */}
            {c.why && (
              <section id="why" className="aipro-anchor-target">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-indigo-600">
                      WHY IT WORKS
                    </p>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      なぜそうするのか
                    </h2>
                  </div>
                </div>
                <p className="whitespace-pre-line text-slate-700">{c.why}</p>
              </section>
            )}

            {/* 実践ステップ（タイムライン） */}
            {c.steps && c.steps.length > 0 && (
              <section id="steps" className="aipro-anchor-target">
                <div className="mb-5 flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 6h16M4 12h16M4 18h10" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-teal-600">
                      STEPS
                    </p>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      実践ステップ
                    </h2>
                  </div>
                </div>
                <ol className="aipro-timeline-line space-y-5">
                  {c.steps.map((s, i) => {
                    const { heading, body } = splitStep(s);
                    return (
                      <li key={i} className="relative flex gap-4">
                        <span className="relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-teal-400 font-mono text-xs font-black text-white shadow-sm">
                          {i + 1}
                        </span>
                        <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 md:p-5">
                          {heading && (
                            <h3 className="mb-1.5 text-base font-bold text-slate-900">
                              {heading}
                            </h3>
                          )}
                          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                            {body}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}

            {/* プロンプト例（テンプレート＋記入済み宿泊業サンプル） */}
            {(c.prompt || c.samplePrompt) && (
              <section id="prompt" className="aipro-anchor-target">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-sky-300">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="4 17 10 11 4 5" />
                      <line x1="12" y1="19" x2="20" y2="19" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600">
                      PROMPT &amp; SAMPLE
                    </p>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      そのまま使えるプロンプト
                    </h2>
                  </div>
                </div>

                <p className="mb-4 text-xs leading-relaxed text-slate-600">
                  ※ 実務で使う際は、宿泊客・従業員の個人情報やパスワード・契約機密を除き、最新の料金・規約・施設条件と照合してご利用ください。
                </p>

                {c.prompt && (
                  <div className="aipro-terminal">
                    <div className="aipro-terminal-bar">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        <span className="ml-2 font-mono text-[11px] font-semibold text-slate-400">
                          prompt-{article.id}.txt（テンプレート）
                        </span>
                      </div>
                      <CopyButton
                        text={c.prompt}
                        variant="dark"
                        label="テンプレートをコピー"
                      />
                    </div>
                    <pre className="aipro-terminal-body font-sans">{c.prompt}</pre>
                  </div>
                )}

                {c.samplePrompt && (
                  <div className="mt-6">
                    <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-teal-600">
                      HOSPITALITY SAMPLE（記入済み・そのまま試せます）
                    </p>
                    <div className="aipro-terminal">
                      <div className="aipro-terminal-bar">
                        <span className="font-mono text-[11px] font-semibold text-teal-300">
                          sample-hotel-{article.id}.txt
                        </span>
                        <CopyButton
                          text={c.samplePrompt}
                          variant="dark"
                          label="サンプルをコピー"
                        />
                      </div>
                      <pre className="aipro-terminal-body font-sans">
                        {c.samplePrompt}
                      </pre>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* シナリオ */}
            {c.scenario && (
              <section
                id="scenario"
                className="aipro-anchor-target space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 md:p-7"
              >
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600">
                    SCENARIO
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                    現場での進め方イメージ
                  </h2>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {c.scenario.story}
                  </p>
                </div>

                {c.scenario.dialogue && c.scenario.dialogue.length > 0 && (
                  <div className="space-y-3">
                    {c.scenario.dialogue.map((d, i) => {
                      const isUser = d.speaker === 'あなた';
                      return (
                        <div
                          key={i}
                          className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm md:max-w-[85%] ${
                              isUser
                                ? 'rounded-tr-sm border border-sky-200 bg-sky-100 text-slate-900'
                                : 'rounded-tl-sm border border-slate-200 bg-white text-slate-800'
                            }`}
                          >
                            <span
                              className={`mb-1 block text-[11px] font-bold ${
                                isUser ? 'text-sky-700' : 'text-slate-500'
                              }`}
                            >
                              {d.speaker}
                            </span>
                            <p>{d.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {c.scenario.items && c.scenario.items.length > 0 && (
                  <dl className="grid gap-2.5 text-sm">
                    {c.scenario.items.map((item, i) => (
                      <div
                        key={i}
                        className="grid gap-1 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:grid-cols-[150px_1fr] sm:gap-4"
                      >
                        <dt className="font-bold text-slate-900">{item.label}</dt>
                        <dd className="text-slate-700">{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {(c.scenario.before || c.scenario.after) && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {c.scenario.before && (
                      <div className="aipro-scenario-before text-sm leading-relaxed">
                        <span className="mb-1.5 inline-block rounded-full bg-orange-200/80 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-orange-900">
                          BEFORE
                        </span>
                        <p className="text-orange-950">{c.scenario.before}</p>
                      </div>
                    )}
                    {c.scenario.after && (
                      <div className="aipro-scenario-after text-sm leading-relaxed">
                        <span className="mb-1.5 inline-block rounded-full bg-emerald-200/80 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-emerald-900">
                          AFTER
                        </span>
                        <p className="text-emerald-950">{c.scenario.after}</p>
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}

            {/* Q&A */}
            {c.qa && c.qa.length > 0 && (
              <section id="qa" className="aipro-anchor-target">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600">
                  Q &amp; A
                </p>
                <h2 className="mt-1 mb-4 text-xl font-extrabold text-slate-900">
                  よくある疑問と対処法
                </h2>
                <dl className="space-y-3.5">
                  {c.qa.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <dt className="flex items-start gap-2.5 text-sm font-bold text-slate-900 md:text-base">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 font-mono text-xs font-black text-white">
                          Q
                        </span>
                        <span>{item.q}</span>
                      </dt>
                      <dd className="mt-3 flex items-start gap-2.5 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-700">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 font-mono text-xs font-black text-slate-600">
                          A
                        </span>
                        <span>{item.a}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* 深掘り・思考フロー */}
            {c.deepdive &&
              ((c.deepdive.paras && c.deepdive.paras.length > 0) ||
                deepdiveFlow.length > 0) && (
                <section
                  id="deepdive"
                  className="aipro-anchor-target rounded-2xl border border-sky-100 bg-gradient-to-br from-slate-50 to-sky-50/60 p-6 md:p-7"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600">
                    DEEP DIVE
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                    理解を深める考え方
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
                    {c.deepdive.paras?.map((p, i) => (
                      <p key={i} className="whitespace-pre-line">
                        {p}
                      </p>
                    ))}
                  </div>
                  {deepdiveFlow.length > 0 && (
                    <ol className="aipro-flow mt-5">
                      {deepdiveFlow.map((step, i) => (
                        <li key={i} className="aipro-flow-item">
                          <span className="aipro-flow-chip">
                            {i + 1}. {step}
                          </span>
                          {i < deepdiveFlow.length - 1 && (
                            <span aria-hidden className="aipro-flow-arrow">
                              →
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              )}

            {/* 点検・深掘りプロンプト */}
            {c.challenge && (
              <section id="challenge" className="aipro-anchor-target">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-teal-600">
                  FOLLOW-UP CHECK PROMPT
                </p>
                <h2 className="mt-1 mb-3 text-xl font-extrabold text-slate-900">
                  AIの回答を点検する追い打ち質問
                </h2>
                <div className="aipro-terminal">
                  <div className="aipro-terminal-bar">
                    <span className="font-mono text-[11px] font-semibold text-teal-300">
                      review-check-{article.id}.txt
                    </span>
                    <CopyButton text={c.challenge} variant="dark" label="質問をコピー" />
                  </div>
                  <pre className="aipro-terminal-body font-sans">{c.challenge}</pre>
                </div>
              </section>
            )}

            {/* 次の一歩・チーム活用・判断基準 */}
            {(c.next || c.team || c.decision) && (
              <section id="action" className="aipro-anchor-target">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600">
                  NEXT ACTION &amp; GOVERNANCE
                </p>
                <h2 className="mt-1 mb-4 text-xl font-extrabold text-slate-900">
                  現場で活かすためのポイント
                </h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {c.next && (
                    <div className="rounded-2xl border border-t-4 border-slate-200 border-t-sky-500 bg-white p-4 text-sm leading-relaxed shadow-sm">
                      <h3 className="mb-2 text-sm font-bold text-slate-900">
                        次の一歩
                      </h3>
                      <p className="whitespace-pre-line text-slate-700">{c.next}</p>
                    </div>
                  )}
                  {c.team && (
                    <div className="rounded-2xl border border-t-4 border-slate-200 border-t-indigo-500 bg-white p-4 text-sm leading-relaxed shadow-sm">
                      <h3 className="mb-2 text-sm font-bold text-slate-900">
                        役割分担・チーム活用
                      </h3>
                      <p className="whitespace-pre-line text-slate-700">{c.team}</p>
                    </div>
                  )}
                  {c.decision && (
                    <div className="rounded-2xl border border-t-4 border-slate-200 border-t-teal-500 bg-white p-4 text-sm leading-relaxed shadow-sm">
                      <h3 className="mb-2 text-sm font-bold text-slate-900">
                        判断の基準
                      </h3>
                      <p className="whitespace-pre-line text-slate-700">
                        {c.decision}
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* 注意点 */}
            {c.caution && (
              <section
                id="caution"
                className="aipro-anchor-target rounded-2xl border border-amber-300 bg-amber-50/90 p-5 text-sm leading-relaxed text-amber-950 md:p-6"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-black text-white">
                    !
                  </span>
                  <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-amber-800">
                    CAUTION &amp; RISK
                  </h2>
                </div>
                <p className="whitespace-pre-line">{c.caution}</p>
              </section>
            )}

            {/* 参考資料 */}
            {c.references && c.references.length > 0 && (
              <section id="references" className="aipro-anchor-target">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600">
                  REFERENCES
                </p>
                <h2 className="mt-1 mb-3 text-xl font-extrabold text-slate-900">
                  参考資料
                </h2>
                <ul className="space-y-3 text-sm">
                  {c.references.map((ref, i) => (
                    <li
                      key={i}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 transition hover:border-sky-300"
                    >
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-sky-700 underline underline-offset-2 hover:text-slate-900"
                      >
                        <span>{ref.title}</span>
                        <span aria-hidden className="text-xs">↗</span>
                      </a>
                      {ref.note && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {ref.note}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 関連記事 */}
            {related.length > 0 && (
              <section
                id="related"
                className="aipro-anchor-target border-t border-slate-200 pt-8"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600">
                  RELATED ARTICLES
                </p>
                <h2 className="mt-1 mb-4 text-xl font-extrabold text-slate-900">
                  あわせて読みたい関連記事
                </h2>
                <div className="grid gap-3 sm:grid-cols-3">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      href={`/ai-pro/articles/${r.id}`}
                      className="group rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm transition hover:-translate-y-0.5 hover:border-sky-500 hover:bg-white hover:shadow-md"
                    >
                      <span className="font-mono text-[11px] font-bold text-sky-600">
                        #{r.id} · {r.lv}
                      </span>
                      <p className="mt-1.5 font-bold leading-snug text-slate-900 group-hover:text-sky-700">
                        {r.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* 下部：前後の記事ナビ */}
          {(prev || next) && (
            <nav
              aria-label="前後の記事"
              className="mt-10 grid gap-3 border-t border-slate-200 pt-8 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  href={`/ai-pro/articles/${prev.id}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-left transition hover:border-sky-500 hover:bg-white"
                >
                  <span className="block font-mono text-[11px] font-bold text-slate-500">
                    ← 前の記事 #{prev.id}
                  </span>
                  <span className="mt-1 block text-sm font-bold text-slate-900">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {next && (
                <Link
                  href={`/ai-pro/articles/${next.id}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-right transition hover:border-sky-500 hover:bg-white"
                >
                  <span className="block font-mono text-[11px] font-bold text-slate-500">
                    次の記事 #{next.id} →
                  </span>
                  <span className="mt-1 block text-sm font-bold text-slate-900">
                    {next.title}
                  </span>
                </Link>
              )}
            </nav>
          )}

          {/* 下部：カテゴリ一覧・全記事へ戻るボタン */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-slate-200 pt-7">
            <Link
              href={categoryHref}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-sky-600"
            >
              ← {catMeta ? `${catMeta.label}一覧に戻る` : 'カテゴリ一覧に戻る'}
            </Link>
            <Link
              href="/ai-pro#categories"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 transition hover:border-slate-900"
            >
              カテゴリ一覧（トップ）へ
            </Link>
            <Link
              href="/ai-pro/articles"
              className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-sky-50 px-5 py-2.5 text-xs font-bold text-sky-800 transition hover:bg-sky-100"
            >
              全記事検索へ →
            </Link>
          </div>
        </article>

        {/* PC右サイドバー（追従目次・記事情報・基礎編CTA） */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            {tocItems.length > 0 && (
              <nav
                aria-label="記事の目次"
                className="aipro-glass-card rounded-2xl p-5"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-400">
                  ON THIS PAGE
                </p>
                <ol className="mt-3 space-y-1.5 text-xs">
                  {tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex items-start gap-2 rounded-lg px-2 py-1.5 font-medium text-slate-300 transition hover:bg-sky-400/10 hover:text-sky-200"
                      >
                        <span className="font-mono text-[10px] font-bold text-sky-400">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="leading-snug">{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="rounded-2xl border border-white/10 bg-slate-950/75 p-5 text-xs">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                ARTICLE INFO
              </p>
              <dl className="mt-3 space-y-2 text-slate-300">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">記事番号</dt>
                  <dd className="font-mono font-bold text-white">#{article.id}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">レベル</dt>
                  <dd className="font-mono font-bold text-lime-300">{article.lv}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">読了目安</dt>
                  <dd className="font-mono font-semibold text-white">{article.rt}</dd>
                </div>
              </dl>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                <Link
                  href={categoryHref}
                  className="flex w-full items-center justify-center rounded-xl border border-sky-400/40 bg-sky-400/10 px-3 py-2 font-bold text-sky-200 transition hover:bg-sky-400 hover:text-[#04070F]"
                >
                  ← {catMeta ? `${catMeta.label}一覧` : 'カテゴリ一覧'}
                </Link>
                <Link
                  href="/ai-pro#categories"
                  className="flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 font-semibold text-slate-200 transition hover:border-white/40"
                >
                  全カテゴリ一覧へ
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-teal-400/30 bg-gradient-to-br from-teal-950/70 to-slate-950 p-5 text-xs">
              <span className="inline-block rounded-full bg-teal-300/20 px-2.5 py-0.5 text-[10px] font-bold text-teal-200">
                入門編
              </span>
              <p className="mt-2 font-bold leading-snug text-white">
                基礎から学びたい方はこちら
              </p>
              <p className="mt-1.5 leading-relaxed text-slate-300">
                初めてAIを宿泊業務で使う方向けの「宿とAI」入門ページへ。
              </p>
              <a
                href="https://innbuddy-japan.com/ai/"
                className="mt-3 flex w-full items-center justify-center rounded-xl bg-teal-300 px-3 py-2 font-bold text-[#04070F] transition hover:bg-teal-200"
              >
                宿とAI（基礎編）へ →
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}