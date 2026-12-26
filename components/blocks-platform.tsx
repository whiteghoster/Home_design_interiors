const BLOCKS_URL = ''

const FEATURES = [
  {
    id: 'visualization',
    icon: '/images/home/blocks-icon-1.svg',
    title: 'Real-Time Design Visualization',
    text: 'Watch your kitchen, wardrobe, or living room change instantly as designs are modified.',
  },
  {
    id: 'ai-suggestions',
    icon: '/images/home/blocks-icon-2.svg',
    title: 'AI-Powered Design Suggestions',
    text: 'Get layout and design ideas tailored to your space.',
  },
  {
    id: 'price-updates',
    icon: '/images/home/blocks-icon-3.svg',
    title: 'Instant Price Updates',
    text: 'Every design decision updates the price live – no surprises later.',
  },
  {
    id: 'production',
    icon: '/images/home/blocks-icon-4.svg',
    title: 'Built-to-Order Production',
    text: 'Designs connect directly to our manufacturing process for precision delivery.',
  },
]

export function BlocksPlatform() {
  return (
    <section className="blocks-section" aria-labelledby="blocks-title">
      <img
        className="blocks-section__watermark"
        src="/images/home/blocks-bg.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />

      <div className="main-container blocks-section__inner">
        <div className="blocks-head">
          <h2 id="blocks-title" className="blocks-title">
            Design Your Home. <br className="blocks-title__break" />
            See Everything Before It&apos;s Built.
          </h2>
          <p className="blocks-subtitle">
            Powered By{' '}
            <a href={BLOCKS_URL} target="_blank" rel="noopener noreferrer">
              Blocks
            </a>{' '}
            – Our Intelligent Design Platform, Helping You Visualise, Customise, And Price Your Home In
            <br className="blocks-subtitle__break" /> Real Time.
          </p>
        </div>

        <div className="blocks-showcase">
          <img
            className="blocks-showcase__side"
            src="/images/home/blocks-bedroom.webp"
            alt="Blocks design platform showing a 3D bedroom render with live pricing"
            width={700}
            height={438}
            loading="lazy"
            decoding="async"
          />
          <span className="blocks-showcase__center" aria-hidden="true" />
          <img
            className="blocks-showcase__side"
            src="/images/home/blocks-3.png"
            alt="Blocks design platform showing a modular kitchen design with live pricing"
            width={727}
            height={432}
            loading="lazy"
            decoding="async"
          />
        </div>

        <ul className="blocks-cards">
          {FEATURES.map((feature) => (
            <li key={feature.id} className="blocks-card">
              <div className="blocks-card__inner">
                <span className="blocks-card__icon">
                  <img src={feature.icon} alt="" width={50} height={50} aria-hidden="true" loading="lazy" />
                </span>
                <div className="blocks-card__copy">
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <a className="blocks-cta" href={BLOCKS_URL} target="_blank" rel="noopener noreferrer">
          <span>Start Designing</span>
          <img src="/images/home/arrow-loc.svg" alt="" width={13} height={13} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
