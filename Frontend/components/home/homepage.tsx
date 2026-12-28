'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ContactForm } from '@/components/contact/contact-form'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, MessageCircle, Plus, Minus } from 'lucide-react'

const services = [
  { title: 'Living spaces', copy: 'Rooms that bring everyone together, with comfort built into every detail.', image: '/images/services/living-room.webp', alt: 'Sunlit contemporary living room with natural materials' },
  { title: 'Bedroom interiors', copy: 'A considered retreat, shaped around the way you begin and end each day.', image: '/images/services/bedroom.webp', alt: 'Quiet, modern bedroom in a warm neutral palette' },
  { title: 'Modular kitchens', copy: 'Thoughtful layouts and lasting finishes, made for everyday rituals.', image: '/images/services/kitchen.webp', alt: 'Contemporary kitchen with natural stone and wood cabinetry' },
  { title: 'Wardrobes & storage', copy: 'Beautifully resolved storage that makes more of the space you have.', image: '/images/services/storage.webp', alt: 'Minimal custom storage in a modern home' },
]

const projects = [
  { title: 'The quiet apartment', type: 'Full home · 3 BHK', location: 'Bengaluru', image: '/images/portfolio/project-a.webp', alt: 'Refined contemporary apartment interior' },
  { title: 'A softer point of view', type: 'Living & dining', location: 'Mumbai', image: '/images/portfolio/project-b.webp', alt: 'Warm modern living space with natural light' },
]

const faqs = [
  ['How does a project begin?', 'We start with a conversation about your home, your priorities and how you want it to feel. Once the scope is understood, the team can outline the next steps and a tailored proposal.'],
  ['How much do home interiors cost?', 'The investment depends on your home size, scope, finishes and specifications. Use the illustrative estimator above for an early planning range; final pricing should come from a studio-approved proposal.'],
  ['Can the design be customised?', 'Yes. Every home and household is different. The design direction, materials and storage solutions are developed around your needs and the character of your space.'],
  ['Which locations do you serve?', 'Service locations have not yet been confirmed. Please share your project location through the enquiry link and the studio can confirm availability.'],
  ['How long does a project take?', 'Timelines depend on scope, approvals, material availability and site conditions. A project schedule is confirmed during planning.'],
  ['Can I choose the materials?', 'Material and finish selections are part of the design process. Your designer can help you compare options for appearance, durability and maintenance.'],
] as const

const testimonials = [
  { quote: '“The home feels like us—calm, considered, and genuinely easy to live in.”', name: 'Client story', place: 'Sample testimonial · Replace before launch' },
  { quote: '“Every decision felt thoughtful. The result is beautiful without ever feeling precious.”', name: 'Client story', place: 'Sample testimonial · Replace before launch' },
]

const materialLabels = ['Oak & veneer', 'Natural stone', 'Laminates', 'Textured fabric', 'Brushed metal', 'Hand-finished surfaces']

