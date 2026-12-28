'use client'

import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'

type HeroImage = {
  src: string
  alt: string
  label: string
}

type HeroImageSet = readonly [HeroImage, HeroImage, HeroImage]

function HeroCarouselPhoto({
  image,
  sizes,
  priority = false,
}: {
  image: HeroImage
  sizes: string
  priority?: boolean
}) {
  const [currentImage, setCurrentImage] = useState(image)
  const [incomingImage, setIncomingImage] = useState<HeroImage | null>(null)
  const [incomingLoaded, setIncomingLoaded] = useState(false)
  const [incomingVisible, setIncomingVisible] = useState(false)

  useEffect(() => {
    if (image.src === currentImage.src) return
    setIncomingImage(image)
    setIncomingLoaded(false)
    setIncomingVisible(false)
  }, [image, currentImage.src])

  useEffect(() => {
    if (!incomingImage || !incomingLoaded) return

    setIncomingVisible(true)
    const timeout = window.setTimeout(() => {
      setCurrentImage(incomingImage)
      setIncomingImage(null)
      setIncomingLoaded(false)
      setIncomingVisible(false)
    }, 700)

    return () => window.clearTimeout(timeout)
  }, [incomingImage, incomingLoaded])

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
          className={`hero-carousel-image hero-carousel-image-incoming${incomingVisible ? ' is-visible' : ''}`}
          src={incomingImage.src}
          alt=""
          aria-hidden="true"
          fill
          priority={priority}
          sizes={sizes}
          onLoad={() => setIncomingLoaded(true)}
        />
      )}
    </>
  )
}

const heroImageSets: HeroImageSet[] = [
  [
    {
      src: '/images/work/hero-living.webp',
      alt: 'A complete living room with sculpted ceiling lines, layered lighting and comfortable seating',
      label: 'Living spaces',
    },
    {
      src: '/images/work/wardrobe-sunlight.webp',
      alt: 'A sunlit room with a full wall of fitted wardrobes',
      label: 'Custom storage',
    },
    {
      src: '/images/work/media-wall.webp',
      alt: 'An illuminated decorative wall panel beside a fluted timber finish',
      label: 'Finishing details',
    },
  ],
  [
    {
      src: '/images/work/kitchen-white.webp',
      alt: 'A bright fitted kitchen with white cabinetry and an illuminated backsplash',
      label: 'Made-to-fit kitchens',
    },
    {
      src: '/images/work/kitchen-grey.webp',
      alt: 'A fitted kitchen with pale cabinetry and a practical corner layout',
      label: 'Kitchen details',
    },
    {
      src: '/images/work/kitchen-corner.webp',
      alt: 'A white fitted kitchen with clean cabinetry and a practical counter layout',
      label: 'Everyday cooking',
    },
  ],
  [
    {
      src: '/images/work/bedroom-suite.webp',
      alt: 'A finished bedroom with a custom wardrobe and layered lighting',
      label: 'Bedroom retreats',
    },
    {
      src: '/images/work/bedroom-wardrobe.webp',
      alt: 'Fitted wardrobes and a softly upholstered headboard in a calm bedroom',
      label: 'Fitted wardrobes',
    },
    {
      src: '/images/work/bedroom-headboard.webp',
      alt: 'A custom upholstered headboard under warm cove lighting',
      label: 'Finishing details',
    },
  ],
  [
    {
      src: '/images/work/bathroom-stone.webp',
      alt: 'A stone bathroom with a glass shower and timber vanity',
      label: 'Bathroom design',
    },
    {
      src: '/images/work/bathroom-wood.webp',
      alt: 'A compact bathroom with a timber vanity and stone finishes',
      label: 'Timber finishes',
    },
    {
      src: '/images/work/living-room-window.webp',
      alt: 'A complete living room with generous seating and warm ceiling lighting',
      label: 'Relaxed living',
    },
  ],
  [
    {
      src: '/images/work/open-living.webp',
      alt: 'A living room with timber flooring, warm lighting and a decorative wall',
      label: 'Open living',
    },
    {
      src: '/images/work/dining-detail.webp',
      alt: 'A dining table in front of a warm decorative wall and display area',
      label: 'Dining spaces',
    },
    {
      src: '/images/work/office-glass.webp',
      alt: 'A bright work space divided by a black-framed glass partition',
      label: 'Home offices',
    },
  ],
]

export function HeroPanorama() {
  const [activeSet, setActiveSet] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return

    const interval = window.setInterval(() => {
      setActiveSet((current) => (current + 1) % heroImageSets.length)
    }, 3000)

    return () => window.clearInterval(interval)
  }, [isPlaying])

  const [mainImage, leftImage, rightImage] = heroImageSets[activeSet]

  return (
    <div className="hero-panorama" role="group" aria-label="Selected interior design work" aria-live="off">
      <figure className="hero-photo hero-photo-main">
        <HeroCarouselPhoto image={mainImage} priority sizes="(max-width: 760px) 100vw, 48vw" />
        <button
          className="hero-carousel-toggle"
          type="button"
          aria-label={isPlaying ? 'Pause image rotation' : 'Resume image rotation'}
          onClick={() => setIsPlaying((playing) => !playing)}
        >
          {isPlaying ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
        </button>
        <figcaption><span>01</span>{' '}{mainImage.label}</figcaption>
      </figure>
      <figure className="hero-photo hero-photo-left">
        <HeroCarouselPhoto image={leftImage} sizes="(max-width: 760px) 50vw, 22vw" />
        <figcaption><span>02</span>{' '}{leftImage.label}</figcaption>
      </figure>
      <figure className="hero-photo hero-photo-right">
        <HeroCarouselPhoto image={rightImage} sizes="(max-width: 760px) 50vw, 22vw" />
        <figcaption><span>03</span>{' '}{rightImage.label}</figcaption>
      </figure>
    </div>
  )
}
