'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import {
  otaArticles,
  officialReferences,
  type ArticleBlock,
  type InlineSegment,
  type RichTableCell,
  type CtaPayload,
} from '../../articlesData'
import '../../ota.css'
import '../../ota-mobile-fixes.css'

function isExternalHref(url: string): boolean {
  try {
    const parsed = new URL(url)
    return parsed.hostname !== 'innbuddy-japan.com'
  } catch {
    return false
  }
}

function renderSegments(segments: InlineSegment[], keyPrefix: string) {
  return segments.map((seg, idx) => {
    const key = `${keyPrefix}-${idx}`
    if (seg.type === 'bold') {
      return <strong key={key}>{seg.text}</strong>
    }
    if (seg.type === 'link') {
      const ext = isExternalHref(seg.url)
      const inner = seg.bold ? <strong>{seg.text}</strong> : seg.text
      return (
        <a
          key={key}
          href={seg.url}
          className="ib-x-inline-link"
          target={ext ? '_blank' : undefined}
          rel={ext ? 'noopener noreferrer' : undefined}
        >
          {inner}
        </a>
      )
    }
    if (seg.text.includes('\n')) {
      return (
        <React.Fragment key={key}>
          {seg.text.split('\n').map((line, li) => (
            <React.Fragment key={`${key}-br-${li}`}>
              {li > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </React.Fragment>
      )
    }
    return <React.Fragment key={key}>{seg.text}</React.Fragment>
  })
}

function isNumericCell(text: string): boolean {
  const c = text.trim()
  if (!c) return false
  return (
    /^[+\-−約]?[\d,.]+\s*(%|万人泊|億|万人|円|泊|ドル|pt|ポイント|位)?$/.test(c) ||
    c === '―'
  )
}

function getDeltaKind(text: string): 'pos' | 'neg' | null {
  const c = text.trim()
  if (/^\+[\d,.]+%$/.test(c)) return 'pos'
  if (/^[−\-][\d,.]+%$/.test(c)) return 'neg'
  return null
}

function isSummaryRow(firstCellText: string): boolean {
  return [
    '全国',
    '全国籍平均',
    '限界利益の増加',
    '手残り',
    '日本（参考）',
    '客室稼働率（全体）',
  ].includes(firstCellText.trim())
}

function RenderCtaBanner({ cta }: { cta: CtaPayload }) {
  const ext = isExternalHref(cta.url)
  const buttonLabel =
    cta.variant === 'consultStrong'
      ? '相談はこちらから'
      : cta.variant === 'consult'
        ? '無料相談へ'
        : '資料を見る'
  return (
    <div className={`ib-x-cta is-${cta.variant}`}>
      <div className="ib-x-cta-body">
        <p className="ib-x-cta-eyebrow">{cta.eyebrow}</p>
        <p className="ib-x-cta-title">{cta.label}</p>
        {cta.note && <p className="ib-x-cta-note">{cta.note}</p>}
      </div>
      <a
        href={cta.url}
        className="ib-x-cta-btn"
        target={ext ? '_blank' : undefined}
        rel={ext ? 'noopener noreferrer' : undefined}
      >
        <span>{buttonLabel}</span>
        <span aria-hidden="true">→</span>
      </a>
    </div>
  )
}

function RenderRichCell(cell: RichTableCell, keyPrefix: string, isHeatmap?: boolean) {
  const delta = !isHeatmap ? getDeltaKind(cell.text) : null
  if (delta) {
    return <span className={`ib-x-delta is-${delta}`}>{cell.text}</span>
  }
  return renderSegments(cell.segments, keyPrefix)
}

function RenderBlock({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>

    case 'richP':
      return <p>{renderSegments(block.segments, 'rp')}</p>

    case 'h3':
      return <h3 className="ib-article-h3">{block.text}</h3>

    case 'ul':
      return (
        <ul className="ib-article-list">
          {block.items.map((item, i) => (
            <li key={i}>
              {item.bold && <strong>{item.bold}：</strong>}
              {item.text}
            </li>
          ))}
        </ul>
      )

    case 'richUl':
      return (
        <ul className="ib-article-list">
          {block.items.map((segs, i) => (
            <li key={i}>{renderSegments(segs, `rul-${i}`)}</li>
          ))}
        </ul>
      )

    case 'ol':
      return (
        <ol className="ib-article-list ib-article-list-ol">
          {block.items.map((item, i) => (
            <li key={i}>
              {item.bold && <strong>{item.bold}：</strong>}
              {item.text}
            </li>
          ))}
        </ol>
      )

    case 'richOl':
      return (
        <ol className="ib-article-list ib-article-list-ol">
          {block.items.map((segs, i) => (
            <li key={i}>{renderSegments(segs, `rol-${i}`)}</li>
          ))}
        </ol>
      )

    case 'box':
      return (
        <div
          className={`ib-callout ${
            block.variant === 'criteria' ? 'ib-callout-criteria' : 'ib-callout-steps'
          }`}
        >
          <h4>{block.title}</h4>
          {block.text && <p>{block.text}</p>}
          {block.items &&
            (block.ordered ? (
              <ol>
                {block.items.map((it, idx) => (
                  <li key={idx}>{it}</li>
                ))}
              </ol>
            ) : (
              <ul>
                {block.items.map((it, idx) => (
                  <li key={idx}>{it}</li>
                ))}
              </ul>
            ))}
        </div>
      )

    case 'table':
      return (
        <div className="ib-table-container">
          <div className="ib-table-scroll">
            <table className="ib-table">
              <thead>
                <tr>
                  {block.headers.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className={cIdx === 0 ? 'ib-td-lead' : ''}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && <p className="ib-fig-caption">{block.caption}</p>}
        </div>
      )

    case 'richTable': {
      const colIsNum = block.headers.map((_, ci) => {
        if (ci === 0) return false
        const nonEmpty = block.rows.map((r) => r[ci]?.text ?? '').filter(Boolean)
        if (nonEmpty.length === 0) return false
        return nonEmpty.filter(isNumericCell).length / nonEmpty.length >= 0.6
      })
      return (
        <div className="ib-table-container">
          <div className="ib-table-scroll">
            <table
              className={`ib-table ib-x-table${
                block.isHeatmap ? ' ib-x-table-heatmap' : ''
              }`}
            >
              <thead>
                <tr>
                  {block.headers.map((h, i) => (
                    <th key={i} className={colIsNum[i] ? 'is-num' : undefined}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={
                      isSummaryRow(row[0]?.text ?? '') ? 'ib-x-row-summary' : undefined
                    }
                  >
                    {row.map((cell, cIdx) => {
                      const cls: string[] = []
                      if (cIdx === 0) cls.push('ib-td-lead')
                      if (colIsNum[cIdx]) cls.push('is-num')
                      if (block.isHeatmap && cIdx > 0 && cell.isBold) cls.push('ib-x-peak')
                      return (
                        <td
                          key={cIdx}
                          className={cls.length > 0 ? cls.join(' ') : undefined}
                        >
                          {RenderRichCell(cell, `rt-${rIdx}-${cIdx}`, block.isHeatmap)}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && <p className="ib-fig-caption">{block.caption}</p>}
        </div>
      )
    }

    case 'source':
      return <p className="ib-x-source">{renderSegments(block.segments, 'src')}</p>

    case 'planExample':
      return (
        <div className="ib-x-plan">
          <span className="ib-x-plan-badge">PLAN IDEA / プラン名の例</span>
          <span className="ib-x-plan-text">{renderSegments(block.segments, 'plan')}</span>
        </div>
      )

    case 'advice':
      return (
        <aside className="ib-x-advice">
          <span className="ib-x-advice-label">InnBuddy アドバイス</span>
          <div>{renderSegments(block.segments, 'adv')}</div>
        </aside>
      )

    case 'calloutNote':
      return <aside className="ib-x-note">{renderSegments(block.segments, 'note')}</aside>

    case 'cta':
      return <RenderCtaBanner cta={block} />

    case 'faq':
      return (
        <div className="ib-x-faq-list">
          {block.items.map((item, idx) => (
            <details key={idx} className="ib-x-faq-item" open={idx === 0}>
              <summary>
                <span className="ib-x-faq-q-wrap">
                  <span className="ib-x-faq-q" aria-hidden="true">
                    Q
                  </span>
                  <span>{item.question}</span>
                </span>
                <span className="ib-x-faq-plus" aria-hidden="true">
                  ＋
                </span>
              </summary>
              <div className="ib-x-faq-answer">
                {renderSegments(item.answer, `faq-${idx}`)}
              </div>
            </details>
          ))}
        </div>
      )

    case 'hub':
      return (
        <div className="ib-diagram-card">
          <div className="ib-hub-center">{block.center}</div>
          <div className="ib-hub-spokes">
            {block.spokes.map((s, i) => (
              <span key={i} className="ib-hub-pill">
                {s}
              </span>
            ))}
          </div>
          <p className="ib-fig-caption">{block.caption}</p>
        </div>
      )

    case 'matrix':
      return (
        <div className="ib-diagram-card">
          <div className="ib-diagram-title">{block.title}</div>
          <div className="ib-matrix-axis">
            <span>{block.xAxisLeft}</span>
            <span>{block.xAxisRight}</span>
          </div>
          <div className="ib-matrix-grid">
            {block.cells.map((cell, idx) => (
              <div key={idx} className={`ib-matrix-cell ib-tone-${cell.tone}`}>
                <div className="ib-matrix-badge">{cell.badge}</div>
                <ul>
                  {cell.items.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {block.caption && <p className="ib-fig-caption">{block.caption}</p>}
        </div>
      )

    case 'pyramid':
      return (
        <div className="ib-diagram-card">
          <div className="ib-diagram-title">{block.title}</div>
          <div className="ib-pyramid-wrap">
            {block.layers.map((layer, idx) => {
              const widthPct = Math.min(100, 48 + idx * 17)
              return (
                <div
                  key={idx}
                  className={`ib-pyramid-layer ib-pyramid-lv-${idx + 1}`}
                  style={{ width: `${widthPct}%` }}
                >
                  <strong>{layer.label}</strong>
                  {layer.sub && <span>{layer.sub}</span>}
                </div>
              )
            })}
          </div>
          {block.caption && <p className="ib-fig-caption">{block.caption}</p>}
        </div>
      )

    case 'flow':
      return (
        <div className="ib-diagram-card">
          <div className="ib-diagram-title">{block.title}</div>
          <div
            className={
              block.direction === 'horizontal' ? 'ib-flow-horizontal' : 'ib-flow-vertical'
            }
          >
            {block.steps.map((st, idx) => (
              <React.Fragment key={idx}>
                <div className="ib-flow-step">
                  <span className="ib-flow-badge">{st.step}</span>
                  <strong>{st.title}</strong>
                  <p>{st.desc}</p>
                </div>
                {idx < block.steps.length - 1 && (
                  <div className="ib-flow-arrow" aria-hidden="true">
                    {block.direction === 'horizontal' ? '→' : '↓'}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          {block.caption && <p className="ib-fig-caption">{block.caption}</p>}
        </div>
      )

    case 'revenueBars':
      return (
        <div className="ib-diagram-card">
          <div className="ib-diagram-title">{block.title}</div>
          <div className="ib-rev-bars">
            <div className="ib-rev-col">
              <div className="ib-rev-head">OTA経由（高負担例）</div>
              <div className="ib-rev-stack">
                <div className="ib-rev-seg ib-seg-cost" style={{ height: '20%' }}>
                  変動費 20%
                </div>
                <div className="ib-rev-seg ib-seg-fee" style={{ height: '15%' }}>
                  手数料等 15%
                </div>
                <div className="ib-rev-seg ib-seg-profit" style={{ height: '65%' }}>
                  施設粗利 65%
                </div>
              </div>
            </div>
            <div className="ib-rev-col">
              <div className="ib-rev-head ib-rev-head-direct">自社サイト直販</div>
              <div className="ib-rev-stack">
                <div className="ib-rev-seg ib-seg-cost" style={{ height: '20%' }}>
                  変動費 20%
                </div>
                <div className="ib-rev-seg ib-seg-sys" style={{ height: '5%' }}>
                  決済・システム 5%
                </div>
                <div className="ib-rev-seg ib-seg-profit-direct" style={{ height: '75%' }}>
                  施設粗利 75%
                </div>
              </div>
            </div>
          </div>
          <p className="ib-fig-caption">{block.caption}</p>
        </div>
      )

    default:
      return null
  }
}

export default function ArticleDetailClient() {
  const params = useParams()
  const slug = typeof params?.slug === 'string' ? params.slug : ''
  const currentIndex = otaArticles.findIndex((item) => item.slug === slug)
  const article = currentIndex >= 0 ? otaArticles[currentIndex] : otaArticles[0]
  const activeIdx = currentIndex >= 0 ? currentIndex : 0

  const prevArticle = activeIdx > 0 ? otaArticles[activeIdx - 1] : null
  const nextArticle = activeIdx < otaArticles.length - 1 ? otaArticles[activeIdx + 1] : null

  // 関連記事を優先して最大4件表示
  const relatedPool = (article.relatedSlugs ?? [])
    .map((rel) => otaArticles.find((a) => a.slug === rel.slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .filter((a) => a.slug !== article.slug)
  const otherArticles = [
    ...relatedPool,
    ...otaArticles.filter(
      (item) =>
        item.slug !== article.slug && !relatedPool.some((r) => r.slug === item.slug)
    ),
  ].slice(0, 4)

  const referencesList =
    article.references && article.references.length > 0
      ? article.references
      : officialReferences

  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem('innbuddy_ota_checks_v1')
      if (saved) setCheckedMap(JSON.parse(saved))
    } catch {
      // ignore storage error
    }
  }, [])

  const toggleCheck = (key: string) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      try {
        localStorage.setItem('innbuddy_ota_checks_v1', JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  return (
    <main className="ota-page-root">
      {/* HEADER */}
      <header className="site-header">
        <Link href="/ota" className="logo">
          InnBuddy<small>OTA</small>
        </Link>
        <nav>
          <Link href="/ota/articles">記事一覧</Link>
          <Link href="/ota">OTA運用代行トップへ</Link>
          <a
            href="https://innbuddy-japan.com/contact"
            target="_blank"
            rel="noopener noreferrer"
          >
            無料相談
          </a>
        </nav>
      </header>

      {/* ARTICLE HEADER */}
      <article>
        <header className="article-detail-header">
          <div className="article-detail-wrap">
            <nav className="breadcrumb-nav" aria-label="パンくずリスト">
              <Link href="/ota">OTA運用代行トップ</Link>
              <span>/</span>
              <Link href="/ota/articles">記事一覧</Link>
              <span>/</span>
              <span>ARTICLE {article.number}</span>
            </nav>

            <span className="services-kicker">{article.category}</span>
            <h1 className="article-detail-title">{article.title}</h1>
            <div className="article-card-meta">
              {article.author && (
                <>
                  <span>{article.author}</span>
                  <span>·</span>
                </>
              )}
              <span>
                {article.dateLabel ? article.dateLabel : `公開日: ${article.publishedAt}`}
              </span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
            <figure className="article-detail-cover">
              <img src={article.image} alt={article.ogAlt ?? article.title} />
            </figure>
          </div>
        </header>

        {/* ARTICLE BODY */}
        <div className="article-detail-body">
          <div className="article-detail-wrap">
            {article.leadParagraphs && article.leadParagraphs.length > 0 ? (
              <div className="article-lead-box">
                {article.leadParagraphs.map((segs, idx) => (
                  <p key={idx}>{renderSegments(segs, `lead-${idx}`)}</p>
                ))}
              </div>
            ) : (
              <p className="article-lead-box">{article.lead}</p>
            )}

            {/* 要点・結論ボックス（新規インバウンド記事用） */}
            {article.highlights && article.highlights.length > 0 && (
              <section className="ib-x-highlights" aria-label="この記事の要点">
                <p className="ib-x-highlights-kicker">KEY TAKEAWAYS</p>
                <h2 className="ib-x-highlights-title">
                  {article.highlightsTitle ?? 'この記事の要点'}
                </h2>
                <ul className="ib-x-highlights-list">
                  {article.highlights.map((segs, idx) => (
                    <li key={idx}>{renderSegments(segs, `hl-${idx}`)}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* リード直後の無料資料ダウンロードCTA */}
            {article.leadCta && <RenderCtaBanner cta={article.leadCta} />}

            {/* 記事内目次 */}
            <nav className="ib-toc-box" aria-label="この記事の目次">
              <div className="ib-toc-title">
                この記事の内容（全{article.sections.length}章）
              </div>
              <ol className="ib-toc-list">
                {article.sections.map((sec, idx) => (
                  <li key={`${sec.heading}-${idx}`}>
                    <a href={`#sec-${idx + 1}`}>{sec.heading}</a>
                  </li>
                ))}
                {article.checklists && article.checklists.length > 0 && (
                  <li>
                    <a href="#sec-checklist">
                      実務セルフチェックリスト＆最初の1週間アクションプラン
                    </a>
                  </li>
                )}
              </ol>
            </nav>

            {/* 各セクション本文＆リッチ図表ブロック */}
            {article.sections.map((sec, sIdx) => (
              <section
                key={`${sec.heading}-${sIdx}`}
                id={`sec-${sIdx + 1}`}
                className="article-body-section ib-section-anchor"
              >
                <h2>{sec.heading}</h2>
                {sec.blocks && sec.blocks.length > 0
                  ? sec.blocks.map((block, bIdx) => (
                      <RenderBlock key={bIdx} block={block} />
                    ))
                  : sec.body.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
              </section>
            ))}

            {/* インタラクティブ・セルフチェックリスト */}
            {article.checklists && article.checklists.length > 0 && (
              <section
                id="sec-checklist"
                className="article-body-section ib-section-anchor"
              >
                <h2>実務セルフチェックリスト</h2>
                <p className="ib-check-note">
                  クリックして自施設の運用状況をチェックできます（チェック状態はブラウザに自動保存されます）。
                </p>
                {article.checklists.map((group, gIdx) => (
                  <div key={group.groupTitle} className="ib-checklist-card">
                    <h3 className="ib-checklist-title">{group.groupTitle}</h3>
                    <ul className="ib-checklist-ul">
                      {group.items.map((item, iIdx) => {
                        const key = `${article.slug}-${gIdx}-${iIdx}`
                        const checked = !!checkedMap[key]
                        return (
                          <li key={key}>
                            <label
                              className={`ib-check-label ${checked ? 'is-checked' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleCheck(key)}
                              />
                              <span>{item}</span>
                            </label>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </section>
            )}

            {/* 最初の1週間のアクションプラン */}
            {article.actionPlan && article.actionPlan.length > 0 && (
              <div className="ib-action-plan">
                <h3>明日から始める「最初の1週間」アクションプラン</h3>
                <div className="ib-action-rows">
                  {article.actionPlan.map((plan) => (
                    <div key={plan.day} className="ib-action-row">
                      <span className="ib-action-day">{plan.day}</span>
                      <span className="ib-action-task">{plan.task}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 関連する記事への内部リンク */}
            {article.relatedSlugs && article.relatedSlugs.length > 0 && (
              <div className="ib-related-box">
                <div className="ib-related-heading">あわせて読みたい関連テーマ</div>
                <ul>
                  {article.relatedSlugs.map((rel) => (
                    <li key={rel.slug}>
                      <Link href={`/ota/articles/${rel.slug}`}>→ {rel.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 前後の記事ナビゲーション */}
            <div className="ib-prev-next-grid">
              {prevArticle ? (
                <Link
                  href={`/ota/articles/${prevArticle.slug}`}
                  className="ib-prev-next-card"
                >
                  <span className="ib-pn-label">
                    ← 前の記事（ARTICLE {prevArticle.number}）
                  </span>
                  <strong className="ib-pn-title">{prevArticle.title}</strong>
                </Link>
              ) : (
                <div />
              )}
              {nextArticle ? (
                <Link
                  href={`/ota/articles/${nextArticle.slug}`}
                  className="ib-prev-next-card ib-pn-right"
                >
                  <span className="ib-pn-label">
                    次の記事（ARTICLE {nextArticle.number}） →
                  </span>
                  <strong className="ib-pn-title">{nextArticle.title}</strong>
                </Link>
              ) : (
                <div />
              )}
            </div>

            {/* 一次情報・出典・免責事項 */}
            <div className="ib-references-box">
              <div className="ib-references-title">
                {article.references && article.references.length > 0
                  ? '参考文献・一次情報源'
                  : '参考文献・一次情報源（シリーズ共通）'}
              </div>
              <ul>
                {referencesList.map((ref, idx) => (
                  <li key={`${ref.name}-${idx}`}>
                    {ref.url ? (
                      <a href={ref.url} target="_blank" rel="noopener noreferrer">
                        {ref.name}
                      </a>
                    ) : (
                      <span>{ref.name}</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="ib-disclaimer">
                ※OTA各社の手数料率・掲載順位アルゴリズム・プログラム条件等は契約内容や時期により変更される場合があります。最新情報は各OTAの公式パートナー画面をご確認ください。記事内の試算・仮想ケースは理解のためのシミュレーションであり、特定施設での成果を保証するものではありません。
              </p>
            </div>

            {/* 記事一覧へ戻る導線 & トップページ導線 */}
            <div className="article-nav-footer">
              <Link href="/ota/articles" className="btn-back-list">
                ← 記事一覧ページへ戻る
              </Link>
              <Link href="/ota" className="btn-back-ota">
                OTA運用代行サービス詳細を見る →
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* OTHER ARTICLES */}
      <section className="dark section">
        <div className="wrap">
          <div className="articles-heading-row">
            <div>
              <p className="section-kicker">MORE ARTICLES</p>
              <h2 style={{ fontSize: '28px', marginBottom: 0 }}>
                その他のOTA運用コラム
              </h2>
            </div>
            <Link href="/ota/articles" className="articles-all-link">
              全{otaArticles.length}記事の一覧を見る
            </Link>
          </div>

          <div
            className="articles-cards-grid"
            style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}
          >
            {otherArticles.map((other) => (
              <Link
                href={`/ota/articles/${other.slug}`}
                key={other.slug}
                className="article-card"
              >
                <div className="article-card-thumb">
                  <img src={other.image} alt={other.ogAlt ?? other.title} />
                  <span className="article-card-badge">
                    #{other.number} {other.category}
                  </span>
                </div>
                <div className="article-card-body">
                  <div className="article-card-meta">
                    <span>{other.publishedAt}</span>
                    <span>·</span>
                    <span>{other.readTime}</span>
                  </div>
                  <h3 className="article-card-title">{other.title}</h3>
                  <span className="article-card-readmore">この記事を読む →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ota-footer-new">
        <div className="ota-footer-wrap">
          <div className="ota-footer-brand-row">
            <div className="ota-footer-logo">InnBuddy</div>
            <span className="ota-footer-tag">ABOUT INNBUDDY</span>
          </div>
          <p className="ota-footer-desc">
            InnBuddyは、ホテル・旅館のオンライン販売を支援するサービスです。
            <br />
            OTA運用を中心に、施設ごとの課題や販売状況を理解しながら、必要なサポートを行っています。
          </p>
          <div className="ota-footer-links-row">
            <div className="ota-footer-links-group">
              <Link href="/ota/articles">記事一覧</Link>
              <Link href="/ota">OTA運用代行トップ</Link>
              <a
                href="https://innbuddy-japan.com/contact"
                target="_blank"
                rel="noopener noreferrer"
              >
                お問い合わせ
              </a>
            </div>
            <span className="ota-footer-copy">InnBuddy All rights reserved.</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
