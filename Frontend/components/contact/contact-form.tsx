'use client'

import { FormEvent, useState } from 'react'
import { ArrowUpRight, LoaderCircle } from 'lucide-react'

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
    const payload = {
      name: String(values.get('name') ?? ''),
      email: String(values.get('email') ?? ''),
      phone: String(values.get('phone') ?? ''),
      propertyType: String(values.get('propertyType') ?? ''),
      bedrooms: Number(values.get('bedrooms')),
      areaSqFt: Number(values.get('areaSqFt')),
      scope: String(values.get('scope') ?? ''),
      finish: String(values.get('finish') ?? ''),
      message: String(values.get('message') ?? ''),
      consent: values.get('consent') === 'on',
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

  return <form className="contact-form" onSubmit={handleSubmit}>
    <p className="eyebrow">TELL US A LITTLE ABOUT YOUR HOME</p>
    <div className="contact-fields">
      <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={120} /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Phone <span className="optional-label">OPTIONAL</span><input name="phone" type="tel" autoComplete="tel" maxLength={32} /></label>
      <label>Property type<select name="propertyType" defaultValue="Apartment"><option>Apartment</option><option>Independent home</option><option>Villa</option></select></label>
      <label>Bedrooms<select name="bedrooms" defaultValue="2">{[1,2,3,4,5,6].map((number) => <option key={number} value={number}>{number}</option>)}</select></label>
      <label>Approx. home size<select name="areaSqFt" defaultValue="1200">{[500,800,1000,1200,1500,1800,2200,2600,3000,3500,4000].map((area) => <option key={area} value={area}>{area.toLocaleString('en-IN')} sq. ft.</option>)}</select></label>
      <label>Interior scope<select name="scope" defaultValue="Full home"><option>Full home</option><option>Selected rooms</option><option>Kitchen & wardrobes</option></select></label>
      <label>Finish preference<select name="finish" defaultValue="Balanced"><option>Essential</option><option>Balanced</option><option>Elevated</option></select></label>
      <label className="contact-message">Tell us about your project<textarea name="message" rows={3} minLength={10} maxLength={2000} required placeholder="What would you love to change about your home?" /></label>
      <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent-field"><input name="consent" type="checkbox" required /><span>I agree to have these details used to respond to my interior design inquiry.</span></label>
    </div>
    <div className="contact-submit-row"><button className="contact-submit" type="submit" disabled={pending}>{pending ? <>Sending <LoaderCircle size={16} className="spin" /></> : <>Send your inquiry <ArrowUpRight size={16} /> </>}</button><p className="contact-status" role="status" aria-live="polite">{status}</p></div>
  </form>
}
