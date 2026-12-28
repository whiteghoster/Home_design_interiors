"use client";

import { useEffect, useState } from "react";

export type HeroImage = {
  src: string;
  alt: string;
  label: string;
};

export function useActiveHeroSet(imageSetCount: number) {
  const [activeSet, setActiveSet] = useState(0);

  useEffect(() => {
    if (imageSetCount < 2) return;

    const interval = window.setInterval(() => {
      setActiveSet((current) => (current + 1) % imageSetCount);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [imageSetCount]);

  return activeSet % Math.max(imageSetCount, 1);
}

export function useCrossfadeImage(image: HeroImage) {
  const [currentImage, setCurrentImage] = useState(image);
  const [incomingImage, setIncomingImage] = useState<HeroImage | null>(null);
  const [incomingLoaded, setIncomingLoaded] = useState(false);
  const [incomingVisible, setIncomingVisible] = useState(false);

  useEffect(() => {
    if (image.src === currentImage.src) return;
    setIncomingImage(image);
    setIncomingLoaded(false);
    setIncomingVisible(false);
  }, [image, currentImage.src]);

  useEffect(() => {
    if (!incomingImage || !incomingLoaded) return;

    setIncomingVisible(true);
    const timeout = window.setTimeout(() => {
      setCurrentImage(incomingImage);
      setIncomingImage(null);
      setIncomingLoaded(false);
      setIncomingVisible(false);
    }, 700);

    return () => window.clearTimeout(timeout);
  }, [incomingImage, incomingLoaded]);

  return {
    currentImage,
    incomingImage,
    incomingVisible,
    onIncomingLoad: () => setIncomingLoaded(true),
  };
}
