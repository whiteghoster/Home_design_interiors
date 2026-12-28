import type { MetadataRoute } from 'next'
import { cms } from '@/lib/cms'
import { SITE } from '@/lib/site-config'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = SITE.siteUrl?.replace(/\/+$/, '')
  if (!siteUrl) return []

  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl + '/', changeFrequency: 'monthly', priority: 1 },
    { url: siteUrl + '/work', changeFrequency: 'monthly', priority: 0.8 },
    { url: siteUrl + '/guides', changeFrequency: 'monthly', priority: 0.6 },
  ]

  const guidePages = (await cms.getEntries('guides'))
    .filter((entry) => entry.data.status === 'published')
    .map((entry): MetadataRoute.Sitemap[number] => ({
      url: `${siteUrl}/guides/${encodeURIComponent(entry.slug)}`,
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

  return [...staticPages, ...guidePages]
}
