import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cms } from '@/lib/cms'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({
  title: 'Home Interior Design Guides',
  description: 'Practical ideas for planning comfortable home interiors, kitchens, storage and thoughtful everyday spaces.',
  path: '/guides',
  imageAlt: 'Home interior design ideas and guides from Home Design Interiors',
})

export default async function GuidesPage() {
  const entries = (await cms.getEntries('guides')).filter((entry) => entry.data.status === 'published')

  return (
    <main id="main-content" className="content-page page-wrap">
      <h1>Thoughts on creating<br /><em>everyday spaces.</em></h1>
      <p className="content-lede">Ideas for planning a home that feels considered, comfortable and completely your own.</p>
      <div className="guide-grid content-guide-grid">
        {entries.map((entry) => (
          <Link className="guide-card" key={entry.slug} href={'/guides/' + entry.slug}>
            <div className="guide-image">
              <Image src={entry.data.image ?? '/images/studio/living-room.jpg'} alt={entry.title + ' interior design'} fill sizes="(max-width: 700px) 90vw, 30vw" />
            </div>
            <h2>{entry.title}</h2>
            <p>{entry.data.description ?? entry.data.excerpt ?? ''}</p>
            <span className="text-link">Read the guide <ArrowRight size={15} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </main>
  )
}
