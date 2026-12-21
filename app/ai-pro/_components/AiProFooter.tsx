import Link from 'next/link';
import {
  getArticleSummaries,
  getUniqueCategoriesFromData,
} from '@/lib/aipro';

const SERVICE_LINKS = [
  {
    label: 'ブランドサイト',
    href: 'https://innbuddy-japan.com/',
    desc: 'InnBuddy 公式サイト',
  },
  {
    label: '市場レポート',
    href: 'https://innbuddy-japan.com/analysis/',
    desc: '宿泊市場データ・分析',
  },
  {
    label: 'OTAコンサルティング',
    href: 'https://innbuddy-japan.com/ota/',
    desc: 'OTA最適化・売上支援',
  },
  {
    label: 'インバウンド集客強化',
    href: 'https://innbuddy-japan.com/inbound/',
    desc: '海外ゲスト集客支援',
  },
  {
    label: '運営メディア一覧',
    href: 'https://innbuddy-japan.com/library/',
    desc: '宿泊運営ノウハウ集',
  },
  {
    label: '問い合わせ',
    href: 'https://innbuddy-japan.com/contact/',
    desc: 'ご相談・お問い合わせ',
  },
];

export default function AiProFooter() {
  const categories = getUniqueCategoriesFromData();
  const totalCount = getArticleSummaries().length;

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#03050B] text-slate-200">
      <img
        src="/library/aipro/footer-bg.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#03050B]/65 via-[#03050B]/45 to-[#03050B]/75"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1.1fr]">
          <div>
            <Link href="/ai-pro" className="inline-flex items-center gap-3">
              <span className="inline-flex items-baseline text-[24px] leading-none tracking-[-0.02em] text-white">
                <span className="pr-[0.04em] font-serif font-normal italic">Inn</span>
                <span className="font-sans font-medium">Buddy</span>
                <span
                  aria-hidden="true"
                  className="ml-[0.06em] inline-block h-[0.2em] w-[0.2em] rounded-full bg-[#EA580C]"
                />
                <span className="sr-only">.</span>
              </span>
              <span aria-hidden="true" className="h-4 w-px bg-white/25" />
              <span className="text-base font-extrabold tracking-tight text-white">
                宿とAI <span className="text-sky-400">Pro</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-100/90 drop-shadow-[0_1px_10px_rgba(3,5,11,0.9)]">
              ある程度AIを使えるホテル・旅館・宿泊施設の運営者・担当者向け実践メディア。
              条件設計・検証・業務組み込み・複数AIの役割分担まで全{totalCount}記事を体系化しています。
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/ai-pro/articles"
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-400 px-4 py-2 text-xs font-bold text-[#04070F] transition hover:bg-sky-300"
              >
                全{totalCount}記事検索 →
              </Link>
              <a
                href="https://innbuddy-japan.com/ai/"
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/45 bg-teal-950/70 px-4 py-2 text-xs font-bold text-teal-200 backdrop-blur-sm transition hover:border-teal-300/85"
              >
                基礎編（宿とAI）へ →
              </a>
            </div>
          </div>

          <div className="drop-shadow-[0_1px_10px_rgba(3,5,11,0.9)]">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-300">
              CATEGORIES
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/ai-pro#categories"
                  className="text-slate-100 transition hover:text-sky-300"
                >
                  カテゴリ一覧（トップ）
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-pro/articles"
                  className="text-slate-100 transition hover:text-sky-300"
                >
                  全{totalCount}記事一覧・検索
                </Link>
              </li>
              {categories.map((c) => (
                <li key={c.meta.slug}>
                  <Link
                    href={`/ai-pro/category/${c.meta.slug}`}
                    className="inline-flex items-center gap-2 text-slate-100/90 transition hover:text-sky-300"
                  >
                    <span className="font-mono text-[10px] text-sky-200/80">
                      {c.meta.code}
                    </span>
                    <span>{c.meta.label}</span>
                    <span className="font-mono text-[11px] text-slate-300/80">
                      ({c.count})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-sky-300 drop-shadow-[0_1px_10px_rgba(3,5,11,0.9)]">
              INNBUDDY JAPAN
            </h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-[#04070F]/65 px-3.5 py-2.5 text-sm backdrop-blur-md transition hover:border-sky-400/60 hover:bg-sky-400/15"
                  >
                    <div>
                      <span className="block font-semibold text-white group-hover:text-sky-200">
                        {item.label}
                      </span>
                      <span className="block text-[11px] text-slate-300">
                        {item.desc}
                      </span>
                    </div>
                    <span
                      aria-hidden
                      className="text-xs text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-300"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-6 text-center text-xs text-slate-200/85 drop-shadow-[0_1px_8px_rgba(3,5,11,0.9)]">
          <p>© {new Date().getFullYear()} InnBuddy Japan / 宿とAI Pro</p>
        </div>
      </div>
    </footer>
  );
}