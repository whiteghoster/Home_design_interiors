import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WebsiteContent } from "@/lib/payload";
import type { createHomepageModel } from "@/lib/homepage-model";

type HomeContent = NonNullable<WebsiteContent["home"]>;
type FeaturedSpace = ReturnType<typeof createHomepageModel>["featuredSpaces"][number];

export function FeaturedSpacesSection({
  home,
  spaces,
}: {
  home: HomeContent;
  spaces: FeaturedSpace[];
}) {
  return (
    <section
      className="work-section section-pad"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="page-wrap">
        <div className="section-heading">
          <div>
            <h2 id="work-title">{home.featuredTitle}</h2>
          </div>
          <Link className="text-link section-work-link" href="/work">
            {home.featuredLinkLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="featured-spaces-grid">
          {spaces.map((space, index) => (
            <Link
              className="featured-space-link"
              href="/work"
              key={space.title || index}
              aria-label={
                "View " +
                (space.title || "space").toLowerCase() +
                " in our portfolio"
              }
            >
              <figure
                className={
                  "featured-space " +
                  (space.large ? "featured-space-large" : "")
                }
              >
                <div className="featured-space-image">
                  <Image
                    src={space.image}
                    alt={space.alt || ""}
                    fill
                    sizes={
                      space.large
                        ? "(max-width: 760px) 100vw, 67vw"
                        : "(max-width: 760px) 50vw, 34vw"
                    }
                  />
                </div>
                <figcaption>
                  <span className="space-index">0{index + 1}</span>
                  <h3>{space.title}</h3>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </figcaption>
              </figure>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
