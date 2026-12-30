const payloadOrigin = (
  process.env.PAYLOAD_URL || "http://localhost:3001"
).replace(/\/+$/, "");

type PayloadMedia = {
  url?: string | null;
  alt?: string | null;
  filename?: string | null;
};

export type MediaRelation = PayloadMedia | string | number | null | undefined;

export type WebsiteContent = {
  name?: string;
  tagline?: string;
  description?: string;
  siteUrl?: string;
  country?: string;
  locale?: string;
  currency?: string;
  phone?: string;
  whatsappUrl?: string;
  brandIcon?: MediaRelation;
  whatsappIcon?: MediaRelation;
  socialLinks?: Array<{ label?: string; url?: string }>;
  leadCapture?: { eyebrow?: string; title?: string; description?: string };
  defaultSocialImage?: MediaRelation;
  headerLinks?: Array<{ label?: string; href?: string }>;
  headerCtaLabel?: string;
  headerCtaHref?: string;
  footerTagline?: string;
  footerColumns?: Array<{
    title?: string;
    links?: Array<{ label?: string; href?: string }>;
  }>;
  footerBottomLine?: string;
  homeSEO?: { title?: string; description?: string; image?: MediaRelation };
  workSEO?: { title?: string; description?: string; image?: MediaRelation };
  guidesSEO?: { title?: string; description?: string; image?: MediaRelation };
  guidesHeading?: string;
  guidesEmphasis?: string;
  guidesDescription?: string;
  guidesReadMoreLabel?: string;
  guidesBackLabel?: string;
  contactForm?: ContactFormContent;
  home?: {
    heroTitle?: string;
    heroEmphasis?: string;
    heroDescription?: string;
    heroPrimaryLabel?: string;
    heroPrimaryHref?: string;
    heroSecondaryLabel?: string;
    heroSecondaryHref?: string;
    heroServicesLabel?: string;
    heroGalleryLabel?: string;
    heroServices?: Array<{ label?: string }>;
    heroSlides?: Array<{
      label?: string;
      images?: Array<{ image?: MediaRelation; alt?: string; label?: string }>;
    }>;
    featuredTitle?: string;
    featuredLinkLabel?: string;
    featuredSpaces?: Array<{
      title?: string;
      image?: MediaRelation;
      alt?: string;
      large?: boolean;
    }>;
    deliverablesTitle?: string;
    deliverablesEmphasis?: string;
    deliverablesLinkLabel?: string;
    deliverables?: Array<{
      title?: string;
      image?: MediaRelation;
      alt?: string;
    }>;
    storyTitle?: string;
    storyEmphasis?: string;
    storyDescription?: string;
    storyLinkLabel?: string;
    storyImages?: Array<{ image?: MediaRelation; alt?: string }>;
    processTitle?: string;
    processEmphasis?: string;
    processSteps?: Array<{ number?: string; title?: string; detail?: string }>;
    processLinkLabel?: string;
    processVideo?: MediaRelation;
    processVideoPoster?: MediaRelation;
    processVideoLabel?: string;
    processVideoLinkLabel?: string;
    contactTitle?: string;
    contactEmphasis?: string;
    contactDescription?: string;
  };
  work?: {
    title?: string;
    emphasis?: string;
    description?: string;
    galleryLabel?: string;
    ctaTitle?: string;
    ctaEmphasis?: string;
    ctaLabel?: string;
    categories?: Array<{ title?: string }>;
  };
};

export type ContactFormContent = {
  nameLabel?: string;
  phoneLabel?: string;
  phonePlaceholder?: string;
  stateLabel?: string;
  stateOptionalLabel?: string;
  statePlaceholder?: string;
  stateOptions?: Array<{ label?: string }>;
  consentText?: string;
  submitLabel?: string;
  sendingLabel?: string;
  successMessage?: string;
  invalidPhoneMessage?: string;
  errorMessage?: string;
};

export type Project = {
  id: string | number;
  title: string;
  slug: string;
  category: string;
  image: MediaRelation;
  alt: string;
  shape?: string | null;
  sortOrder?: number | null;
};

export type Guide = {
  id: string | number;
  title: string;
  slug: string;
  description: string;
  body: string;
  image?: MediaRelation;
  publishedAt?: string | null;
};

type CollectionResult<T> = {
  docs: T[];
};

async function payloadFetch<T>(path: string): Promise<T> {
  const response = await fetch(payloadOrigin + path, {
    // Public CMS content can be reused between visits. Refresh hourly so
    // normal requests don't wait on Payload; CMS edits may take up to an hour
    // to appear unless the cache is explicitly invalidated.
    next: { revalidate: 3600, tags: ["payload-content"] },
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(
      "Payload request failed (" + response.status + ") for " + path,
    );
  }
  return response.json() as Promise<T>;
}

export function payloadMediaUrl(media: MediaRelation): string {
  if (!media || typeof media !== "object" || !media.url) return "";
  if (/^https?:\/\//i.test(media.url)) return media.url;
  return new URL(media.url, payloadOrigin).toString();
}

export async function getWebsiteContent(): Promise<WebsiteContent> {
  return payloadFetch<WebsiteContent>("/api/globals/website?depth=2");
}

export async function getProjects(): Promise<Project[]> {
  const result = await payloadFetch<CollectionResult<Project>>(
    "/api/projects?depth=2&limit=100&sort=sortOrder&where%5B_status%5D%5Bequals%5D=published",
  );
  return result.docs;
}

export async function getGuides(): Promise<Guide[]> {
  const result = await payloadFetch<CollectionResult<Guide>>(
    "/api/guides?depth=2&limit=100&sort=-publishedAt&where%5B_status%5D%5Bequals%5D=published",
  );
  return result.docs;
}

export async function getGuide(slug: string): Promise<Guide | null> {
  const query = new URLSearchParams({
    depth: "2",
    limit: "1",
    "where[slug][equals]": slug,
    "where[_status][equals]": "published",
  });
  const result = await payloadFetch<CollectionResult<Guide>>(
    "/api/guides?" + query.toString(),
  );
  return result.docs[0] ?? null;
}
