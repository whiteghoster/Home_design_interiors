export const SITE = {
  name: 'Home Design Interiors',
  tagline: 'Thoughtful interiors, made personal.',
  market: {
    country: 'India',
    locale: 'en-IN',
    currency: 'INR',
  }, // TODO: Confirm the market, language, and currency assumptions before launch.
  siteDescription: 'Thoughtful home interiors shaped around the way you live, including complete home design, kitchens and custom storage.',
  phone: {
    display: '+91 87440 03112',
    whatsappHref: 'https://wa.me/918744003112',
  },
  // Configure this with the production origin to enable absolute canonicals,
  // the sitemap URL, and website structured data.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? null,
  social: {
    instagram: null, // TODO: Add only verified social profile URLs.
    pinterest: null,
    facebook: null,
  },
} as const
