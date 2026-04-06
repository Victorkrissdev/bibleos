import { Router } from 'express'
import * as ctrl from '../controllers/audioController'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.get('/', ctrl.listTracks)
router.get('/:id', ctrl.getTrack)
router.get('/:id/stream-url', ctrl.getStreamUrl)
router.post('/', requireAuth, ctrl.uploadTrack)

export { router as audioRouter }
