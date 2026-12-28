import type { WebsiteContent } from "@/lib/payload";
import { ContactForm } from "@/components/contact/contact-form";

type HomeContent = NonNullable<WebsiteContent["home"]>;

export function ContactSection({
  home,
  copy,
}: {
  home: HomeContent;
  copy?: WebsiteContent["contactForm"];
}) {
  return (
    <section
      className="contact-section section-pad"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="page-wrap contact-layout">
        <div className="contact-copy">
          <h2 id="contact-title">
            {home.contactTitle} <em>{home.contactEmphasis}</em>
          </h2>
          <p>{home.contactDescription}</p>
        </div>
        <ContactForm copy={copy} />
      </div>
    </section>
  );
}
