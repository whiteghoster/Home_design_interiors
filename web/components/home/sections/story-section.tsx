import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WebsiteContent } from "@/lib/payload";
import type { createHomepageModel } from "@/lib/homepage-model";

type HomeContent = NonNullable<WebsiteContent["home"]>;
type StoryImage = ReturnType<typeof createHomepageModel>["storyImages"][number];

export function StorySection({
  home,
  images,
}: {
  home: HomeContent;
  images: StoryImage[];
}) {
  return (
    <section
      className="detail-story-section section-pad"
      aria-labelledby="detail-story-title"
    >
      <div className="page-wrap detail-story-layout">
        <div className="detail-story-copy">
          <h2 id="detail-story-title">
            {home.storyTitle} <em>{home.storyEmphasis}</em>
          </h2>
          <p>{home.storyDescription}</p>
          <Link className="text-link" href="/work">
            {home.storyLinkLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="detail-story-grid">
          {images.map((item, index) => (
            <figure
              className={
                "detail-story-photo" +
                (index === 0 ? " detail-story-photo-tall" : "")
              }
              key={item.image}
            >
              <Image
                src={item.image}
                alt={item.alt || ""}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 760px) 100vw, 36vw"
                    : "(max-width: 760px) 50vw, 22vw"
                }
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
