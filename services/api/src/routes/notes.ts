import { Router } from 'express'
import { requireAuth } from '../middleware/auth'
import { prisma } from '../db/prisma'
import { AuthRequest } from '../middleware/auth'
import { Response, NextFunction } from 'express'

const router = Router()
router.use(requireAuth)

router.get('/', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const notes = await prisma.note.findMany({
      where: { userId: req.userId! },
      include: { verse: true },
      orderBy: { updatedAt: 'desc' },
    })
    res.json({ notes })
  } catch (err) { next(err) }
})

router.post('/', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { verseId, content, tags = [] } = req.body
    const note = await prisma.note.create({
      data: { userId: req.userId!, verseId, content, tags },
    })
    res.status(201).json(note)
  } catch (err) { next(err) }
})

router.put('/:id', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const note = await prisma.note.updateMany({
      where: { id: req.params.id, userId: req.userId! },
      data: { content: req.body.content, tags: req.body.tags },
    })
    if (note.count === 0) { res.status(404).json({ message: 'Note not found' }); return }
    res.json({ success: true })
  } catch (err) { next(err) }
})

router.delete('/:id', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    await prisma.note.deleteMany({ where: { id: req.params.id, userId: req.userId! } })
    res.json({ success: true })
  } catch (err) { next(err) }
})

router.get('/export', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const notes = await prisma.note.findMany({
      where: { userId: req.userId! },
      include: { verse: true },
      orderBy: { createdAt: 'asc' },
    })
    const md = notes
      .map(n => `## ${n.verse.book} ${n.verse.chapter}:${n.verse.verse}\n\n${n.content}\n\nTags: ${n.tags.join(', ')}`)
      .join('\n\n---\n\n')
    res.setHeader('Content-Type', 'text/markdown')
    res.setHeader('Content-Disposition', 'attachment; filename="my-bible-notes.md"')
    res.send(md)
  } catch (err) { next(err) }
})

export { router as notesRouter }
