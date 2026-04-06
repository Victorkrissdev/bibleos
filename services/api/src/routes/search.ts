import { Router } from 'express'
import * as ctrl from '../controllers/searchController'

const router = Router()

router.post('/', ctrl.search)
router.get('/suggest', ctrl.suggest)

export { router as searchRouter }
