'use client'

import type { SearchFilters as Filters } from '@bibleos/types'

interface SearchFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
}

const BOOKS_OT = ['Genesis', 'Exodus', 'Psalms', 'Proverbs', 'Isaiah', 'Jeremiah', 'Daniel']
const BOOKS_NT = ['Matthew', 'Mark', 'Luke', 'John', 'Romans', 'Galatians', 'Ephesians', 'Revelation']

export function SearchFilters({ filters, onChange }: SearchFiltersProps) {
  const set = <K extends keyof Filters>(key: K, val: Filters[K]) =>
    onChange({ ...filters, [key]: val })

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Testament</p>
        <div className="space-y-1.5">
          {(['', 'OLD', 'NEW'] as const).map(t => (
            <label key={t} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="testament"
                value={t}
                checked={(filters.testament ?? '') === t}
                onChange={() => set('testament', t || undefined)}
                className="accent-primary"
              />
              <span className="text-sm text-stone-600 group-hover:text-primary transition-colors">
                {t === '' ? 'All Books' : t === 'OLD' ? 'Old Testament' : 'New Testament'}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Book</p>
        <select
          value={filters.book ?? ''}
          onChange={e => set('book', e.target.value || undefined)}
          className="input text-sm"
        >
          <option value="">All books</option>
          <optgroup label="Old Testament">
            {BOOKS_OT.map(b => <option key={b}>{b}</option>)}
          </optgroup>
          <optgroup label="New Testament">
            {BOOKS_NT.map(b => <option key={b}>{b}</option>)}
          </optgroup>
        </select>
      </div>

      <div>
        <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Original Language</p>
        <div className="space-y-1.5">
          {[
            { value: '', label: 'Any' },
            { value: 'GREEK', label: 'Greek (NT)' },
            { value: 'HEBREW', label: 'Hebrew (OT)' },
          ].map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="language"
                value={opt.value}
                checked={(filters.language ?? '') === opt.value}
                onChange={() => set('language', opt.value as Filters['language'] || undefined)}
                className="accent-primary"
              />
              <span className="text-sm text-stone-600 group-hover:text-primary transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => onChange({})}
        className="text-xs text-stone-400 hover:text-stone-600 hover:underline"
      >
        Clear all filters
      </button>
    </div>
  )
}
