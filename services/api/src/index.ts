import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { globalRateLimit } from './middleware/rateLimit'
import { errorHandler } from './middleware/errorHandler'
import { bibleRouter } from './routes/bible'
import { lexiconRouter } from './routes/lexicon'
import { searchRouter } from './routes/search'
import { audioRouter } from './routes/audio'
import { aiRouter } from './routes/ai'
import { notesRouter } from './routes/notes'
import { highlightsRouter } from './routes/highlights'

const app = express()
const PORT = process.env.PORT ?? 4001

app.use(helmet())
app.use(cors({ origin: process.env.WEB_URL ?? 'http://localhost:4002', credentials: true }))
app.use(morgan('dev'))
app.use(express.json())
app.use(globalRateLimit)

app.use('/api/bible', bibleRouter)
app.use('/api/lexicon', lexiconRouter)
app.use('/api/search', searchRouter)
app.use('/api/audio', audioRouter)
app.use('/api/ai', aiRouter)
app.use('/api/notes', notesRouter)
app.use('/api/highlights', highlightsRouter)

app.get('/health', (_req, res) => res.json({ status: 'ok' }))

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`BibleOS API running on http://localhost:${PORT}`)
})

export default app
