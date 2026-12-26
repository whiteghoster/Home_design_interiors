'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

const SITE = ''
const PHONE_DISPLAY = '+91 - 9513861777'
const PHONE_TEL = 'tel:+919513861777'
const ESTIMATE_URL = `${SITE}/in/free-home-interior-cost-estimator`
const AI_URL = `${SITE}/ai-interior-design`
const LOGIN_URL = `${SITE}/in/login`

type SubLink = { label: string; href: string }

type NavItem = {
  id: string
  label: string
  href?: string
  badge?: string
  items?: SubLink[]
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'design-ideas',
    label: 'Design Ideas',
    href: `${SITE}/in/interior-design-ideas`,
    items: [
      { label: 'Modular Kitchen Designs', href: `${SITE}/in/interior-design-ideas/modular-kitchen` },
      { label: 'Wardrobe Designs', href: `${SITE}/in/interior-design-ideas/wardrobe` },
      { label: 'Living Room Designs', href: `${SITE}/in/interior-design-ideas/living-room` },
      { label: 'Bedroom Designs', href: `${SITE}/in/interior-design-ideas/bedroom` },
      { label: 'Bathroom Designs', href: `${SITE}/in/interior-design-ideas/bathroom` },
      { label: 'Kids Room Designs', href: `${SITE}/in/interior-design-ideas/kids-room` },
    ],
  },
  {
    id: 'cities',
    label: 'Cities',
    items: [
      { label: 'Bangalore', href: `${SITE}/in/interiors/bangalore` },
      { label: 'Mumbai', href: `${SITE}/in/interiors/mumbai` },
      { label: 'Delhi', href: `${SITE}/in/interiors/delhi` },
      { label: 'Gurgaon', href: `${SITE}/in/interiors/gurugram` },
      { label: 'Hyderabad', href: `${SITE}/in/interiors/hyderabad` },
      { label: 'Pune', href: `${SITE}/in/interiors/pune` },
      { label: 'Chennai', href: `${SITE}/in/interiors/chennai` },
      { label: 'Noida', href: `${SITE}/in/interiors/noida` },
    ],
  },
  {
    id: 'trends',
    label: 'Trends',
    href: `${SITE}/in/trends`,
  },
  {
    id: 'guides',
    label: 'Guides',
    items: [
      { label: 'Modular Kitchen Design Guide', href: `${SITE}/in/guides/modular-kitchen-design-guide` },
      { label: 'Wardrobe Design Guide', href: `${SITE}/in/guides/wardrobe-design-guide` },
      { label: 'Interior Design Ideas', href: `${SITE}/in/interior-design-ideas` },
    ],
  },
  {
    id: 'price-calculators',
    label: 'Price Calculators',
    items: [
      { label: 'Modular Kitchen Cost Calculator', href: `${SITE}/in/modular-kitchen-cost-calculator` },
      { label: 'Full Home Interior Cost Calculator', href: `${SITE}/in/full-home-interior-cost-calculator` },
      { label: 'Free Home Interior Cost Estimator', href: ESTIMATE_URL },
    ],
  },
  {
    id: 'interior-designers',
    label: 'Interior Designers',
    href: `${SITE}/in/interior-designers`,
    badge: 'NEW',
  },
  {
    id: 'our-portfolio',
    label: 'Our Portfolio',
    href: `${SITE}/in/interior-design-stories`,
  },
  {
    id: 'more',
    label: 'More',
    items: [
      { label: 'FAQs', href: `${SITE}/in/faqs` },
      { label: 'Contact Us', href: `${SITE}/in/contact-us` },
      { label: 'AI Interior Design', href: AI_URL },
      { label: 'Login', href: LOGIN_URL },
    ],
  },
]

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 109 48"
      width={109}
      height={48}
      role="img"
      aria-label="Livora Interiors"
      className={cn('h-auto shrink-0 text-current', className)}
    >
      <text x="1" y="23" fontSize="21.5" fontWeight="900" fill="currentColor" textLength="107" lengthAdjust="spacingAndGlyphs">
        LIVORA
      </text>
      <text x="1" y="33.5" fontSize="7.2" fontWeight="700" fill="currentColor" textLength="107" lengthAdjust="spacingAndGlyphs">
        INTERIORS
      </text>
      <line x1="1" y1="40.5" x2="22" y2="40.5" stroke="currentColor" strokeWidth="0.8" />
      <text x="54.5" y="42.5" fontSize="5.6" fontWeight="700" textAnchor="middle" fill="currentColor">
        by Livora
      </text>
      <line x1="87" y1="40.5" x2="108" y2="40.5" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  )
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'mt-[-2px] inline-block size-2 shrink-0 border-0 border-b-2 border-r-2 border-current transition-transform duration-300',
        open ? 'rotate-[225deg]' : 'rotate-45',
      )}
    />
  )
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function CallUsButton() {
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    },
    [],
  )

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY)
    } catch {
      const field = document.createElement('textarea')
      field.value = PHONE_DISPLAY
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      try {
        document.execCommand('copy')
      } finally {
        document.body.removeChild(field)
      }
    }

    setCopied(true)
    if (resetTimer.current) clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={copyNumber}
        title="Click to copy"
        aria-label={`Call us on ${PHONE_DISPLAY}`}
        className="inline-flex h-[35px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-primary-action px-3 text-xs font-bold tracking-[0.3px] text-primary-foreground transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground min-[1367px]:px-3.5"
      >
        <PhoneIcon className="size-[15px]" />
        {PHONE_DISPLAY}
      </button>
      {copied && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[calc(100%+6px)] z-50 -translate-x-1/2 whitespace-nowrap rounded bg-[#222] px-2 py-1.5 text-[11px] font-normal leading-none tracking-normal text-white before:absolute before:bottom-full before:left-1/2 before:-translate-x-1/2 before:border-4 before:border-transparent before:border-b-[#222] before:content-['']"
        >
          Copied!
        </span>
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? 'Phone number copied to clipboard' : ''}
      </span>
    </span>
  )
}

