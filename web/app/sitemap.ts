import type { MetadataRoute } from "next";
import { getGuides, getWebsiteContent } from "@/lib/payload";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getWebsiteContent();
  const siteUrl = site.siteUrl?.replace(/\/+$/, "");
  if (!siteUrl) return [];

  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl + "/", changeFrequency: "monthly", priority: 1 },
    { url: siteUrl + "/work", changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl + "/guides", changeFrequency: "monthly", priority: 0.6 },
  ];

  const guidePages = (await getGuides()).map(
    (entry): MetadataRoute.Sitemap[number] => ({
      url: `${siteUrl}/guides/${encodeURIComponent(entry.slug)}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...staticPages, ...guidePages];
}
