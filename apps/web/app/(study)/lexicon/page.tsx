'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { StrongsCard } from '@/components/lexicon/StrongsCard'
import { Sidebar } from '@/components/ui/Sidebar'
import { useQuery } from '@tanstack/react-query'
import type { StrongsEntry } from '@bibleos/types'

async function searchLexicon(query: string, lang: string): Promise<StrongsEntry[]> {
  const res = await fetch(
    `/api/lexicon/search?q=${encodeURIComponent(query)}&lang=${lang}`
  )
  if (!res.ok) return []
  const data = await res.json()
  return data.results ?? []
}

export default function LexiconPage() {
  const [query, setQuery] = useState('')
  const [lang, setLang] = useState<'greek' | 'hebrew'>('greek')
  const [submitted, setSubmitted] = useState('')

  const { data: results = [], isLoading } = useQuery({
    queryKey: ['lexicon', submitted, lang],
    queryFn: () => searchLexicon(submitted, lang),
    enabled: submitted.length > 0,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(query.trim())
  }

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-3xl font-bold text-primary mb-2">Strong&apos;s Lexicon</h1>
          <p className="text-stone-500 text-sm mb-8">
            Search the Greek and Hebrew lexicon by Strong&apos;s number (G3056) or keyword.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="G3056 or search 'logos', 'grace'…"
                className="input pl-10"
              />
            </div>
            <select
              value={lang}
              onChange={e => setLang(e.target.value as 'greek' | 'hebrew')}
              className="input w-32"
            >
              <option value="greek">Greek</option>
              <option value="hebrew">Hebrew</option>
            </select>
            <button type="submit" className="btn-primary px-6">Search</button>
          </form>

          {isLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="card animate-pulse h-32 bg-stone-100" />
              ))}
            </div>
          )}

          {!isLoading && results.length === 0 && submitted && (
            <div className="text-center py-16 text-stone-400">
              <p className="text-lg font-serif">No results found for &ldquo;{submitted}&rdquo;</p>
              <p className="text-sm mt-1">Try searching by Strong&apos;s number (e.g., G3056) or keyword</p>
            </div>
          )}

          <div className="space-y-4">
            {results.map(entry => (
              <StrongsCard key={entry.strongsNumber} entry={entry} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
