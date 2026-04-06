import type { SearchQuery, SearchResult } from '@bibleos/types'

export async function searchScripture(payload: SearchQuery): Promise<SearchResult[]> {
  const res = await fetch('/api/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Search failed')
  const data = await res.json()
  return data.results ?? []
}

export async function getSuggestions(q: string): Promise<string[]> {
  if (q.length < 2) return []
  const res = await fetch(`/api/search/suggest?q=${encodeURIComponent(q)}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.suggestions ?? []
}
