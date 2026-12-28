"use client";

import Image from "next/image";
import { ContactForm } from "@/components/contact/contact-form";
import type { ContactFormContent } from "@/lib/payload";
import { useLeadCapture } from "@/hooks/use-lead-capture";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function LeadCapture({
  phone,
  whatsappUrl,
  whatsappIcon,
  eyebrow,
  title,
  description,
  formCopy,
}: {
  phone: string;
  whatsappUrl: string;
  whatsappIcon: string;
  eyebrow: string;
  title: string;
  description: string;
  formCopy?: ContactFormContent;
}) {
  const { open, setOpen, contactVisible } = useLeadCapture();

  return (
    <>
      {!contactVisible && !open && (
        <a
          className="floating-whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={"Message us on WhatsApp at " + phone}
          title={"WhatsApp " + phone}
        >
          <span className="floating-whatsapp-icon" aria-hidden="true">
            {whatsappIcon && (
              <Image src={whatsappIcon} alt="" width={48} height={48} />
            )}
          </span>
        </a>
      )}

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="lead-dialog-panel">
          <SheetHeader className="lead-dialog-header">
            <span className="lead-dialog-eyebrow">{eyebrow}</span>
            <SheetTitle className="lead-dialog-title">{title}</SheetTitle>
            <SheetDescription className="lead-dialog-description">
              {description}
            </SheetDescription>
          </SheetHeader>
          <ContactForm copy={formCopy} />
        </SheetContent>
      </Sheet>
    </>
  );
}
