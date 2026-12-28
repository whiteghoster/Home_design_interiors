import { NextResponse } from 'next/server'
import { z } from 'zod'

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(32).optional().transform((value) => value || null),
  propertyType: z.enum(['Apartment', 'Independent home', 'Villa']),
  bedrooms: z.number().int().min(1).max(6),
  areaSqFt: z.number().int().min(500).max(4000),
  scope: z.enum(['Full home', 'Selected rooms', 'Kitchen & wardrobes']),
  finish: z.enum(['Essential', 'Balanced', 'Elevated']),
  message: z.string().trim().min(10).max(2000),
  consent: z.literal(true),
  website: z.string().max(200).optional(),
}).strict()

const payloadOrigin = (process.env.PAYLOAD_URL || 'http://localhost:3001').replace(/\/+$/, '')

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const forwardedHost = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  let originHost: string | null = null

  try {
    originHost = origin ? new URL(origin).host : null
  } catch {
    originHost = null
  }

  if (!forwardedHost || !originHost || originHost !== forwardedHost) {
    return NextResponse.json({ message: 'Unable to accept this request.' }, { status: 403 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: 'Please check the form and try again.' }, { status: 400 })
  }

  const parsed = inquirySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ message: 'Please check the required fields and try again.' }, { status: 400 })
  }

  if (parsed.data.website) {
    return NextResponse.json({ message: 'Thanks — your inquiry has been received.' }, { status: 201 })
  }

  const secret = process.env.INQUIRY_API_SECRET
  if (!secret) {
    return NextResponse.json(
      { message: 'Inquiry submissions are not configured.' },
      { status: 503 },
    )
  }

  try {
    const { website: _website, ...inquiry } = parsed.data
    const response = await fetch(`${payloadOrigin}/api/inquiries`, {
      method: 'POST',
      cache: 'no-store',
      headers: {
        accept: 'application/json',
        authorization: `Bearer ${secret}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify(inquiry),
    })

    if (!response.ok) {
      return NextResponse.json(
        { message: 'We could not send your inquiry just now. Please try again shortly.' },
        { status: 503 },
      )
    }

    return NextResponse.json({ message: 'Thanks — your inquiry has been received.' }, { status: 201 })
  } catch {
    return NextResponse.json(
      { message: 'We could not send your inquiry just now. Please try again shortly.' },
      { status: 503 },
    )
  }
}
