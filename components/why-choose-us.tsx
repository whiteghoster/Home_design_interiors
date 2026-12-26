import type { ReactNode } from 'react'

const DESIGNERS_URL = '/in/interior-designers'

function TagPercentIcon() {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M9 22.5 25.5 8H43a4 4 0 0 1 4 4v14.5L31 43a4 4 0 0 1-5.6 0L9 26.6a3 3 0 0 1 0-4.1Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M37 15.5 22 33" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="23.5" cy="19.5" r="2.7" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="35.5" cy="30" r="2.7" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="44" cy="12" r="2.4" fill="#cfe8ff" />
    </svg>
  )
}

function TagCoinIcon() {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M7 20.5 20.5 8H32l9.5 9.5L25 34a3.8 3.8 0 0 1-5.4 0L7 21.3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="23" cy="16" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="42" cy="41" r="9" fill="#e6f4ff" stroke="currentColor" strokeWidth="1.8" />
      <path d="M42 36.5v9M38.8 39.2h6.4M38.8 42.8h6.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function ClipboardCheckIcon() {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" focusable="false">
      <rect x="11" y="11" width="28" height="37" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <rect x="19" y="6" width="12" height="9" rx="3" fill="#e6f4ff" stroke="currentColor" strokeWidth="1.8" />
      <path d="M18 23h14M18 30h14M18 37h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="40" cy="39" r="9" fill="#e6f4ff" stroke="currentColor" strokeWidth="1.8" />
      <path d="m36.3 39.2 2.5 2.5 4.8-5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function StopwatchIcon() {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" focusable="false">
      <circle cx="28" cy="31" r="16" fill="#eef7ff" stroke="currentColor" strokeWidth="1.8" />
      <path d="M28 6v6M22 8h12M39 14l4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M28 24v8l6 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 22c-2.5 3-4 7-4 11M46 22c2.5 3 4 7 4 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".45" />
    </svg>
  )
}

function AwardIcon() {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" focusable="false">
      <path d="M16 38 13 51l7-3.5L24 51l-2-12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M36 38 39 51l-7-3.5L28 51l2-12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="27" cy="24" r="15" fill="#eef7ff" stroke="currentColor" strokeWidth="1.8" />
      <path d="m21 24.2 4.2 4.2 8-8.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="44" cy="10" r="2.4" fill="#cfe8ff" />
    </svg>
  )
}

type Reason = {
  id: string
  icon: ReactNode
  title: string
  text: string
}

const REASONS: Reason[] = [
  {
    id: 'made-to-order',
    icon: <TagPercentIcon />,
    title: 'Made to order',
    text: 'We create personalised spaces that cater to your every requirement.',
  },
  {
    id: 'lowest-prices',
    icon: <TagCoinIcon />,
    title: 'Lowest Prices Guaranteed',
    text: 'We provide the best possible solutions that suit your finances.',
  },
  {
    id: 'quality-checks',
    icon: <ClipboardCheckIcon />,
    title: 'Quality Checks At Every Step',
    text: 'We guarantee thorough quality checks till project completion',
  },
  {
    id: 'timely-delivery',
    icon: <StopwatchIcon />,
    title: 'Timely Delivery Assurance',
    text: 'We proactively work on commitments to maintain our benchmark of on-time delivery',
  },
  {
    id: 'warranty',
    icon: <AwardIcon />,
    title: '11-Years Warranty',
    text: 'We invigorate client relationships by offering warranties that last a decade.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="why-section" aria-labelledby="why-title">
      <div className="main-container">
        <div className="why-head">
          <div>
            <h2 id="why-title">Why Choose Us</h2>
            <p>With us, you experience the power of ideas, design and craftsmanship come alive.</p>
          </div>
          <a className="why-cta" href={DESIGNERS_URL} target="_blank" rel="noopener noreferrer">
            Book Consultation
          </a>
        </div>

        <ul className="why-grid">
          {REASONS.map((reason) => (
            <li key={reason.id} className="why-card">
              <span className="why-card__icon">{reason.icon}</span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
