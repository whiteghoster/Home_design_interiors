import 'dotenv/config'

import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPayload } from 'payload'

import config from '../payload.config'
import { closeMongoGridFSConnection } from '../storage/mongoGridFS'
import { projects, sectionOrder } from '../../../web/lib/portfolio-seed'
import {
  deliverables,
  featuredSpaces,
  heroImageSets,
  processSteps,
} from '../../../web/lib/homepage-data'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const workspaceRoot = path.resolve(dirname, '../../..')
const webPublic = path.join(workspaceRoot, 'web/public')
const indianStates = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const mimeTypeFor = (assetPath: string) => {
  const extension = path.extname(assetPath).toLowerCase()
  if (extension === '.mp4') return 'video/mp4'
  if (extension === '.jpg' || extension === '.jpeg') return 'image/jpeg'
  if (extension === '.svg') return 'image/svg+xml'
  if (extension === '.png') return 'image/png'
  return 'image/webp'
}

const payload = await getPayload({ config })
const mediaIds = new Map<string, Promise<string>>()

function mediaId(assetPath: string, alt: string): Promise<string> {
  const cachedId = mediaIds.get(assetPath)
  if (cachedId) return cachedId

  const result = createOrFindMediaId(assetPath, alt)
  mediaIds.set(assetPath, result)
  return result
}

async function createOrFindMediaId(assetPath: string, alt: string): Promise<string> {
  const filePath = path.join(webPublic, assetPath.replace(/^\/+/, ''))
  const filename = path.relative(webPublic, filePath).replace(/[\\/]+/g, '-')
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    depth: 0,
    limit: 1,
  })

  let id = existing.docs[0]?.id
  if (!id) {
    const data = await readFile(filePath)
    const created = await payload.create({
      collection: 'media',
      data: { alt },
      file: {
        name: filename,
        data,
        mimetype: mimeTypeFor(filePath),
        size: data.byteLength,
      },
    })
    id = created.id
  }

  return id
}

const heroSlides = await Promise.all(
  heroImageSets.map(async (set) => ({
    label: set[0].label,
    images: await Promise.all(
      set.map(async (item) => ({
        image: await mediaId(item.src, item.alt),
        alt: item.alt,
        label: item.label,
      })),
    ),
  })),
)

const homepage = {
  heroTitle: 'Designed for living.',
  heroEmphasis: 'Made for you.',
  heroDescription:
    'Designed interiors, storage and kitchens made to fit your space, style and everyday life.',
  heroPrimaryLabel: 'Plan your home',
  heroPrimaryHref: '/#contact',
  heroSecondaryLabel: 'See our work',
  heroSecondaryHref: '#work',
  heroServicesLabel: 'Our services',
  heroGalleryLabel: 'Selected interior design work',
  heroServices: ['Full-home interiors', 'Kitchens', 'Bedrooms', 'Custom storage'].map((label) => ({
    label,
  })),
  heroSlides,
  featuredTitle: 'A few projects',
  featuredLinkLabel: 'View all projects',
  featuredSpaces: await Promise.all(
    featuredSpaces.map(async (item) => ({
      title: item.title,
      image: await mediaId(item.image, item.alt),
      alt: item.alt,
      large: Boolean(item.className),
    })),
  ),
  deliverablesTitle: 'The details that make it',
  deliverablesEmphasis: 'yours.',
  deliverablesLinkLabel: 'Tell us what you need',
  deliverables: await Promise.all(
    deliverables.map(async (item) => ({
      title: item.title,
      image: await mediaId(item.image, item.alt),
      alt: item.alt,
    })),
  ),
  storyTitle: 'The little things bring it',
  storyEmphasis: 'all together.',
  storyDescription: 'Lighting, storage and materials that feel right at home.',
  storyLinkLabel: 'Explore more of our work',
  storyImages: await Promise.all(
    [
      {
        path: '/images/work/hallway-storage.webp',
        alt: 'A hallway with built-in storage, warm lighting and a timber finish',
      },
      {
        path: '/images/work/wardrobe-sunlight.webp',
        alt: 'A sunlit bedroom with full-height fitted wardrobes',
      },
      {
        path: '/images/work/dining-detail.webp',
        alt: 'A dining area with a stone tabletop and a warm decorative wall',
      },
    ].map(async ({ path: assetPath, alt }) => ({
      image: await mediaId(assetPath, alt),
      alt,
    })),
  ),
  processTitle: 'From first plan to',
  processEmphasis: 'final finish.',
  processSteps: processSteps.map((step) => ({ ...step })),
  processLinkLabel: 'Let’s talk about your home',
  processVideo: await mediaId(
    '/images/work/videos/room-walkthrough.mp4',
    'A walkthrough of a completed bedroom',
  ),
  processVideoPoster: await mediaId(
    '/images/work/bedroom-suite.webp',
    'A finished bedroom with a custom wardrobe and layered lighting',
  ),
  processVideoLabel: 'Room walkthrough',
  processVideoLinkLabel: 'More project videos',
  contactTitle: 'Let’s make it',
  contactEmphasis: 'feel right.',
  contactDescription: 'Tell us what you’re imagining. We’ll take it from there.',
}

