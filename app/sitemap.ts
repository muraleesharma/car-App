import type { MetadataRoute } from 'next';
import { landingPages } from '@/lib/routes';
import { siteConfig } from '@/lib/site';
import { blogPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.siteUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: `${siteConfig.siteUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7
    }
  ];

  const landingRoutes: MetadataRoute.Sitemap = landingPages.map((page) => ({
    url: `${siteConfig.siteUrl}/${page.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteConfig.siteUrl}/blog/${post.slug}`,
    lastModified: post.dateModified || post.datePublished,
    changeFrequency: 'yearly',
    priority: 0.6
  }));

  return [...staticRoutes, ...landingRoutes, ...blogRoutes];
}

