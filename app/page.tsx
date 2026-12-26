import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ReferenceHomepage } from '@/components/reference-homepage'
import { SeoContentSection } from '@/components/seo-content-section'

export default function Page() {
  const homepage = readFileSync(join(process.cwd(), 'content', 'homepage.html'), 'utf8')
  const mobile = readFileSync(join(process.cwd(), 'content', 'homepage-mobile.html'), 'utf8')
  return (
    <>
      <ReferenceHomepage html={homepage} mobileHtml={mobile} />
      <SeoContentSection />
    </>
  )
}
