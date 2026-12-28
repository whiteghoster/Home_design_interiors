import Link from "next/link";

type FooterColumn = {
  title?: string;
  links?: Array<{ label?: string; href?: string }>;
};

type SiteFooterProps = {
  name: string;
  tagline?: string;
  columns: FooterColumn[];
  socialLinks: Array<{ label?: string; url?: string }>;
  bottomLine?: string;
};

export function SiteFooter({
  name,
  tagline,
  columns,
  socialLinks,
  bottomLine,
}: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="page-wrap footer-main">
        <div className="footer-brand-block">
          <Link href="/" className="footer-brand">
            {name}
          </Link>
          <p>{tagline}</p>
          {socialLinks.length > 0 && (
            <nav className="footer-socials" aria-label="Social profiles">
              {socialLinks.map((item, index) => (
                <a
                  href={item.url || "/"}
                  key={item.url || index}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </div>
        {columns.map((column, index) => (
          <nav
            className="footer-column"
            aria-label={column.title}
            key={column.title || index}
          >
            <h2>{column.title}</h2>
            {(column.links || []).map((item, itemIndex) => (
              <Link href={item.href || "/"} key={item.href || itemIndex}>
                {item.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="page-wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} {name}
        </span>
        <span>{bottomLine}</span>
      </div>
    </footer>
  );
}
