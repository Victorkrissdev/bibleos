import { Router } from 'express'
import * as ctrl from '../controllers/lexiconController'

const router = Router()

router.get('/word', ctrl.getWord)
router.get('/search', ctrl.searchLexicon)
router.get('/verse-words/:verseId', ctrl.getVerseWords)
router.get('/interlinear', ctrl.getInterlinear)

export { router as lexiconRouter }
