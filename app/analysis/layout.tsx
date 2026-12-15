import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: '宿泊市場分析レポート・インバウンド繁忙期データ無料公開｜InnBuddy',
  description:
    '宿泊施設向けの最新市場分析レポート（全7エリア）やインバウンド年間繁忙期カレンダー、OTAハンドブックを無料公開中。データに基づく宿泊施設の戦略設計・OTA集客改善にお役立てください。',
  alternates: {
    canonical: 'https://innbuddy-japan.com/analysis',
  },
  openGraph: {
    title: '宿泊市場分析レポート・インバウンド繁忙期データ無料公開｜InnBuddy',
    description:
      '宿泊施設向けの最新市場分析レポート（全7エリア）やインバウンド年間繁忙期カレンダー、OTAハンドブックを無料公開中。',
    url: 'https://innbuddy-japan.com/analysis',
    siteName: 'InnBuddy',
    locale: 'ja_JP',
    type: 'website',
  },
};

export default function AnalysisLayout({ children }: { children: React.ReactNode }) {
  // 検索一覧のURL表記（innbuddy-japan.com › analysis）を日本語パンくずに改善する構造化データ
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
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
        name: '宿泊市場分析・無料資料ライブラリ',
        item: 'https://innbuddy-japan.com/analysis',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}