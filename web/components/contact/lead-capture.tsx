'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ContactForm } from '@/components/contact/contact-form'
import { SITE } from '@/lib/site-config'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'

const promptKey = 'home-design-lead-prompted'

function rememberPrompt() {
  try {
    window.sessionStorage.setItem(promptKey, '1')
  } catch {
    // The prompt still works when browser storage is unavailable.
  }
}

export function LeadCapture() {
  const [open, setOpen] = useState(false)
  const [contactVisible, setContactVisible] = useState(false)
  const promptHandled = useRef(false)
  const contactVisibleRef = useRef(false)

  useEffect(() => {
    const contactSection = document.getElementById('contact')
    if (!contactSection) return

    const observer = new IntersectionObserver(([entry]) => {
      const visible = Boolean(entry?.isIntersecting)
      contactVisibleRef.current = visible
      setContactVisible(visible)
    }, { threshold: 0.15 })

    observer.observe(contactSection)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(promptKey)) return
    } catch {
      // Continue without session persistence when storage is unavailable.
    }

    const timer = window.setTimeout(() => {
      if (promptHandled.current) return
      promptHandled.current = true
      if (window.location.hash === '#contact' || contactVisibleRef.current) {
        rememberPrompt()
        return
      }
      rememberPrompt()
      setOpen(true)
    }, 10000)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      {!contactVisible && !open && (
        <a
          className="floating-whatsapp"
          href={SITE.phone.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message us on WhatsApp at ${SITE.phone.display}`}
          title={`WhatsApp ${SITE.phone.display}`}
        >
          <span className="floating-whatsapp-icon" aria-hidden="true">
            <Image src="/whatsapp.png" alt="" width={48} height={48} />
          </span>
        </a>
      )}

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="lead-dialog-panel">
          <SheetHeader className="lead-dialog-header">
            <span className="lead-dialog-eyebrow">HOME DESIGN INTERIORS</span>
            <SheetTitle className="lead-dialog-title">Request a callback.</SheetTitle>
            <SheetDescription className="lead-dialog-description">
              Share your name and number. State is optional.
            </SheetDescription>
          </SheetHeader>
          <ContactForm />
        </SheetContent>
      </Sheet>
    </>
  )
}
