import Link from 'next/link'
import type { SearchResult } from '@bibleos/types'
import { BookOpen } from 'lucide-react'

interface SearchResultsProps {
  results: SearchResult[]
  query: string
  isLoading: boolean
}

function highlightText(text: string, query: string): React.ReactNode {
  if (!query) return text
  const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'))
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase()
      ? <mark key={i} className="bg-accent/30 text-stone-900 rounded px-0.5">{part}</mark>
      : part
  )
}

export function SearchResults({ results, query, isLoading }: SearchResultsProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-3 bg-stone-200 rounded w-24 mb-2" />
            <div className="h-4 bg-stone-100 rounded w-full mb-1" />
            <div className="h-4 bg-stone-100 rounded w-3/4" />
          </div>
        ))}
      </div>
    )
  }

  if (!query) {
    return (
      <div className="text-center py-20 text-stone-400">
        <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-40" />
        <p className="font-serif text-lg">Search the Scriptures</p>
        <p className="text-sm mt-1">Enter a word, phrase, or passage to search</p>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-20 text-stone-400">
        <p className="font-serif text-lg">No results for &ldquo;{query}&rdquo;</p>
        <p className="text-sm mt-1">Try different keywords or adjust your filters</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-stone-500 mb-4">
        {results.length} result{results.length !== 1 ? 's' : ''} for <strong>{query}</strong>
      </p>
      {results.map((result, i) => (
        <Link
          key={i}
          href={`/esv/${result.book}/${result.chapter}`}
          className="block card hover:border-accent/30 hover:shadow-gold transition-all"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-0.5 rounded">
              {result.reference}
            </span>
            <span className="text-xs text-stone-400">{result.translation}</span>
          </div>
          <p className="font-serif text-stone-800 text-sm leading-relaxed">
            {highlightText(result.text, query)}
          </p>
        </Link>
      ))}
    </div>
  )
}
