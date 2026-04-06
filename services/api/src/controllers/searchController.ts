import { Request, Response, NextFunction } from 'express'
import { searchVerses, getSuggestions } from '@bibleos/search-engine'
import type { SearchQuery } from '@bibleos/types'

export async function search(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const payload = req.body as SearchQuery
    if (!payload.query?.trim()) {
      res.status(400).json({ message: 'query is required' })
      return
    }

    const results = await searchVerses(payload)
    res.json({ results, total: results.length })
  } catch (err) { next(err) }
}

export async function suggest(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { q } = req.query
    if (!q || typeof q !== 'string' || q.length < 2) {
      res.json({ suggestions: [] })
      return
    }

    const suggestions = await getSuggestions(q)
    res.json({ suggestions })
  } catch (err) { next(err) }
}
