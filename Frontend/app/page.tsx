import { HomePage } from '@/components/home/homepage'
import { cms } from '@/lib/cms'

export default async function Page() {
  const entries = await cms.getEntries('guides')
  const guides = entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      description: entry.data.description ?? 'A studio note on thoughtful interiors and everyday living.',
      image: entry.data.image,
    }))

  return <HomePage guideEntries={guides} />
}
