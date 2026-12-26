const DESIGNERS_URL = '/in/interior-designers'

export function PriceBanner() {
  return (
    <section className="price-section" aria-labelledby="price-title">
      <div className="price-banner">
        <img
          className="price-banner__art"
          src="/images/home/cta-living-room.png"
          alt=""
          aria-hidden="true"
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
        />
        <div className="price-banner__copy">
          <h2 id="price-title">Beautiful Interiors</h2>
          <p className="price-banner__sub">At The Best Price</p>
          <a className="price-banner__cta" href={DESIGNERS_URL} target="_blank" rel="noopener noreferrer">
            Schedule a Free Consultation Today!
          </a>
        </div>
      </div>
    </section>
  )
}
