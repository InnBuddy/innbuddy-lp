import type { MetadataRoute } from 'next';
import {
  getAllArticles,
  getUniqueCategoriesFromData,
} from '@/lib/aipro';

export const dynamic = 'force-static';

const BASE_URL = 'https://innbuddy-japan.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const fixedRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/ai-pro/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-pro/articles/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap =
    getUniqueCategoriesFromData().map((c) => ({
      url: `${BASE_URL}/ai-pro/category/${c.meta.slug}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    }));

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((a) => ({
    url: `${BASE_URL}/ai-pro/articles/${a.id}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...fixedRoutes, ...categoryRoutes, ...articleRoutes];
}