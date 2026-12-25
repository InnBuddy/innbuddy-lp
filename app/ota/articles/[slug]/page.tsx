import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { otaArticles } from '../../articlesData'
import ArticleDetailClient from './ArticleDetailClient'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return otaArticles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = otaArticles.find((a) => a.slug === slug)
  if (!article) return {}

  const title = `${article.seoTitle ?? article.title} | InnBuddy`
  const description = article.metaDescription ?? article.excerpt

  return {
    title,
    description,
    keywords: article.keywords,
    alternates: {
      canonical: `https://innbuddy-japan.com/ota/articles/${article.slug}`,
    },
    openGraph: {
      title: article.seoTitle ?? article.title,
      description,
      type: 'article',
      publishedTime: article.publishedAt.replace(/\./g, '-'),
      modifiedTime: (article.updatedAt ?? article.publishedAt).replace(/\./g, '-'),
      images: [
        {
          url: `https://innbuddy-japan.com${article.image}`,
          alt: article.ogAlt ?? article.title,
        },
      ],
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = otaArticles.find((a) => a.slug === slug)
  if (!article) notFound()

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription ?? article.excerpt,
    datePublished: article.publishedAt.replace(/\./g, '-'),
    dateModified: (article.updatedAt ?? article.publishedAt).replace(/\./g, '-'),
    author: {
      '@type': 'Organization',
      name: article.author ?? 'InnBuddy',
      url: 'https://innbuddy-japan.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'InnBuddy',
      url: 'https://innbuddy-japan.com',
    },
    image: `https://innbuddy-japan.com${article.image}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://innbuddy-japan.com/ota/articles/${article.slug}`,
    },
  }

  const faqBlocks = article.sections.flatMap((s) =>
    (s.blocks ?? []).filter((b) => b.type === 'faq')
  )
  const faqItems = faqBlocks.flatMap((b) => (b.type === 'faq' ? b.items : []))
  const faqJsonLd =
    faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((it) => ({
            '@type': 'Question',
            name: it.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: it.answer.map((seg) => seg.text).join('').trim(),
            },
          })),
        }
      : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <ArticleDetailClient />
    </>
  )
}