import { HomePage } from '@/components/home/homepage'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({
  title: 'Home Interiors, Kitchens & Custom Storage',
  description: 'Home Design Interiors creates thoughtful home interiors, fitted kitchens and custom storage shaped around the way you live. Explore our projects and plan your home.',
  path: '/',
  imageAlt: 'A warm, thoughtfully designed living room by Home Design Interiors',
})

export default function Page() {
  return <HomePage />
}
