import type { StrongsEntry } from '@bibleos/types'
import Link from 'next/link'

interface StrongsCardProps {
  entry: StrongsEntry
}

export function StrongsCard({ entry }: StrongsCardProps) {
  return (
    <div className="card">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="bg-accent text-white text-sm font-bold px-3 py-1 rounded-lg">
            {entry.strongsNumber}
          </span>
          <div>
            <p className="font-serif text-2xl text-stone-900">{entry.originalWord}</p>
            <p className="text-sm text-stone-400 font-mono">{entry.transliteration}</p>
          </div>
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
          entry.language === 'GREEK'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-amber-100 text-amber-700'
        }`}>
          {entry.language === 'GREEK' ? 'Greek' : 'Hebrew'}
        </span>
      </div>

      <p className="text-stone-700 text-sm leading-relaxed mb-3">{entry.definition}</p>

      {entry.extendedDef && (
        <div className="bg-stone-50 rounded-lg p-4 mb-3">
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Extended Definition</p>
          <p className="text-sm text-stone-600 leading-relaxed">{entry.extendedDef}</p>
        </div>
      )}

      <div className="flex items-center gap-3 mt-2">
        <Link
          href={`/study/lexicon?q=${entry.strongsNumber}`}
          className="text-xs font-semibold text-primary hover:underline"
        >
          Deep Study →
        </Link>
        <span className="text-stone-200">|</span>
        <Link
          href={`/search?q=${encodeURIComponent(entry.transliteration ?? entry.originalWord)}`}
          className="text-xs font-semibold text-stone-500 hover:text-primary hover:underline"
        >
          Find all occurrences
        </Link>
      </div>
    </div>
  )
}
