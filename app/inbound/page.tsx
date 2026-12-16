import type { Metadata } from "next";
import InboundClient from "./InboundClient";

export const metadata: Metadata = {
  metadataBase: new URL("https://innbuddy-japan.com"),
  title:
    "【ホテル・宿泊施設向け】インバウンド攻略マニュアル＆19言語接客テンプレート無料配布｜InnBuddy",
  description:
    "ホテル・旅館・観光施設のインバウンド集客と多言語接客を現場で即実践。2026年最新インバウンド攻略マニュアル、フロント接客翻訳、1000パターンの多言語フレーズ集、OTAコメント返信テンプレート（Inbound Box）を一括無料配布中。",
  keywords: [
    "ホテル インバウンド",
    "宿泊施設 インバウンド対策",
    "ホテル 多言語接客",
    "旅館 インバウンド マニュアル",
    "フロント 英語 翻訳シート",
    "OTA レビュー 返信 テンプレート",
  ],
  alternates: {
    canonical: "https://innbuddy-japan.com/inbound/",
  },
  openGraph: {
    title:
      "【ホテル・宿泊施設向け】インバウンド攻略マニュアル＆19言語接客テンプレート無料配布｜InnBuddy",
    description:
      "現場に置くだけ・すぐ使える。インバウンド攻略マニュアルと主要19言語対応の接客・レビュー返信テンプレート（Inbound Box）を無料配布中。",
    url: "https://innbuddy-japan.com/inbound/",
    siteName: "InnBuddy",
    locale: "ja_JP",
    type: "website",
    images: ["https://innbuddy-japan.com/library/inbound/inbound-box-collage.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function InboundPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "【ホテル・宿泊施設向け】インバウンド攻略マニュアル＆19言語接客テンプレート無料配布",
    description:
      "ホテル・旅館・宿泊施設のインバウンド対応・多言語接客を実現するための実践マニュアルと19言語テンプレート集の配布ページ。",
    url: "https://innbuddy-japan.com/inbound/",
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
      <InboundClient />
    </>
  );
}