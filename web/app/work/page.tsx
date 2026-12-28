import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({
  title: 'Home Interior Design Projects',
  description: 'Explore completed interiors, kitchens, bedrooms, bathrooms and the details that bring a home together.',
  path: '/work',
  imageAlt: 'A finished living room from the Home Design Interiors project gallery',
})

const projects = [
  { image: 'project-01.webp', alt: 'An illuminated feature wall with a floral panel and dark timber finish', shape: 'tall', section: 'Details & dining' },
  { image: 'project-02.webp', alt: 'A bright living room with a wall-mounted television and low console', shape: 'tall', section: 'Living spaces' },
  { image: 'project-03.webp', alt: 'A finished living room with a curved wall niche and warm lighting', shape: 'tall', section: 'Living spaces' },
  { image: 'project-04.webp', alt: 'A white interior with arched wall detailing and a sculptural sconce', shape: 'tall', section: 'Details & dining' },
  { image: 'project-05.webp', alt: 'A warmly lit hallway with wood flooring and a glass door', shape: 'tall', section: 'Details & dining' },
  { image: 'project-06.webp', alt: 'A living room with layered ceiling lighting and seating during setup', shape: 'wide', section: 'Living spaces' },
  { image: 'project-07.webp', alt: 'A hallway with a colorful tree mural and a small console', shape: 'tall', section: 'Details & dining' },
  { image: 'project-08.webp', alt: 'A living room with a decorative wall, furniture and warm ceiling lights', shape: 'wide', section: 'Living spaces' },
  { image: 'project-09.webp', alt: 'A bright corridor leading into a finished interior', shape: 'tall', section: 'Details & dining' },
  { image: 'project-10.webp', alt: 'A bedroom with a large window and patterned bedding', shape: 'wide', section: 'Bedrooms & storage' },
  { image: 'project-11.webp', alt: 'A compact room arranged with a desk, chair and storage cabinetry', shape: 'tall', section: 'Workspaces' },
  { image: 'project-12.webp', alt: 'A bedroom with fitted wardrobes, a bed and a ceiling fan', shape: 'wide', section: 'Bedrooms & storage' },
  { image: 'project-13.webp', alt: 'A bedroom with patterned bedding and a wall poster', shape: 'tall', section: 'Bedrooms & storage' },
  { image: 'project-14.webp', alt: 'A kitchen with upper and lower cabinets and a countertop', shape: 'wide', section: 'Kitchens' },
  { image: 'project-15.webp', alt: 'An open room with glass doors, wood flooring and a recessed ceiling', shape: 'tall', section: 'Living spaces' },
  { image: 'project-16.webp', alt: 'A compact bathroom with a timber vanity and dark stone finishes', shape: 'tall', section: 'Bathrooms' },
  { image: 'project-17.webp', alt: 'A bedroom with fitted wardrobes and a bed beside the window', shape: 'tall', section: 'Bedrooms & storage' },
  { image: 'project-18.webp', alt: 'A bedroom with a fitted wardrobe, bed and layered ceiling lighting', shape: 'tall', section: 'Bedrooms & storage' },
  { image: 'project-19.webp', alt: 'A home office with desks behind a black-framed glass partition', shape: 'wide', section: 'Workspaces' },
  { image: 'project-20.webp', alt: 'A living room with dark sofas, timber flooring and a lit display wall', shape: 'wide', section: 'Living spaces' },
  { image: 'project-21.webp', alt: 'A glass-partitioned office with a meeting table and wood flooring', shape: 'tall', section: 'Workspaces' },
  { image: 'project-22.webp', alt: 'A bright office with desks and black-framed glass partitions', shape: 'wide', section: 'Workspaces' },
  { image: 'project-23.webp', alt: 'A glass-framed office doorway opening to a wood floor', shape: 'tall', section: 'Workspaces' },
  { image: 'project-24.webp', alt: 'A bedroom with a television feature wall and patterned wallpaper', shape: 'standard', section: 'Bedrooms & storage' },
  { image: 'project-25.webp', alt: 'A shared office with desks, chairs and a glass partition', shape: 'wide', section: 'Workspaces' },
  { image: 'project-26.webp', alt: 'A living room with timber flooring, a glass partition and warm lighting', shape: 'wide', section: 'Living spaces' },
  { image: 'project-27.webp', alt: 'A bright meeting room with desks and black-framed windows', shape: 'wide', section: 'Workspaces' },
  { image: 'project-28.webp', alt: 'A lounge with dark seating, timber flooring and linear ceiling lights', shape: 'tall', section: 'Living spaces' },
  { image: 'project-29.webp', alt: 'A white kitchen with built-in dark appliances and a tiled backsplash', shape: 'tall', section: 'Kitchens' },
  { image: 'project-30.webp', alt: 'A bedroom with a window, wardrobe and patterned bedding', shape: 'wide', section: 'Bedrooms & storage' },
  { image: 'project-31.webp', alt: 'A fitted kitchen with white cabinets and a long corner counter', shape: 'tall', section: 'Kitchens' },
  { image: 'project-32.webp', alt: 'A bright fitted kitchen with white cabinetry and dark appliances', shape: 'tall', section: 'Kitchens' },
  { image: 'project-33.webp', alt: 'A bathroom with a dark vanity, stone walls and a window', shape: 'tall', section: 'Bathrooms' },
  { image: 'project-34.webp', alt: 'A fitted kitchen with pale cabinetry and an illuminated backsplash', shape: 'tall', section: 'Kitchens' },
  { image: 'project-35.webp', alt: 'A bedroom with fitted storage, a bed and warm ceiling lighting', shape: 'tall', section: 'Bedrooms & storage' },
  { image: 'project-36.webp', alt: 'A bathroom with a glass shower and marble-look wall finishes', shape: 'tall', section: 'Bathrooms' },
  { image: 'project-37.webp', alt: 'A compact bathroom with a timber vanity and stone surfaces', shape: 'tall', section: 'Bathrooms' },
  { image: 'project-38.webp', alt: 'A compact fitted kitchen with pale cabinets and a corner counter', shape: 'tall', section: 'Kitchens' },
  { image: 'project-39.webp', alt: 'A built-in wardrobe and dressing area with overhead lighting', shape: 'tall', section: 'Bedrooms & storage' },
  { image: 'project-40.webp', alt: 'A narrow hallway with a mirror, console and warm lighting', shape: 'tall', section: 'Details & dining' },
  { image: 'project-41.webp', alt: 'A bedroom with fitted wardrobes and a neutral upholstered bed', shape: 'wide', section: 'Bedrooms & storage' },
  { image: 'project-42.webp', alt: 'A bedroom with a wall-mounted television and built-in wardrobes', shape: 'wide', section: 'Bedrooms & storage' },
  { image: 'project-43.webp', alt: 'A bedroom with a fitted wardrobe, television and ceiling fan', shape: 'wide', section: 'Bedrooms & storage' },
  { image: 'project-44.webp', alt: 'A living room with a glass partition and layered lighting', shape: 'wide', section: 'Living spaces' },
  { image: 'project-45.webp', alt: 'A living room with a large window, light sofas and a media wall', shape: 'wide', section: 'Living spaces' },
  { image: 'project-46.webp', alt: 'A living room with timber flooring, sofas and a television wall', shape: 'wide', section: 'Living spaces' },
  { image: 'project-47.webp', alt: 'A dining room with a round table and upholstered chairs', shape: 'tall', section: 'Details & dining' },
  { image: 'project-48.webp', alt: 'A room in progress with a curved feature wall and unfinished cabinetry', shape: 'wide', section: 'Living spaces' },
  { image: 'project-49.webp', alt: 'A bedroom with a custom upholstered headboard and wall lights', shape: 'wide', section: 'Bedrooms & storage' },
  { image: 'project-50.webp', alt: 'A bedroom with a centered bed, wardrobe and layered ceiling lighting', shape: 'tall', section: 'Bedrooms & storage' },
  { image: 'project-51.webp', alt: 'A finished interior with a detailed ceiling and warm lighting', shape: 'tall', section: 'Details & dining' },
  { image: 'project-52.webp', alt: 'A room with a decorative ceiling and a feature wall in progress', shape: 'tall', section: 'Details & dining' },
  { image: 'project-53.webp', alt: 'A simple room with white built-in storage and timber accents', shape: 'tall', section: 'Details & dining' },
  { image: 'project-54.webp', alt: 'A narrow hallway with wood flooring and a bright doorway', shape: 'portrait', section: 'Details & dining' },
  { image: 'project-55.webp', alt: 'A built-in wardrobe wall with pale doors and warm trim', shape: 'tall', section: 'Bedrooms & storage' },
  { image: 'project-56.webp', alt: 'An illuminated sculptural wall feature in a dark hallway', shape: 'portrait', section: 'Details & dining' },
  { image: 'project-57.webp', alt: 'A bathroom shower with glass doors and a timber vanity', shape: 'tall', section: 'Bathrooms' },
  { image: 'project-58.webp', alt: 'A curved timber door set into a pale wall', shape: 'tall', section: 'Details & dining' },
  { image: 'project-59.webp', alt: 'An illuminated sculptural art panel in a dark alcove', shape: 'portrait', section: 'Details & dining' },
]

