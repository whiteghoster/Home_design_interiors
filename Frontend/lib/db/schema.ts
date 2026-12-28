import { boolean, integer, pgTable, smallint, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const contactInquiries = pgTable('contact_inquiries', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  propertyType: text('property_type').notNull(),
  bedrooms: smallint('bedrooms').notNull(),
  areaSqFt: integer('area_sq_ft').notNull(),
  scope: text('scope').notNull(),
  finish: text('finish').notNull(),
  message: text('message').notNull(),
  consent: boolean('consent').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})
