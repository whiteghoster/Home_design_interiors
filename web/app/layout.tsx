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
    default: 'Home Design Interiors | Home Interior Design',
    template: '%s | Home Design Interiors',
  },
  description: SITE.siteDescription,
  alternates: SITE.siteUrl ? { canonical: '/' } : undefined,
  generator: 'Next.js',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE.name,
    title: 'Home Design Interiors | Home Interior Design',
    description: SITE.siteDescription,
    ...(SITE.siteUrl ? { images: ['/images/work/hero-living.webp'] } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Home Design Interiors | Home Interior Design',
    description: SITE.siteDescription,
    ...(SITE.siteUrl ? { images: ['/images/work/hero-living.webp'] } : {}),
  },
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }] },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f4ee',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={SITE.market.locale} className={'bg-background ' + manrope.variable}>
      <body className="font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
