'use client'

import Link from 'next/link'
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react'
import { getAllBooks } from '@bibleos/bible-engine'
import { useState } from 'react'

interface ChapterNavProps {
  translation: string
  book: string
  chapter: number
}

const TRANSLATIONS = ['ESV', 'KJV', 'NIV', 'NASB', 'NLT', 'NKJV', 'CSB']

export function ChapterNav({ translation, book, chapter }: ChapterNavProps) {
  const [showBookSelector, setShowBookSelector] = useState(false)
  const books = getAllBooks()
  const currentBook = books.find(b => b.name.toLowerCase() === book.toLowerCase())
  const maxChapter = currentBook?.chapters ?? 50
  const prevChapter = chapter > 1 ? chapter - 1 : null
  const nextChapter = chapter < maxChapter ? chapter + 1 : null

  return (
    <div className="border-b border-stone-200 bg-white px-6 py-3 flex items-center gap-4">
      {/* Translation selector */}
      <select
        value={translation.toUpperCase()}
        onChange={e => window.location.href = `/${e.target.value.toLowerCase()}/${book}/${chapter}`}
        className="text-sm font-semibold text-primary bg-primary/10 border-none rounded-lg px-3 py-1.5 outline-none cursor-pointer"
      >
        {TRANSLATIONS.map(t => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      {/* Book selector */}
      <div className="relative">
        <button
          onClick={() => setShowBookSelector(!showBookSelector)}
          className="flex items-center gap-1.5 text-sm font-semibold text-stone-700 hover:text-primary transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          {book} {chapter}
        </button>
        {showBookSelector && (
          <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-stone-200 z-50 max-h-80 overflow-y-auto scrollbar-thin">
            {books.map(b => (
              <Link
                key={b.name}
                href={`/${translation}/${b.name}/1`}
                className="block px-4 py-2 text-sm text-stone-700 hover:bg-primary/5 hover:text-primary transition-colors"
                onClick={() => setShowBookSelector(false)}
              >
                {b.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1" />

      {/* Prev / Next */}
      <div className="flex items-center gap-2">
        {prevChapter ? (
          <Link
            href={`/${translation}/${book}/${prevChapter}`}
            className="flex items-center gap-1 text-sm text-stone-600 hover:text-primary transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Ch {prevChapter}
          </Link>
        ) : (
          <span className="text-sm text-stone-300 flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" />
            Ch {chapter - 1}
          </span>
        )}
        <span className="text-stone-300 text-xs">|</span>
        {nextChapter ? (
          <Link
            href={`/${translation}/${book}/${nextChapter}`}
            className="flex items-center gap-1 text-sm text-stone-600 hover:text-primary transition-colors"
          >
            Ch {nextChapter}
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <span className="text-sm text-stone-300 flex items-center gap-1">
            Ch {chapter + 1}
            <ChevronRight className="w-4 h-4" />
          </span>
        )}
      </div>
    </div>
  )
}
