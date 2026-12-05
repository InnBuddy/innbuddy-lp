import type { Metadata, Viewport } from 'next'

export const metadata: Metadata = {
  title: '宿とサステナブル — 地域と未来をつなぐSDGsホテル経営',
  description: '地球から始まって、最後に自分の宿へ戻ってくるデジタル・エディトリアル。',
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3efe6' },
    { media: '(prefers-color-scheme: dark)', color: '#13221f' },
  ],
}

export default function SustainableLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}