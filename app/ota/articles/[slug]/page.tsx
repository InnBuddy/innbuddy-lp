import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { otaArticles } from '../../articlesData'
import ArticleDetailClient from './ArticleDetailClient'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = otaArticles.find((item) => item.slug === slug)

  if (!article) {
    return {
      title: '記事が見つかりません｜InnBuddy OTA',
    }
  }

  const pageTitle = `${article.title}｜InnBuddy OTA`
  const pageDescription = article.excerpt || article.lead
  const pageUrl = `https://innbuddy-japan.com/ota/articles/${article.slug}/`
  const imageUrl = article.image.startsWith('http')
    ? article.image
    : `https://innbuddy-japan.com${article.image}`

  return {
    title: pageTitle,
    description: pageDescription,
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      siteName: 'InnBuddy',
      locale: 'ja_JP',
      type: 'article',
      images: [
        {
          url: imageUrl,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [imageUrl],
    },
  }
}

export function generateStaticParams() {
  return otaArticles.map((article) => ({
    slug: article.slug,
  }))
}

export default async function OtaArticleDetailPage({ params }: Props) {
  const { slug } = await params
  const exists = otaArticles.some((item) => item.slug === slug)

  if (!exists) {
    notFound()
  }

  return <ArticleDetailClient />
}