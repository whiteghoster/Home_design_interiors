import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { AutoplayVideo } from '@/components/media/autoplay-video'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({
  title: 'Home Interior Design Projects',
  description: 'Explore completed interiors, kitchens, bedrooms, bathrooms and the details that bring a home together.',
  path: '/work',
  imageAlt: 'A finished living room from the Home Design Interiors project gallery',
})

const projects = [
  { title: 'A connected living space', category: 'Living', image: 'hero-living.webp', alt: 'A layered living room with a sculpted ceiling and warm lighting', shape: 'wide' },
  { title: 'A brighter everyday kitchen', category: 'Kitchen', image: 'kitchen-white.webp', alt: 'A bright kitchen with white cabinetry and an illuminated backsplash', shape: 'standard' },
  { title: 'Built-in bedroom wardrobes', category: 'Bedroom', image: 'bedroom-wardrobe.webp', alt: 'Fitted wardrobes and a softly upholstered headboard in a calm bedroom', shape: 'standard' },
  { title: 'Stone and timber bathroom', category: 'Bathroom', image: 'bathroom-stone.webp', alt: 'A stone bathroom with a glass shower and timber vanity', shape: 'standard' },
  { title: 'Living room, layered for comfort', category: 'Living', image: 'living-room-window.webp', alt: 'A complete living room with generous seating and warm ceiling lighting', shape: 'standard' },
  { title: 'A feature wall in warm light', category: 'Details', image: 'media-wall.webp', alt: 'An illuminated decorative wall panel beside a fluted timber finish', shape: 'wide' },
  { title: 'A fitted kitchen, made to measure', category: 'Kitchen', image: 'kitchen-grey.webp', alt: 'A fitted kitchen with pale cabinetry and a practical corner layout', shape: 'standard' },
  { title: 'Storage that feels part of the room', category: 'Storage', image: 'bedroom-storage.webp', alt: 'A bedroom with integrated wardrobe storage and warm timber detail', shape: 'standard' },
  { title: 'A quiet bedroom retreat', category: 'Bedroom', image: 'bedroom-suite.webp', alt: 'A finished bedroom with a custom wardrobe and layered lighting', shape: 'standard' },
  { title: 'An easy arrival home', category: 'Details', image: 'entryway.webp', alt: 'A softly lit hallway with warm wood flooring and a decorative wall', shape: 'wide' },
  { title: 'A light-filled work space', category: 'Work space', image: 'office-glass.webp', alt: 'A bright work space divided by a black-framed glass partition', shape: 'standard' },
  { title: 'Living and display, together', category: 'Living', image: 'lounge-detail.webp', alt: 'A lounge with a timber feature wall and integrated display shelves', shape: 'standard' },
  { title: 'A complete home, ready to live in', category: 'Full home', image: 'full-home.webp', alt: 'A finished room with coordinated wall, ceiling and lighting details', shape: 'standard' },
  { title: 'Wardrobes in natural light', category: 'Storage', image: 'wardrobe-sunlight.webp', alt: 'A sunlit room with a full wall of fitted wardrobes', shape: 'wide' },
  { title: 'A shared space for the team', category: 'Work space', image: 'office-meeting.webp', alt: 'A glass-partitioned meeting room with a shared table and chairs', shape: 'standard' },
  { title: 'A lounge with a clear point of view', category: 'Living', image: 'lounge-end.webp', alt: 'A lounge with dark seating, warm wood and a bright ceiling detail', shape: 'standard' },
  { title: 'Clean lines in the kitchen', category: 'Kitchen', image: 'kitchen-corner.webp', alt: 'A white fitted kitchen with clean cabinetry and a practical counter layout', shape: 'standard' },
  { title: 'Storage and light through the hall', category: 'Details', image: 'hallway-storage.webp', alt: 'A hallway with integrated storage and warm accent lighting', shape: 'wide' },
  { title: 'A dining space with texture', category: 'Dining', image: 'dining-detail.webp', alt: 'A dining table in front of a warm decorative wall and display area', shape: 'standard' },
  { title: 'A bedroom with a view', category: 'Bedroom', image: 'bedroom-window.webp', alt: 'A bedroom with a wide window, upholstered headboard and layered lighting', shape: 'standard' },
  { title: 'Lighting that shapes the room', category: 'Details', image: 'ceiling-detail.webp', alt: 'A living room ceiling with layered lighting and a detailed finish', shape: 'standard' },
  { title: 'A warm timber vanity', category: 'Bathroom', image: 'bathroom-wood.webp', alt: 'A compact bathroom with a timber vanity and stone finishes', shape: 'wide' },
  { title: 'A bedroom finished with care', category: 'Bedroom', image: 'bedroom-headboard.webp', alt: 'A custom upholstered headboard under warm cove lighting', shape: 'standard' },
  { title: 'Warm wood and open living', category: 'Living', image: 'open-living.webp', alt: 'A living room with timber flooring, warm lighting and a decorative wall', shape: 'standard' },
]