const sectionOrder = ['Living spaces', 'Bedrooms & storage', 'Kitchens', 'Bathrooms', 'Workspaces', 'Details & dining']
const gallerySections = sectionOrder.map((title) => ({
  title,
  id: title.toLowerCase().replaceAll(' ', '-').replace('&', 'and'),
  projects: projects.filter((project) => project.section === title),
}))

export default function WorkPage() {
  return (
    <main id="main-content" className="work-page">
      <section className="work-page-intro page-wrap" aria-labelledby="work-page-title">
        <div className="work-page-intro-row">
          <h1 id="work-page-title">Homes, from room <em>to room.</em></h1>
          <p>Completed home interiors, kitchens, bedrooms, bathrooms and custom storage, created around everyday life.</p>
        </div>
      </section>

      <section className="portfolio-section section-pad" aria-label="Interior design project gallery">
        <div className="page-wrap">
          {gallerySections.map((section) => (
            <section className="portfolio-gallery-section" aria-labelledby={section.id} key={section.id}>
              <h2 id={section.id}>{section.title}</h2>
              <div className="portfolio-gallery">
                {section.projects.map((project) => (
                  <figure className={'portfolio-card portfolio-card-' + project.shape} key={project.image}>
                    <div className="portfolio-image">
                      <Image
                        src={'/images/work/gallery/' + project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 760px) 50vw, 34vw"
                      />
                    </div>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="work-page-cta section-pad" aria-labelledby="work-cta-title">
        <div className="page-wrap work-page-cta-inner">
          <div>
            <h2 id="work-cta-title">Let’s make it <em>feel right.</em></h2>
          </div>
          <Link className="button-primary" href="/#contact">Tell us what you have in mind <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  )
}
