import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ContactForm } from '@/components/contact/contact-form'
import { LeadCapture } from '@/components/contact/lead-capture'
import { AutoplayVideo } from '@/components/media/autoplay-video'

const featuredSpaces = [
  {
    title: 'Living spaces',
    image: '/images/work/open-living.webp',
    alt: 'A warm living room with a timber floor, layered lighting and a feature wall',
    className: 'featured-space-large',
  },
  {
    title: 'Kitchens',
    image: '/images/work/kitchen-white.webp',
    alt: 'A bright kitchen with white cabinetry and a warm illuminated backsplash',
    className: '',
  },
  {
    title: 'Bedrooms',
    image: '/images/work/bedroom-wardrobe.webp',
    alt: 'A calm bedroom with fitted wardrobes and a softly upholstered headboard',
    className: '',
  },
  {
    title: 'Bathrooms',
    image: '/images/work/bathroom-stone.webp',
    alt: 'A stone bathroom with a glass shower and timber vanity',
    className: '',
  },
  {
    title: 'Dining rooms',
    image: '/images/work/dining-detail.webp',
    alt: 'A dining room with a stone table and built-in display cabinetry',
    className: '',
  },
  {
    title: 'Home offices',
    image: '/images/work/office-glass.webp',
    alt: 'A bright work space divided by a black-framed glass partition',
    className: '',
  },
]

const deliverables = [
  { title: 'Made-to-fit kitchens', image: '/images/work/kitchen-grey.webp', alt: 'A fitted kitchen with pale cabinetry and a clean, practical layout' },
  { title: 'Custom storage', image: '/images/work/bedroom-storage.webp', alt: 'A bedroom with integrated wardrobe storage and a warm timber finish' },
  { title: 'Feature details', image: '/images/work/media-wall.webp', alt: 'An illuminated decorative wall panel set beside a fluted timber finish' },
  { title: 'Lighting & finishes', image: '/images/work/entryway.webp', alt: 'A softly lit hallway with warm wood flooring and a considered ceiling detail' },
  { title: 'Finishing touches', image: '/images/work/bedroom-headboard.webp', alt: 'A bedroom with a custom upholstered headboard and warm cove lighting' },
]

const processSteps = [
  { number: '01', title: 'Plan', detail: 'Your home, your priorities.' },
  { number: '02', title: 'Design', detail: 'Layouts, materials, details.' },
  { number: '03', title: 'Create', detail: 'A clear plan, brought to life.' },
]

