import 'dotenv/config'

import { createReadStream } from 'node:fs'
import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { pipeline } from 'node:stream/promises'
import { GridFSBucket, MongoClient } from 'mongodb'

const uri = process.env.DATABASE_URL
if (!uri) throw new Error('DATABASE_URL is required')

const mediaDirectory = path.resolve(process.cwd(), 'public/media')
const files = await readdir(mediaDirectory)
const client = new MongoClient(uri)
const mimeTypeFor = (filename: string) => {
  const extension = path.extname(filename).toLowerCase()
  if (extension === '.mp4') return 'video/mp4'
  if (extension === '.jpg' || extension === '.jpeg') return 'image/jpeg'
  if (extension === '.svg') return 'image/svg+xml'
  if (extension === '.png') return 'image/png'
  if (extension === '.gif') return 'image/gif'
  return 'image/webp'
}

try {
  await client.connect()
  const bucket = new GridFSBucket(client.db(), { bucketName: 'payloadMedia' })
  let migrated = 0
  let skipped = 0

  for (const filename of files) {
    const filePath = path.join(mediaDirectory, filename)
    if (!(await stat(filePath)).isFile()) continue

    const existing = await bucket.find({ filename }).limit(1).next()
    if (existing) {
      skipped += 1
      continue
    }

    const upload = bucket.openUploadStream(filename, {
      metadata: {
        contentType: mimeTypeFor(filename),
        source: 'cms-public-media-migration',
      },
    })
    await pipeline(createReadStream(filePath), upload)
    migrated += 1

    if (migrated % 25 === 0) {
      console.info(`Migrated ${migrated} media files to MongoDB GridFS`)
    }
  }

  console.info(`GridFS migration complete: ${migrated} uploaded, ${skipped} already present`)
} finally {
  await client.close()
}
