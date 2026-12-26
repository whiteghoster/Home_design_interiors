'use client'

import { useRef } from 'react'

import { MEDIA_COVERAGE } from '@/lib/media-coverage-data'

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 8 14" fill="none" aria-hidden="true" focusable="false">
      <path
        d={direction === 'left' ? 'M7 1 1 7l6 6' : 'm1 1 6 6-6 6'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArticleArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function MediaCoverage() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: direction * 388, behavior: 'smooth' })
  }

  return (
    <section className="media-section" aria-labelledby="media-title">
      <div className="main-container">
        <h2 id="media-title" className="media-heading">
          Media Coverage
        </h2>

        <div className="media-slider">
          <button
            type="button"
            className="media-slider__arrow media-slider__arrow--left"
            aria-label="Scroll media coverage left"
            onClick={() => scrollByCard(-1)}
          >
            <Chevron direction="left" />
          </button>

          <div className="media-track" ref={trackRef}>
            {MEDIA_COVERAGE.map((item) => (
              <article key={item.href} className="media-card">
                <div className="media-card__logo">
                  <img src={item.logo} alt="" loading="lazy" decoding="async" />
                </div>
                <p className="media-card__text">{item.text}</p>
                <a className="media-card__link" href={item.href} target="_blank" rel="noopener noreferrer nofollow">
                  <span>View Full Article</span>
                  <ArticleArrow />
                </a>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="media-slider__arrow media-slider__arrow--right"
            aria-label="Scroll media coverage right"
            onClick={() => scrollByCard(1)}
          >
            <Chevron direction="right" />
          </button>
        </div>
      </div>
    </section>
  )
}
