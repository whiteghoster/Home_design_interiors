'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  ['What we do', '/#services'],
  ['Our work', '/work'],
  ['How it works', '/#process'],
  ['Contact', '/#contact'],
] as const

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMenu = () => setMobileOpen(false)

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Home Design Interiors home" onClick={closeMenu}>
            <span className="brand-name">Home Design <em>Interiors</em></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <Link className="header-cta" href="/#contact">
            Start a project <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            className="mobile-menu-button"
            type="button"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!mobileOpen}>
          {links.map(([label, href]) => <Link key={href} href={href} onClick={closeMenu}>{label}</Link>)}
          <Link className="mobile-nav-cta" href="/#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </nav>
      </header>
    </>
  )
}
