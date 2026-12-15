import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import parse, {
  HTMLReactParserOptions,
  domToReact,
  Element,
  Text,
  DOMNode,
} from 'html-react-parser';
import articlesData from '@/data/wellbeingarticles.json';
import Sidebar from './Sidebar';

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
  markdown?: string;
  html: string;
}

function convertKanjiNumbers(text: string): string {
  const kanjiMap: { [key: string]: string } = {
    一: '1',
    二: '2',
    三: '3',
    四: '4',
    五: '5',
    六: '6',
    七: '7',
    八: '8',
    九: '9',
    〇: '0',
  };
  return text.replace(/[一二三四五六七八九〇]+/g, (match) => {
    return match
      .split('')
      .map((char) => kanjiMap[char] || char)
      .join('');
  });
}

export async function generateStaticParams() {
  const articles = articlesData as Article[];
  return articles.map((article) => ({
    slug: article.base_id,
  }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }> | { slug: string };
}): Promise<Metadata> {
  const params = await Promise.resolve(props.params);
  const slug = params.slug;
  const articles = articlesData as Article[];
  const article = articles.find((a) => a.base_id === slug);

  if (!article) {
    return {
      title: '記事が見つかりません | InnBuddy Well-being',
    };
  }

  const cleanCategory = article.category.split('/')[0].trim();
  const readerText = article.reader ? `${article.reader}向け` : 'ホテル・旅館向け';
  const seoTitle = `${article.title}｜【宿泊業・${cleanCategory}・${article.subcategory}】${readerText}実践解説 - InnBuddy`;

  const plainText = article.html
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const summaryBody =
    plainText.length > 105 ? `${plainText.slice(0, 105)}...` : plainText;
  const seoDescription = `【ホテル・旅館の${article.subcategory}対策】${summaryBody}（対象：${
    article.reader || '宿泊施設経営者・人事担当者'
  }）`;

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: `/wellbeing/articles/${slug}/`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: `https://innbuddy-japan.com/wellbeing/articles/${slug}/`,
      siteName: 'InnBuddy Well-being',
      locale: 'ja_JP',
      type: 'article',
    },
  };
}

