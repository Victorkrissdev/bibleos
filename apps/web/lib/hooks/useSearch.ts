import { useQuery } from '@tanstack/react-query'
import type { SearchQuery, SearchResult } from '@bibleos/types'
import { useState } from 'react'

async function search(payload: SearchQuery): Promise<SearchResult[]> {
  const res = await fetch('/api/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Search failed')
  const data = await res.json()
  return data.results ?? []
}

export function useSearch() {
  const [searchQuery, setSearchQuery] = useState<SearchQuery | null>(null)

  const result = useQuery({
    queryKey: ['search', searchQuery],
    queryFn: () => search(searchQuery!),
    enabled: !!searchQuery && searchQuery.query.length > 0,
  })

  return {
    results: result.data ?? [],
    isLoading: result.isLoading,
    search: setSearchQuery,
  }
}
