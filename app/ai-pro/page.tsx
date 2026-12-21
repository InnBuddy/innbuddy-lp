import Link from 'next/link';
import type { Metadata } from 'next';
import HeroDeck from './_components/HeroDeck';
import FireflyCanvas from './_components/FireflyCanvas';
import {
  getArticleSummaries,
  getUniqueCategoriesFromData,
  type ArticleSummary,
} from '@/lib/aipro';

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-pro/',
  },
};

const USE_CASES = [
  {
    code: '01 / MARKETING & OTA',
    title: '集客・OTA対策・自社予約の強化',
    body: '宿泊プランの訴求整理、予約ページの見直し、SNS投稿や口コミ返信の検証まで。値下げに頼らず強みを言語化し、自社予約につなげるホテル×AIの運用法を解説しています。',
  },
  {
    code: '02 / OPERATIONS',
    title: '人手不足対策・現場業務の仕組み化',
    body: '清掃チェック表、朝礼メモ、引き継ぎ資料、新人向けマニュアルの整理など、旅館やホテルの定型文書ワークフローを標準化し、接客や判断に時間を戻します。',
  },
  {
    code: '03 / GOVERNANCE',
    title: '根拠検証・リスク管理・情報管理',
    body: '顧客情報や社内機密を入力しない運用ルール、AIの推測と事実の見分け方、複数AIによる点検手順まで、実務投入で外せない管理の考え方を網羅しています。',
  },
];

const LEARNING_LEVELS = [
  {
    lv: 'LV01',
    title: '質問設計と検証の型を固める',
    desc: '目的・対象・制約・禁止事項を切り分け、AIの回答をそのまま信じずに根拠と抜けを点検する実務の基本を整理します。',
  },
  {
    lv: 'LV02',
    title: '資料分析と実務ワークへ応用',
    desc: 'PDF・CSV・表データの読み解き方、複数AIでの役割分担、集客・採用・原価など宿泊現場の課題への組み込みを扱います。',
  },
  {
    lv: 'LV03',
    title: '組織で継続運用する設計',
    desc: '現場の判断基準と承認フローを残しながら、属人化しない宿×AIの運用体制を整えます。',
  },
];

const FAQ_ITEMS = [
  {
    q: 'AIをほとんど使ったことがなくても、Proから読んで大丈夫ですか？',
    a: 'この「宿とAI Pro」は、すでにChatGPTやGeminiなどを触ったことがある方向けの実践編です。まずは基礎から学びたい方は、入門ページの「宿とAI（https://innbuddy-japan.com/ai/）」から始めるのがおすすめです。',
    withBeginnerLink: true,
  },
  {
    q: '予約データやお客様の個人情報をAIに入力しても大丈夫ですか？',
    a: '実在のお客様・従業員の個人情報や社内限定資料、パスワードなどの入力は避けてください。各記事の練習プロンプトも、公開情報や独立した架空例を使う前提で設計しています。実務利用時は契約先サービスの規約と施設ルールを確認してください。',
    withBeginnerLink: false,
  },
  {
    q: 'ChatGPT・Gemini・Claudeのうち、どれを使うべきですか？',
    a: '一つのサービスに固定する必要はありません。記事内では「案を作る役」「弱点を点検する役」といった役割の分け方を解説しているため、普段使いやすいAIを組み合わせて運用できます。',
    withBeginnerLink: false,
  },
  {
    q: '200記事はどのように探すのが効率的ですか？',
    a: '目的別の5カテゴリページから読むか、全記事一覧ページ（/ai-pro/articles/）でキーワード・分野・レベル（LV01〜LV03）を組み合わせて検索できます。',
    withBeginnerLink: false,
  },
];

