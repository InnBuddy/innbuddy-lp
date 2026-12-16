import type { Metadata } from "next";
import "./style.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://innbuddy-japan.com"),
  title: {
    default: "【ホテル・観光業向け】WEB集客・運営・地域ブランディングの記事一覧｜InnBuddy Journal",
    template: "%s｜InnBuddy Journal",
  },
  description:
    "ホテル・宿泊施設・観光業の運営者向けに、WEB集客、オペレーション改善、地域ブランディングの実践ノウハウを200記事以上の事例とともに解説する専門メディアです。",
  alternates: {
    canonical: "/journal/",
  },
  openGraph: {
    title: "【ホテル・観光業向け】WEB集客・運営・地域ブランディングの記事一覧｜InnBuddy Journal",
    description:
      "ホテル・宿泊施設・観光業の運営者向けに、WEB集客、オペレーション改善、地域ブランディングの実践ノウハウを200記事以上の事例とともに解説する専門メディアです。",
    url: "https://innbuddy-japan.com/journal/",
    siteName: "InnBuddy Journal",
    locale: "ja_JP",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function JournalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="journal-wrapper">{children}</div>;
}