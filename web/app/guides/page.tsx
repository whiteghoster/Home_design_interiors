import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getGuides, getWebsiteContent, payloadMediaUrl } from "@/lib/payload";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const site = await getWebsiteContent();
  const seo = site.guidesSEO;
  const image = payloadMediaUrl(seo?.image || site.defaultSocialImage);

  return createPageMetadata({
    title: seo?.title || "Home Interior Design Guides",
    description: seo?.description || site.description || "",
    path: "/guides",
    image: image || undefined,
    imageAlt:
      "Home interior design ideas and guides from " +
      (site.name || "Home Design Interiors"),
    siteName: site.name,
    locale: site.locale,
    siteUrl: site.siteUrl,
  });
}

export default async function GuidesPage() {
  const [entries, site] = await Promise.all([getGuides(), getWebsiteContent()]);

  return (
    <main id="main-content" className="content-page page-wrap">
      <h1>
        {site.guidesHeading || "Thoughts on creating"}
        <br />
        <em>{site.guidesEmphasis || "everyday spaces."}</em>
      </h1>
      <p className="content-lede">
        {site.guidesDescription ||
          "Ideas for planning a home that feels considered, comfortable and completely your own."}
      </p>
      <div className="guide-grid content-guide-grid">
        {entries.map((entry) => (
          <Link
            className="guide-card"
            key={entry.slug}
            href={"/guides/" + entry.slug}
          >
            <div className="guide-image">
              {(payloadMediaUrl(entry.image) ||
                payloadMediaUrl(site.defaultSocialImage)) && (
                <Image
                  src={
                    payloadMediaUrl(entry.image) ||
                    payloadMediaUrl(site.defaultSocialImage)
                  }
                  alt={
                    (typeof entry.image === "object" ? entry.image?.alt : "") ||
                    entry.title + " interior design"
                  }
                  fill
                  sizes="(max-width: 700px) 90vw, 30vw"
                />
              )}
            </div>
            <h2>{entry.title}</h2>
            <p>{entry.description}</p>
            <span className="text-link">
              {site.guidesReadMoreLabel || "Read the guide"}{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
