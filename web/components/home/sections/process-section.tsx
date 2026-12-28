import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { WebsiteContent } from "@/lib/payload";
import { AutoplayVideo } from "@/components/media/autoplay-video";

type HomeContent = NonNullable<WebsiteContent["home"]>;

export function ProcessSection({
  home,
  videoSrc,
  videoPoster,
}: {
  home: HomeContent;
  videoSrc: string;
  videoPoster: string;
}) {
  return (
    <section
      className="process-section section-pad"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="page-wrap process-layout">
        <div className="process-copy">
          <h2 id="process-title">
            {home.processTitle} <em>{home.processEmphasis}</em>
          </h2>
          <ol className="process-list">
            {(home.processSteps || []).map((step, index) => (
              <li key={step.number || index}>
                <span className="process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
          <Link className="button-primary process-cta" href="/#contact">
            {home.processLinkLabel} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {videoSrc && (
          <figure className="video-card">
            <AutoplayVideo
              src={videoSrc}
              poster={videoPoster}
              label={home.processVideoLabel || ""}
            />
            <figcaption>
              <span>{home.processVideoLabel}</span>
              <Link className="text-link" href="/work">
                {home.processVideoLinkLabel} <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