export default async function ArticleDetailPage(props: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const params = await Promise.resolve(props.params);
  const slug = params.slug;
  const articles = articlesData as Article[];
  const article = articles.find((a) => a.base_id === slug);

  if (!article) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        articleSection: `${article.category} / ${article.subcategory}`,
        audience: {
          '@type': 'Audience',
          audienceType: article.reader || '宿泊施設経営者・人事担当者',
        },
        publisher: {
          '@type': 'Organization',
          name: 'InnBuddy Well-being',
          url: 'https://innbuddy-japan.com/wellbeing/',
        },
        mainEntityOfPage: `https://innbuddy-japan.com/wellbeing/articles/${article.base_id}/`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'InnBuddy',
            item: 'https://innbuddy-japan.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: '宿泊業界の採用・定着・組織づくり実践ガイド（全500記事）',
            item: 'https://innbuddy-japan.com/wellbeing/articles/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: `https://innbuddy-japan.com/wellbeing/articles/${article.base_id}/`,
          },
        ],
      },
    ],
  };

  const options: HTMLReactParserOptions = {
    replace: (domNode) => {
      if (domNode instanceof Element) {
        // 1. 「この記事は InnBuddy...」のblockquoteを完全削除
        if (domNode.name === 'blockquote') {
          let textContent = '';
          const extractText = (node: any) => {
            if (node.type === 'text') textContent += node.data;
            if (node.children) node.children.forEach(extractText);
          };
          extractText(domNode);
          if (
            textContent.includes('この記事は') &&
            textContent.includes('Knowledge Hub')
          ) {
            return <></>;
          }
        }

        // 2. 関連記事の「〇〇（記事ファイル）」の <ul> / <li> を検知してタイトル全体がクリックできるカードリスト化
        if (domNode.name === 'ul') {
          const childrenElements = (domNode.children || []).filter(
            (c): c is Element => c instanceof Element && c.name === 'li'
          );

          const hasArticleFileLink = childrenElements.some((li) => {
            let liText = '';
            const walk = (n: any) => {
              if (n.type === 'text') liText += n.data;
              if (n.children) n.children.forEach(walk);
            };
            walk(li);
            return liText.includes('記事ファイル');
          });

          if (hasArticleFileLink) {
            return (
              <div className="flex flex-col gap-2.5 my-6">
                {childrenElements.map((li, idx) => {
                  let fullText = '';
                  let href = '';
                  const walk = (n: any) => {
                    if (n.type === 'text') fullText += n.data;
                    if (n instanceof Element && n.name === 'a') {
                      href = n.attribs?.href || '';
                    }
                    if (n.children) n.children.forEach(walk);
                  };
                  walk(li);

                  // 「（記事ファイル）」や「(記事ファイル)」を除去して純粋な記事タイトルを抽出
                  const cleanTitle = convertKanjiNumbers(
                    fullText
                      .replace(/[（(]\s*記事ファイル\s*[）)]/g, '')
                      .replace(/記事ファイル/g, '')
                      .trim()
                  );

                  // href を正規のルートに変換（.md 除去またはタイトル一致検索）
                  let targetUrl = '';
                  if (href) {
                    const cleanSlug = href
                      .replace(/\.md$/, '')
                      .replace(/^\.\//, '')
                      .replace(/^\/wellbeing\/articles\//, '')
                      .replace(/\/$/, '');
                    targetUrl = `/wellbeing/articles/${cleanSlug}/`;
                  } else {
                    const matched = articles.find((a) => a.title === cleanTitle);
                    if (matched) {
                      targetUrl = `/wellbeing/articles/${matched.base_id}/`;
                    }
                  }

                  if (!targetUrl) {
                    return (
                      <div
                        key={idx}
                        className="px-4 py-3.5 rounded-xl bg-[#f4f8ee] border border-[#8fb339]/30 text-sm font-bold text-[#1a231c]"
                      >
                        {cleanTitle}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={idx}
                      href={targetUrl}
                      className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#f6faef] hover:bg-[#D3E173] border border-[#8fb339]/35 hover:border-[#3a5a40] text-[#1a231c] text-sm font-bold transition-all shadow-xs group"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-[#6D8346] group-hover:bg-[#3a5a40] shrink-0" />
                        <span className="leading-snug break-words">
                          {cleanTitle}
                        </span>
                      </span>
                      <span className="text-xs font-extrabold text-[#3a5a40] bg-white px-2.5 py-1 rounded-full shrink-0 transition-transform group-hover:translate-x-1">
                        記事を読む →
                      </span>
                    </Link>
                  );
                })}
              </div>
            );
          }
        }

        // 3. 「NEXT READ」およびIDコード段落のカード化
        if (domNode.name === 'p') {
          let textContent = '';
          const getPText = (node: any) => {
            if (node.type === 'text') textContent += node.data;
            if (node.children) node.children.forEach(getPText);
          };
          getPText(domNode);

          if (textContent.includes('NEXT READ')) {
            return (
              <div className="mt-14 mb-4 flex items-center gap-3">
                <span className="text-[11px] font-extrabold text-[#1a231c] bg-[#D3E173] uppercase tracking-[0.18em] px-3.5 py-1 rounded-full border border-[#3a5a40]/20">
                  NEXT READ
                </span>
                <span className="h-[1px] flex-1 bg-[#8fb339]/30" />
              </div>
            );
          }

          const articleIdRegex = /([A-Z]{2}\d{3})/;
          if (
            textContent.match(articleIdRegex) &&
            (textContent.includes('.') || textContent.includes('...'))
          ) {
            const match = textContent.match(articleIdRegex);
            if (match) {
              const targetId = match[1];
              const linkedArticle = articles.find((a) => a.id === targetId);
              if (linkedArticle) {
                return (
                  <Link
                    href={`/wellbeing/articles/${linkedArticle.base_id}/`}
                    className="flex items-center gap-3 px-4 py-3.5 my-2.5 bg-[#f6faef] hover:bg-[#D3E173] rounded-xl border border-[#8fb339]/35 hover:border-[#3a5a40] text-[#1a231c] text-sm font-bold transition-all shadow-xs w-full max-w-xl group"
                  >
                    <span className="bg-[#3a5a40] px-2.5 py-0.5 rounded text-[11px] text-[#D3E173] font-mono shrink-0">
                      {linkedArticle.id}
                    </span>
                    <span className="truncate flex-1">{linkedArticle.title}</span>
                    <span className="text-[#3a5a40] font-bold transition-transform group-hover:translate-x-1 transform shrink-0">
                      →
                    </span>
                  </Link>
                );
              }
            }
          }
        }

        // 4. 通常リンクの変換
        if (domNode.name === 'a') {
          const href = domNode.attribs?.href || '';

          if (href.endsWith('.md')) {
            const cleanSlug = href.replace(/\.md$/, '').replace(/^\.\//, '');
            return (
              <Link
                href={`/wellbeing/articles/${cleanSlug}/`}
                className="text-[#2c4a32] underline decoration-[#9ec244] decoration-2 underline-offset-4 hover:opacity-80 font-bold break-words"
              >
                {domToReact(domNode.children as DOMNode[], options)}
              </Link>
            );
          }

          if (href.startsWith('http://') || href.startsWith('https://')) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2c4a32] underline underline-offset-2 hover:opacity-80 font-medium break-all"
              >
                {domToReact(domNode.children as DOMNode[], options)}
              </a>
            );
          }

          return (
            <Link
              href={href}
              className="text-[#2c4a32] hover:underline font-bold break-words"
            >
              {domToReact(domNode.children as DOMNode[], options)}
            </Link>
          );
        }

        if (domNode.name === 'hr') {
          return <hr className="border-t-2 border-[#dce8c2] my-10" />;
        }

        const className = domNode.attribs?.class || '';

        // 記事タイトル (H1): 明るいライムグリーンベースのカバーデザイン
        if (className.includes('art-hl') || domNode.name === 'h1') {
          return (
            <h1 className="text-xl sm:text-2xl md:text-[28px] font-bold text-[#1a231c] bg-gradient-to-br from-[#dff0a8] via-[#d2e792] to-[#c4de79] border-2 border-[#9ec244]/50 border-b-4 border-b-[#3a5a40] p-6 sm:p-8 rounded-2xl leading-snug mb-9 tracking-tight break-words shadow-xs">
              {domToReact(domNode.children as DOMNode[], options)}
            </h1>
          );
        }

        // 大見出し (H2): 爽やかなライムグリーン帯＋濃緑左バー
        if (className.includes('art-h2') || domNode.name === 'h2') {
          return (
            <h2 className="text-lg sm:text-xl font-bold text-[#1a231c] bg-gradient-to-r from-[#e5f1c5] to-[#f2f8e2] border-l-[6px] border-[#3a5a40] px-5 py-3.5 rounded-r-xl mt-12 mb-6 leading-snug tracking-tight break-words">
              {domToReact(domNode.children as DOMNode[], options)}
            </h2>
          );
        }

        // 中見出し (H3): ペールライム背景＋ライムアクセントバー
        if (className.includes('art-h3') || domNode.name === 'h3') {
          return (
            <h3 className="text-base sm:text-lg font-bold text-[#243828] bg-[#f5faeb] border-l-4 border-[#9ec244] px-4 py-2.5 rounded-r-lg mt-9 mb-4 break-words">
              {domToReact(domNode.children as DOMNode[], options)}
            </h3>
          );
        }

        // 本文段落 (P)
        if (className.includes('art-p') || domNode.name === 'p') {
          return (
            <p className="text-[15px] md:text-base text-[#222b24] leading-[1.95] mb-6 tracking-wide break-words">
              {domToReact(domNode.children as DOMNode[], options)}
            </p>
          );
        }

        // 太字 (strong / b): ライムグリーンマーカー
        if (domNode.name === 'strong' || domNode.name === 'b') {
          return (
            <strong className="font-bold text-[#1a231c] bg-gradient-to-t from-[#D3E173]/75 via-[#D3E173]/40 to-transparent px-1 rounded-xs">
              {domToReact(domNode.children as DOMNode[], options)}
            </strong>
          );
        }

        // 計算式・引用ボックス (blockquote): ペールライム面＋ライム枠線
        if (className.includes('quote-box') || domNode.name === 'blockquote') {
          return (
            <blockquote className="bg-[#f6faed] border border-[#9ec244]/40 border-l-[5px] border-l-[#6D8346] p-5 sm:p-7 rounded-r-2xl my-8 text-[#1a231c] font-medium shadow-xs break-words">
              {domToReact(domNode.children as DOMNode[], options)}
            </blockquote>
          );
        }

        // 番号付きリスト
        if (domNode.name === 'ol') {
          return (
            <ol className="list-decimal pl-6 mb-8 bg-[#f7fbf0] border border-[#9ec244]/30 p-5 sm:p-6 rounded-xl text-[14px] md:text-[15px] text-[#243327] leading-[1.85] space-y-2.5 marker:text-[#3a5a40] marker:font-bold break-words">
              {domToReact(domNode.children as DOMNode[], options)}
            </ol>
          );
        }

        // 通常の箇条書きリスト (ul)
        if (className.includes('art-ul') || domNode.name === 'ul') {
          return (
            <ul className="list-disc pl-6 mb-8 bg-[#f4f9eb] border border-[#9ec244]/35 border-l-4 border-l-[#8fb339] p-5 sm:p-6 rounded-r-xl text-[15px] text-[#202d23] leading-[1.85] space-y-2 marker:text-[#3a5a40] break-words">
              {domToReact(domNode.children as DOMNode[], options)}
            </ul>
          );
        }

        if (domNode.name === 'li') {
          return (
            <li className="pl-1 leading-relaxed break-words">
              {domToReact(domNode.children as DOMNode[], options)}
            </li>
          );
        }
      }

      if (domNode instanceof Text) {
        if (domNode.data.trim() === '') return;
        const urlRegex = /(https?:\/\/[^\s()（）]+)/g;
        if (urlRegex.test(domNode.data)) {
          const parts = domNode.data.split(urlRegex);
          return (
            <>
              {parts.map((part: string, i: number) =>
                urlRegex.test(part) ? (
                  <a
                    key={i}
                    href={part}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2c4a32] underline underline-offset-2 break-all hover:opacity-80 font-medium"
                  >
                    {part}
                  </a>
                ) : (
                  convertKanjiNumbers(part)
                )
              )}
            </>
          );
        }
        return <>{convertKanjiNumbers(domNode.data)}</>;
      }
    },
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-[#f3f8ea] min-h-screen text-[#1a231c] font-sans flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* #C7DC68 のライムグリーンアクセントヘッダー */}
      <header className="w-full bg-[#C7DC68] sticky top-0 z-50 shadow-sm border-b border-[#3a5a40]/15 py-3.5 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <Link
            href="/wellbeing/articles/"
            className="text-xs md:text-sm font-bold text-[#1a231c] hover:text-[#3a5a40] flex items-center gap-1.5 transition-colors bg-white/90 hover:bg-white px-3.5 py-1.5 rounded-full shadow-xs shrink-0"
          >
            <span>←</span> 記事一覧へ戻る
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-[#1a231c] bg-white/95 px-3.5 py-1 rounded-full shadow-xs border border-[#3a5a40]/15">
              {article.no}
            </span>
          </div>
        </div>
      </header>

      {/* メインレイアウト */}
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 mt-6 sm:mt-8 mb-24 flex flex-col lg:flex-row gap-8 items-start flex-grow">
        {/* 左側: 記事コンテンツ */}
        <main className="w-full min-w-0 lg:w-[70%] bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-[#9ec244]/30 p-5 sm:p-8 md:p-12">
          {/* カテゴリ＆対象読者メタバー */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-7 pb-5 border-b border-[#e5f0c6]">
            <span className="text-xs font-extrabold text-[#1a231c] px-3.5 py-1.5 bg-[#D3E173] rounded-full shadow-xs">
              {article.category}
            </span>
            <span className="text-xs font-bold text-[#2b4531] px-3.5 py-1.5 bg-[#eef6db] rounded-full">
              {article.subcategory}
            </span>
            <div className="w-full sm:w-auto sm:ml-auto flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#3f5443] mt-1 sm:mt-0">
              <span className="bg-[#f6faef] border border-[#9ec244]/30 px-2.5 py-1 rounded-md">
                {article.type}
              </span>
              <span className="bg-[#f6faef] border border-[#9ec244]/30 px-2.5 py-1 rounded-md">
                対象: {article.reader}
              </span>
            </div>
          </div>

          <div className="article-content w-full min-w-0 break-words [overflow-wrap:anywhere]">
            {parse(article.html, options)}
          </div>
        </main>

        {/* 右側: サイドバー */}
        <aside className="w-full min-w-0 lg:w-[30%] lg:sticky lg:top-[84px] self-start">
          <Sidebar
            articles={articles}
            currentBaseId={article.base_id}
            currentCategory={article.category}
          />
        </aside>
      </div>

      {/* フッター（ライムグリーン×深緑の爽やかなコントラスト） */}
      <footer className="w-full bg-[#2e4933] text-white pt-16 pb-14 px-6 relative mt-auto overflow-hidden border-t-4 border-[#C7DC68]">
        <div className="max-w-[1400px] mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                href="/wellbeing/#top"
                className="text-2xl font-bold text-[#D3E173] flex items-center gap-2 mb-4"
              >
                <span>
                  InnBuddy <span className="font-light text-white">Well-being</span>
                </span>
              </Link>
              <p className="text-xs sm:text-sm text-gray-200 max-w-sm mb-6 font-medium leading-relaxed">
                宿泊業界の未来を創る、HRと組織づくりのための専門メディア。スタッフの充足感が、最高のサービスを生み出します。
              </p>
            </div>
            <div className="pt-2 text-[10px] sm:text-xs text-white/60 font-medium">
              &copy; 2026 InnBuddy Well-being. All rights reserved.
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 text-xs font-semibold">
            <div>
              <h4 className="font-bold text-[#D3E173] mb-4 uppercase tracking-wider border-b border-[#D3E173]/30 pb-2 inline-block">
                MENU
              </h4>
              <ul className="space-y-3 font-medium text-gray-200">
                <li>
                  <a
                    href="https://innbuddy-japan.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D3E173] transition-colors"
                  >
                    InnBuddyとは
                  </a>
                </li>
                <li>
                  <a
                    href="https://innbuddy-japan.com/team/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D3E173] transition-colors"
                  >
                    運営チーム
                  </a>
                </li>
                <li>
                  <a
                    href="https://innbuddy-japan.com/library/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D3E173] transition-colors"
                  >
                    他のメディアも見る
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#D3E173] mb-4 uppercase tracking-wider border-b border-[#D3E173]/30 pb-2 inline-block">
                SUPPORT
              </h4>
              <ul className="space-y-3 font-medium text-gray-200">
                <li>
                  <a
                    href="https://innbuddy-japan.com/contact/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D3E173] transition-colors"
                  >
                    お問い合わせ
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-start items-start">
              <h4 className="font-bold text-[#D3E173] mb-4 uppercase tracking-wider border-b border-[#D3E173]/30 pb-2 inline-block">
                AUDIT
              </h4>
              <Link
                href="/wellbeing/#top"
                className="inline-block bg-[#C7DC68] text-[#1a231c] hover:bg-[#D3E173] px-6 py-2.5 rounded-full font-extrabold transition-all text-xs shadow-md"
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