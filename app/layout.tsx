import type { Metadata, Viewport } from 'next'

export const metadata: Metadata = {
  title: 'Livora Interiors: Beautiful Homes, Planned with Care',
  description: 'Discover personalised interior design ideas, modular kitchens, wardrobes and complete home interiors with Livora Interiors.',
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/reference/home.css" />
        <link rel="stylesheet" href="/reference/interactions.css" />
      </head>
      <body>{children}</body>
    </html>
  )
}
