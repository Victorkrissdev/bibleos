'use client'

import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { SearchBar } from '@/components/search/SearchBar'
import { SearchFilters } from '@/components/search/SearchFilters'
import { SearchResults } from '@/components/search/SearchResults'
import { Sidebar } from '@/components/ui/Sidebar'
import { useQuery } from '@tanstack/react-query'
import type { SearchQuery, SearchResult } from '@bibleos/types'

async function performSearch(payload: SearchQuery): Promise<SearchResult[]> {
  const res = await fetch('/api/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) return []
  const data = await res.json()
  return data.results ?? []
}

function SearchPageInner() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialQuery = searchParams.get('q') ?? ''
  const [searchQuery, setSearchQuery] = useState<SearchQuery>({
    query: initialQuery,
    filters: {},
  })

  const { data: results = [], isLoading, isFetching } = useQuery({
    queryKey: ['search', searchQuery],
    queryFn: () => performSearch(searchQuery),
    enabled: searchQuery.query.length > 0,
  })

  const handleSearch = (q: string) => {
    setSearchQuery(prev => ({ ...prev, query: q }))
    router.push(`/search?q=${encodeURIComponent(q)}`, { scroll: false })
  }

  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-3xl font-bold text-primary mb-6">Search Scripture</h1>
        <SearchBar initialQuery={initialQuery} onSearch={handleSearch} />
        <div className="mt-6 flex gap-6">
          <div className="w-56 shrink-0">
            <SearchFilters
              filters={searchQuery.filters ?? {}}
              onChange={filters => setSearchQuery(prev => ({ ...prev, filters }))}
            />
          </div>
          <div className="flex-1">
            <SearchResults
              results={results}
              query={searchQuery.query}
              isLoading={isLoading || isFetching}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar />
      <Suspense fallback={<div className="flex-1 p-8 text-stone-400">Loading…</div>}>
        <SearchPageInner />
      </Suspense>
    </div>
  )
}