function Logo({ mobile = false }: { mobile?: boolean }) {
  return (
    <a
      href={SITE}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Livora Interiors home"
      className="inline-flex items-center rounded-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      <BrandMark className={mobile ? 'w-20' : 'w-[84px]'} />    </a>
  )
}

export function SiteHeader() {
  const [desktopMenu, setDesktopMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<string | null>(null)
  const desktopNavRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!desktopMenu) return

    function handlePointerDown(event: PointerEvent) {
      if (!desktopNavRef.current?.contains(event.target as Node)) {
        setDesktopMenu(null)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setDesktopMenu(null)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [desktopMenu])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1200px)')

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setMobileOpen(false)
        setMobileSection(null)
      }
    }

    desktopQuery.addEventListener('change', handleBreakpointChange)
    return () => desktopQuery.removeEventListener('change', handleBreakpointChange)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        setMobileSection(null)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen])

  function closeMobileMenu() {
    setMobileOpen(false)
    setMobileSection(null)
  }

  function toggleMobileMenu() {
    if (mobileOpen) setMobileSection(null)
    setMobileOpen((open) => !open)
  }

  return (
    <header className="sticky top-0 z-40 bg-background shadow-[0_2px_5px_rgba(166,166,166,0.25)]">
      <div className="mx-auto w-full max-w-[1600px] px-[15px] min-[1281px]:px-6">
        <div className="relative hidden h-[65px] pl-[104px] min-[1200px]:block min-[1367px]:pl-[120px]">
          <div className="absolute inset-y-0 left-0 flex items-center">
            <Logo />
          </div>

          <nav
            ref={desktopNavRef}
            aria-label="Primary"
            className="flex h-full items-center justify-between gap-3 text-[13px] min-[1367px]:text-sm"
          >
            <ul className="flex h-full min-w-0 items-center gap-x-[clamp(8px,0.9vw,20px)]">
              {NAV_ITEMS.map((item) => {
                if (!item.items) {
                  return (
                    <li key={item.id} className="flex h-full items-center">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 whitespace-nowrap rounded-sm text-foreground transition-colors hover:text-primary-action focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                      >
                        {item.label}
                        {item.badge && (
                          <span className="ml-[-5px] flex h-[18px] w-8 items-center justify-center rounded-[10px] bg-primary-action text-[8px] leading-none text-primary-foreground">
                            {item.badge}
                          </span>
                        )}
                      </a>
                    </li>
                  )
                }

                const isOpen = desktopMenu === item.id
                const panelId = `desktop-menu-${item.id}`

                return (
                  <li
                    key={item.id}
                    className="relative flex h-full items-center"
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse') setDesktopMenu(item.id)
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === 'mouse') {
                        setDesktopMenu((current) => (current === item.id ? null : current))
                      }
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setDesktopMenu(isOpen ? null : item.id)}
                      className={cn(
                        'flex items-center gap-1.5 whitespace-nowrap rounded-sm bg-transparent p-0 text-left text-[inherit] font-normal text-foreground transition-colors hover:text-primary-action focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground',
                        isOpen && 'text-primary-action',
                      )}
                    >
                      {item.label}
                      <Chevron open={isOpen} />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className={cn(
                          'absolute left-0 top-full z-50 rounded-b-xl border border-t-0 border-border/70 bg-popover p-2 shadow-[0_4px_15px_rgba(204,204,204,0.35)]',
                          item.id === 'cities'
                            ? 'grid w-[320px] grid-cols-2 gap-x-1'
                            : 'w-[260px]',
                        )}
                      >
                        {item.items.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setDesktopMenu(null)}
                            className="block rounded-md px-3 py-2.5 text-xs leading-4 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-foreground"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>

            <ul className="flex shrink-0 items-center gap-2 min-[1367px]:gap-3">
              <li>
                <a
                  href={AI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="AI Interior Design — free"
                  className="group relative flex rounded-[10px] bg-[linear-gradient(90deg,#ff2cfb,#00f0ff)] p-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-[33px] items-center justify-center rounded-[9px] bg-secondary text-[12px] font-black tracking-[-0.05em] text-secondary-foreground"
                  >
                    AI
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1/2 flex h-[11px] w-[26px] -translate-x-1/2 items-center justify-center rounded-[5px] bg-[#ff8d0b] text-[7px] font-bold leading-none text-secondary transition-transform duration-300 group-hover:scale-110"
                  >
                    FREE
                  </span>
                </a>
              </li>
              <li>
                <CallUsButton />
              </li>
              <li>
                <a
                  href={ESTIMATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[35px] items-center justify-center whitespace-nowrap rounded-[10px] bg-secondary px-3.5 text-xs font-bold text-secondary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground min-[1367px]:px-4"
                >
                  Get Free Estimate
                </a>
              </li>
              <li className="hidden min-[1367px]:block">
                <a
                  href={LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Login or create an account"
                  className="flex size-[30px] items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  <UserIcon className="size-4" />
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex h-14 items-center justify-between min-[1200px]:hidden">
          <Logo mobile />
          <div className="flex items-center gap-2">
            <a
              href={PHONE_TEL}
              aria-label={`Call Livora Interiors at ${PHONE_DISPLAY}`}
              className="flex size-9 items-center justify-center rounded-[10px] bg-primary-action text-primary-foreground transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <PhoneIcon className="size-4" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={toggleMobileMenu}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="flex size-9 items-center justify-center rounded-[10px] border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={closeMobileMenu}
            className="fixed inset-x-0 bottom-0 top-14 z-10 bg-foreground/40 min-[1200px]:hidden"
          />
          <div
            id="mobile-navigation"
            className="mobile-menu-panel absolute inset-x-0 top-full z-20 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-border bg-background shadow-[0_18px_30px_rgba(26,11,46,0.18)] min-[1200px]:hidden"
          >
            <div className="mx-auto w-full max-w-[1600px] px-[15px] pb-5 pt-1">
              <nav aria-label="Mobile primary">
                <ul>
                  {NAV_ITEMS.map((item) => {
                    if (!item.items) {
                      return (
                        <li key={item.id} className="border-b border-border/70">
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeMobileMenu}
                            className="flex items-center gap-1.5 py-3.5 text-[15px] font-bold text-foreground transition-colors hover:text-primary-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                          >
                            {item.label}
                            {item.badge && (
                              <span className="ml-1 flex h-[18px] w-8 items-center justify-center rounded-[10px] bg-primary-action text-[8px] leading-none text-primary-foreground">
                                {item.badge}
                              </span>
                            )}
                          </a>
                        </li>
                      )
                    }

                    const isExpanded = mobileSection === item.id
                    const submenuId = `mobile-menu-${item.id}`

                    return (
                      <li key={item.id} className="border-b border-border/70">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={submenuId}
                          onClick={() => setMobileSection(isExpanded ? null : item.id)}
                          className="flex w-full items-center justify-between gap-3 bg-transparent py-3.5 text-left text-[15px] font-bold text-foreground transition-colors hover:text-primary-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                        >
                          {item.label}
                          <Chevron open={isExpanded} />
                        </button>
                        {isExpanded && (
                          <ul id={submenuId} className="pb-2 pl-3">
                            {item.items.map((link) => (
                              <li key={link.href}>
                                <a
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={closeMobileMenu}
                                  className="block py-2.5 text-sm text-muted-foreground transition-colors hover:text-primary-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                                >
                                  {link.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <div className="mt-4 grid gap-2.5">
                <a
                  href={ESTIMATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="flex h-11 items-center justify-center rounded-[10px] bg-primary-action text-sm font-bold text-primary-foreground transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  Book Free Consultation
                </a>
                <a
                  href={ESTIMATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="flex h-11 items-center justify-center rounded-[10px] bg-secondary text-sm font-bold text-secondary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  Get Free Estimate
                </a>
                <a
                  href={PHONE_TEL}
                  onClick={closeMobileMenu}
                  className="flex h-11 items-center justify-center gap-2 rounded-[10px] border border-border text-sm font-bold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  <PhoneIcon className="size-4" />
                  {PHONE_DISPLAY}
                </a>
                <div className="flex items-center justify-between px-1 pt-1 text-[13px]">
                  <a
                    href={LOGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                    className="text-muted-foreground underline-offset-4 hover:text-primary-action hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    Login / Sign Up
                  </a>
                  <a
                    href={AI_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                    className="font-bold text-foreground underline-offset-4 hover:text-primary-action hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    AI Interior Design
                  </a>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  )
}
