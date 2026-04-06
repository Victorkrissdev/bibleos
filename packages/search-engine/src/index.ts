import { Client } from '@elastic/elasticsearch'
import type { SearchQuery, SearchResult } from '@bibleos/types'

const INDEX_NAME = 'bible-verses'

let client: Client | null = null

export function getElasticsearchClient(): Client {
  if (!client) {
    client = new Client({
      node: process.env.ELASTICSEARCH_URL ?? 'http://localhost:9200',
    })
  }
  return client
}

// ─── Index setup ─────────────────────────────────────────────────────────────

export async function createIndex(): Promise<void> {
  const es = getElasticsearchClient()
  const exists = await es.indices.exists({ index: INDEX_NAME })
  if (exists) return

  await es.indices.create({
    index: INDEX_NAME,
    mappings: {
      properties: {
        id:          { type: 'keyword' },
        book:        { type: 'keyword' },
        bookOrder:   { type: 'integer' },
        chapter:     { type: 'integer' },
        verse:       { type: 'integer' },
        text:        { type: 'text', analyzer: 'english' },
        translation: { type: 'keyword' },
        testament:   { type: 'keyword' },
      },
    },
  })
}

// ─── Search ──────────────────────────────────────────────────────────────────

export async function searchVerses(payload: SearchQuery): Promise<SearchResult[]> {
  const es = getElasticsearchClient()
  const { query, filters = {}, page = 1, limit = 20 } = payload

  const must: Record<string, unknown>[] = [
    {
      multi_match: {
        query,
        fields: ['text^2', 'book'],
        type: 'best_fields',
        fuzziness: 'AUTO',
      },
    },
  ]

  if (filters.testament) {
    must.push({ term: { testament: filters.testament } })
  }
  if (filters.book) {
    must.push({ term: { book: filters.book } })
  }
  if (filters.translation) {
    must.push({ term: { translation: filters.translation } })
  }

  const res = await es.search({
    index: INDEX_NAME,
    from: (page - 1) * limit,
    size: limit,
    query: { bool: { must } },
    highlight: {
      fields: { text: {} },
      pre_tags: ['<mark>'],
      post_tags: ['</mark>'],
    },
  })

  return res.hits.hits.map(hit => {
    const src = hit._source as Record<string, unknown>
    return {
      id: src['id'] as string,
      reference: `${src['book']} ${src['chapter']}:${src['verse']}`,
      book: src['book'] as string,
      chapter: src['chapter'] as number,
      verse: src['verse'] as number,
      text: src['text'] as string,
      translation: src['translation'] as string,
      score: hit._score ?? 0,
    }
  })
}

// ─── Suggestions ─────────────────────────────────────────────────────────────

export async function getSuggestions(q: string): Promise<string[]> {
  const es = getElasticsearchClient()

  const res = await es.search({
    index: INDEX_NAME,
    size: 5,
    query: {
      match_phrase_prefix: {
        text: { query: q, max_expansions: 10 },
      },
    },
    _source: ['text'],
  })

  return res.hits.hits
    .map(hit => {
      const src = hit._source as Record<string, unknown>
      const text = src['text'] as string
      const idx = text.toLowerCase().indexOf(q.toLowerCase())
      if (idx === -1) return null
      const start = Math.max(0, idx - 20)
      const end = Math.min(text.length, idx + q.length + 40)
      return text.slice(start, end).trim()
    })
    .filter((s): s is string => s !== null)
}

// ─── Indexing ─────────────────────────────────────────────────────────────────

interface IndexableVerse {
  id: string
  book: string
  bookOrder: number
  chapter: number
  verse: number
  text: string
  translation: string
  testament: string
}

export async function indexVerses(verses: IndexableVerse[]): Promise<void> {
  const es = getElasticsearchClient()
  if (verses.length === 0) return

  const operations = verses.flatMap(v => [
    { index: { _index: INDEX_NAME, _id: v.id } },
    v,
  ])

  await es.bulk({ operations, refresh: true })
}
