import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://innbuddy-japan.com"),
  authors: [{ name: "Konmaike Editorial" }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function KonmaikeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}