'use client'

import type { FormEvent } from 'react'
import { useState } from 'react'
import { ArrowUpRight, LoaderCircle } from 'lucide-react'

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
]

export function ContactForm() {
  const [status, setStatus] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    setPending(true)
    setStatus('')
    const form = event.currentTarget
    const values = new FormData(form)
    const phone = String(values.get('phone') ?? '').trim()
    const state = String(values.get('state') ?? '').trim()
    const phoneDigits = phone.replace(/\D/g, '')
    if (phoneDigits.length < 8) {
      setPending(false)
      setStatus('Please enter a valid phone number.')
      return
    }
    const payload = {
      name: String(values.get('name') ?? ''),
      email: `phone+${phoneDigits}@noemail.invalid`,
      phone,
      propertyType: 'Apartment',
      bedrooms: 2,
      areaSqFt: 1200,
      scope: 'Full home',
      finish: 'Balanced',
      message: [
        'Callback requested for an interior design project.',
        state ? `State: ${state}.` : '',
      ].filter(Boolean).join(' '),
      consent: true,
      website: String(values.get('website') ?? ''),
    }

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      setStatus(result.message ?? 'Please try again shortly.')
      if (response.ok && !payload.website) form.reset()
    } catch {
      setStatus('We could not send your inquiry just now. Please try again shortly.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-fields">
        <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={120} /></label>
        <label>Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required minLength={8} maxLength={32} placeholder="+91 98765 43210" /></label>
        <label>State <span className="optional-label">OPTIONAL</span>
          <select name="state" defaultValue="">
            <option value="">Select a state</option>
            {indianStates.map((stateName) => <option key={stateName}>{stateName}</option>)}
          </select>
        </label>
        <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="contact-legal-note">By submitting, you agree we may contact you about your project.</p>
      <div className="contact-submit-row">
        <button className="contact-submit" type="submit" disabled={pending}>
          {pending ? <>Sending <LoaderCircle size={16} className="spin" aria-hidden="true" /></> : <>Submit <ArrowUpRight size={16} aria-hidden="true" /></>}
        </button>
        <p className="contact-status" role="status" aria-live="polite">{status}</p>
      </div>
    </form>
  )
}
