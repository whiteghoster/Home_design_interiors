import type { GlobalConfig } from 'payload'

import { authenticated } from '../access/authenticated'

const uploadedImage = (name: string, label: string, required = true) => ({
  name,
  label,
  type: 'upload' as const,
  relationTo: 'media' as const,
  required,
})

const textField = (name: string, label: string, required = true) => ({
  name,
  label,
  type: 'text' as const,
  required,
})

export const Website: GlobalConfig = {
  slug: 'website',
  label: 'Website content',
  access: {
    read: () => true,
    update: authenticated,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand & SEO',
          fields: [
            textField('name', 'Site name'),
            textField('tagline', 'Tagline', false),
            {
              name: 'description',
              label: 'Default site description',
              type: 'textarea' as const,
            },
            textField('siteUrl', 'Public website URL', false),
            uploadedImage('brandIcon', 'Brand icon and browser favicon', false),
            {
              type: 'row' as const,
              fields: [
                textField('country', 'Country', false),
                textField('locale', 'Locale', false),
                textField('currency', 'Currency', false),
              ],
            },
            uploadedImage('defaultSocialImage', 'Default social sharing image', false),
            {
              name: 'socialLinks',
              label: 'Social profiles',
              type: 'array' as const,
              fields: [textField('label', 'Label'), textField('url', 'URL')],
            },
            {
              name: 'homeSEO',
              label: 'Homepage SEO',
              type: 'group' as const,
              fields: [
                textField('title', 'Title'),
                { name: 'description', label: 'Description', type: 'textarea' as const },
                uploadedImage('image', 'Social image', false),
              ],
            },
            {
              name: 'workSEO',
              label: 'Work page SEO',
              type: 'group' as const,
              fields: [
                textField('title', 'Title'),
                { name: 'description', label: 'Description', type: 'textarea' as const },
                uploadedImage('image', 'Social image', false),
              ],
            },
            {
              name: 'guidesSEO',
              label: 'Guides page SEO',
              type: 'group' as const,
              fields: [
                textField('title', 'Title'),
                { name: 'description', label: 'Description', type: 'textarea' as const },
                uploadedImage('image', 'Social image', false),
              ],
            },
          ],
        },
        {
          label: 'Header & footer',
          fields: [
            {
              name: 'headerLinks',
              label: 'Header navigation',
              type: 'array' as const,
              maxRows: 6,
              fields: [textField('label', 'Label'), textField('href', 'URL')],
            },
            textField('headerCtaLabel', 'Header button label'),
            textField('headerCtaHref', 'Header button URL'),
            {
              name: 'footerTagline',
              label: 'Footer brand line',
              type: 'textarea' as const,
            },
            {
              name: 'footerColumns',
              label: 'Footer navigation columns',
              type: 'array' as const,
              fields: [
                textField('title', 'Column heading'),
                {
                  name: 'links',
                  type: 'array' as const,
                  fields: [textField('label', 'Label'), textField('href', 'URL')],
                },
              ],
            },
            {
              name: 'footerBottomLine',
              label: 'Footer closing line',
              type: 'text' as const,
            },
            textField('phone', 'Phone number', false),
            textField('whatsappUrl', 'WhatsApp URL', false),
            uploadedImage('whatsappIcon', 'WhatsApp button image', false),
            {
              name: 'leadCapture',
              label: 'Callback prompt',
              type: 'group' as const,
              fields: [
                textField('eyebrow', 'Eyebrow'),
                textField('title', 'Heading'),
                { name: 'description', label: 'Description', type: 'textarea' as const },
              ],
            },
            {
              name: 'contactForm',
              label: 'Contact form',
              type: 'group' as const,
              fields: [
                textField('nameLabel', 'Name field label'),
                textField('phoneLabel', 'Phone field label'),
                textField('phonePlaceholder', 'Phone placeholder'),
                textField('stateLabel', 'State field label'),
                textField('stateOptionalLabel', 'Optional label'),
                textField('statePlaceholder', 'State placeholder'),
                {
                  name: 'stateOptions',
                  label: 'State options',
                  type: 'array' as const,
                  fields: [textField('label', 'State')],
                },
                { name: 'consentText', label: 'Consent note', type: 'textarea' as const },
                textField('submitLabel', 'Submit button label'),
                textField('sendingLabel', 'Sending button label'),
                textField('successMessage', 'Successful submission message'),
                {
                  name: 'invalidPhoneMessage',
                  label: 'Invalid phone message',
                  type: 'textarea' as const,
                },
                { name: 'errorMessage', label: 'Send failure message', type: 'textarea' as const },
              ],
            },
          ],
        },
        {
          label: 'Homepage',
          fields: [
            {
              name: 'home',
              type: 'group' as const,
              fields: [
                textField('heroTitle', 'Hero heading'),
                textField('heroEmphasis', 'Hero emphasized line'),
                { name: 'heroDescription', label: 'Hero description', type: 'textarea' as const },
                textField('heroPrimaryLabel', 'Primary button label'),
                textField('heroPrimaryHref', 'Primary button URL'),
                textField('heroSecondaryLabel', 'Secondary button label'),
                textField('heroSecondaryHref', 'Secondary button URL'),
                textField('heroServicesLabel', 'Service list accessible label'),
                textField('heroGalleryLabel', 'Hero gallery accessible label'),
                {
                  name: 'heroServices',
                  label: 'Hero service labels',
                  type: 'array' as const,
                  fields: [textField('label', 'Label')],
                },
                {
                  name: 'heroSlides',
                  label: 'Hero image rotations',
                  type: 'array' as const,
                  fields: [
                    textField('label', 'Slide label'),
                    {
                      name: 'images',
                      label: 'Images in this rotation',
                      type: 'array' as const,
                      minRows: 3,
                      maxRows: 3,
                      fields: [
                        uploadedImage('image', 'Image'),
                        textField('alt', 'Alt text'),
                        textField('label', 'Caption'),
                      ],
                    },
                  ],
                },
                textField('featuredTitle', 'Featured projects heading'),
                textField('featuredLinkLabel', 'Featured projects link label'),
                {
                  name: 'featuredSpaces',
                  label: 'Featured spaces',
                  type: 'array' as const,
                  fields: [
                    textField('title', 'Title'),
                    uploadedImage('image', 'Image'),
                    textField('alt', 'Alt text'),
                    {
                      name: 'large',
                      label: 'Large card',
                      type: 'checkbox' as const,
                      defaultValue: false,
                    },
                  ],
                },
                textField('deliverablesTitle', 'Services heading'),
                textField('deliverablesEmphasis', 'Services heading emphasis', false),
                textField('deliverablesLinkLabel', 'Services link label'),
                {
                  name: 'deliverables',
                  label: 'Services and deliverables',
                  type: 'array' as const,
                  fields: [
                    textField('title', 'Title'),
                    uploadedImage('image', 'Image'),
                    textField('alt', 'Alt text'),
                  ],
                },
                textField('storyTitle', 'Detail story heading'),
                textField('storyEmphasis', 'Detail story emphasized text'),
                {
                  name: 'storyDescription',
                  label: 'Detail story description',
                  type: 'textarea' as const,
                },
                textField('storyLinkLabel', 'Detail story link label'),
                {
                  name: 'storyImages',
                  label: 'Detail story images',
                  type: 'array' as const,
                  minRows: 3,
                  maxRows: 3,
                  fields: [uploadedImage('image', 'Image'), textField('alt', 'Alt text')],
                },
                textField('processTitle', 'Process heading'),
                textField('processEmphasis', 'Process heading emphasis'),
                {
                  name: 'processSteps',
                  label: 'Process steps',
                  type: 'array' as const,
                  fields: [
                    textField('number', 'Number'),
                    textField('title', 'Title'),
                    { name: 'detail', label: 'Description', type: 'textarea' as const },
                  ],
                },
                textField('processLinkLabel', 'Process button label'),
                uploadedImage('processVideo', 'Process video'),
                uploadedImage('processVideoPoster', 'Video poster image'),
                textField('processVideoLabel', 'Video caption'),
                textField('processVideoLinkLabel', 'Video link label'),
                textField('contactTitle', 'Contact heading'),
                textField('contactEmphasis', 'Contact heading emphasis'),
                {
                  name: 'contactDescription',
                  label: 'Contact description',
                  type: 'textarea' as const,
                },
              ],
            },
          ],
        },
        {
          label: 'Work page',
          fields: [
            {
              name: 'work',
              type: 'group' as const,
              fields: [
                textField('title', 'Page heading'),
                textField('emphasis', 'Emphasized heading'),
                { name: 'description', label: 'Description', type: 'textarea' as const },
                textField('galleryLabel', 'Gallery accessible label'),
                {
                  name: 'categories',
                  label: 'Portfolio section order',
                  type: 'array' as const,
                  fields: [textField('title', 'Section title')],
                },
                textField('ctaTitle', 'Call to action heading'),
                textField('ctaEmphasis', 'Call to action emphasized text'),
                textField('ctaLabel', 'Call to action button label'),
              ],
            },
          ],
        },
        {
          label: 'Guides page',
          fields: [
            textField('guidesHeading', 'Heading'),
            textField('guidesEmphasis', 'Emphasized heading'),
            { name: 'guidesDescription', label: 'Description', type: 'textarea' as const },
            textField('guidesReadMoreLabel', 'Guide link label'),
            textField('guidesBackLabel', 'Back to guides link label'),
          ],
        },
      ],
    },
  ],
}
