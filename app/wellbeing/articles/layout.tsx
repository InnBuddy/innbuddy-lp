import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title:
    '宿泊業界の採用・定着・組織づくり実践ガイド（全500記事）｜ホテル・旅館HR専門メディア InnBuddy Well-being',
  description:
    'ホテル・旅館の人手不足解消、スタッフ定着率向上、外国人採用、評価制度、シフト・労務改善の実践ノウハウ500記事を12の専門領域から体系化。宿泊施設の経営者・人事担当者向け実践ガイド。',
  alternates: {
    canonical: 'https://innbuddy-japan.com/wellbeing/articles/',
  },
  openGraph: {
    title:
      '宿泊業界の採用・定着・組織づくり実践ガイド（全500記事）｜InnBuddy Well-being',
    description:
      'ホテル・旅館の人手不足解消、スタッフ定着率向上、外国人採用、労務改善の実践ノウハウ500記事を体系化した専門ガイド。',
    url: 'https://innbuddy-japan.com/wellbeing/articles/',
    siteName: 'InnBuddy Well-being',
    locale: 'ja_JP',
    type: 'website',
  },
};

export default function WellbeingArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://innbuddy-japan.com/wellbeing/articles/#webpage',
        url: 'https://innbuddy-japan.com/wellbeing/articles/',
        name: '宿泊業界の採用・定着・組織づくり実践ガイド（全500記事）',
        description:
          'ホテル・旅館の人手不足解消、スタッフ定着率向上、外国人採用、評価制度、労務改善の実践ノウハウを12カテゴリー・500記事で体系化した宿泊業HR専門アーカイブ。',
        inLanguage: 'ja',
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
            name: 'InnBuddy Well-being',
            item: 'https://innbuddy-japan.com/wellbeing/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: '宿泊業界の採用・定着・組織づくり実践ガイド（全500記事）',
            item: 'https://innbuddy-japan.com/wellbeing/articles/',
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
      {children}
    </>
  );
}