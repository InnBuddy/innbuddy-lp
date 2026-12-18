import type { Metadata } from 'next'
import { articles } from '../../../data' // ← '../../data' から変更（data.tsがapp直下にある場合）
import ArticleClient from './ArticleClient'

const SITE_URL = 'https://innbuddy-japan.com'

export const dynamic = 'force-static'
export const dynamicParams = false

export async function generateStaticParams() {
  if (!Array.isArray(articles)) return []
  return articles.map((article: any) => ({
    slug: String(article.slug),
  }))
}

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
  const fullTitle = titleText ? `${titleText} | AIと宿 - InnBuddy` : 'AIと宿 | InnBuddy'

  const rawDesc =
    article.desc ||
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

  const url = `${SITE_URL}/ai/articles/${slug}/`

  return {
    title: fullTitle,
    description: description || undefined,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: description || undefined,
      url,
      siteName: 'InnBuddy',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: description || undefined,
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