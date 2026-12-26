import type { ReactNode } from 'react'

const SITE = ''

type ServiceCard = {
  id: string
  title: ReactNode
  description: string
  cta: string
  href: string
}

const SERVICE_CARDS: ServiceCard[] = [
  {
    id: 'modular-kitchen-cost',
    title: (
      <>
        Modular <span className="smart-card__accent">Kitchen</span> Cost
        <br />
        Calculator
      </>
    ),
    description: 'Estimate the interior cost for your complete home with transparent pricing in minutes.',
    cta: 'Calculate Cost',
    href: `${SITE}/in/modular-kitchen-cost-calculator`,
  },
  {
    id: 'full-home-cost',
    title: (
      <>
        Full Home <span className="smart-card__accent">Interior</span> Cost
        <br />
        Calculator
      </>
    ),
    description: 'Explore beautiful room ideas tailored to your style, layout, and preferences.',
    cta: 'Get Estimate',
    href: `${SITE}/in/full-home-interior-cost-calculator`,
  },
  {
    id: 'ai-design',
    title: (
      <>
        Design Your Dream Home
        <br />
        With <span className="smart-card__accent smart-card__accent--ai">AI</span>
      </>
    ),
    description: 'Create your dream space instantly with AI-powered designs.',
    cta: 'Generate Design',
    href: `${SITE}/ai-interior-design`,
  },
  {
    id: 'vastu-report',
    title: (
      <>
        Check Your Home&apos;s <span className="smart-card__accent smart-card__accent--vastu">Vastu</span> In
        <br />
        Minutes
      </>
    ),
    description: 'Get instant vastu insights to create a balanced and positive living space.',
    cta: 'Get Vastu Report',
    href: '#',
  },
]

function ButtonArrow() {
  return (
    <svg
      className="smart-card__arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function SmartTech() {
  return (
    <section className="smart-section" aria-labelledby="smart-tech-title">
      <div className="main-container">
        <div className="smart-hero">
          <div className="smart-hero__inner">
            <h2 id="smart-tech-title" className="smart-hero__title">
              Beautiful Interiors,
              <br />
              Backed By Smart Technology
            </h2>
            <p className="smart-hero__subtitle">
              Get an estimated modular kitchen budget tailored to your space and style preferences.
            </p>
            <img
              className="smart-hero__illustration"
              src="/images/home/inco-calc.svg"
              alt="Interior designers collaborating around 3D room visualisations in a design studio"
              width={710}
              height={375}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="smart-cards-wrap">
          <img
            className="smart-cards__separator"
            src="/images/home/mobile-seperator.svg"
            alt=""
            width={171}
            height={196}
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
          <ul className="smart-cards">
            {SERVICE_CARDS.map((card) => (
              <li key={card.id} className="smart-card">
                <div className="smart-card__box">
                  <div className="smart-card__content">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                  <a className="smart-card__cta" href={card.href} target="_blank" rel="noopener noreferrer">
                    <span>{card.cta}</span>
                    <ButtonArrow />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
