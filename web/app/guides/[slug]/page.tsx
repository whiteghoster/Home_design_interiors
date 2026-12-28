import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { cms } from '@/lib/cms'
import { createPageMetadata } from '@/lib/metadata'

export async function generateStaticParams() {
  const entries = await cms.getEntries('guides')
  return entries.filter((entry) => entry.data.status === 'published').map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await cms.getEntry('guides', slug)
  if (!entry || entry.data.status !== 'published') return {}
  const description = entry.data.description ?? entry.data.excerpt ?? `Practical ideas for ${entry.title.toLowerCase()} and thoughtful home interiors.`
  return createPageMetadata({
    title: entry.title,
    description,
    path: `/guides/${slug}`,
    type: 'article',
    image: entry.data.image ?? '/images/work/hero-living.webp',
    imageAlt: `${entry.title} — home interior design guide`,
  })
}

export default async function GuideArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await cms.getEntry('guides', slug)
  if (!entry || entry.data.status !== 'published') notFound()
  const description = entry.data.description ?? entry.data.excerpt ?? `Practical ideas for ${entry.title.toLowerCase()} and thoughtful home interiors.`
  return (
    <main id="main-content" className="article-page page-wrap">
      <Link href="/guides" className="text-link">← All guides</Link>
      <article>
        <h1>{entry.title}</h1>
        <p className="article-lede">{description}</p>
        {entry.data.image && (
          <div className="article-image">
            <Image
              src={entry.data.image}
              alt={`${entry.title} — home interior design guide`}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 900px"
            />
          </div>
        )}
        <div className="article-copy"><Content markdown={entry.body} /></div>
      </article>
    </main>
  )
}
