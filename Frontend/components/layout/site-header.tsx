'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, ChevronDown, Home, Layers3, Menu, UserRound, X } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { SITE } from '@/lib/site-config'

const serviceGroups = [
  { title: 'Living Spaces', links: ['Living Room Designs', 'TV Unit Designs', 'Sofa & Lounge Designs', 'Dining Room Designs', 'Balcony Designs'] },
  { title: 'Bedrooms', links: ['Master Bedroom Designs', 'Kids Room Designs', 'Study Room Designs', 'Wardrobe Designs'] },
  { title: 'Kitchen & Storage', links: ['Modular Kitchen Designs', 'Kitchen Island Designs', 'Kitchen Storage Solutions', 'Walk-in Wardrobe', 'Crockery Unit Designs'] },
  { title: 'Other Interiors', links: ['Bathroom Designs', 'Pooja Mandir Designs', 'False Ceiling Designs', 'Staircase Designs', 'Wall Designs', 'Door Designs'] },
]

const mainLinks = [
  ['Home', '/'], ['Our Story', '/#story'], ['Trends', '/#materials'], ['Guides', '/#guides'],
  ['Price Calculator', '/#estimate'], ['Portfolio', '/#portfolio'],
] as const

function SiteLink({ href, children, onNavigate, className = '' }: { href: string; children: React.ReactNode; onNavigate?: () => void; className?: string }) {
  const pathname = usePathname()
  const active = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
  return <Link href={href} onClick={onNavigate} aria-current={active ? 'page' : undefined} className={`site-link ${active ? 'is-current' : ''} ${className}`}>{children}</Link>
}

