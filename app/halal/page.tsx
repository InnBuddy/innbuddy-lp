import type { Metadata } from "next";
import HalalClient from "./HalalClient";

export const metadata: Metadata = {
  metadataBase: new URL("https://innbuddy-japan.com"),
  title: "【ホテル・宿泊施設向け】ハラル対応・ムスリムフレンドリー実践マニュアル無料配布｜InnBuddy",
  description:
    "ホテル・旅館・宿泊施設のハラル対応・ムスリムインバウンド集客を低コストで実現。現場で使える実践マニュアル、日英併記のハラルチェックシート、フィードバックシート（ハラルBOX）を無料配布中。",
  keywords: [
    "ホテル ハラル",
    "宿泊施設 ハラル対応",
    "旅館 ムスリムフレンドリー",
    "インバウンド ハラル",
    "ハラル チェックシート",
  ],
  alternates: {
    canonical: "https://innbuddy-japan.com/library/halal/",
  },
  openGraph: {
    title: "【ホテル・宿泊施設向け】ハラル対応・ムスリムフレンドリー実践マニュアル無料配布｜InnBuddy",
    description:
      "ホテル・旅館のハラル対応を無理なく始めるための実践マニュアル＆日英併記チェックシート（ハラルBOX）を無料配布中。",
    url: "https://innbuddy-japan.com/library/halal/",
    siteName: "InnBuddy",
    locale: "ja_JP",
    type: "website",
    images: ["https://innbuddy-japan.com/library/halal/hero-kyoto.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HalalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "【ホテル・宿泊施設向け】ハラル対応・ムスリムフレンドリー実践マニュアル無料配布",
    description:
      "ホテル・旅館・宿泊施設のハラル対応・ムスリムインバウンド集客を実現するための実践マニュアルとチェックシートの配布ページ。",
    url: "https://innbuddy-japan.com/library/halal/",
    inLanguage: "ja",
    publisher: {
      "@type": "Organization",
      name: "InnBuddy",
      url: "https://innbuddy-japan.com/",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HalalClient />
    </>
  );
}