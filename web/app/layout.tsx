import { Analytics } from '@vercel/analytics/next'
import { Manrope } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { SITE } from '@/lib/site-config'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

export const metadata: Metadata = {
  ...(SITE.siteUrl ? { metadataBase: new URL(SITE.siteUrl) } : {}),
  title: {
    default: 'Home Design Interiors | Home Interiors & Interior Design',
    template: '%s | Home Design Interiors',
  },
  description: SITE.siteDescription,
  generator: 'Next.js',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE.name,
    title: 'Home Design Interiors | Home Interior Design',
    description: SITE.siteDescription,
    ...(SITE.siteUrl ? { images: [{
      url: '/images/work/hero-living.webp',
      width: 1280,
      height: 960,
      alt: 'A thoughtfully designed living room by Home Design Interiors',
    }] } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Home Design Interiors | Home Interior Design',
    description: SITE.siteDescription,
    ...(SITE.siteUrl ? { images: ['/images/work/hero-living.webp'] } : {}),
  },
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }] },
}

const organizationId = SITE.siteUrl ? `${SITE.siteUrl.replace(/\/$/, '')}/#organization` : undefined
const websiteStructuredData = SITE.siteUrl && organizationId
  ? {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': organizationId,
          name: SITE.name,
          url: SITE.siteUrl,
          logo: new URL('/icon.svg', SITE.siteUrl).toString(),
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: SITE.phone.display,
            contactType: 'customer service',
          },
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE.siteUrl.replace(/\/$/, '')}/#website`,
          name: SITE.name,
          url: SITE.siteUrl,
          publisher: { '@id': organizationId },
          inLanguage: SITE.market.locale,
        },
      ],
    }
  : null

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f4ee',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={SITE.market.locale} className={'bg-background ' + manrope.variable}>
      <body className="font-sans antialiased">
        {websiteStructuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData).replace(/</g, '\\u003c') }}
          />
        )}
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
