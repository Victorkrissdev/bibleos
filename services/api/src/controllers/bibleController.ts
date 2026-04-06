import { Request, Response, NextFunction } from 'express'
import { prisma } from '../db/prisma'
import { getAllBooks } from '@bibleos/bible-engine'

export async function listTranslations(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const translations = await prisma.translation.findMany({ orderBy: { code: 'asc' } })
    res.json({ translations })
  } catch (err) { next(err) }
}

export async function listBooks(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const books = getAllBooks().map((b: any) => ({
      name: b.name,
      testament: b.testament,
      chapters: b.chapters,
      order: b.order,
    }))
    res.json({ books })
  } catch (err) { next(err) }
}

export async function getChapter(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { translation, book, chapter } = req.params

    const tr = await prisma.translation.findUnique({ where: { code: translation.toLowerCase() } })
    if (!tr) { res.status(404).json({ message: 'Translation not found' }); return }

    const verses = await prisma.bibleVerse.findMany({
      where: {
        translationId: tr.id,
        book: { equals: book, mode: 'insensitive' },
        chapter: parseInt(chapter, 10),
      },
      include: {
        words: {
          include: { strongs: true },
          orderBy: { wordPosition: 'asc' },
        },
      },
      orderBy: { verse: 'asc' },
    })

    res.json({ verses })
  } catch (err) { next(err) }
}

export async function getVerse(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const verse = await prisma.bibleVerse.findUnique({
      where: { id: req.params.id },
      include: {
        words: {
          include: { strongs: true },
          orderBy: { wordPosition: 'asc' },
        },
      },
    })
    if (!verse) { res.status(404).json({ message: 'Verse not found' }); return }
    res.json(verse)
  } catch (err) { next(err) }
}
