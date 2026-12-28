import Link from 'next/link'

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-wrap footer-main">
        <div className="footer-brand-block">
          <Link href="/" className="footer-brand">Home Design <em>Interiors</em></Link>
          <p>Thoughtful interiors shaped around the way you live.</p>
        </div>
        <nav className="footer-column" aria-label="Explore">
          <h2>Explore</h2>
          <Link href="/#services">What we do</Link>
          <Link href="/work">Our work</Link>
          <Link href="/#process">How it works</Link>
        </nav>
        <nav className="footer-column" aria-label="Get in touch">
          <h2>Get in touch</h2>
          <Link href="/#contact">Start a project</Link>
          <Link href="/guides">Design notes</Link>
        </nav>
      </div>
      <div className="page-wrap footer-bottom">
        <span>© {year} Home Design Interiors</span>
        <span>Designed for everyday living.</span>
      </div>
    </footer>
  )
}
