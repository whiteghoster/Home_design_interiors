import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { cms } from '@/lib/cms'

export async function generateStaticParams() {
  const entries = await cms.getEntries('guides')
  return entries.filter((entry) => entry.data.status === 'published').map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await cms.getEntry('guides', slug)
  if (!entry || entry.data.status !== 'published') return {}
  return { title: `${entry.title} | homedesigninterios`, description: entry.data.description }
}

export default async function GuideArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await cms.getEntry('guides', slug)
  if (!entry || entry.data.status !== 'published') notFound()
  return <main id="main-content" className="article-page page-wrap"><Link href="/guides" className="text-link">← All guides</Link><article><p className="eyebrow">THE STUDIO JOURNAL · {entry.data.date}</p><h1>{entry.title}</h1><p className="article-lede">{entry.data.description}</p>{entry.data.image && <div className="article-image"><Image src={entry.data.image} alt="" fill priority sizes="(max-width: 800px) 100vw, 900px" /></div>}<div className="article-copy"><Content markdown={entry.body} /></div></article></main>
}
