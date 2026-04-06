'use client'

import { useState } from 'react'
import { InterlinearRow } from '@/components/lexicon/InterlinearRow'
import { Sidebar } from '@/components/ui/Sidebar'
import { useQuery } from '@tanstack/react-query'
import type { InterlinearWord } from '@bibleos/types'

async function fetchInterlinear(book: string, chapter: string, verse: string): Promise<InterlinearWord[]> {
  const res = await fetch(`/api/lexicon/interlinear?book=${book}&chapter=${chapter}&verse=${verse}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.words ?? []
}

const BOOKS = ['Genesis', 'Exodus', 'Psalms', 'Isaiah', 'Matthew', 'John', 'Romans', 'Revelation']

export default function InterlinearPage() {
  const [book, setBook] = useState('John')
  const [chapter, setChapter] = useState('1')
  const [verse, setVerse] = useState('1')
  const [submitted, setSubmitted] = useState({ book: 'John', chapter: '1', verse: '1' })

  const { data: words = [], isLoading } = useQuery({
    queryKey: ['interlinear', submitted.book, submitted.chapter, submitted.verse],
    queryFn: () => fetchInterlinear(submitted.book, submitted.chapter, submitted.verse),
  })

  const handleLoad = () => setSubmitted({ book, chapter, verse })

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-serif text-3xl font-bold text-primary mb-2">Interlinear Bible</h1>
          <p className="text-stone-500 text-sm mb-8">
            View English text aligned with original Greek or Hebrew word-by-word.
          </p>

          <div className="card mb-8">
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Book</label>
                <select value={book} onChange={e => setBook(e.target.value)} className="input w-36">
                  {BOOKS.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Chapter</label>
                <input type="number" min={1} value={chapter} onChange={e => setChapter(e.target.value)} className="input w-20" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Verse</label>
                <input type="number" min={1} value={verse} onChange={e => setVerse(e.target.value)} className="input w-20" />
              </div>
              <button onClick={handleLoad} className="btn-primary">Load Verse</button>
            </div>
          </div>

          {isLoading && (
            <div className="flex gap-4 flex-wrap">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="w-20 h-24 bg-stone-100 rounded-lg animate-pulse" />
              ))}
            </div>
          )}

          {!isLoading && words.length === 0 && (
            <div className="text-center py-16 text-stone-400">
              <p className="font-serif text-lg">No interlinear data available for this verse.</p>
              <p className="text-sm mt-1">Try John 1:1 or John 3:16</p>
            </div>
          )}

          {words.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4 text-sm text-stone-500">
                <span className="font-semibold text-primary">{submitted.book} {submitted.chapter}:{submitted.verse}</span>
                <span className="text-stone-300">•</span>
                <span>{words.length} words</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {words.map((word, idx) => (
                  <InterlinearRow key={idx} word={word} position={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