const currentWebsite = await payload.findGlobal({
  slug: 'website',
  depth: 0,
})

if (!currentWebsite.home?.heroSlides?.length) {
  await payload.updateGlobal({
    slug: 'website',
    data: {
      name: 'Home Design Interiors',
      tagline: 'Thoughtful interiors, made personal.',
      description:
        'Thoughtful home interiors shaped around the way you live, including complete home design, kitchens and custom storage.',
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_WEB_URL || '',
      brandIcon: await mediaId('/icon.svg', 'Home Design Interiors brand icon'),
      country: 'India',
      locale: 'en-IN',
      currency: 'INR',
      defaultSocialImage: await mediaId(
        '/images/work/hero-living.webp',
        'A thoughtfully designed living room by Home Design Interiors',
      ),
      socialLinks: [],
      homeSEO: {
        title: 'Home Interiors, Kitchens & Custom Storage',
        description:
          'Home Design Interiors creates thoughtful home interiors, fitted kitchens and custom storage shaped around the way you live. Explore our projects and plan your home.',
        image: await mediaId(
          '/images/work/hero-living.webp',
          'A warm, thoughtfully designed living room by Home Design Interiors',
        ),
      },
      workSEO: {
        title: 'Home Interior Design Projects',
        description:
          'Explore completed interiors, kitchens, bedrooms, bathrooms and the details that bring a home together.',
        image: await mediaId(
          '/images/work/hero-living.webp',
          'A finished living room from the Home Design Interiors project gallery',
        ),
      },
      guidesSEO: {
        title: 'Home Interior Design Guides',
        description:
          'Practical ideas for planning comfortable home interiors, kitchens, storage and thoughtful everyday spaces.',
        image: await mediaId(
          '/images/studio/living-room.jpg',
          'Home interior design ideas and guides from Home Design Interiors',
        ),
      },
      guidesHeading: 'Thoughts on creating',
      guidesEmphasis: 'everyday spaces.',
      guidesDescription:
        'Ideas for planning a home that feels considered, comfortable and completely your own.',
      guidesReadMoreLabel: 'Read the guide',
      guidesBackLabel: 'All guides',
      headerLinks: [
        { label: 'What we do', href: '/#services' },
        { label: 'Our work', href: '/work' },
        { label: 'How it works', href: '/#process' },
        { label: 'Contact', href: '/#contact' },
      ],
      headerCtaLabel: 'Start a project',
      headerCtaHref: '/#contact',
      footerTagline: 'Thoughtful interiors shaped around the way you live.',
      footerColumns: [
        {
          title: 'Explore',
          links: [
            { label: 'What we do', href: '/#services' },
            { label: 'Our work', href: '/work' },
            { label: 'How it works', href: '/#process' },
          ],
        },
        {
          title: 'Get in touch',
          links: [
            { label: 'Start a project', href: '/#contact' },
            { label: 'Design notes', href: '/guides' },
          ],
        },
      ],
      footerBottomLine: 'Designed for everyday living.',
      phone: '+91 87440 03112',
      whatsappUrl: 'https://wa.me/918744003112',
      whatsappIcon: await mediaId('/whatsapp.png', 'WhatsApp contact icon'),
      leadCapture: {
        eyebrow: 'HOME DESIGN INTERIORS',
        title: 'Request a callback.',
        description: 'Share your name and number. State is optional.',
      },
      contactForm: {
        nameLabel: 'Full name',
        phoneLabel: 'Phone number',
        phonePlaceholder: '+91 98765 43210',
        stateLabel: 'State',
        stateOptionalLabel: 'OPTIONAL',
        statePlaceholder: 'Select a state',
        stateOptions: indianStates.map((label) => ({ label })),
        consentText: 'By submitting, you agree we may contact you about your project.',
        submitLabel: 'Submit',
        sendingLabel: 'Sending',
        successMessage: 'Thanks — your inquiry has been received.',
        invalidPhoneMessage: 'Please enter a valid phone number.',
        errorMessage: 'We could not send your inquiry just now. Please try again shortly.',
      },
      home: homepage,
      work: {
        title: 'Homes, from room',
        emphasis: 'to room.',
        description:
          'Completed home interiors, kitchens, bedrooms, bathrooms and custom storage, created around everyday life.',
        galleryLabel: 'Interior design project gallery',
        categories: sectionOrder.map((title) => ({ title })),
        ctaTitle: 'Let’s make it',
        ctaEmphasis: 'feel right.',
        ctaLabel: 'Tell us what you have in mind',
      },
    },
  })
}

for (const [index, project] of projects.entries()) {
  const slug = slugify('project-' + project.image)
  const existing = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
  })
  const data = {
    title: 'Project ' + String(index + 1).padStart(2, '0'),
    slug,
    category: project.section,
    image: await mediaId('/images/work/gallery/' + project.image, project.alt),
    alt: project.alt,
    shape: project.shape,
    sortOrder: index + 1,
    publishedAt: new Date().toISOString(),
    _status: 'published' as const,
  }

  if (!existing.docs[0]) {
    await payload.create({
      collection: 'projects',
      data,
    })
  }
}

payload.logger.info('Imported website content and ' + projects.length + ' portfolio projects.')
await closeMongoGridFSConnection()
await payload.destroy()
