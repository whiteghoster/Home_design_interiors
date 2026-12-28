import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { WebsiteContent } from "@/lib/payload";
import type { HeroImage } from "@/hooks/use-hero-panorama";
import { HeroPanorama } from "@/components/home/hero-panorama";

type HomeContent = NonNullable<WebsiteContent["home"]>;

export function HeroSection({
  home,
  imageSets,
}: {
  home: HomeContent;
  imageSets: HeroImage[][];
}) {
  return (
    <section className="hero-section page-wrap" aria-labelledby="hero-title">
      <div className="hero-centered-copy">
        <h1 id="hero-title">
          {home.heroTitle}
          <br />
          <em>{home.heroEmphasis}</em>
        </h1>
        <p className="hero-description">{home.heroDescription}</p>
        <div className="hero-actions">
          <Link className="button-primary" href={home.heroPrimaryHref || "/#contact"}>
            {home.heroPrimaryLabel} <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link className="text-link" href={home.heroSecondaryHref || "#work"}>
            {home.heroSecondaryLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <HeroPanorama
        imageSets={imageSets}
        label={home.heroGalleryLabel || "Selected interior design work"}
      />
      <div
        className="hero-services"
        aria-label={home.heroServicesLabel || "Our services"}
      >
        {(home.heroServices || []).map((service, index) => (
          <span key={service.label || index}>{service.label}</span>
        ))}
      </div>
    </section>
  );
}