function EstimateTool() {
  const [property, setProperty] = useState('Apartment')
  const [bedrooms, setBedrooms] = useState(2)
  const [area, setArea] = useState(1200)
  const [scope, setScope] = useState('Full home')
  const [finish, setFinish] = useState('Balanced')
  const multiplier = property === 'Villa' ? 1.12 : property === 'Independent home' ? 1.06 : 1
  const scopeMultiplier = scope === 'Kitchen & wardrobes' ? 0.48 : scope === 'Selected rooms' ? 0.68 : 1
  const finishMultiplier = finish === 'Elevated' ? 1.38 : finish === 'Essential' ? 0.78 : 1
  const low = Math.round((area * 1150 + bedrooms * 85000) * multiplier * scopeMultiplier * finishMultiplier / 50000) * 50000
  const high = Math.round((area * 1850 + bedrooms * 135000) * multiplier * scopeMultiplier * finishMultiplier / 50000) * 50000
  const money = (value: number) => `₹${(value / 100000).toFixed(1)}L`

  return <div className="estimate-layout">
    <div className="estimate-intro"><p className="eyebrow">A FIRST, ROUGH GUIDE</p><h3>Start with a sense of scale.</h3><p>Shape a preliminary range around your home and priorities. This is an illustrative planning tool, not a quote or company price list.</p><Link className="text-link" href="/#contact">Talk through your project <ArrowRight size={16} /></Link></div>
    <form className="estimate-form" onSubmit={(event) => event.preventDefault()}>
      <label>Property type<select value={property} onChange={(event) => setProperty(event.target.value)}><option>Apartment</option><option>Independent home</option><option>Villa</option></select></label>
      <label>Bedrooms<div className="stepper"><button type="button" aria-label="Remove one bedroom" onClick={() => setBedrooms((value) => Math.max(1, value - 1))}><Minus size={16} /></button><output aria-live="polite">{bedrooms}</output><button type="button" aria-label="Add one bedroom" onClick={() => setBedrooms((value) => Math.min(6, value + 1))}><Plus size={16} /></button></div></label>
      <label>Approx. home size <span className="field-value">{area.toLocaleString('en-IN')} sq. ft.</span><input type="range" min="500" max="4000" step="100" value={area} onChange={(event) => setArea(Number(event.target.value))} aria-label="Approximate home size in square feet" /></label>
      <label>Interior scope<select value={scope} onChange={(event) => setScope(event.target.value)}><option>Full home</option><option>Selected rooms</option><option>Kitchen & wardrobes</option></select></label>
      <label>Finish preference<select value={finish} onChange={(event) => setFinish(event.target.value)}><option>Essential</option><option>Balanced</option><option>Elevated</option></select></label>
      <div className="estimate-result" aria-live="polite"><span>Illustrative range</span><strong>{money(low)} – {money(high)}</strong><small>INR · indicative only · not a studio quote</small></div>
    </form>
  </div>
}

