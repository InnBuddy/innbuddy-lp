import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";
import HubSpotTracker from "@/components/HubSpotTracker";
import PageTransitionScroller from "@/components/PageTransitionScroller";

export const metadata: Metadata = {
  metadataBase: new URL("https://innbuddy-japan.com"),
  title: "宿泊施設の心強い「みかた」｜OTA運用代行 インバウンド集客支援",
  description:
    "楽天トラベル・じゃらん・Booking.com・Agoda・Trip.com・Travelokaなど、国内・海外OTAをまとめて運用。販売戦略・価格調整・サイトコントローラーまで。1ヶ月無料トライアル実施中。",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@200;300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Zen+Old+Mincho:wght@400;500;600;700&family=Arvo:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>
        <PageTransitionScroller>{children}</PageTransitionScroller>

        <Suspense fallback={null}>
          <HubSpotTracker />
        </Suspense>
      </body>
    </html>
  );
}