export function SiteHeader() {
  const pathname = usePathname()
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const rootRef = useRef<HTMLElement>(null)
  const moreRootRef = useRef<HTMLDivElement>(null)
  const moreTriggerRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const closeServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setServicesOpen(false)
  }
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setServicesOpen(false), 180)
  }

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    closeServices()
    setMobileOpen(false)
    setMoreOpen(false)
    setAccountOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!servicesOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) closeServices()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeServices()
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [servicesOpen])

  useEffect(() => {
    if (!moreOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!moreRootRef.current?.contains(event.target as Node)) setMoreOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false)
        moreTriggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [moreOpen])

  const serviceHref = (_label: string) => '/#services'
  const mobileNavigate = () => setMobileOpen(false)

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
      <header ref={rootRef} className={`site-header ${scrolled ? 'is-scrolled' : ''}`} onMouseLeave={scheduleClose} onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) { if (closeTimer.current) clearTimeout(closeTimer.current) } }}>
        <div className="header-inner">
          <Link className="brand" href="/" aria-label={`${SITE.name}, home`}>
            <span className="brand-name">{SITE.name}</span>
            <span className="brand-tagline">{SITE.tagline.toUpperCase().replaceAll('. ', ' • ')}</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            <SiteLink href="/">Home</SiteLink>
            <SiteLink href="/#story">Our Story</SiteLink>
            <div className="services-nav" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) scheduleClose() }} onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) { if (closeTimer.current) clearTimeout(closeTimer.current); setServicesOpen(true) } }}>
              <button ref={triggerRef} className={`site-link services-trigger ${servicesOpen ? 'is-current' : ''}`} type="button" aria-expanded={servicesOpen} aria-controls="services-mega-panel" onClick={() => setServicesOpen((open) => !open)} onKeyDown={(event) => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); setServicesOpen(true) } }}>
                Services <ChevronDown aria-hidden="true" size={14} className={servicesOpen ? 'chevron-open' : ''} />
              </button>
              {servicesOpen && <div id="services-mega-panel" className="mega-panel" onMouseEnter={() => { if (closeTimer.current) clearTimeout(closeTimer.current) }} onMouseLeave={scheduleClose}>
                <div className="mega-intro"><p className="eyebrow">A HOME, CONSIDERED</p><h2>Interiors for the way you live.</h2><SiteLink href="/#services" onNavigate={closeServices} className="mega-all">Explore all interior services <ArrowRight aria-hidden="true" size={15} /></SiteLink></div>
                <div className="mega-groups">{serviceGroups.map((group) => <section key={group.title} className="mega-group" aria-label={group.title}><h3>{group.title}</h3><ul>{group.links.map((label) => <li key={label}><SiteLink href={serviceHref(label)} onNavigate={closeServices}>{label}<ArrowRight aria-hidden="true" size={12} /></SiteLink></li>)}</ul></section>)}</div>
              </div>}
            </div>
            <SiteLink href="/#materials">Trends</SiteLink>
            <SiteLink href="/#guides">Guides</SiteLink>
            <SiteLink href="/#estimate">Price Calculator</SiteLink>
            <SiteLink href="/#portfolio">Portfolio</SiteLink>
            <div ref={moreRootRef} className="more-nav"><button ref={moreTriggerRef} className="site-link more-trigger" type="button" aria-expanded={moreOpen} aria-controls="more-navigation" onClick={() => setMoreOpen((open) => !open)}>More <ChevronDown aria-hidden="true" size={14} className={moreOpen ? 'chevron-open' : ''} /></button><div id="more-navigation" className={`more-panel ${moreOpen ? 'more-open' : ''}`}><SiteLink href="/#contact">Contact</SiteLink><SiteLink href="/#faq">FAQ</SiteLink><SiteLink href="/privacy-policy">Privacy Policy</SiteLink><SiteLink href="/terms-and-conditions">Terms</SiteLink>{SITE.phone && <a href={`tel:${SITE.phone}`} className="site-link">{SITE.phone}</a>}</div></div>
          </nav>
          <div className="header-actions"><button type="button" className="account-trigger" aria-haspopup="dialog" aria-expanded={accountOpen} onClick={() => setAccountOpen(true)}><UserRound aria-hidden="true" />Account</button>{SITE.phone && <a className="header-phone" href={`tel:${SITE.phone}`} aria-label={`Call ${SITE.phone}`}>{SITE.phone}</a>}<Button variant="outline" size="lg" className="quote-link" render={<Link href="/#contact" />}>Get a Quote <ArrowRight aria-hidden="true" data-icon="inline-end" /></Button></div>
          <SheetTrigger className="mobile-menu-button" aria-label="Open navigation">{mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</SheetTrigger>
        </div>
      </header>

      <SheetContent side="right" className="mobile-sheet" overlayClassName="mobile-backdrop" showCloseButton={false}>
        <SheetHeader className="mobile-sheet-head p-0">
          <SheetTitle className="mobile-sheet-title">Explore</SheetTitle>
          <SheetDescription className="sr-only">Navigate the homedesigninterios website.</SheetDescription>
          <SheetClose type="button" className="icon-button" aria-label="Close navigation" data-mobile-close><X aria-hidden="true" /></SheetClose>
        </SheetHeader>
        <div className="mobile-links">{mainLinks.slice(0, 2).map(([label, href]) => <SiteLink key={href} href={href} onNavigate={mobileNavigate}>{label}</SiteLink>)}
          <div className="mobile-service-section"><SiteLink href="/#services" onNavigate={mobileNavigate} className="mobile-all-services">All services</SiteLink><Accordion className="mobile-accordion-groups">{serviceGroups.map((group) => <AccordionItem key={group.title} value={group.title} className="mobile-accordion-item"><AccordionTrigger className="mobile-service-toggle rounded-none">{group.title}</AccordionTrigger><AccordionContent className="mobile-service-list">{group.links.map((label) => <SiteLink key={label} href={serviceHref(label)} onNavigate={mobileNavigate}>{label}</SiteLink>)}</AccordionContent></AccordionItem>)}</Accordion></div>
          {mainLinks.slice(2).map(([label, href]) => <SiteLink key={href} href={href} onNavigate={mobileNavigate}>{label}</SiteLink>)}
          <div className="mobile-more"><SiteLink href="/#contact" onNavigate={mobileNavigate}>Contact</SiteLink><SiteLink href="/#faq" onNavigate={mobileNavigate}>FAQ</SiteLink><SiteLink href="/privacy-policy" onNavigate={mobileNavigate}>Privacy Policy</SiteLink><SiteLink href="/terms-and-conditions" onNavigate={mobileNavigate}>Terms</SiteLink></div>
          {SITE.phone && <a className="site-link" href={`tel:${SITE.phone}`}>{SITE.phone}</a>}
          <SiteLink href="/#contact" onNavigate={mobileNavigate} className="quote-link">Get a Quote <ArrowRight aria-hidden="true" size={15} /></SiteLink>
        </div>
      </SheetContent>
      </Sheet>
      <Sheet open={accountOpen} onOpenChange={setAccountOpen}>
        <SheetContent side="right" className="account-sheet" showCloseButton={false}>
          <SheetHeader className="account-sheet-header">
            <div>
              <SheetTitle className="account-sheet-title">Your account</SheetTitle>
              <SheetDescription className="account-sheet-copy">Sign-in and account creation are deferred until secure authentication is configured.</SheetDescription>
            </div>
            <SheetClose type="button" className="icon-button" aria-label="Close account panel"><X aria-hidden="true" /></SheetClose>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <nav className="mobile-bottom-nav" aria-label="Quick navigation">
        <Link className={`mobile-bottom-link ${pathname === '/' ? 'is-active' : ''}`} href="/" aria-current={pathname === '/' ? 'page' : undefined}>
          <Home aria-hidden="true" /><span>Home</span>
        </Link>
        <Link className="mobile-bottom-link" href="/#services">
          <Layers3 aria-hidden="true" /><span>Services</span>
        </Link>
        <Link className="mobile-bottom-link" href="/#guides">
          <BookOpen aria-hidden="true" /><span>Guides</span>
        </Link>
        <button type="button" className="mobile-bottom-link" onClick={() => setMobileOpen(true)}>
          <Menu aria-hidden="true" /><span>More</span>
        </button>
        <button type="button" className="mobile-bottom-link" aria-haspopup="dialog" aria-expanded={accountOpen} onClick={() => setAccountOpen(true)}>
          <UserRound aria-hidden="true" /><span>Account</span>
        </button>
      </nav>
    </>
  )
}
