type HeroImage = { src: string; alt: string; label: string };
type HeroImageSet = readonly [HeroImage, HeroImage, HeroImage];

export const featuredSpaces = [
  {
    title: "Living spaces",
    image: "/images/work/open-living.webp",
    alt: "A warm living room with a timber floor, layered lighting and a feature wall",
    className: "featured-space-large",
  },
  {
    title: "Kitchens",
    image: "/images/work/kitchen-white.webp",
    alt: "A bright kitchen with white cabinetry and a warm illuminated backsplash",
    className: "",
  },
  {
    title: "Bedrooms",
    image: "/images/work/bedroom-wardrobe.webp",
    alt: "A calm bedroom with fitted wardrobes and a softly upholstered headboard",
    className: "",
  },
  {
    title: "Bathrooms",
    image: "/images/work/bathroom-stone.webp",
    alt: "A stone bathroom with a glass shower and timber vanity",
    className: "",
  },
  {
    title: "Dining rooms",
    image: "/images/work/dining-detail.webp",
    alt: "A dining room with a stone table and built-in display cabinetry",
    className: "",
  },
  {
    title: "Home offices",
    image: "/images/work/office-glass.webp",
    alt: "A bright work space divided by a black-framed glass partition",
    className: "",
  },
];

export const deliverables = [
  {
    title: "Made-to-fit kitchens",
    image: "/images/work/kitchen-grey.webp",
    alt: "A fitted kitchen with pale cabinetry and a clean, practical layout",
  },
  {
    title: "Custom storage",
    image: "/images/work/bedroom-storage.webp",
    alt: "A bedroom with integrated wardrobe storage and a warm timber finish",
  },
  {
    title: "Feature details",
    image: "/images/work/media-wall.webp",
    alt: "An illuminated decorative wall panel set beside a fluted timber finish",
  },
  {
    title: "Lighting & finishes",
    image: "/images/work/entryway.webp",
    alt: "A softly lit hallway with warm wood flooring and a considered ceiling detail",
  },
  {
    title: "Finishing touches",
    image: "/images/work/bedroom-headboard.webp",
    alt: "A bedroom with a custom upholstered headboard and warm cove lighting",
  },
];

export const processSteps = [
  { number: "01", title: "Plan", detail: "Your home, your priorities." },
  { number: "02", title: "Design", detail: "Layouts, materials, details." },
  { number: "03", title: "Create", detail: "A clear plan, brought to life." },
];

export const heroImageSets: HeroImageSet[] = [
  [
    {
      src: "/images/work/hero-living.webp",
      alt: "A complete living room with sculpted ceiling lines, layered lighting and comfortable seating",
      label: "Living spaces",
    },
    {
      src: "/images/work/wardrobe-sunlight.webp",
      alt: "A sunlit room with a full wall of fitted wardrobes",
      label: "Custom storage",
    },
    {
      src: "/images/work/media-wall.webp",
      alt: "An illuminated decorative wall panel beside a fluted timber finish",
      label: "Finishing details",
    },
  ],
  [
    {
      src: "/images/work/kitchen-white.webp",
      alt: "A bright fitted kitchen with white cabinetry and an illuminated backsplash",
      label: "Made-to-fit kitchens",
    },
    {
      src: "/images/work/kitchen-grey.webp",
      alt: "A fitted kitchen with pale cabinetry and a practical corner layout",
      label: "Kitchen details",
    },
    {
      src: "/images/work/kitchen-corner.webp",
      alt: "A white fitted kitchen with clean cabinetry and a practical counter layout",
      label: "Everyday cooking",
    },
  ],
  [
    {
      src: "/images/work/bedroom-suite.webp",
      alt: "A finished bedroom with a custom wardrobe and layered lighting",
      label: "Bedroom retreats",
    },
    {
      src: "/images/work/bedroom-wardrobe.webp",
      alt: "Fitted wardrobes and a softly upholstered headboard in a calm bedroom",
      label: "Fitted wardrobes",
    },
    {
      src: "/images/work/bedroom-headboard.webp",
      alt: "A custom upholstered headboard under warm cove lighting",
      label: "Finishing details",
    },
  ],
  [
    {
      src: "/images/work/bathroom-stone.webp",
      alt: "A stone bathroom with a glass shower and timber vanity",
      label: "Bathroom design",
    },
    {
      src: "/images/work/bathroom-wood.webp",
      alt: "A compact bathroom with a timber vanity and stone finishes",
      label: "Timber finishes",
    },
    {
      src: "/images/work/living-room-window.webp",
      alt: "A complete living room with generous seating and warm ceiling lighting",
      label: "Relaxed living",
    },
  ],
  [
    {
      src: "/images/work/open-living.webp",
      alt: "A living room with timber flooring, warm lighting and a decorative wall",
      label: "Open living",
    },
    {
      src: "/images/work/dining-detail.webp",
      alt: "A dining table in front of a warm decorative wall and display area",
      label: "Dining spaces",
    },
    {
      src: "/images/work/office-glass.webp",
      alt: "A bright work space divided by a black-framed glass partition",
      label: "Home offices",
    },
  ],
];
