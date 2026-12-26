'use client'

import dynamic from 'next/dynamic'
import { useState, type FormEvent } from 'react'

const IndiaCitiesMap = dynamic(() => import('./india-cities-map').then((mod) => mod.IndiaCitiesMap), {
  ssr: false,
  loading: () => <div className="cities-map cities-map--loading" aria-hidden="true" />,
})

const CITY_OPTIONS = ['Delhi', 'Gurugram', 'Noida', 'Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Hyderabad', 'Bangalore', 'Chennai']

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11" fill="#25d366" />
      <path
        d="M12 5.4a6.5 6.5 0 0 0-5.6 9.8L5.6 18.6l3.5-.8A6.5 6.5 0 1 0 12 5.4Zm3.6 9.2c-.2.5-1 .9-1.5 1-.4.1-.9.1-1.5-.1a11 11 0 0 1-4.8-4.1 3 3 0 0 1-.6-1.7c0-.6.3-1.1.7-1.4l.5-.2c.2 0 .4 0 .5.4l.7 1.6c.1.2.1.4 0 .5l-.4.5c-.1.2-.2.3 0 .5a8 8 0 0 0 2.4 2c.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.8c.2.1.3.2.3.4 0 .2 0 .5-.1.7Z"
        fill="#fff"
      />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="m5.5 12.5 4 4 9-9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CitiesServed() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    setSubmitted(true)
  }

  return (
    <section className="cities-section" aria-labelledby="cities-title">
      <div className="main-container">
        <div className="cities-head">
          <h2 id="cities-title">Cities we served</h2>
          <p>From foundation to furnishings, we style your home like our own.</p>
        </div>

        <div className="cities-panel">
          <span className="cities-panel__watermark" aria-hidden="true">
            CITIES WE SERVE
          </span>

          <IndiaCitiesMap />

          <div className="cities-form-card">
            <form className="lead-form" onSubmit={handleSubmit} onChange={() => submitted && setSubmitted(false)}>
              <h3 className="lead-form__title">Meet the Designer</h3>

              <div className="lead-form__field">
                <label className="sr-only" htmlFor="lead-name">
                  Name
                </label>
                <input id="lead-name" name="name" type="text" placeholder="Name*" autoComplete="name" required />
              </div>

              <div className="lead-form__field lead-form__phone">
                <label className="sr-only" htmlFor="lead-mobile">
                  Mobile number
                </label>
                <span className="lead-form__prefix" aria-hidden="true">
                  +91
                  <ChevronDown />
                </span>
                <input
                  id="lead-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  title="Enter a 10-digit mobile number"
                  placeholder="Mobile*"
                  autoComplete="tel-national"
                  required
                />
              </div>

              <div className="lead-form__field">
                <label className="sr-only" htmlFor="lead-email">
                  Email (optional)
                </label>
                <input id="lead-email" name="email" type="email" placeholder="Email (optional)" autoComplete="email" />
              </div>

              <div className="lead-form__field lead-form__select">
                <label className="sr-only" htmlFor="lead-city">
                  Choose city
                </label>
                <select id="lead-city" name="city" defaultValue="" required>
                  <option value="" disabled>
                    Choose City
                  </option>
                  {CITY_OPTIONS.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <span className="lead-form__select-icon" aria-hidden="true">
                  <ChevronDown />
                </span>
              </div>

              <label className="lead-form__check">
                <input type="checkbox" name="whatsapp" defaultChecked />
                <span className="lead-form__checkbox" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span className="lead-form__check-text">
                  You can reach me on{' '}
                  <span className="lead-form__wa">
                    <WhatsAppIcon />
                    WhatsApp
                  </span>
                </span>
              </label>

              <button type="submit" className="lead-form__submit">
                Talk to Our Designer
              </button>

              {submitted && (
                <p className="lead-form__status" role="status">
                  Thank you! Our designer will reach out to you shortly.
                </p>
              )}

              <p className="lead-form__terms">
                By submitting this form you agree to the{' '}
                <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                  privacy policy
                </a>{' '}
                and{' '}
                <a href="/terms-of-use" target="_blank" rel="noopener noreferrer">
                  terms of use
                </a>
                .
              </p>
            </form>
          </div>
        </div>

        <div className="cities-seo">
          <h3>Meet Your Home's Interior Design Partner</h3>
          <p>
            Planning a renovation or a new home? Livora Interiors brings planning, materials, designers and execution
            together under one roof. Our team listens to how you live, shapes a look around your preferences, and keeps
            every detail clear from the first drawing to the final handover.
          </p>
        </div>
      </div>
    </section>
  )
}
