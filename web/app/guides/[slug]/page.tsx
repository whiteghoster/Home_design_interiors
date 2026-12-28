import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Content } from "v0-cms/react";
import { getGuide, getWebsiteContent, payloadMediaUrl } from "@/lib/payload";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [entry, site] = await Promise.all([
    getGuide(slug),
    getWebsiteContent(),
  ]);
  if (!entry) return {};
  const image = payloadMediaUrl(
    entry.image || site.guidesSEO?.image || site.defaultSocialImage,
  );
  const imageAlt =
    typeof entry.image === "object"
      ? entry.image?.alt || entry.title
      : entry.title;

  return createPageMetadata({
    title: entry.title,
    description: entry.description,
    path: `/guides/${slug}`,
    type: "article",
    image: image || undefined,
    imageAlt: imageAlt + " — home interior design guide",
    siteName: site.name,
    locale: site.locale,
    siteUrl: site.siteUrl,
  });
}

export default async function GuideArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [entry, site] = await Promise.all([
    getGuide(slug),
    getWebsiteContent(),
  ]);
  if (!entry) notFound();
  return (
    <main id="main-content" className="article-page page-wrap">
      <Link href="/guides" className="text-link">
        ← {site.guidesBackLabel || "All guides"}
      </Link>
      <article>
        <h1>{entry.title}</h1>
        <p className="article-lede">{entry.description}</p>
        {payloadMediaUrl(entry.image) && (
          <div className="article-image">
            <Image
              src={payloadMediaUrl(entry.image)}
              alt={
                (typeof entry.image === "object" ? entry.image?.alt : "") ||
                entry.title
              }
              fill
              priority
              sizes="(max-width: 800px) 100vw, 900px"
            />
          </div>
        )}
        <div className="article-copy">
          <Content markdown={entry.body} />
        </div>
      </article>
    </main>
  );
}
