"use client";

import Image from "next/image";
import {
  useActiveHeroSet,
  useCrossfadeImage,
  type HeroImage,
} from "@/hooks/use-hero-panorama";

function HeroCarouselPhoto({
  image,
  sizes,
  priority = false,
}: {
  image: HeroImage;
  sizes: string;
  priority?: boolean;
}) {
  const { currentImage, incomingImage, incomingVisible, onIncomingLoad } =
    useCrossfadeImage(image);

  return (
    <>
      <Image
        className="hero-carousel-image"
        src={currentImage.src}
        alt={currentImage.alt}
        fill
        priority={priority}
        sizes={sizes}
      />
      {incomingImage && (
        <Image
          className={`hero-carousel-image hero-carousel-image-incoming${incomingVisible ? " is-visible" : ""}`}
          src={incomingImage.src}
          alt=""
          aria-hidden="true"
          fill
          priority={priority}
          sizes={sizes}
          onLoad={onIncomingLoad}
        />
      )}
    </>
  );
}

export function HeroPanorama({
  imageSets,
  label,
}: {
  imageSets: HeroImage[][];
  label: string;
}) {
  const activeSet = useActiveHeroSet(imageSets.length);
  if (!imageSets.length) return null;

  const [mainImage, leftImage, rightImage] = imageSets[activeSet];

  return (
    <div
      className="hero-panorama"
      role="group"
      aria-label={label}
      aria-live="off"
    >
      <figure className="hero-photo hero-photo-main">
        {mainImage && (
          <HeroCarouselPhoto
            image={mainImage}
            priority
            sizes="(max-width: 760px) 100vw, 48vw"
          />
        )}
        <figcaption>
          <span>01</span> {mainImage?.label}
        </figcaption>
      </figure>
      <figure className="hero-photo hero-photo-left">
        {leftImage && (
          <HeroCarouselPhoto
            image={leftImage}
            sizes="(max-width: 760px) 50vw, 22vw"
          />
        )}
        <figcaption>
          <span>02</span> {leftImage?.label}
        </figcaption>
      </figure>
      <figure className="hero-photo hero-photo-right">
        {rightImage && (
          <HeroCarouselPhoto
            image={rightImage}
            sizes="(max-width: 760px) 50vw, 22vw"
          />
        )}
        <figcaption>
          <span>03</span> {rightImage?.label}
        </figcaption>
      </figure>
    </div>
  );
}
