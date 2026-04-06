'use client'

import { useState } from 'react'
import type { BibleVerse } from '@bibleos/types'
import { useQuery } from '@tanstack/react-query'
import { BookOpen } from 'lucide-react'

interface VerseContextProps {
  onVerseSelect: (verse: BibleVerse) => void
  selectedVerse: BibleVerse | null
}

async function fetchVerses(translation: string, book: string, chapter: string): Promise<BibleVerse[]> {
  const res = await fetch(`/api/bible/${translation}/${book}/${chapter}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.verses ?? []
}

const POPULAR_VERSES = [
  { ref: 'John 3:16', book: 'John', chapter: '3', verse: 16 },
  { ref: 'Romans 8:28', book: 'Romans', chapter: '8', verse: 28 },
  { ref: 'Psalm 23:1', book: 'Psalms', chapter: '23', verse: 1 },
  { ref: 'Jeremiah 29:11', book: 'Jeremiah', chapter: '29', verse: 11 },
  { ref: 'Isaiah 40:31', book: 'Isaiah', chapter: '40', verse: 31 },
]

export function VerseContext({ onVerseSelect, selectedVerse }: VerseContextProps) {
  const [book, setBook] = useState('John')
  const [chapter, setChapter] = useState('3')

  const { data: verses = [] } = useQuery({
    queryKey: ['verses-context', 'esv', book, chapter],
    queryFn: () => fetchVerses('esv', book, chapter),
  })

  return (
    <div className="space-y-4">
      {selectedVerse && (
        <div className="bg-accent/10 border border-accent/30 rounded-xl p-3">
          <p className="text-xs font-semibold text-accent mb-1">Selected</p>
          <p className="font-serif text-xs text-stone-700 italic leading-relaxed">
            &ldquo;{selectedVerse.text}&rdquo;
          </p>
          <p className="text-[10px] text-stone-400 mt-1">
            {selectedVerse.book} {selectedVerse.chapter}:{selectedVerse.verse}
          </p>
        </div>
      )}

      <div>
        <p className="text-xs font-semibold text-stone-500 mb-2">Quick select</p>
        <div className="space-y-1">
          {POPULAR_VERSES.map(pv => (
            <button
              key={pv.ref}
              onClick={() => {
                const found = verses.find(v => v.chapter === parseInt(pv.chapter) && v.verse === pv.verse)
                if (found) {
                  onVerseSelect(found)
                } else {
                  setBook(pv.book)
                  setChapter(pv.chapter)
                }
              }}
              className="w-full text-left text-xs px-3 py-2 rounded-lg bg-stone-50 hover:bg-primary/10 hover:text-primary transition-colors text-stone-600"
            >
              <BookOpen className="w-3 h-3 inline mr-1.5 text-accent" />
              {pv.ref}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-stone-500 mb-2">Browse</p>
        <div className="flex gap-2 mb-3">
          <input
            value={book}
            onChange={e => setBook(e.target.value)}
            placeholder="Book"
            className="input text-xs flex-1"
          />
          <input
            value={chapter}
            onChange={e => setChapter(e.target.value)}
            placeholder="Ch"
            className="input text-xs w-12"
            type="number"
            min={1}
          />
        </div>
        <div className="space-y-1 max-h-64 overflow-y-auto scrollbar-thin">
          {verses.map(v => (
            <button
              key={v.id}
              onClick={() => onVerseSelect(v)}
              className={`w-full text-left text-xs px-3 py-2 rounded-lg transition-colors leading-relaxed ${
                selectedVerse?.id === v.id
                  ? 'bg-accent/20 text-stone-900 border border-accent/30'
                  : 'hover:bg-stone-100 text-stone-600'
              }`}
            >
              <span className="font-bold text-accent mr-1">{v.verse}</span>
              {v.text.slice(0, 60)}…
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
