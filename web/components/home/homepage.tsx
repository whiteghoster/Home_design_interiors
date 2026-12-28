import { LeadCapture } from "@/components/contact/lead-capture";
import { ContactSection } from "@/components/home/sections/contact-section";
import { DeliverablesSection } from "@/components/home/sections/deliverables-section";
import { FeaturedSpacesSection } from "@/components/home/sections/featured-spaces-section";
import { HeroSection } from "@/components/home/sections/hero-section";
import { ProcessSection } from "@/components/home/sections/process-section";
import { StorySection } from "@/components/home/sections/story-section";
import { createHomepageModel } from "@/lib/homepage-model";
import type { WebsiteContent } from "@/lib/payload";

export function HomePage({ content }: { content: WebsiteContent }) {
  const model = createHomepageModel(content);

  return (
    <main id="main-content" className="home-page">
      <HeroSection home={model.home} imageSets={model.heroImageSets} />
      <FeaturedSpacesSection home={model.home} spaces={model.featuredSpaces} />
      <DeliverablesSection home={model.home} items={model.deliverables} />
      <StorySection home={model.home} images={model.storyImages} />
      <ProcessSection
        home={model.home}
        videoSrc={model.videoSrc}
        videoPoster={model.videoPoster}
      />
      <ContactSection home={model.home} copy={content.contactForm} />
      <LeadCapture
        phone={content.phone || ""}
        whatsappUrl={content.whatsappUrl || ""}
        whatsappIcon={model.whatsappIcon}
        eyebrow={content.leadCapture?.eyebrow || ""}
        title={content.leadCapture?.title || ""}
        description={content.leadCapture?.description || ""}
        formCopy={content.contactForm}
      />
    </main>
  );
}
