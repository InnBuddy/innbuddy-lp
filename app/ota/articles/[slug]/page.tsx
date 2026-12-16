import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { otaArticles } from "../../articlesData";
import ArticleDetailClient from "./ArticleDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = otaArticles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "記事が見つかりません｜InnBuddy OTA",
      robots: { index: false, follow: false },
    };
  }

  const pageTitle = `${article.title}｜InnBuddy OTA`;
  const pageDescription = article.excerpt || article.lead || "";
  const pageUrl = `https://innbuddy-japan.com/ota/articles/${article.slug}/`;
  const imageUrl = article.image.startsWith("http")
    ? article.image
    : `https://innbuddy-japan.com${article.image}`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      siteName: "InnBuddy",
      locale: "ja_JP",
      type: "article",
      images: [
        {
          url: imageUrl,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return otaArticles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function OtaArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = otaArticles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const pageUrl = `https://innbuddy-japan.com/ota/articles/${article.slug}/`;
  const imageUrl = article.image.startsWith("http")
    ? article.image
    : `https://innbuddy-japan.com${article.image}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt || article.lead || "",
        image: [imageUrl],
        datePublished: (article as any).date || (article as any).publishedAt || undefined,
        inLanguage: "ja",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        author: {
          "@type": "Organization",
          name: "InnBuddy",
          url: "https://innbuddy-japan.com/",
        },
        publisher: {
          "@type": "Organization",
          name: "InnBuddy",
          url: "https://innbuddy-japan.com/",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "InnBuddy",
            item: "https://innbuddy-japan.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "OTA集客",
            item: "https://innbuddy-japan.com/ota/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleDetailClient />
    </>
  );
}