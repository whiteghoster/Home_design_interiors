import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  siteName?: string;
  locale?: string;
  siteUrl?: string | null;
};

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  imageAlt,
  siteName = SITE.name,
  locale = SITE.market.locale,
  siteUrl = SITE.siteUrl,
}: PageMetadataOptions): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const absoluteUrl = siteUrl
    ? new URL(canonicalPath, siteUrl).toString()
    : undefined;

  return {
    title,
    description,
    alternates: siteUrl ? { canonical: canonicalPath } : undefined,
    openGraph: {
      type,
      locale: locale.replace("-", "_"),
      siteName,
      title,
      description,
      ...(absoluteUrl ? { url: absoluteUrl } : {}),
      ...(siteUrl && image ? { images: [{ url: image, alt: imageAlt }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(siteUrl && image ? { images: [{ url: image, alt: imageAlt }] } : {}),
    },
  };
}
