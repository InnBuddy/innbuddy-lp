'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function PageTransitionScroller({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // globals.css 等に scroll-behavior: smooth があっても無効化して即座に最上部へ移動
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.scrollBehavior = 'auto';
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return <>{children}</>;
}