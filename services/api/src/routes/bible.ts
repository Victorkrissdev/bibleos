import { Router } from 'express'
import * as ctrl from '../controllers/bibleController'

const router = Router()

router.get('/translations', ctrl.listTranslations)
router.get('/books', ctrl.listBooks)
router.get('/verse/:id', ctrl.getVerse)
router.get('/:translation/:book/:chapter', ctrl.getChapter)

export { router as bibleRouter }
