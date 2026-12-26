'use client'

import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'

import { BrandMark } from './site-header'
import Image from 'next/image'

const SITE = ''
const ESTIMATE_URL = `${SITE}/in/free-home-interior-cost-estimator`

const OFFERS = [
  {
    id: 'wedding-edit',
    label: 'The Wedding Edit wedding offer',
    dotLabel: 'Show The Wedding Edit wedding offer',
  },
  {
    id: 'christmas-offer',
    label: 'Christmas and New Year offer',
    dotLabel: 'Show the Christmas and New Year offer',
  },
]

const INITIAL_SLIDE = 1

function CheckBubbleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" />
      <path d="m8.4 12.1 2.4 2.4 4.8-5" />
    </svg>
  )
}

function AwardIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8.5" r="5.5" />
      <path d="M8.7 13.2 7.2 22l4.8-2.7L16.8 22l-1.5-8.8" />
      <path d="m10.2 8.6 1.3 1.3 2.4-2.6" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 6.7V12l3.4 2" />
    </svg>
  )
}

function PriceTagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8Z" />
      <circle cx="7.2" cy="7.2" r="1.2" />
    </svg>
  )
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.5 20 5.6v6c0 5.2-3.4 8.6-8 10-4.6-1.4-8-4.8-8-10v-6L12 2.5Z" />
      <path d="m8.4 11.9 2.4 2.4 4.8-5" />
    </svg>
  )
}

function WeddingOffer() {
  return (
    <article className="offer-card offer-wedding" aria-labelledby="wedding-offer-title">
      <div className="offer-wedding__stage">
        <div className="offer-wedding__content">
          <p className="offer-wedding__brand">
            <span className="sr-only">The Wedding Edit by Livora Interiors</span>
            <span className="offer-wedding__brand-the" aria-hidden="true">
              The
            </span>
            <span className="offer-wedding__brand-name" aria-hidden="true">
              wedding
            </span>
            <span className="offer-wedding__brand-edit" aria-hidden="true">
              Edit
            </span>
            <span className="offer-wedding__brand-by" aria-hidden="true">
              by Livora Interiors
            </span>
          </p>

          <p className="offer-wedding__eyebrow">Planning your wedding?</p>

          <h2 id="wedding-offer-title" className="offer-wedding__title">
            Let&apos;s Plan Your <em>Home</em> Too!
          </h2>

          <p className="offer-wedding__sub">
            <em>Introducing “The Wedding Edit”</em> by Livora Interiors
          </p>

          <p className="offer-wedding__copy">
            Helping soon-to-be-married couples design their first home with expert advice on their dream home
            interiors, along with AI-powered visualisation to picture their perfect home before it&apos;s built.
          </p>

          <div className="offer-wedding__actions">
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="offer-wedding__cta">
              Enter the Contest
              <span className="offer-wedding__cta-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        <div className="offer-wedding__art" aria-hidden="true">
          <img
            src="/images/placeholder-wedding-room.webp"
            alt=""
            width={895}
            height={1120}
            loading="eager"
            decoding="async"
          />
        </div>

        <p className="offer-wedding__seal">
          <span className="offer-wedding__seal-small">Win a stunning</span>
          <span className="offer-wedding__seal-title">Interior Makeover</span>
          <span className="offer-wedding__seal-small">worth</span>
          <span className="offer-wedding__seal-amount">₹5 Lakhs!</span>
        </p>
      </div>
    </article>
  )
}

