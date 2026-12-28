import type { MetadataRoute } from "next";
import { getWebsiteContent } from "@/lib/payload";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getWebsiteContent();
  const siteUrl = site.siteUrl?.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(siteUrl ? { sitemap: siteUrl + "/sitemap.xml" } : {}),
  };
}
