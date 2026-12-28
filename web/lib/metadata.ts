import type { Metadata } from 'next'
import { SITE } from '@/lib/site-config'

const defaultSocialImage = {
  url: '/images/work/hero-living.webp',
  alt: 'A thoughtfully designed living room by Home Design Interiors',
}

type PageMetadataOptions = {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  image?: string
  imageAlt?: string
}

export function createPageMetadata({
  title,
  description,
  path,
  type = 'website',
  image = defaultSocialImage.url,
  imageAlt = defaultSocialImage.alt,
}: PageMetadataOptions): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`
  const absoluteUrl = SITE.siteUrl ? new URL(canonicalPath, SITE.siteUrl).toString() : undefined

  return {
    title,
    description,
    alternates: SITE.siteUrl ? { canonical: canonicalPath } : undefined,
    openGraph: {
      type,
      locale: SITE.market.locale.replace('-', '_'),
      siteName: SITE.name,
      title,
      description,
      ...(absoluteUrl ? { url: absoluteUrl } : {}),
      ...(SITE.siteUrl ? { images: [{ url: image, alt: imageAlt }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(SITE.siteUrl ? { images: [{ url: image, alt: imageAlt }] } : {}),
    },
  }
}
