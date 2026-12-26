'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'

type Dialog = { type: 'contest' | 'contact' } | { type: 'video'; src: string } | null

const SITE = ''
const removeUnavailableNavigation = (markup: string) =>
  markup.replace(/<header\b[^>]*>[\s\S]*?<\/header>/i, (header) =>
    header
      .replace(/<li\b[^>]*\bid=["']interior-designers["'][^>]*>[\s\S]*?<\/li>/gi, '')
      .replace(
        /<a\b(?=[^>]*\bhref=["']\/(?:in\/interior-designers|ai-interior-design)(?:[?#][^"']*)?["'])[^>]*>[\s\S]*?<\/a>/gi,
        '',
      )
      .replace(/<li\b[^>]*>\s*(?:<span\b[^>]*>NEW<\/span>\s*)?<\/li>/gi, ''),
  )
const prepareReferenceMarkup = (markup: string) =>
  removeUnavailableNavigation(markup).replace(
    /\/reference\/assets\/wedding-edit-banner-(web\.cec7d08d|mob\.6357fdc9)\.webp/g,
    '/reference/assets/shaadi-edit-banner-$1.webp',
  )
const destinations: Record<string, string> = {
  'Book Free Consultation': '/in/free-home-interior-cost-estimator',
  'Book Consultation': '/in/free-home-interior-cost-estimator',
  'Schedule a Free Consultation Today!': '/in/free-home-interior-cost-estimator',
  'Try AI Kitchen Designer': '/ai-interior-design',
  'Start Designing': '/ai-interior-design',
  'Explore Top Designers': '/in/interior-designers',
  'Experience it now': '/in/360-degree-view-delivered-projects',
  'Check Vastu': '#',
}

const ratings: Record<string, [number, number]> = {
  All: [4.5, 1296], Gurgaon: [4.5, 214], Bangalore: [4.4, 549],
  Mumbai: [4.4, 180], Pune: [4.5, 101], Chennai: [4.5, 96],
  Hyderabad: [4.5, 74], Noida: [5, 82],
}

export function ReferenceHomepage({ html, mobileHtml }: { html: string; mobileHtml: string }) {
  const root = useRef<HTMLDivElement>(null)
  const [dialog, setDialog] = useState<Dialog>(null)
  const [step, setStep] = useState(0)
  const [contestValues, setContestValues] = useState<Record<string, string>>({})
  const [notice, setNotice] = useState('')
  const [chatOpen, setChatOpen] = useState(false)
  const [chatVisible, setChatVisible] = useState(false)
  const [chatText, setChatText] = useState('')
  const [chatReply, setChatReply] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const cleanups: (() => void)[] = []
    root.current?.querySelectorAll<HTMLElement>('.reference-variant').forEach((element) => {
    const track = element.querySelector<HTMLElement>('[class*="HomeBanner_track"]')
    const dots = Array.from(element.querySelectorAll<HTMLButtonElement>('[class*="HomeBanner_dot__"]'))
    const slides = track ? Array.from(track.children) as HTMLElement[] : []
    slides.slice(2).forEach((slide) => slide.remove())
    let active = 0
    let hovering = false
    let lastScroll = 0
    const setActive = (index: number) => {
      active = index
      dots.forEach((dot, i) => {
        dot.setAttribute('aria-current', String(i === index))
        dot.classList.toggle('HomeBanner_dotActive___JxqD', i === index)
      })
      slides.slice(0, 2).forEach((slide, i) => {
        slide.setAttribute('aria-hidden', String(i !== index))
        slide.querySelectorAll<HTMLElement>('button, a').forEach((control) => {
          control.tabIndex = i === index ? 0 : -1
        })
        if (slide.tagName === 'BUTTON') slide.tabIndex = i === index ? 0 : -1
      })
    }
    const goTo = (index: number) => {
      if (!track) return
      const next = (index + 2) % 2
      setActive(next)
      track.scrollTo({
        left: next * track.clientWidth,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
    }
    const onScroll = () => {
      if (!track?.clientWidth) return
      lastScroll = Date.now()
      const index = Math.max(0, Math.min(1, Math.round(track.scrollLeft / track.clientWidth)))
      if (index !== active) setActive(index)
    }
    const banner = element.querySelector('[class*="HomeBanner_carousel"]')
    const enter = () => { hovering = true }
    const leave = () => { hovering = false }
    banner?.addEventListener('pointerenter', enter)
    banner?.addEventListener('pointerleave', leave)
    track?.addEventListener('scroll', onScroll, { passive: true })
    if (track) track.scrollLeft = 0
    setActive(0)
    const timer = window.setInterval(() => {
      if (track?.clientWidth && !hovering && !document.hidden && !document.querySelector('dialog[open]') &&
          !window.matchMedia('(prefers-reduced-motion: reduce)').matches && Date.now() - lastScroll > 1000) {
        goTo(active + 1)
      }
    }, 5000)
    const chatTimer = window.setTimeout(() => setChatVisible(true), 12000)
    const mobileSteps = Array.from(element.querySelectorAll<HTMLElement>('[class*="HowItWorks_weWorkinerstbox"]'))
    let currentStep = 0
    const showStep = (index: number) => {
      currentStep = index
      mobileSteps.forEach((item, i) => item.classList.toggle('HowItWorks_active__eH1iw', i === index))
    }
    if (mobileSteps.length) showStep(0)
    const stepsTimer = window.setInterval(() => {
      if (mobileSteps[0]?.offsetWidth) showStep((currentStep + 1) % mobileSteps.length)
    }, 5000)

    const click = (event: MouseEvent) => {
      const target = event.target as Element
      const menu = element.querySelector<HTMLElement>('[class*="Header_subMenuSection"]')
      const menuHeading = target.closest('[class*="Header_moreSubCategoryHeading"]')
      const resetMobileMenu = () => {
        if (!menu) return
        menu.classList.remove('Header_active__CIBk_')
        const list = menu.querySelector('ul')
        Array.from(list?.children || []).forEach((item, i) => item.classList.toggle('displayNone', i >= 12))
        const heading = menu.querySelector('[class*="Header_listingHeader"]')
        if (heading) heading.innerHTML = '<div class="Header_listCloseBtn__sfce5"><span class="Header_closeBtn__uwklw"></span></div>'
      }
      if (menu?.contains(target)) {
        if (target === menu || target.closest('[class*="Header_listCloseBtn"]')) {
          resetMobileMenu()
          return
        }
        if (target.closest('.reference-mobile-menu-back')) {
          resetMobileMenu()
          menu.classList.add('Header_active__CIBk_')
          return
        }
        if (menuHeading) {
          const name = menuHeading.querySelector('label')?.textContent?.trim() || ''
          const ranges: Record<string, [number, number]> = {
            'Design Ideas': [12, 34], Cities: [34, 45], Guides: [45, 47], 'Price Calculators': [47, 49],
          }
          const range = ranges[name]
          if (range) {
            Array.from(menu.querySelector('ul')?.children || []).forEach((item, i) =>
              item.classList.toggle('displayNone', i < range[0] || i >= range[1]))
            const heading = menu.querySelector('[class*="Header_listingHeader"]')
            if (heading) {
              heading.replaceChildren()
              const title = document.createElement('strong')
              title.textContent = name
              const back = document.createElement('button')
              back.type = 'button'
              back.className = 'reference-mobile-menu-back'
              back.textContent = '‹ Back'
              heading.append(title, back)
            }
          }
          return
        }
        return
      }
      const navItem = target.closest<HTMLElement>('.Header_addArrow__7Co9X')
      if (navItem && !target.closest('.Header_subDropdown__7g_6n, a')) {
        event.preventDefault()
        const wasOpen = navItem.classList.contains('reference-menu-open')
        element.querySelectorAll('.reference-menu-open').forEach((item) => item.classList.remove('reference-menu-open'))
        element.querySelectorAll('[aria-expanded="true"].reference-nav-toggle').forEach((item) => item.setAttribute('aria-expanded', 'false'))
        navItem.classList.toggle('reference-menu-open', !wasOpen)
        navItem.querySelector('.reference-nav-toggle')?.setAttribute('aria-expanded', String(!wasOpen))
        return
      }
      const mobileNavItem = target.closest('[class*="Header_mobileNavBar"] > ul > li')
      if (mobileNavItem) {
        const label = mobileNavItem.querySelector('[class*="Header_menuName"]')?.textContent?.trim() || mobileNavItem.textContent?.trim()
        if (label === 'Lets Talk' || label === 'Let’s Talk') {
          event.preventDefault()
            setNotice('')
          setDialog({ type: 'contact' })
          return
        }
        if (label === 'More') {
          event.preventDefault()
          menu?.classList.add('Header_active__CIBk_')
          return
        }
      }
      const workStep = target.closest<HTMLElement>('[class*="HowItWorks_weWorkinerstbox"]')
      if (workStep) {
        showStep(mobileSteps.indexOf(workStep))
        return
      }
      const readMore = target.closest<HTMLElement>('[class*="HomeLongBody_link"]')
      if (readMore) {
        const content = readMore.parentElement?.querySelector('[class*="HomeLongBody_lowerContnt"]')
        const expanded = content?.classList.toggle('HomeLongBody_fullHeight__FFCIL')
        readMore.textContent = expanded ? 'Read Less' : 'Read More..'
        readMore.setAttribute('aria-expanded', String(!!expanded))
        return
      }
      const dot = target.closest('[class*="HomeBanner_dot__"]')
      if (dot) {
        event.preventDefault()
        goTo(dots.indexOf(dot as HTMLButtonElement))
        return
      }
      if (target.closest('[class*="HomeBanner_bannerLink"]')) {
        event.preventDefault()
        setStep(0)
        setContestValues({})
        setNotice('')
        setDialog({ type: 'contest' })
        return
      }
      const category = target.closest('[id^="designIdeaForEverySpace"] li')
      if (category) {
        const list = category.parentElement!
        const index = Array.from(list.children).indexOf(category)
        const panels = element.querySelector('[class*="TrendingCategory_mainBx"]')?.children
        Array.from(list.children).forEach((item, i) => item.classList.toggle('TrendingCategory_active__mKxOt', i === index))
        if (panels) Array.from(panels).forEach((panel, i) => panel.classList.toggle('displayNone', i !== index))
        return
      }
      if (target.closest('[class*="TrendingCategory_leftArrow"], [class*="TrendingCategory_rightArrow"]')) {
        const list = element.querySelector<HTMLElement>('[id^="designIdeaForEverySpace"]')
        const direction = target.closest('[class*="TrendingCategory_leftArrow"]') ? -1 : 1
        list?.scrollBy({ left: direction * 300, behavior: 'smooth' })
        return
      }
      const review = target.closest('[class*="GoogleReviews_googleRewcitynme"] li')
      if (review) {
        Array.from(review.parentElement!.children).forEach((item) =>
          item.classList.toggle('GoogleReviews_active__JJHfZ', item === review))
        const name = review.textContent?.trim()
        const [rating, total] = ratings[name || 'All'] || ratings.All
        const label = element.querySelector('[class*="GoogleReviews_googlrRenbox"] span')
        const score = element.querySelector('[class*="GoogleReviews_googlrRtextb"] span')
        const stars = element.querySelector<HTMLElement>('[class*="GoogleReviews_ratingColor"]')
        if (label) label.textContent = `Based on ${total} Reviews`
        if (score) score.textContent = rating.toFixed(1)
        if (stars) stars.style.width = `${rating / 5 * 100}%`
        return
      }
      const videoCard = target.closest('[class*="VastuPlayList_vastuPlay"], [class*="VastuPlayList_vastuBnidcards"], [class*="WhyClientsChooseUS_realstoMtiles"]')
      if (videoCard) {
        const img = videoCard.querySelector('img')
        const data = img?.getAttribute('src') || ''
        const match = data.match(/(?:vastu-(\d+)\.jpg|story-(\d+)\.jpg)/)
        if (match) {
          event.preventDefault()
          const section = videoCard.closest('section')
          const cards = Array.from(section?.querySelectorAll('[class*="VastuPlayList_vastuBnidcards"], [class*="WhyClientsChooseUS_realstoMtiles"]') || [])
          const ids = match[1]
            ? ['TXIxmdsv1eE', 'h3YHoaWc60A', 'r2BQZ2jsSWg', 'JJo6myF9_94', 'Zp3-Uua-SOo', 'q1RxKddzWaE', 'E5FVwzsYyCE', 'hmNdiNiZKP4', '6NGfoK_tElg', 'eCYzbTFfAmk', 'iLDPG7_7nLM', 'WKZZY8Yj8AM', 'mppr3cld2MA', 'cvjwL1bSl68', 'zO3o538SwG0']
            : ['-OwCzzgDpko', 'Pn41UGXL2ZE', '3m0lUtbze-I', 'lPnd9deQ9_U', '6ctA-CfaF-A', 'K3m9CE6ugfo']
          const id = ids[cards.indexOf(videoCard)]
          if (id) window.open(`https://www.youtube.com/watch?v=${id}`, '_blank', 'noopener,noreferrer')
        }
        return
      }
      const play = target.closest('[class*="FactoryJourney_playButton"]')
      if (play) {
        event.preventDefault()
        setDialog({ type: 'video', src: '/images/home/factory-journey-poster.jpg' })
        return
      }
      const arrow = target.closest('.arrowBox')
      if (arrow) {
        const list = arrow.closest('section')?.querySelector<HTMLElement>('[id="mediaCoverage"]')
        const direction = arrow.className.includes('left') ? -1 : 1
        list?.scrollBy({ left: direction * 310, behavior: 'smooth' })
        return
      }
      const call = target.closest<HTMLButtonElement>('[class*="CallUsButton_callUsBtn"]')
      if (call) {
        event.preventDefault()
        void navigator.clipboard?.writeText('+91 - 9513861777').then(() => {
          call.title = 'Copied!'
          const old = call.querySelector('.copy-feedback')
          old?.remove()
          const feedback = document.createElement('span')
          feedback.className = 'copy-feedback'
          feedback.textContent = 'Copied!'
          call.append(feedback)
          window.setTimeout(() => feedback.remove(), 2000)
        }).catch(() => { window.location.href = 'tel:+919513861777' })
        return
      }
      const button = target.closest('button')
      if (button) {
        const text = button.textContent?.trim() || ''
        if (text === 'Explore More Designs') {
          const link = button.previousElementSibling?.querySelector<HTMLAnchorElement>(':not(.displayNone) > [class*="TrendingCategory_topTrandsMianbox"] ~ [class*="desginlaberyCardsclick"] a')
            || button.parentElement?.querySelector<HTMLAnchorElement>('[class*="TrendingCategory_mainBx"] > div:not(.displayNone) [class*="desginlaberyCardsclick"] a')
          if (link) window.location.href = link.href
          return
        }
        const destination = destinations[text]
        if (destination) {
          event.preventDefault()
          window.location.href = destination.startsWith('http') ? destination : SITE + destination
        }
      }
      const logo = target.closest('[class*="Header_weblogoBox"] a, [class*="Header_logoBox"] a, [class*="Header_mobileNavBar"] a')
      if (logo?.textContent?.trim() && logo.textContent.trim() !== 'Home') return
      if (logo) {
        event.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    const submit = (event: Event) => {
      if ((event.target as Element).closest('[class*="CitiLeadForm"] form')) {
        event.preventDefault()
        setNotice('This preview does not send requests. Use Get Free Estimate to contact Livora Interiors.')
      }
    }
    const keydown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if ((event.key === 'Enter' || event.key === ' ') && target.matches('.reference-nav-toggle, [id^="designIdeaForEverySpace"] li, [class*="GoogleReviews_googleRewcitynme"] li, [class*="TrendingCategory_leftArrow"], [class*="TrendingCategory_rightArrow"], .arrowBox, [class*="HomeLongBody_link"], [class*="Header_moreSubCategoryHeading"], [class*="Header_listCloseBtn"]')) {
        event.preventDefault()
        target.click()
      }
      if (event.key === 'Escape') closeMenus()
    }
    const closeMenus = () => {
      element.querySelectorAll('.reference-menu-open').forEach((item) => item.classList.remove('reference-menu-open'))
      element.querySelectorAll('.reference-nav-toggle').forEach((item) => item.setAttribute('aria-expanded', 'false'))
    }
    const outsideClick = (event: PointerEvent) => {
      if (!(event.target as Element).closest('.Header_addArrow__7Co9X')) closeMenus()
    }
    element.querySelectorAll<HTMLElement>('.Header_addArrow__7Co9X').forEach((item) => {
      const toggle = item.querySelector<HTMLElement>(':scope > .Header_arrow__2srqp')
      if (toggle && toggle.tagName !== 'A') {
        toggle.classList.add('reference-nav-toggle')
        toggle.tabIndex = 0
        toggle.setAttribute('role', 'button')
        toggle.setAttribute('aria-expanded', 'false')
      }
    })
    element.querySelectorAll<HTMLElement>('[id^="designIdeaForEverySpace"] li, [class*="GoogleReviews_googleRewcitynme"] li, [class*="TrendingCategory_leftArrow"], [class*="TrendingCategory_rightArrow"], .arrowBox, [class*="HomeLongBody_link"], [class*="Header_moreSubCategoryHeading"], [class*="Header_listCloseBtn"]')
      .forEach((item) => { item.tabIndex = 0; item.setAttribute('role', 'button') })
    element.addEventListener('click', click)
    element.addEventListener('submit', submit)
    element.addEventListener('keydown', keydown)
    document.addEventListener('pointerdown', outsideClick)
    cleanups.push(() => {
      window.clearInterval(timer)
      window.clearInterval(stepsTimer)
      window.clearTimeout(chatTimer)
      banner?.removeEventListener('pointerenter', enter)
      banner?.removeEventListener('pointerleave', leave)
      track?.removeEventListener('scroll', onScroll)
      element.removeEventListener('click', click)
      element.removeEventListener('submit', submit)
      element.removeEventListener('keydown', keydown)
      document.removeEventListener('pointerdown', outsideClick)
    })
    })
    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  useEffect(() => {
    const modal = dialogRef.current
    if (dialog && modal && !modal.open) modal.showModal()
    if (!dialog && modal?.open) modal.close()
  }, [dialog])

  const steps = ['The two of you', 'How we reach you', 'The home', 'Verify your number']
  const field = (label: string, type = 'text', placeholder = '') => (
    <label key={label}>{label}
      <input required type={type} placeholder={placeholder}
        maxLength={type === 'tel' ? 16 : label === 'Your full name' ? 50 : undefined}
        min={type === 'date' ? '2026-12-15' : undefined}
        value={contestValues[label] || ''}
        onChange={(event) => setContestValues({ ...contestValues, [label]: event.target.value })} />
    </label>
  )
  function submitContest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step < steps.length - 1) {
      setStep(step + 1)
      if (step === 2) setNotice('Verification is unavailable in this preview.')
    } else setNotice('This preview does not submit contest entries.')
  }

  return (
    <>
      <div ref={root}>
        <div className="reference-variant reference-variant--desktop" dangerouslySetInnerHTML={{ __html: prepareReferenceMarkup(html) }} />
        <div className="reference-variant reference-variant--mobile" dangerouslySetInnerHTML={{ __html: prepareReferenceMarkup(mobileHtml) }} />
      </div>
      {notice && !dialog && (
        <div className="reference-notice" role="status">
          {notice} <a href={SITE + destinations['Book Free Consultation']}>Get Free Estimate</a>
          <button onClick={() => setNotice('')} aria-label="Dismiss">×</button>
        </div>
      )}
      <dialog ref={dialogRef} className={dialog?.type === 'video' ? 'reference-dialog reference-video' : dialog?.type === 'contact' ? 'reference-dialog reference-contact' : 'reference-dialog'}
        onCancel={() => { setDialog(null); setNotice('') }}
        onClick={(event) => { if (event.target === event.currentTarget) { setDialog(null); setNotice('') } }}>
        {dialog && (
          <div className="reference-dialog__inner">
            <button className="reference-dialog__close" aria-label="Close dialog" onClick={() => { setDialog(null); setNotice('') }}>×</button>
            {dialog.type === 'contact' ? (
              <form className="reference-contact__form" onSubmit={(event) => {
                event.preventDefault()
                setNotice('This preview does not send requests. Please call us to book a consultation.')
              }}>
                <h2>Meet the Designer</h2>
                <input aria-label="Name" placeholder="Name*" required maxLength={50} />
                <div className="reference-contact__phone">
                  <select aria-label="Country code" defaultValue="+91">
                    {['+91', '+1', '+44', '+65', '+971', '+60', '+64', '+34', '+66', '+61'].map((code) => <option key={code}>{code}</option>)}
                  </select>
                  <input aria-label="Mobile" placeholder="Mobile*" type="tel" required maxLength={15} />
                </div>
                <input aria-label="Email" placeholder="Email (optional)" type="email" />
                <select aria-label="Choose city" defaultValue="" required>
                  <option value="" disabled>Choose City</option>
                  {['Bangalore', 'Chennai', 'Delhi', 'Gurgaon', 'Hyderabad', 'Mumbai', 'Navi Mumbai', 'Noida', 'Pune', 'Thane'].map((city) => <option key={city}>{city}</option>)}
                </select>
                <label><input type="checkbox" defaultChecked /> You can reach me on <span>🟢 WhatsApp</span></label>
                <div className="reference-contact__actions">
                  <a href="tel:+919513861777">Call Us ♧</a>
                  <button type="submit">Book Free Consultation</button>
                </div>
                {notice && <p role="status">{notice}</p>}
                <p>By submitting this form, you agree to the <a href={SITE + '/in/privacy-policy'}>privacy policy</a> and <a href={SITE + '/in/terms-and-conditions'}>terms of use</a></p>
              </form>
            ) : dialog.type === 'video' ? (
              <video poster="/images/home/factory-journey-poster.jpg" controls playsInline />
            ) : (
              <form onSubmit={submitContest}>
                <h2>Your entry</h2>
                <p className="reference-dialog__step">Step {step + 1} of {steps.length}</p>
                <h3>{steps[step]}</h3>
                {step === 0 && <>{field('Your full name')}{field('Your partner’s name')}{field('Wedding date', 'date')}</>}
                {step === 1 && (
                  <>
                    {field('Mobile number', 'tel', '10-digit number')}{field('Email', 'email')}
                    <label>City
                      <select required value={contestValues.City || ''} onChange={(event) => setContestValues({ ...contestValues, City: event.target.value })}>
                        <option value="" disabled>Choose city</option>
                        {['Bangalore', 'Chennai', 'Delhi', 'Gurgaon', 'Hyderabad', 'Mumbai', 'Navi Mumbai', 'Noida', 'Pune', 'Thane'].map((city) => <option key={city}>{city}</option>)}
                      </select>
                    </label>
                    {field('Instagram profile', 'text', '@yourhandle')}
                  </>
                )}
                {step === 2 && (
                  <>
                    <p className="reference-dialog__label">Property configuration</p>
                    <div className="reference-dialog__chips">
                      {['1 BHK', '2 BHK', '3 BHK', '4 BHK or larger', 'Villa'].map((option) => (
                        <label key={option}><input type="radio" name="configuration" value={option} required />{option}</label>
                      ))}
                    </div>
                    <label>Describe your dream space
                      <textarea required minLength={20} maxLength={600} placeholder="The colours, the mood, the corner you can already picture." />
                    </label>
                    <label className="reference-dialog__consent"><input type="checkbox" required />I agree to Livora Interiors contacting me about this contest.</label>
                  </>
                )}
                {step === 3 && field('4-digit verification code')}
                {notice && <p role="status">{notice}</p>}
                <div className="reference-dialog__actions">
                  {step > 0 && <button type="button" onClick={() => setStep(step - 1)}>Back</button>}
                  <button type="submit">{step === 2 ? 'Get code' : step === 3 ? 'Send my entry' : 'Next'}</button>
                </div>
              </form>
            )}
          </div>
        )}
      </dialog>
      {chatVisible && (
        <div className="reference-chat">
          {chatOpen && (
            <div className="reference-chat__panel">
              <strong>Livora Interiors</strong>
              <p>Hi there! How can we help?</p>
              <div><a href={SITE + '/in/interior-design-ideas'}>Design ideas</a> <a href={SITE + destinations['Book Free Consultation']}>Get an estimate</a></div>
              {chatReply && <p role="status">{chatReply}</p>}
              <form onSubmit={(event) => {
                event.preventDefault()
                if (chatText.trim()) {
                  setChatReply('Explore design ideas or get an estimate using the links above.')
                  setChatText('')
                }
              }}>
                <input aria-label="Ask Ginie" placeholder="Ask a question" value={chatText} onChange={(event) => setChatText(event.target.value)} />
                <button type="submit">Send</button>
              </form>
            </div>
          )}
          <button className="reference-chat__toggle" onClick={() => setChatOpen(!chatOpen)} aria-expanded={chatOpen}>
            <span>Ask Ginie</span><b aria-hidden="true">🤖</b>
          </button>
        </div>
      )}
    </>
  )
}
