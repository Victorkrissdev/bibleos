'use client'

import { useState } from 'react'
import type { InterlinearWord } from '@bibleos/types'
import { motion, AnimatePresence } from 'framer-motion'

interface InterlinearRowProps {
  word: InterlinearWord
  position: number
}

export function InterlinearRow({ word }: InterlinearRowProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="inline-block relative m-1">
      <button
        onClick={() => setExpanded(!expanded)}
        className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${
          expanded
            ? 'border-accent bg-accent/10 shadow-gold'
            : 'border-stone-200 bg-white hover:border-accent/50 hover:bg-accent/5'
        }`}
        style={{ minWidth: '4.5rem' }}
      >
        {/* Original language word */}
        <span className="font-serif text-lg text-stone-900 leading-none">{word.originalWord}</span>
        {/* Transliteration */}
        {word.transliteration && (
          <span className="text-[10px] text-stone-400 font-mono">{word.transliteration}</span>
        )}
        {/* English */}
        <span className="text-xs text-primary font-semibold leading-tight text-center">
          {word.translatedWord ?? '—'}
        </span>
        {/* Strong's number */}
        {word.strongsNumber && (
          <span className="text-[9px] text-accent font-mono">{word.strongsNumber}</span>
        )}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            className="absolute z-50 top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-xl shadow-xl border border-stone-200 p-4"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
          >
            <p className="font-serif text-xl text-stone-900 mb-1">{word.originalWord}</p>
            {word.transliteration && (
              <p className="text-xs text-stone-400 font-mono mb-2">{word.transliteration}</p>
            )}
            {word.strongsNumber && (
              <span className="text-xs font-bold bg-accent text-white px-2 py-0.5 rounded mb-2 inline-block">
                {word.strongsNumber}
              </span>
            )}
            {word.definition && (
              <p className="text-xs text-stone-600 leading-relaxed mt-2">{word.definition}</p>
            )}
            {word.morphology && (
              <p className="text-[10px] text-stone-400 font-mono mt-2">{word.morphology}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
