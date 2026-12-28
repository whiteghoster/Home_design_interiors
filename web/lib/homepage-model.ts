import { payloadMediaUrl, type MediaRelation, type WebsiteContent } from "@/lib/payload";

type HomeContent = NonNullable<WebsiteContent["home"]>;
type ImageItem = { image?: MediaRelation };
type ResolvedImage<T extends ImageItem> = Omit<T, "image"> & { image: string };

function withImage<T extends ImageItem>(items: T[] | null | undefined): ResolvedImage<T>[] {
  return (items || []).flatMap((item) => {
    const image = payloadMediaUrl(item.image);
    return image ? [{ ...item, image }] : [];
  });
}

export function createHomepageModel(content: WebsiteContent) {
  const home: HomeContent = content.home || {};
  const heroImageSets = (home.heroSlides || [])
    .map((set) =>
      (set.images || [])
        .map((item) => ({
          src: payloadMediaUrl(item.image),
          alt: item.alt || "",
          label: item.label || "",
        }))
        .filter((item) => item.src),
    )
    .filter((set) => set.length > 0);

  return {
    home,
    heroImageSets,
    featuredSpaces: withImage(home.featuredSpaces),
    deliverables: withImage(home.deliverables),
    storyImages: withImage(home.storyImages),
    videoSrc: payloadMediaUrl(home.processVideo),
    videoPoster: payloadMediaUrl(home.processVideoPoster),
    whatsappIcon: payloadMediaUrl(content.whatsappIcon),
  };
}
