import { HomePage } from "@/components/home/homepage";
import { createPageMetadata } from "@/lib/metadata";
import { getWebsiteContent, payloadMediaUrl } from "@/lib/payload";

export async function generateMetadata() {
  const site = await getWebsiteContent();
  const seo = site.homeSEO;
  const image = payloadMediaUrl(seo?.image || site.defaultSocialImage);
  const imageAlt =
    typeof seo?.image === "object" ? seo.image?.alt || site.name : site.name;

  return createPageMetadata({
    title: seo?.title || site.name || "Home Design Interiors",
    description: seo?.description || site.description || "",
    path: "/",
    image: image || undefined,
    imageAlt: imageAlt || "Home interior design",
    siteName: site.name,
    locale: site.locale,
    siteUrl: site.siteUrl,
  });
}

export default async function Page() {
  const content = await getWebsiteContent();
  return <HomePage content={content} />;
}