export default function AiProHomePage() {
  const summaries = getArticleSummaries();
  const categories = getUniqueCategoriesFromData();

  const pickedByCategory = categories
    .map((c) => summaries.find((a) => a.cat === c.meta.catName))
    .filter((a): a is ArticleSummary => a !== undefined);
  const extraArticle = summaries.find(
    (a) =>
      a.cat === 'AI TECHNIQUE' &&
      !pickedByCategory.some((p) => p.id === a.id)
  );
  const featured = extraArticle
    ? [...pickedByCategory, extraArticle]
    : pickedByCategory;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://innbuddy-japan.com/ai-pro/#webpage',
        url: 'https://innbuddy-japan.com/ai-pro/',
        name: '宿とAI Pro｜ホテル×AI・宿×AIの実践ガイド全200記事',
        description:
          'OTA対策、業務標準化、複数AI運用、リスク検証まで、ホテル・旅館の現場で使える実践ノウハウ全200記事を5カテゴリ別に体系化。',
        inLanguage: 'ja',
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <main className="bg-[#04070F] text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <HeroDeck categories={categories} />

      {/* 基礎から学びたい方向け CTA ＋ ヒーローから移動したナビボタン群 */}
      <section className="border-b border-white/10 bg-[#050A15] py-10 md:py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-teal-400/25 bg-gradient-to-r from-teal-950/60 via-slate-950/80 to-slate-950/80 p-6 md:flex-row md:items-center md:p-8">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-teal-300">
                FOR BEGINNERS
              </p>
              <h2 className="mt-1.5 text-lg font-extrabold text-white md:text-xl">
                これからAIを基礎から学びたい方はこちら
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                本ページ（宿とAI Pro）はある程度AIを使える方向けの実践編です。まずは基本操作や最初の使い方から始めたい方は、入門ガイドをご覧ください。
              </p>
            </div>
            <a
              href="https://innbuddy-japan.com/ai/"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal-300 px-6 py-3 text-sm font-bold text-[#04070F] transition hover:bg-teal-200"
            >
              <span>基礎から学ぶ（宿とAI）</span>
              <span aria-hidden>→</span>
            </a>
          </div>

          {/* ヒーローから移動したアクションボタン一式 */}
          <div className="mt-8 flex flex-col items-center gap-3.5 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-7 py-3 text-sm font-bold text-[#04070F] shadow-[0_0_24px_rgba(56,189,248,0.38)] transition hover:bg-sky-300"
              >
                <span>カテゴリから探す</span>
                <span aria-hidden>↓</span>
              </a>
              <Link
                href="/ai-pro/articles"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-slate-950/75 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-sky-300/70 hover:bg-slate-900/90"
              >
                <span>全{summaries.length}記事を検索する</span>
                <span aria-hidden>→</span>
              </Link>
            </div>

            <a
              href="https://innbuddy-japan.com/ai/"
              className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-teal-300/40 bg-teal-950/65 px-4 py-1.5 text-xs font-semibold text-teal-200 backdrop-blur-md transition hover:border-teal-300/80 hover:bg-teal-900/75"
            >
              <span className="rounded-full bg-teal-300/20 px-2 py-0.5 text-[10px] font-bold tracking-wider text-teal-200">
                入門編
              </span>
              <span>AIを基礎から学びたい方はこちら（宿とAI）</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ホテル×AI / 宿×AI でできること */}
      <section className="aipro-grid-subtle border-b border-white/10 bg-[#060B18] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
              WHY HOTEL × AI PRO
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white md:text-4xl">
              ホテル・旅館でAIを実務定着させる3つの領域
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
              「宿×AI」を単発の時短で終わらせず、業務ワークフローとして回すには設計と検証が欠かせません。
              現場の条件を整理し、人が確認すべきリスクと意思決定を明確にしながら、集客・運営・接客の質を引き上げます。
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {USE_CASES.map((u) => (
              <div
                key={u.code}
                className="rounded-2xl border border-white/10 bg-slate-950/75 p-6 backdrop-blur-sm"
              >
                <p className="font-mono text-[11px] font-bold tracking-widest text-sky-400">
                  {u.code}
                </p>
                <h3 className="mt-3 text-lg font-bold leading-snug text-white">
                  {u.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {u.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ピックアップ記事（蛍アニメーション追加） */}
      <section className="aipro-featured-bg aipro-grid-subtle relative overflow-hidden border-b border-white/10 py-20">
        <FireflyCanvas count={28} />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-sky-300">
                FEATURED GUIDES
              </p>
              <h2 className="aipro-glow-text mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                まずはここから読むピックアップ記事
              </h2>
            </div>
            <Link
              href="/ai-pro/articles"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sky-400/35 bg-slate-950/60 px-4 py-2 text-sm font-bold text-sky-200 backdrop-blur-md transition hover:border-sky-300 hover:bg-sky-400 hover:text-[#04070F]"
            >
              全{summaries.length}記事一覧・検索へ →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((article) => (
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
                    <span className="text-slate-300">{article.cat}</span>
                  </div>
                  <h3 className="text-base font-bold leading-snug text-white group-hover:text-sky-300">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300/85">
                    {article.desc}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
                  <span>読了目安 {article.rt}</span>
                  <span className="font-bold text-sky-300">読む →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* レベル別ステップ（蛍アニメーション追加） */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#060B18] py-20">
        <FireflyCanvas count={24} />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
            LEARNING PATH
          </p>
          <h2 className="aipro-glow-text mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
            LV01〜LV03で段階的に定着させる
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {LEARNING_LEVELS.map((item) => (
              <div
                key={item.lv}
                className="rounded-2xl border border-white/10 bg-slate-950/70 p-6 backdrop-blur-sm"
              >
                <span className="inline-block rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs font-bold text-sky-300">
                  {item.lv}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ（オーロラアニメーション追加） */}
      <section className="aipro-aurora-stage border-b border-white/10 py-20">
        <div aria-hidden="true" className="aipro-aurora-wrap">
          <div className="aipro-aurora-band aipro-aurora-band--1" />
          <div className="aipro-aurora-band aipro-aurora-band--2" />
          <div className="aipro-aurora-band aipro-aurora-band--3" />
          <div className="aipro-aurora-curtain" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-sky-300">
              FAQ
            </p>
            <h2 className="aipro-glow-text mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
              ホテル・旅館のAI活用に関するよくある質問
            </h2>
          </div>

          <dl className="mt-10 space-y-4">
            {FAQ_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/15 bg-slate-950/65 p-6 backdrop-blur-md"
              >
                <dt className="text-base font-bold text-white">Q. {item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate-200/90">
                  {item.withBeginnerLink ? (
                    <>
                      この「宿とAI Pro」は、すでにChatGPTやGeminiなどを触ったことがある方向けの実践編です。まずは基礎から学びたい方は、入門ページの{' '}
                      <a
                        href="https://innbuddy-japan.com/ai/"
                        className="font-bold text-teal-300 underline underline-offset-4 hover:text-teal-200"
                      >
                        宿とAI（基礎編）
                      </a>{' '}
                      から始めるのがおすすめです。
                    </>
                  ) : (
                    item.a
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 下部 CTA（public/library/aipro/cta-bg.png を置けばここに別画像を表示） */}
      <section className="aipro-cta-bg relative overflow-hidden py-24">
        <FireflyCanvas count={24} />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <h2 className="aipro-glow-text text-2xl font-extrabold tracking-tight text-white md:text-4xl">
            全{summaries.length}記事をキーワードで探す
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-200/90 md:text-base">
            「OTA」「口コミ」「マニュアル」「PDF」「情報管理」など、今抱えている現場の課題から記事を検索できます。
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/ai-pro/articles"
              className="rounded-full bg-sky-400 px-8 py-3.5 text-sm font-bold text-[#04070F] shadow-[0_0_24px_rgba(56,189,248,0.35)] transition hover:bg-sky-300"
            >
              全{summaries.length}記事一覧・検索を開く →
            </Link>
            <a
              href="https://innbuddy-japan.com/ai/"
              className="rounded-full border border-teal-300/45 bg-teal-950/60 px-7 py-3.5 text-sm font-bold text-teal-200 transition hover:border-teal-300/80 hover:bg-teal-900/70"
            >
              基礎から学びたい方はこちら →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}