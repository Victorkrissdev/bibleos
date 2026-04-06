import { Router } from 'express'
import { requireAuth, AuthRequest } from '../middleware/auth'
import { prisma } from '../db/prisma'
import { Response, NextFunction } from 'express'

const router = Router()
router.use(requireAuth)

router.get('/', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const highlights = await prisma.highlight.findMany({
      where: { userId: req.userId! },
      include: { verse: true },
    })
    res.json({ highlights })
  } catch (err) { next(err) }
})

router.post('/', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { verseId, color } = req.body
    const highlight = await prisma.highlight.upsert({
      where: { userId_verseId: { userId: req.userId!, verseId } },
      update: { color },
      create: { userId: req.userId!, verseId, color },
    })
    res.status(201).json(highlight)
  } catch (err) { next(err) }
})

router.delete('/:id', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    await prisma.highlight.deleteMany({ where: { id: req.params.id, userId: req.userId! } })
    res.json({ success: true })
  } catch (err) { next(err) }
})

export { router as highlightsRouter }
