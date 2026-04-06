import { Request, Response, NextFunction } from 'express'
import { prisma } from '../db/prisma'
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

const s3 = new S3Client({ region: process.env.AWS_REGION ?? 'us-east-1' })
const BUCKET = process.env.AWS_S3_BUCKET ?? 'bibleos-audio'

export async function listTracks(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { type } = req.query
    const tracks = await prisma.audioTrack.findMany({
      where: type ? { type: type as 'BIBLE' | 'SERMON' | 'DEVOTIONAL' } : undefined,
      orderBy: { createdAt: 'desc' },
      take: 50,
    })
    res.json({ tracks })
  } catch (err) { next(err) }
}

export async function getTrack(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const track = await prisma.audioTrack.findUnique({ where: { id: req.params.id } })
    if (!track) { res.status(404).json({ message: 'Track not found' }); return }
    res.json(track)
  } catch (err) { next(err) }
}

export async function getStreamUrl(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const track = await prisma.audioTrack.findUnique({ where: { id: req.params.id } })
    if (!track) { res.status(404).json({ message: 'Track not found' }); return }

    // Extract key from S3 URL
    const key = track.s3Url.split('/').slice(3).join('/')
    const command = new GetObjectCommand({ Bucket: BUCKET, Key: key })
    const url = await getSignedUrl(s3, command, { expiresIn: 3600 })

    res.json({ url, expiresIn: 3600 })
  } catch (err) { next(err) }
}

export async function uploadTrack(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { title, type, book, chapter, durationSecs } = req.body

    if (!title || !type) {
      res.status(400).json({ message: 'title and type are required' })
      return
    }

    const key = `audio/${type.toLowerCase()}/${Date.now()}-${title.replace(/\s+/g, '-')}.mp3`
    const uploadCommand = new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      ContentType: 'audio/mpeg',
    })
    const uploadUrl = await getSignedUrl(s3, uploadCommand, { expiresIn: 900 })

    const track = await prisma.audioTrack.create({
      data: {
        title,
        type,
        book,
        chapter: chapter ? parseInt(chapter, 10) : undefined,
        s3Url: `https://${BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`,
        durationSecs: durationSecs ? parseInt(durationSecs, 10) : undefined,
      },
    })

    res.status(201).json({ track, uploadUrl })
  } catch (err) { next(err) }
}
