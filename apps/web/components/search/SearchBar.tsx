'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'

interface SearchBarProps {
  initialQuery?: string
  onSearch: (query: string) => void
}

async function fetchSuggestions(q: string): Promise<string[]> {
  if (q.length < 2) return []
  const res = await fetch(`/api/search/suggest?q=${encodeURIComponent(q)}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.suggestions ?? []
}

export function SearchBar({ initialQuery = '', onSearch }: SearchBarProps) {
  const [value, setValue] = useState(initialQuery)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const { data: suggestions = [] } = useQuery({
    queryKey: ['suggestions', value],
    queryFn: () => fetchSuggestions(value),
    enabled: showSuggestions && value.length >= 2,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowSuggestions(false)
    onSearch(value.trim())
  }

  const handleSuggestion = (s: string) => {
    setValue(s)
    setShowSuggestions(false)
    onSearch(s)
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-5 h-5 text-stone-400 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => { setValue(e.target.value); setShowSuggestions(true) }}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          onFocus={() => setShowSuggestions(true)}
          placeholder="Search for any word, phrase, or passage…"
          className="input pl-12 pr-20 py-3 text-base"
        />
        {value && (
          <button
            type="button"
            onClick={() => { setValue(''); inputRef.current?.focus() }}
            className="absolute right-24 text-stone-400 hover:text-stone-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button type="submit" className="absolute right-2 btn-primary text-sm px-4 py-1.5">
          Search
        </button>
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-stone-200 z-50 overflow-hidden">
          {suggestions.map(s => (
            <button
              key={s}
              type="button"
              onMouseDown={() => handleSuggestion(s)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-stone-700 hover:bg-primary/5 hover:text-primary transition-colors text-left"
            >
              <Search className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              {s}
            </button>
          ))}
        </div>
      )}
    </form>
  )
}
