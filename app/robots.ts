import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: [
      'https://innbuddy-japan.com/sitemap.xml',
      'https://innbuddy-japan.com/ai-pro/sitemap.xml',
    ],
    host: 'https://innbuddy-japan.com',
  };
}