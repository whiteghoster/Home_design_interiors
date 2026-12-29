import { GridFSBucket, MongoClient, ObjectId } from 'mongodb'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import type { Adapter } from '@payloadcms/plugin-cloud-storage/types'

let clientPromise: Promise<MongoClient> | undefined

const getBucket = async () => {
  const uri = process.env.DATABASE_URL
  if (!uri) throw new Error('DATABASE_URL is required for MongoDB GridFS media storage')

  clientPromise ??= new MongoClient(uri).connect()
  const client = await clientPromise
  return new GridFSBucket(client.db(), { bucketName: 'payloadMedia' })
}

export const closeMongoGridFSConnection = async () => {
  if (!clientPromise) return
  const client = await clientPromise
  clientPromise = undefined
  await client.close()
}

const joinStoragePath = (prefix: string | undefined, filename: string) =>
  [prefix, filename]
    .filter(Boolean)
    .join('/')
    .replace(/^\/+|\/+$/g, '')

const mimeTypeFor = (filename: string) => {
  const extension = filename.toLowerCase().split('.').pop()
  if (extension === 'mp4') return 'video/mp4'
  if (extension === 'jpg' || extension === 'jpeg') return 'image/jpeg'
  if (extension === 'svg') return 'image/svg+xml'
  if (extension === 'png') return 'image/png'
  if (extension === 'gif') return 'image/gif'
  return 'image/webp'
}

export const mongoGridFSAdapter: Adapter = () => ({
  name: 'mongo-gridfs',

  handleUpload: async ({ file, storageFilePath }) => {
    const bucket = await getBucket()
    const upload = bucket.openUploadStream(storageFilePath, {
      metadata: { contentType: file.mimeType },
    })
    await pipeline(Readable.from([file.buffer]), upload)
  },

  handleDelete: async ({ storageFilePath }) => {
    const bucket = await getBucket()
    const files = await bucket.find({ filename: storageFilePath }).toArray()
    await Promise.all(files.map((file) => bucket.delete(file._id)))
  },

  staticHandler: async (_req, { params }) => {
    const bucket = await getBucket()
    const storageFilePath = joinStoragePath(params.prefix, params.filename)
    const file = await bucket
      .find({ filename: storageFilePath })
      .sort({ uploadDate: -1 })
      .limit(1)
      .next()

    if (!file) return new Response('Media file not found', { status: 404 })

    const stream = bucket.openDownloadStream(file._id as ObjectId)
    const body = Readable.toWeb(stream) as ReadableStream<Uint8Array>
    return new Response(body, {
      headers: {
        'Content-Length': String(file.length),
        'Content-Type': String(file.metadata?.contentType ?? mimeTypeFor(params.filename)),
        'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
      },
    })
  },
})
