import { Router } from 'express'
import * as ctrl from '../controllers/aiController'
import { aiRateLimit } from '../middleware/rateLimit'

const router = Router()

router.post('/ask',            aiRateLimit, ctrl.ask)
router.post('/summarize',      aiRateLimit, ctrl.summarize)
router.post('/explain',        aiRateLimit, ctrl.explain)
router.post('/sermon-starter', aiRateLimit, ctrl.sermonStarter)

export { router as aiRouter }
