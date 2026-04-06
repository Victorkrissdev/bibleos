import { Request, Response, NextFunction } from 'express'
import { prisma } from '../db/prisma'

export async function getWord(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { strongs } = req.query
    if (!strongs || typeof strongs !== 'string') {
      res.status(400).json({ message: 'strongs query param required' })
      return
    }

    const entry = await prisma.strongsLexicon.findUnique({
      where: { strongsNumber: strongs.toUpperCase() },
    })
    if (!entry) { res.status(404).json({ message: 'Entry not found' }); return }
    res.json(entry)
  } catch (err) { next(err) }
}

export async function searchLexicon(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { q, lang } = req.query
    if (!q || typeof q !== 'string') {
      res.status(400).json({ message: 'q query param required' })
      return
    }

    const language = typeof lang === 'string' && lang.toUpperCase() === 'HEBREW' ? 'HEBREW' : 'GREEK'

    const results = await prisma.strongsLexicon.findMany({
      where: {
        language,
        OR: [
          { strongsNumber: { contains: q.toUpperCase() } },
          { originalWord: { contains: q } },
          { transliteration: { contains: q, mode: 'insensitive' } },
          { definition: { contains: q, mode: 'insensitive' } },
        ],
      },
      take: 20,
    })

    res.json({ results })
  } catch (err) { next(err) }
}

export async function getVerseWords(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const words = await prisma.verseWord.findMany({
      where: { verseId: req.params.verseId },
      include: { strongs: true },
      orderBy: { wordPosition: 'asc' },
    })
    res.json({ words })
  } catch (err) { next(err) }
}

export async function getInterlinear(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { book, chapter, verse } = req.query
    if (!book || !chapter || !verse) {
      res.status(400).json({ message: 'book, chapter, and verse are required' })
      return
    }

    // Find any translation's verse for interlinear (prefer KJV)
    const bibleVerse = await prisma.bibleVerse.findFirst({
      where: {
        book: { equals: book as string, mode: 'insensitive' },
        chapter: parseInt(chapter as string, 10),
        verse: parseInt(verse as string, 10),
        translation: { code: 'kjv' },
      },
      include: {
        words: {
          include: { strongs: true },
          orderBy: { wordPosition: 'asc' },
        },
      },
    })

    if (!bibleVerse) { res.status(404).json({ message: 'Verse not found' }); return }

    const words = bibleVerse.words.map(w => ({
      originalWord: w.originalWord,
      transliteration: w.strongs?.transliteration,
      translatedWord: w.translatedWord,
      strongsNumber: w.strongs?.strongsNumber,
      morphology: w.morphology,
      definition: w.strongs?.definition,
    }))

    res.json({ words })
  } catch (err) { next(err) }
}
