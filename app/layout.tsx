import type { Metadata, Viewport } from 'next'
import { SITE_URL } from '@/lib/site-url'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Livora Interiors: Beautiful Homes, Planned with Care',
  description: 'Discover personalised interior design ideas, modular kitchens, wardrobes and complete home interiors with Livora Interiors.',
  icons: { icon: '/icon.svg' },
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Livora Interiors: Beautiful Homes, Planned with Care',
    description: 'Discover personalised interior design ideas, modular kitchens, wardrobes and complete home interiors with Livora Interiors.',
    url: '/',
    siteName: 'Livora Interiors',
    type: 'website',
  },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/reference/home.css" />
        <link rel="stylesheet" href="/reference/interactions.css" />
        <link rel="stylesheet" href="/reference/layout.css" />
      </head>
      <body>{children}</body>
    </html>
  )
}