function FAQList() {
  const [active, setActive] = useState<number | null>(0)
  return <div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${active === index ? 'faq-active' : ''}`} key={question}><h3><button id={`faq-question-${index}`} aria-controls={`faq-answer-${index}`} aria-expanded={active === index} onClick={() => setActive(active === index ? null : index)}>{question}<Plus aria-hidden="true" size={18} /></button></h3>{active === index && <div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} className="faq-answer"><p>{answer}</p></div>}</div>)}</div>
}

export function HomePage({ guideEntries = [] }: { guideEntries?: { slug: string; title: string; description: string; image?: string }[] }) {
  const [quoteIndex, setQuoteIndex] = useState(0)
  return <main id="main-content">
    <section className="hero-section page-wrap" aria-labelledby="hero-title">
      <div className="hero-copy"><p className="eyebrow">INTERIOR DESIGN STUDIO <span className="eyebrow-dash" /></p><h1 id="hero-title">Crafting spaces<br />that feel like <em>home.</em></h1><p className="hero-description">Thoughtfully designed interiors that bring together comfort, function and timeless character. A home, shaped around the way you live.</p><div className="hero-actions"><Link className="button-dark" href="#portfolio">Explore our designs <ArrowRight size={16} /></Link><Link className="button-text" href="#contact">Book a consultation <ArrowUpRight size={16} /></Link></div><a className="hero-scroll" href="#story"><span>SCROLL TO DISCOVER</span><ArrowDown size={14} /></a></div>
      <figure className="hero-image"><Image src="/images/hero/living-room.png" alt="Warm, sunlit contemporary living room with natural oak and linen textures" fill priority sizes="(max-width: 760px) 100vw, 57vw"/><figcaption><span>01 / 06</span><span>THE ART OF FEELING AT HOME</span></figcaption></figure>
      <span className="hero-index" aria-hidden="true">H / D</span>
    </section>

    <section className="story-section section-pad" id="story"><div className="page-wrap story-layout"><figure className="story-image"><Image src="/images/about/dining-room.webp" alt="Contemporary dining room with natural wood, stone and daylight" fill sizes="(max-width: 760px) 90vw, 42vw"/><span className="image-note">A HOME, IN ITS OWN LIGHT</span></figure><div className="story-copy"><p className="eyebrow">A MORE PERSONAL KIND OF DESIGN</p><h2>Designing spaces<br />beyond the <em>ordinary.</em></h2><p className="body-copy">Every home has a story. We bring considered planning, quiet beauty and practical thinking together to create spaces that feel unmistakably yours.</p><ul className="value-list"><li><span>01</span>Personalised concepts</li><li><span>02</span>Thoughtful planning</li><li><span>03</span>Complete home solutions</li></ul><Link href="/our-story" className="text-link">Get to know our approach <ArrowRight size={16} /></Link></div></div></section>

    <section className="services-section section-pad" id="services"><div className="page-wrap"><div className="section-heading"><div><p className="eyebrow">THE SPACES WE SHAPE</p><h2>Made for living.<br /><em>Made for you.</em></h2></div><p className="heading-aside">From one thoughtful room to a home that feels whole, every detail has a place.</p></div><div className="service-grid">{services.map((service, index) => <Link key={service.title} className="service-card" href="/#services"><div className="service-image"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 23vw"/><span className="service-number">0{index + 1}</span></div><div className="service-meta"><div><h3>{service.title}</h3><p>{service.copy}</p></div><span className="round-arrow"><ArrowUpRight size={18} /></span></div></Link>)}</div></div></section>

    <section className="portfolio-section section-pad" id="portfolio"><div className="page-wrap"><div className="section-heading portfolio-heading"><div><p className="eyebrow">SELECTED HOMES</p><h2>Everyday living,<br /><em>considered anew.</em></h2></div><Link href="/portfolio" className="text-link">View the portfolio <ArrowRight size={16} /></Link></div><div className="project-grid">{projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.title}><Link href="/#portfolio" aria-label={`View ${project.title}`}><div className="project-image"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 100vw, 60vw"/><span className="project-view">View project <ArrowUpRight size={16} /></span></div></Link><div className="project-caption"><div><p className="eyebrow">{project.type}</p><h3>{project.title}</h3></div><span>{project.location}</span></div></article>)}</div></div></section>

    <section className="principles-section section-pad"><div className="page-wrap principles-layout"><div><p className="eyebrow">GOOD DESIGN, WELL MADE</p><h2>A design partner<br />you can <em>trust.</em></h2><p className="body-copy">Clear decisions, considered materials and a collaborative process—from first conversation to final details.</p><Link href="/our-story" className="text-link">What we believe <ArrowRight size={16} /></Link></div><div className="principle-list">{[['01','Personalised design','A point of view shaped around your home, not a template.'],['02','Transparent planning','Clear scope and considered choices at each stage.'],['03','Quality materials','Finishes selected for feel, function and longevity.'],['04','Thoughtful execution','A connected process from concept through handover.']].map(([n,title,copy])=><article className="principle" key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div><Check size={17} aria-hidden="true" /></article>)}</div></div></section>

    <section className="process-section section-pad"><div className="page-wrap"><div className="section-heading"><div><p className="eyebrow">A CLEAR WAY FORWARD</p><h2>From first thought<br />to <em>feeling at home.</em></h2></div><p className="heading-aside">A considered process helps every decision feel a little easier.</p></div><div className="process-layout"><div className="process-grid">{[['01','Consultation & vision','We listen first: your home, your routines and what matters most.'],['02','Design & development','Ideas become a clear direction, with details refined together.'],['03','Execution & delivery','A coordinated plan brings the selected design to life.'],['04','Final handover','We walk through the finished home and the details that make it yours.']].map(([n,title,copy])=><article className="process-step" key={n}><span className="process-number">{n}</span><span className="process-line"/><h3>{title}</h3><p>{copy}</p></article>)}</div><figure className="process-image"><Image src="/images/process/studio-workspace.webp" alt="Interior design workspace with daylight, plants and a large shared table" fill sizes="(max-width: 760px) 90vw, 35vw"/><figcaption>CONSIDERED AT EVERY STEP</figcaption></figure></div></div></section>

    <section className="estimate-section section-pad" id="estimate"><div className="page-wrap"><div className="estimate-heading"><p className="eyebrow">A LITTLE MORE CLARITY</p><h2>Plan your dream home<br />with <em>confidence.</em></h2><p>Start with a sense of scale, then make it your own with a conversation.</p></div><EstimateTool /></div></section>

    <section className="materials-section section-pad"><div className="page-wrap materials-layout"><div className="materials-copy"><p className="eyebrow">MATERIALS WITH MEANING</p><h2>Timeless choices<br />for <em>modern homes.</em></h2><p className="body-copy">Natural grain, tactile surfaces and honest finishes bring quiet depth to a room. The right material is the one that feels right to live with.</p><ul className="material-list">{materialLabels.map((label,index)=><li key={label}><span>0{index + 1}</span>{label}</li>)}</ul><Link href="/services" className="text-link">Explore our services <ArrowRight size={16} /></Link></div><div className="materials-image"><Image src="/images/materials/materials.webp" alt="Natural stone and wood finishes in warm neutral tones" fill sizes="(max-width: 760px) 100vw, 50vw"/><span className="materials-caption">TOUCH / TONE / TIME</span></div></div></section>

    <section className="testimonial-section section-pad"><div className="page-wrap testimonial-layout"><div><p className="eyebrow">WORDS FROM HOME</p><h2>Experiences that<br /><em>speak for themselves.</em></h2><p className="testimonial-note">Sample testimonials shown for layout only. Replace with approved client feedback before launch.</p></div><div className="quote-area"><div className="quote-mark">“</div><blockquote>{testimonials[quoteIndex].quote}</blockquote><div className="quote-byline"><div><strong>{testimonials[quoteIndex].name}</strong><span>{testimonials[quoteIndex].place}</span></div><div className="quote-controls"><button aria-label="Previous testimonial" onClick={() => setQuoteIndex((quoteIndex + testimonials.length - 1) % testimonials.length)}><ChevronLeft size={18} /></button><span>0{quoteIndex + 1} / 0{testimonials.length}</span><button aria-label="Next testimonial" onClick={() => setQuoteIndex((quoteIndex + 1) % testimonials.length)}><ChevronRight size={18} /></button></div></div></div></div></section>

    <section className="guides-section section-pad" id="guides"><div className="page-wrap"><div className="section-heading"><div><p className="eyebrow">NOTES FOR YOUR HOME</p><h2>Thoughts on creating<br /><em>everyday spaces.</em></h2></div><Link href="/guides" className="text-link">All guides <ArrowRight size={16} /></Link></div><div className="guide-grid">{guideEntries.length ? guideEntries.slice(0,3).map((entry)=><Link className="guide-card" key={entry.slug} href={`/guides/${entry.slug}`}><div className="guide-image">{entry.image ? <Image src={entry.image} alt="" fill sizes="(max-width: 700px) 90vw, 30vw"/> : <Image src="/images/blog/interior-guide.webp" alt="" fill sizes="(max-width: 700px) 90vw, 30vw"/>}</div><p className="eyebrow">THE STUDIO JOURNAL</p><h3>{entry.title}</h3><p>{entry.description}</p><span className="text-link">Read the guide <ArrowRight size={15} /></span></Link>) : <article className="guide-card"><div className="guide-image"><Image src="/images/blog/interior-guide.webp" alt="Small, thoughtfully styled contemporary living room" fill sizes="(max-width: 700px) 90vw, 30vw"/></div><p className="eyebrow">THE STUDIO JOURNAL</p><h3>Making a small living room feel considered</h3><p>A sample guide to thoughtful layouts, layered light and pieces that earn their place.</p><Link className="text-link" href="/guides">Explore the journal <ArrowRight size={15} /></Link></article>}{guideEntries.length < 2 && <article className="guide-card guide-note"><span className="guide-note-mark">H/D</span><p className="eyebrow">A NOTE ON CONTENT</p><h3>Useful ideas, thoughtfully gathered.</h3><p>Guides are sample editorial content until the studio approves its first articles.</p><Link className="text-link" href="/#contact">Suggest a topic <ArrowRight size={15} /></Link></article>}</div></div></section>

    <section className="faq-section section-pad" id="faq"><div className="page-wrap faq-layout"><div><p className="eyebrow">A FEW THINGS TO KNOW</p><h2>Find answers to<br /><em>common questions.</em></h2><p className="body-copy">Have something else in mind? We would be happy to hear about it.</p><Link className="text-link" href="/#contact">Ask us a question <ArrowRight size={16} /></Link></div><FAQList /></div></section>

    <section className="contact-section" id="contact"><div className="page-wrap contact-layout"><div className="contact-copy"><p className="eyebrow">YOUR HOME, YOUR NEXT CHAPTER</p><h2>Let&apos;s create a space<br />you&apos;ll love coming <em>home to.</em></h2><p>Share a little about your vision and take the first step toward a more considered home.</p></div><ContactForm /></div><span className="contact-watermark" aria-hidden="true">H/D</span></section>

    <a className="whatsapp-link" href="#contact" aria-label="Start a conversation about your home"><MessageCircle size={19} /><span>Let&apos;s talk</span></a>
  </main>
}
