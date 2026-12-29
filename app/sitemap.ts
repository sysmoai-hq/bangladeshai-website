import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/content';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bangladeshai.org';

// Required for Next.js 15 static export of metadata routes.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  // Publish only real, canonical URLs. Locale toggle is client-side;
  // The only server-rendered Bangla pages are /bn/blog/, /bn/research/ and the pages under them.
  const staticRoutes = [
    '', '/about', '/about/emon-hossain', '/about/independence',
    '/about/methodology', '/blog', '/bn/blog', '/bn/research', '/contact', '/faq', '/for-citizens',
    '/for-government', '/for-partners', '/for-students', '/glossary',
    '/mission', '/newsletter', '/press', '/reality-check', '/research',
    '/resources', '/roadmap', '/why-now'
  ];
  const now = new Date();
  const staticItems = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}/`.replace(`${siteUrl}//`, `${siteUrl}/`),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.7,
  }));
  const datedItems = (['blog','research'] as const).flatMap((type) =>
    getAllPosts(type, 'en').map((item) => ({
      url: `${siteUrl}/${type}/${item.slug}/`,
      lastModified: Number.isNaN(Date.parse(item.date)) ? now : new Date(item.date),
      changeFrequency: 'monthly' as const,
      priority: type === 'research' ? 0.8 : 0.6,
    }))
  );
  const banglaItems = (['blog','research'] as const).flatMap((type) =>
    getAllPosts(type, 'bn').map((item) => ({
      url: `${siteUrl}/bn/${type}/${item.slug}/`,
      lastModified: Number.isNaN(Date.parse(item.date)) ? now : new Date(item.date),
      changeFrequency: 'monthly' as const,
      priority: type === 'research' ? 0.7 : 0.6,
    }))
  );
  return [...staticItems, ...datedItems, ...banglaItems];
}