const videos = [
  {
    title: 'A walk through the finished room',
    detail: 'Completed interior',
    src: '/images/work/videos/room-walkthrough.mp4',
    poster: '/images/work/bedroom-suite.webp',
    label: 'Walkthrough video of a finished bedroom with integrated storage and layered lighting',
  },
  {
    title: 'A feature takes shape',
    detail: 'On site',
    src: '/images/work/videos/feature-wall-install.mp4',
    poster: '/images/work/media-wall.webp',
    label: 'On-site video of a decorative feature wall being installed',
  },
  {
    title: 'Details built by hand',
    detail: 'On site',
    src: '/images/work/videos/ceiling-install.mp4',
    poster: '/images/work/ceiling-detail.webp',
    label: 'On-site video of a ceiling detail being installed',
  },
]

export default function WorkPage() {
  return (
    <main id="main-content" className="work-page">
      <section className="work-page-intro page-wrap" aria-labelledby="work-page-title">
        <div className="work-page-intro-row">
          <h1 id="work-page-title">Homes, from room <em>to room.</em></h1>
          <p>Completed home interiors, kitchens, bedrooms, bathrooms and custom storage, created around everyday life.</p>
        </div>
        <div className="work-page-categories" aria-label="Work categories">
          <span>Full-home interiors</span><span>Kitchens</span><span>Bedrooms</span><span>Bathrooms</span><span>Custom storage</span>
        </div>
      </section>

      <section className="work-video-section section-pad" aria-labelledby="work-video-title">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <h2 id="work-video-title">Walk through the <em>work.</em></h2>
            </div>
            <p className="section-intro">From on-site details to the finished room.</p>
          </div>
          <div className="work-video-grid">
            {videos.map((video) => (
              <figure className="work-video-card" key={video.src}>
                <AutoplayVideo src={video.src} poster={video.poster} label={video.label} />
                <figcaption><div><h3>{video.title}</h3><p>{video.detail}</p></div><ArrowUpRight size={17} aria-hidden="true" /></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-section section-pad" aria-labelledby="portfolio-title">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <h2 id="portfolio-title">Made for everyday <em>living.</em></h2>
            </div>
            <p className="section-intro">A collection of the spaces and details we bring together.</p>
          </div>
          <div className="portfolio-gallery">
            {projects.map((project) => (
              <figure className={'portfolio-card portfolio-card-' + project.shape} key={project.image}>
                <div className="portfolio-image">
                  <Image src={'/images/work/' + project.image} alt={project.alt} fill sizes="(max-width: 600px) 50vw, (max-width: 1000px) 50vw, 34vw" />
                </div>
                <figcaption>
                  <div><span>{project.category}</span><h3>{project.title}</h3></div>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </figcaption>
              </figure>
            ))}
          </div>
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
