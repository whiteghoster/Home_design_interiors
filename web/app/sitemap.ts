import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = SITE.siteUrl?.replace(/\/$/, '')
  if (!siteUrl) return []

  return [
    { url: siteUrl + '/', changeFrequency: 'monthly', priority: 1 },
    { url: siteUrl + '/work', changeFrequency: 'monthly', priority: 0.8 },
    { url: siteUrl + '/guides', changeFrequency: 'monthly', priority: 0.6 },
  ]
}
