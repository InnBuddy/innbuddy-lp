import type { Metadata } from 'next';
import AiProHeader from './_components/AiProHeader';
import AiProFooter from './_components/AiProFooter';
import './aipro.css';

export const metadata: Metadata = {
  title: {
    default: '宿とAI Pro｜ホテル×AI・宿×AIの実践ガイド全200記事',
    template: '%s｜宿とAI Pro',
  },
  description:
    '宿×AIの標準装備。OTA対策、業務標準化、複数AI運用、リスク検証まで、ホテル・旅館の現場でそのまま使える設計図とプロンプトを5領域・全200記事で収録。',
  keywords: [
    'ホテル AI',
    'ホテル×AI',
    '宿 AI',
    '宿×AI',
    '旅館 AI',
    '宿泊施設 生成AI',
    'ホテル ChatGPT プロンプト',
    '旅館 業務効率化 AI',
    '宿泊業 DX',
    'OTA 対策 AI',
  ],
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: '宿とAI Pro',
    url: 'https://innbuddy-japan.com/ai-pro/',
    title: '宿とAI Pro｜ホテル×AI・宿×AIの実践ガイド全200記事',
    description:
      '基礎の先へ。OTA対策・業務標準化・複数AI運用・リスク検証まで、ホテル経営を動かす200の実践型を収録。',
    images: [
      {
        url: '/library/aipro/featured-bg.png',
        width: 1200,
        height: 630,
        alt: '宿とAI Pro｜ホテル×AI・宿×AIの実践ガイド',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '宿とAI Pro｜ホテル×AI・宿×AIの実践ガイド全200記事',
    description:
      'OTA対策・業務標準化・複数AI運用・リスク検証まで、ホテル経営を動かす200の実践型を収録。',
    images: ['/library/aipro/featured-bg.png'],
  },
};

export default function AiProLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="aipro-root flex min-h-screen flex-col bg-[#04070F] text-slate-100 antialiased selection:bg-sky-400/30 selection:text-white">
      <AiProHeader />
      <div className="flex-1">{children}</div>
      <AiProFooter />
    </div>
  );
}