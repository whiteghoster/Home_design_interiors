import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE } from '@/lib/site-config'

const year = new Date().getFullYear()

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand-block"><Link href="/" className="footer-brand">{SITE.name}</Link><p className="footer-todo">TODO: Add the studio-approved description.</p><span className="footer-tagline">{SITE.tagline}</span></div>
      <div className="footer-column"><h2>Explore</h2><Link href="/#story">Our Story</Link><Link href="/#services">Services</Link><Link href="/#portfolio">Portfolio</Link><Link href="/#materials">Trends</Link><Link href="/guides">Guides</Link></div>
      <div className="footer-column"><h2>Services</h2><Link href="/#services">Living Spaces</Link><Link href="/#services">Bedrooms</Link><Link href="/#services">Kitchen &amp; Storage</Link><Link href="/#services">Other Interiors</Link><Link href="/#estimate">Price Calculator</Link></div>
      <div className="footer-column footer-contact"><h2>Start a conversation</h2><Link href="/#contact" className="footer-contact-link">Get in touch <ArrowUpRight aria-hidden="true" size={15} /></Link>{SITE.phone ? <a href={`tel:${SITE.phone}`}>{SITE.phone}</a> : <span className="footer-todo">Business phone — TODO: add verified number.</span>}<div className="footer-socials">{SITE.social.instagram && <a href={SITE.social.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight aria-hidden="true" size={13} /></a>}{SITE.social.pinterest && <a href={SITE.social.pinterest} target="_blank" rel="noreferrer">Pinterest <ArrowUpRight aria-hidden="true" size={13} /></a>}{SITE.social.facebook && <a href={SITE.social.facebook} target="_blank" rel="noreferrer">Facebook <ArrowUpRight aria-hidden="true" size={13} /></a>}</div></div>
    </div>
    <div className="footer-bottom"><span>© {year} {SITE.name}</span><div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms &amp; Conditions</Link></div><span className="footer-credit">Design. Plan. Transform.</span></div>
  </footer>
}
