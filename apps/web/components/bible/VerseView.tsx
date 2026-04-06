'use client'

import { useState } from 'react'
import { WordPopup } from './WordPopup'
import type { BibleVerse, VerseWord } from '@bibleos/types'
import { cn } from '@/lib/utils'

interface VerseViewProps {
  verse: BibleVerse
  highlight?: string
  isSelected?: boolean
  onVerseSelect?: (verse: BibleVerse) => void
}

export function VerseView({ verse, highlight, isSelected, onVerseSelect }: VerseViewProps) {
  const [activeWord, setActiveWord] = useState<VerseWord | null>(null)
  const [popupAnchor, setPopupAnchor] = useState<DOMRect | null>(null)

  const handleWordClick = (word: VerseWord, e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect()
    setActiveWord(word)
    setPopupAnchor(rect)
  }

  const highlightClass: Record<string, string> = {
    yellow: 'highlight-yellow',
    green: 'highlight-green',
    blue: 'highlight-blue',
    pink: 'highlight-pink',
  }

  return (
    <span
      className={cn(
        'verse-text inline',
        highlight && highlightClass[highlight],
        isSelected && 'bg-primary/10 rounded px-0.5'
      )}
    >
      <sup className="verse-number">{verse.verse}</sup>
      {verse.words && verse.words.length > 0 ? (
        verse.words.map((word, i) => (
          <span
            key={i}
            className="word-span"
            onClick={e => handleWordClick(word, e)}
            title={word.strongs?.strongsNumber}
          >
            {word.translatedWord ?? word.originalWord}
            {i < verse.words!.length - 1 ? ' ' : ''}
          </span>
        ))
      ) : (
        <span
          onClick={() => onVerseSelect?.(verse)}
          className="cursor-pointer"
        >
          {verse.text}
        </span>
      )}{' '}
      {activeWord && popupAnchor && (
        <WordPopup
          word={activeWord}
          anchor={popupAnchor}
          onClose={() => setActiveWord(null)}
        />
      )}
    </span>
  )
}