function HolidayOffer() {
  return (
    <article className="offer-card offer-holiday" aria-labelledby="holiday-offer-title">
      <div className="offer-holiday__stage">
        <div className="offer-holiday__art" aria-hidden="true">
          <img
            src="/images/placeholder-holiday-room.webp"
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <div className="offer-holiday__wash" aria-hidden="true" />

        <div className="offer-holiday__content">
          <BrandMark className="offer-holiday__logo" />

          <h2 id="holiday-offer-title" className="offer-holiday__title">
            Celebrate Christmas &amp; New Year in a Home{' '}
            <span className="offer-holiday__title-accent">Designed to Impress!</span>
          </h2>

          <div className="offer-holiday__deal">
            <p className="offer-holiday__discount">
              <span className="sr-only">30% off*</span>
              <span className="offer-holiday__discount-number" aria-hidden="true">
                30%
              </span>
              <span className="offer-holiday__discount-off" aria-hidden="true">
                OFF*
              </span>
            </p>
            <p className="offer-holiday__scope">
              On Modular Kitchens,
              <br />
              Wardrobe &amp; Storages
            </p>
          </div>

          <div className="offer-holiday__footer">
            <div>
              <p className="offer-holiday__minimum">
                Minimum Order Value:{' '}
                <span className="whitespace-nowrap">₹ 5 Lakhs*</span>
              </p>
              <p className="offer-holiday__terms">*T&amp;C apply, to selected cities only</p>
            </div>

            <a href={ESTIMATE_URL} target="_blank" rel="noopener noreferrer" className="offer-cta">
              Book Free Consultation
            </a>
          </div>
        </div>
      </div>

      <ul className="offer-trust" aria-label="Our promises">
        <li>
          <CheckBubbleIcon />
          <span>No Hidden Costs</span>
        </li>
        <li>
          <AwardIcon />
          <span>
            3D Visualisation
            <br />
            Before Execution
          </span>
        </li>
        <li>
          <ClockIcon />
          <span>On-Time Delivery</span>
        </li>
        <li>
          <PriceTagIcon />
          <span>Lowest Price Guaranteed</span>
        </li>
        <li>
          <ShieldCheckIcon />
          <span>11-Year Warranty</span>
        </li>
      </ul>
    </article>
  )
}

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(INITIAL_SLIDE)
  const touchStartX = useRef<number | null>(null)

  function showSlide(index: number) {
    setActiveIndex((index + OFFERS.length) % OFFERS.length)
  }

  function handleDotKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showSlide(activeIndex - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      showSlide(activeIndex + 1)
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const startX = touchStartX.current
    touchStartX.current = null
    if (startX === null) return

    const deltaX = (event.changedTouches[0]?.clientX ?? startX) - startX
    if (Math.abs(deltaX) < 40) return
    showSlide(activeIndex + (deltaX < 0 ? 1 : -1))
  }

  // return (
  //   <section aria-label="Current offers" className="hero-band">
  //     <div className="main-container">
  //       <div
  //         className="hero-carousel"
  //         role="region"
  //         aria-roledescription="carousel"
  //         aria-label="Offers"
  //         onTouchStart={handleTouchStart}
  //         onTouchEnd={handleTouchEnd}
  //       >
  //         <div className="hero-viewport">
  //           <div
  //             className="hero-track"
  //             style={{ transform: `translateX(-${activeIndex * 100}%)` }}
  //           >
  //             <div
  //               id="offer-slide-wedding-edit"
  //               className="hero-slide"
  //               role="group"
  //               aria-roledescription="slide"
  //               aria-label={`1 of ${OFFERS.length}: ${OFFERS[0].label}`}
  //               aria-hidden={activeIndex !== 0}
  //               inert={activeIndex !== 0}
  //             >
  //               <WeddingOffer />
  //             </div>
  //             <div
  //               id="offer-slide-christmas-offer"
  //               className="hero-slide"
  //               role="group"
  //               aria-roledescription="slide"
  //               aria-label={`2 of ${OFFERS.length}: ${OFFERS[1].label}`}
  //               aria-hidden={activeIndex !== 1}
  //               inert={activeIndex !== 1}
  //             >
  //               <HolidayOffer />
  //             </div>
  //           </div>
  //         </div>

  //         <div
  //           className="flex justify-center pt-1"
  //           role="group"
  //           aria-label="Choose an offer"
  //           onKeyDown={handleDotKeyDown}
  //         >
  //           {OFFERS.map((offer, index) => (
  //             <button
  //               key={offer.id}
  //               type="button"
  //               className="hero-dot"
  //               aria-label={offer.dotLabel}
  //               aria-current={activeIndex === index}
  //               onClick={() => showSlide(index)}
  //             />
  //           ))}
  //         </div>

  //         <p className="sr-only" aria-live="polite">
  //           {`Showing offer ${activeIndex + 1} of ${OFFERS.length}: ${OFFERS[activeIndex].label}`}
  //         </p>
  //       </div>
  //     </div>
  //   </section>


  // )

  return(
    <section>
      <section aria-label="Current offers" className="hero-band">
<img src='image.png' />
      </section>
    </section>
    
  )
}
