import type { Metadata } from 'next'
import { articles } from '../../data'
import ArticleClient from './ArticleClient'

// 完全静的化と不正パスでのSSR防止
export const dynamic = 'force-static'
export const dynamicParams = false

// ビルド時に全記事を静的HTMLとして事前生成
export async function generateStaticParams() {
  if (!Array.isArray(articles)) return []
  return articles.map((article: any) => ({
    slug: String(article.slug),
  }))
}

// 各記事のcanonical・title・descriptionを静的生成
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = Array.isArray(articles)
    ? articles.find((a: any) => String(a.slug) === String(slug))
    : undefined

  if (!article) {
    return {}
  }

  const titleText =
    typeof article.title === 'string' ? article.title : article.title?.ja || ''

  const rawDesc =
    article.description ||
    article.excerpt ||
    article.summary ||
    article.lead ||
    article.content ||
    ''
  const plainDesc = String(rawDesc)
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  const description =
    plainDesc.length > 120 ? `${plainDesc.slice(0, 120)}...` : plainDesc

  return {
    title: titleText ? `${titleText} | InnBuddy` : undefined,
    description: description || undefined,
    alternates: {
      canonical: `/ai/articles/${slug}/`,
    },
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <ArticleClient slug={slug} />
}