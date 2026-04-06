'use client'

import { useState, useRef, useCallback } from 'react'
import { VerseView } from './VerseView'
import type { BibleVerse } from '@bibleos/types'
import { useQuery } from '@tanstack/react-query'

interface SplitScreenProps {
  primaryTranslation: string
  book: string
  chapter: number
  primaryVerses: BibleVerse[]
}

const TRANSLATIONS = ['ESV', 'KJV', 'NIV', 'NASB', 'NLT', 'NKJV', 'CSB']

async function fetchVerses(translation: string, book: string, chapter: number): Promise<BibleVerse[]> {
  const res = await fetch(`/api/bible/${translation}/${book}/${chapter}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.verses ?? []
}

export function SplitScreen({ primaryTranslation, book, chapter, primaryVerses }: SplitScreenProps) {
  const [secondaryTranslation, setSecondaryTranslation] = useState<string | null>(null)
  const [syncScroll, setSyncScroll] = useState(true)
  const primaryRef = useRef<HTMLDivElement>(null)
  const secondaryRef = useRef<HTMLDivElement>(null)
  const isSyncing = useRef(false)

  const { data: secondaryVerses = [] } = useQuery({
    queryKey: ['verses', secondaryTranslation, book, chapter],
    queryFn: () => fetchVerses(secondaryTranslation!, book, chapter),
    enabled: !!secondaryTranslation,
  })

  const syncLeft = useCallback(() => {
    if (!syncScroll || isSyncing.current || !primaryRef.current || !secondaryRef.current) return
    isSyncing.current = true
    const ratio = primaryRef.current.scrollTop / (primaryRef.current.scrollHeight - primaryRef.current.clientHeight)
    secondaryRef.current.scrollTop = ratio * (secondaryRef.current.scrollHeight - secondaryRef.current.clientHeight)
    setTimeout(() => { isSyncing.current = false }, 50)
  }, [syncScroll])

  const syncRight = useCallback(() => {
    if (!syncScroll || isSyncing.current || !primaryRef.current || !secondaryRef.current) return
    isSyncing.current = true
    const ratio = secondaryRef.current.scrollTop / (secondaryRef.current.scrollHeight - secondaryRef.current.clientHeight)
    primaryRef.current.scrollTop = ratio * (primaryRef.current.scrollHeight - primaryRef.current.clientHeight)
    setTimeout(() => { isSyncing.current = false }, 50)
  }, [syncScroll])

  return (
    <div className="flex flex-col md:flex-row h-full">
      {/* Primary pane */}
      <div
        ref={primaryRef}
        onScroll={syncLeft}
        className="flex-1 overflow-y-auto p-8 scrollbar-thin"
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-bold text-accent bg-accent/10 px-3 py-1 rounded-full">
              {primaryTranslation.toUpperCase()}
            </span>
            <label className="flex items-center gap-2 text-xs text-stone-500 cursor-pointer">
              <input
                type="checkbox"
                checked={syncScroll}
                onChange={e => setSyncScroll(e.target.checked)}
                className="accent-primary"
              />
              Sync scroll
            </label>
          </div>
          <div className="space-y-4">
            {primaryVerses.map(verse => (
              <div key={verse.id} className="leading-relaxed">
                <VerseView verse={verse} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      {secondaryTranslation && <div className="hidden md:block w-px bg-stone-200" />}

      {/* Secondary pane */}
      {secondaryTranslation ? (
        <div
          ref={secondaryRef}
          onScroll={syncRight}
          className="flex-1 overflow-y-auto p-8 bg-white/50 scrollbar-thin"
        >
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <select
                value={secondaryTranslation}
                onChange={e => setSecondaryTranslation(e.target.value)}
                className="text-xs font-bold text-accent bg-accent/10 border-none rounded-full px-3 py-1 outline-none cursor-pointer"
              >
                {TRANSLATIONS.filter(t => t.toLowerCase() !== primaryTranslation.toLowerCase()).map(t => (
                  <option key={t} value={t.toLowerCase()}>{t}</option>
                ))}
              </select>
              <button
                onClick={() => setSecondaryTranslation(null)}
                className="text-xs text-stone-400 hover:text-stone-600"
              >
                Close pane
              </button>
            </div>
            <div className="space-y-4">
              {secondaryVerses.map(verse => (
                <div key={verse.id} className="leading-relaxed">
                  <VerseView verse={verse} />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-col items-center justify-center w-64 p-8 text-center text-stone-400 border-l border-stone-100">
          <p className="text-sm font-medium mb-3">Compare translations</p>
          <div className="space-y-2">
            {TRANSLATIONS.filter(t => t.toLowerCase() !== primaryTranslation.toLowerCase()).map(t => (
              <button
                key={t}
                onClick={() => setSecondaryTranslation(t.toLowerCase())}
                className="block w-full text-xs text-primary bg-primary/10 hover:bg-primary/20 rounded-lg px-4 py-2 transition-colors"
              >
                Open {t}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
