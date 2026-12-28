import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import {
  getProjects,
  getWebsiteContent,
  payloadMediaUrl,
} from "@/lib/payload";

export async function generateMetadata() {
  const site = await getWebsiteContent();
  const seo = site.workSEO;
  const image = payloadMediaUrl(seo?.image || site.defaultSocialImage);
  const imageAlt =
    typeof seo?.image === "object" ? seo.image?.alt || site.name : site.name;

  return createPageMetadata({
    title: seo?.title || site.name || "Interior Design Projects",
    description: seo?.description || site.description || "",
    path: "/work",
    image: image || undefined,
    imageAlt: imageAlt || "Interior design projects",
    siteName: site.name,
    locale: site.locale,
    siteUrl: site.siteUrl,
  });
}

export default async function WorkPage() {
  const [site, allProjects] = await Promise.all([
    getWebsiteContent(),
    getProjects(),
  ]);
  const work = site.work || {};
  const categories = (work.categories || [])
    .map((item) => item.title || "")
    .filter(Boolean);
  const groupTitles = categories.length
    ? categories
    : [...new Set(allProjects.map((project) => project.category))];
  const gallerySections = groupTitles
    .map((title) => ({
      title,
      id: title.toLowerCase().replaceAll(" ", "-").replace("&", "and"),
      projects: allProjects.filter((project) => project.category === title),
    }))
    .filter((section) => section.projects.length > 0);

  return (
    <main id="main-content" className="work-page">
      <section
        className="work-page-intro page-wrap"
        aria-labelledby="work-page-title"
      >
        <div className="work-page-intro-row">
          <h1 id="work-page-title">
            {work.title} <em>{work.emphasis}</em>
          </h1>
          <p>{work.description}</p>
        </div>
      </section>

      <section
        className="portfolio-section section-pad"
        aria-label={work.galleryLabel || "Interior design project gallery"}
      >
        <div className="page-wrap">
          {gallerySections.map((section) => (
            <section
              className="portfolio-gallery-section"
              aria-labelledby={section.id}
              key={section.id}
            >
              <h2 id={section.id}>{section.title}</h2>
              <div className="portfolio-gallery">
                {section.projects.map((project) => (
                  <figure
                    className={"portfolio-card portfolio-card-" + project.shape}
                    key={project.id}
                  >
                    <div className="portfolio-image">
                      {payloadMediaUrl(project.image) && (
                        <Image
                          src={payloadMediaUrl(project.image)}
                          alt={project.alt}
                          fill
                          sizes="(max-width: 760px) 50vw, 34vw"
                        />
                      )}
                    </div>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section
        className="work-page-cta section-pad"
        aria-labelledby="work-cta-title"
      >
        <div className="page-wrap work-page-cta-inner">
          <div>
            <h2 id="work-cta-title">
              {work.ctaTitle} <em>{work.ctaEmphasis}</em>
            </h2>
          </div>
          <Link className="button-primary" href="/#contact">
            {work.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
