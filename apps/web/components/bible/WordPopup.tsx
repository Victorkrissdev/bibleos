'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Sparkles } from 'lucide-react'
import type { VerseWord } from '@bibleos/types'
import Link from 'next/link'

interface WordPopupProps {
  word: VerseWord
  anchor: DOMRect
  onClose: () => void
}

export function WordPopup({ word, anchor, onClose }: WordPopupProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [onClose])

  const top = anchor.bottom + window.scrollY + 8
  const left = Math.min(anchor.left, window.innerWidth - 320)
  const strongs = word.strongs

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        className="fixed z-50 w-80 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden"
        style={{ top, left }}
        initial={{ opacity: 0, y: -8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.96 }}
        transition={{ duration: 0.15 }}
      >
        {/* Header */}
        <div className="bg-primary px-4 py-3 flex items-start justify-between">
          <div>
            <p className="text-white font-serif text-2xl font-bold leading-none">
              {strongs?.originalWord ?? word.originalWord}
            </p>
            {strongs && (
              <p className="text-primary-200 text-xs mt-1 opacity-80">{strongs.transliteration}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {strongs && (
              <span className="bg-accent text-white text-xs font-bold px-2 py-0.5 rounded">
                {strongs.strongsNumber}
              </span>
            )}
            <button onClick={onClose} className="text-white/70 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          {word.morphology && (
            <p className="text-xs text-stone-400 mb-2 font-mono">{word.morphology}</p>
          )}

          {strongs ? (
            <>
              <p className="text-sm text-stone-700 leading-relaxed mb-3">{strongs.definition}</p>
              {strongs.usageExamples && (
                <div className="bg-stone-50 rounded-lg p-3 mb-3">
                  <p className="text-xs font-semibold text-stone-500 mb-1">Usage</p>
                  <p className="text-xs text-stone-600">{JSON.stringify(strongs.usageExamples)}</p>
                </div>
              )}
            </>
          ) : (
            <p className="text-sm text-stone-500 italic mb-3">No Strong&apos;s data available.</p>
          )}

          <div className="flex gap-2 mt-1">
            {strongs && (
              <Link
                href={`/study/lexicon?q=${strongs.strongsNumber}`}
                className="flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                onClick={onClose}
              >
                <ExternalLink className="w-3 h-3" />
                Full Lexicon Entry
              </Link>
            )}
            <button
              className="flex items-center gap-1.5 text-xs font-medium text-accent hover:underline ml-auto"
              onClick={() => {
                // Navigate to AI panel with this word as context
                onClose()
              }}
            >
              <Sparkles className="w-3 h-3" />
              Ask AI
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
