import type { MetadataRoute } from 'next'
import { SITE_URL, CLUSTER_PAGES, BLOG_POSTS, SITE_LAST_MODIFIED } from '@/lib/constants'

const LAST_MODIFIED = new Date(SITE_LAST_MODIFIED)

export default function sitemap(): MetadataRoute.Sitemap {
  const clusterRoutes = CLUSTER_PAGES.filter((p) => p.href !== '/').map((p) => ({
    url: `${SITE_URL}${p.href}`,
    lastModified: new Date(p.dateModified),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const blogRoutes = BLOG_POSTS.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.dateModified),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [
    {
      url: SITE_URL,
      lastModified: new Date(CLUSTER_PAGES.find((p) => p.href === '/')!.dateModified),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...clusterRoutes,
    {
      url: `${SITE_URL}/blog`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    ...blogRoutes,
    {
      url: `${SITE_URL}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ]
}
