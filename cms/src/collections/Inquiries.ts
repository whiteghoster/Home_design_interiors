import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { inquiryCreateAccess } from '@/access/inquiryCreate'

export const Inquiries: CollectionConfig<'inquiries'> = {
  slug: 'inquiries',
  access: {
    create: inquiryCreateAccess,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'phone', 'propertyType', 'createdAt'],
    description: 'Project inquiries submitted from the public website.',
  },
  defaultSort: '-createdAt',
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', maxLength: 32 },
    {
      name: 'propertyType',
      type: 'select',
      required: true,
      options: [
        { label: 'Apartment', value: 'Apartment' },
        { label: 'Independent home', value: 'Independent home' },
        { label: 'Villa', value: 'Villa' },
      ],
    },
    { name: 'bedrooms', type: 'number', required: true, min: 1, max: 6 },
    { name: 'areaSqFt', type: 'number', required: true, min: 500, max: 4000 },
    {
      name: 'scope',
      type: 'select',
      required: true,
      options: [
        { label: 'Full home', value: 'Full home' },
        { label: 'Selected rooms', value: 'Selected rooms' },
        { label: 'Kitchen & wardrobes', value: 'Kitchen & wardrobes' },
      ],
    },
    {
      name: 'finish',
      type: 'select',
      required: true,
      options: [
        { label: 'Essential', value: 'Essential' },
        { label: 'Balanced', value: 'Balanced' },
        { label: 'Elevated', value: 'Elevated' },
      ],
    },
    { name: 'message', type: 'textarea', required: true, maxLength: 2000 },
    { name: 'consent', type: 'checkbox', required: true },
  ],
}
