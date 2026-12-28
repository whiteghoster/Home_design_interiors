import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WebsiteContent } from "@/lib/payload";
import type { createHomepageModel } from "@/lib/homepage-model";

type HomeContent = NonNullable<WebsiteContent["home"]>;
type Deliverable = ReturnType<typeof createHomepageModel>["deliverables"][number];

export function DeliverablesSection({
  home,
  items,
}: {
  home: HomeContent;
  items: Deliverable[];
}) {
  return (
    <section
      className="deliver-section section-pad"
      id="services"
      aria-labelledby="deliver-title"
    >
      <div className="page-wrap">
        <div className="section-heading">
          <div>
            <h2 id="deliver-title">
              {home.deliverablesTitle} <em>{home.deliverablesEmphasis}</em>
            </h2>
          </div>
          <Link className="text-link deliver-link" href="/#contact">
            {home.deliverablesLinkLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="deliverables-grid">
          {items.map((item, index) => (
            <figure className="deliverable-card" key={item.title || index}>
              <div className="deliverable-image">
                <Image
                  src={item.image}
                  alt={item.alt || ""}
                  fill
                  sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 25vw"
                />
                <span className="deliverable-number">0{index + 1}</span>
              </div>
              <figcaption>
                <h3>{item.title}</h3>
                <ArrowUpRight size={16} aria-hidden="true" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
