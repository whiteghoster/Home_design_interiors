const VASTU_URL = '#'

export function VastuBanner() {
  return (
    <section className="vastu-section" aria-labelledby="vastu-title">
      <div className="main-container">
        <h2 id="vastu-title" className="sr-only">
          Check Your Home&apos;s Vastu in Minutes
        </h2>

        <div className="vastu-banner">
          <picture className="vastu-banner__media">
            <source media="(max-width: 767px)" srcSet="/images/home/vastu-banner-mobile.webp" />
            <img
              src="/images/home/vastu-banner.webp"
              alt="Check your home's Vastu in minutes. Upload your floor plan and get an AI-powered Vastu report with remedies for every room at just ₹399."
              width={2640}
              height={880}
              loading="lazy"
              decoding="async"
            />
          </picture>

          <a
            className="vastu-banner__cta"
            href={VASTU_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Check Vastu Now — open the AI-powered Vastu report"
          >
            <img src="/images/home/vastu-btn.webp" alt="" width={50} height={50} aria-hidden="true" />
            <span>Check Vastu Now</span>
          </a>
        </div>
      </div>
    </section>
  )
}
