const BRANDS = [
  { name: 'Hettich', logo: '/images/home/brands/hettich.png' },
  { name: 'TOTO', logo: '/images/home/brands/toto.png' },
  { name: 'Welspun', logo: '/images/home/brands/welspun.png' },
  { name: 'Kohler', logo: '/images/home/brands/kohler.png' },
  { name: 'Anchor', logo: '/images/home/brands/anchor.png' },
  { name: 'Asian Paints', logo: '/images/home/brands/asian-paints.png' },
  { name: 'Berger', logo: '/images/home/brands/berger-paint.png' },
  { name: 'Faber', logo: '/images/home/brands/faber.png' },
  { name: 'Hindware', logo: '/images/home/brands/hindware.png' },
  { name: 'Roca', logo: '/images/home/brands/roca.png' },
  { name: 'Legrand', logo: '/images/home/brands/legrand.png' },
  { name: 'Kaff', logo: '/images/home/brands/kaff.png' },
]

export function BrandPartners() {
  return (
    <section className="partners-section" aria-labelledby="partners-title">
      <div className="main-container">
        <div className="partners-head">
          <h2 id="partners-title">Our Brand Partners</h2>
          <p>An elite list of partners who strengthen our brand promise</p>
        </div>
      </div>

      <div className="partners-marquee">
        <div className="partners-marquee__track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="partners-marquee__group" aria-hidden={copy === 1 ? 'true' : undefined}>
              {BRANDS.map((brand) => (
                <li key={brand.name} className="partners-marquee__item" title={copy === 0 ? brand.name : undefined}>
                  <img src={brand.logo} alt={copy === 0 ? brand.name : ''} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