export function HomePage() {
  return (
    <main id="main-content" className="home-page">
      <section className="hero-section page-wrap" aria-labelledby="hero-title">
        <div className="hero-centered-copy">
          <h1 id="hero-title">Designed for living.<br /><em>Made for you.</em></h1>
          <p className="hero-description">Beautifully designed interiors, smart storage and kitchens made to fit your space, style and everyday life.</p>
          <div className="hero-actions">
            <Link className="button-primary" href="/#contact">Plan your home <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="text-link" href="#work">See our work <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="hero-panorama" role="group" aria-label="Selected interior design work">
          <figure className="hero-photo hero-photo-main">
            <Image
              src="/images/work/hero-living.webp"
              alt="A complete living room with sculpted ceiling lines, layered lighting and comfortable seating"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
            />
            <figcaption><span>01</span> Living spaces</figcaption>
          </figure>
          <figure className="hero-photo hero-photo-left">
            <Image
              src="/images/work/wardrobe-sunlight.webp"
              alt="A sunlit room with a full wall of fitted wardrobes"
              fill
              sizes="(max-width: 760px) 50vw, 22vw"
            />
            <figcaption><span>02</span> Custom storage</figcaption>
          </figure>
          <figure className="hero-photo hero-photo-right">
            <Image
              src="/images/work/media-wall.webp"
              alt="An illuminated decorative wall panel beside a fluted timber finish"
              fill
              sizes="(max-width: 760px) 50vw, 22vw"
            />
            <figcaption><span>03</span> Finishing details</figcaption>
          </figure>
        </div>
        <div className="hero-services" aria-label="Our services">
          <span>Full-home interiors</span><span>Kitchens</span><span>Bedrooms</span><span>Custom storage</span>
        </div>
      </section>

      <section className="work-section section-pad" id="work" aria-labelledby="work-title">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <h2 id="work-title">A few projects</h2>
            </div>
            <Link className="text-link section-work-link" href="/work">View all projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="featured-spaces-grid">
            {featuredSpaces.map((space, index) => (
              <Link className="featured-space-link" href="/work" key={space.title} aria-label={`View ${space.title.toLowerCase()} in our portfolio`}>
                <figure className={'featured-space ' + space.className}>
                  <div className="featured-space-image">
                    <Image
                      src={space.image}
                      alt={space.alt}
                      fill
                      sizes={space.className ? '(max-width: 760px) 100vw, 67vw' : '(max-width: 760px) 50vw, 34vw'}
                    />
                  </div>
                  <figcaption><span className="space-index">0{index + 1}</span><h3>{space.title}</h3><ArrowUpRight size={17} aria-hidden="true" /></figcaption>
                </figure>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="deliver-section section-pad" id="services" aria-labelledby="deliver-title">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <h2 id="deliver-title">The details that make it <em>yours.</em></h2>
            </div>
            <Link className="text-link deliver-link" href="/#contact">Tell us what you need <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="deliverables-grid">
            {deliverables.map((item, index) => (
              <figure className="deliverable-card" key={item.title}>
                <div className="deliverable-image">
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 25vw" />
                  <span className="deliverable-number">0{index + 1}</span>
                </div>
                <figcaption><h3>{item.title}</h3><ArrowUpRight size={16} aria-hidden="true" /></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-story-section section-pad" aria-labelledby="detail-story-title">
        <div className="page-wrap detail-story-layout">
          <div className="detail-story-copy">
            <h2 id="detail-story-title">The little things bring it <em>all together.</em></h2>
            <p>Lighting, storage and materials that feel right at home.</p>
            <Link className="text-link" href="/work">Explore more of our work <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="detail-story-grid">
            <figure className="detail-story-photo detail-story-photo-tall">
              <Image src="/images/work/hallway-storage.webp" alt="A hallway with built-in storage, warm lighting and a timber finish" fill sizes="(max-width: 760px) 100vw, 36vw" />
            </figure>
            <figure className="detail-story-photo">
              <Image src="/images/work/wardrobe-sunlight.webp" alt="A sunlit bedroom with full-height fitted wardrobes" fill sizes="(max-width: 760px) 50vw, 22vw" />
            </figure>
            <figure className="detail-story-photo">
              <Image src="/images/work/dining-detail.webp" alt="A dining area with a stone tabletop and a warm decorative wall" fill sizes="(max-width: 760px) 50vw, 22vw" />
            </figure>
          </div>
        </div>
      </section>

      <section className="process-section section-pad" id="process" aria-labelledby="process-title">
        <div className="page-wrap process-layout">
          <div className="process-copy">
            <h2 id="process-title">From first plan to <em>final finish.</em></h2>
            <ol className="process-list">
              {processSteps.map((step) => (
                <li key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
            <Link className="button-primary process-cta" href="/#contact">Let’s talk about your home <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <figure className="video-card">
            <AutoplayVideo
              src="/images/work/videos/room-walkthrough.mp4"
              poster="/images/work/bedroom-suite.webp"
              label="A walkthrough of a completed bedroom"
            />
            <figcaption>
              <span>Room walkthrough</span>
              <Link className="text-link" href="/work">More project videos <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
        <div className="page-wrap contact-layout">
          <div className="contact-copy">
            <h2 id="contact-title">Let’s make it <em>feel right.</em></h2>
            <p>Tell us what you’re imagining. We’ll take it from there.</p>
          </div>
          <ContactForm />
        </div>
      </section>
      <LeadCapture />
    </main>
  )
}
