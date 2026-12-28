import type { Access } from 'payload'

export const inquiryCreateAccess: Access = ({ req }) => {
  if (req.user) return true

  const secret = process.env.INQUIRY_API_SECRET
  return Boolean(
    secret && req.headers.get('authorization') === `Bearer ${secret}`,
  )
}
