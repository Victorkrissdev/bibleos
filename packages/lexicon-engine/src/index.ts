import type { StrongsEntry, VerseWord, InterlinearWord, OriginalLanguage } from '@bibleos/types'

const API_BASE = process.env.API_URL ?? 'http://localhost:4000'

// ─── Strong's Lookup ─────────────────────────────────────────────────────────

export async function lookupStrongs(strongsNumber: string): Promise<StrongsEntry | null> {
  try {
    const res = await fetch(`${API_BASE}/api/lexicon/word?strongs=${encodeURIComponent(strongsNumber)}`)
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

export async function searchByWord(
  word: string,
  language: OriginalLanguage
): Promise<StrongsEntry[]> {
  try {
    const res = await fetch(
      `${API_BASE}/api/lexicon/search?q=${encodeURIComponent(word)}&lang=${language.toLowerCase()}`
    )
    if (!res.ok) return []
    const data = await res.json()
    return data.results ?? []
  } catch {
    return []
  }
}

export async function getRelatedWords(strongsNumber: string): Promise<StrongsEntry[]> {
  try {
    const res = await fetch(`${API_BASE}/api/lexicon/related?strongs=${encodeURIComponent(strongsNumber)}`)
    if (!res.ok) return []
    const data = await res.json()
    return data.entries ?? []
  } catch {
    return []
  }
}

export async function getVerseWords(verseId: string): Promise<VerseWord[]> {
  try {
    const res = await fetch(`${API_BASE}/api/lexicon/verse-words/${verseId}`)
    if (!res.ok) return []
    const data = await res.json()
    return data.words ?? []
  } catch {
    return []
  }
}

export async function buildInterlinearLine(verseId: string): Promise<InterlinearWord[]> {
  const words = await getVerseWords(verseId)
  return words.map(w => ({
    originalWord: w.originalWord,
    transliteration: w.strongs?.transliteration,
    translatedWord: w.translatedWord,
    strongsNumber: w.strongs?.strongsNumber,
    morphology: w.morphology,
    definition: w.strongs?.definition,
  }))
}

// ─── Morphology parsing ──────────────────────────────────────────────────────

const PART_OF_SPEECH: Record<string, string> = {
  N: 'Noun',
  V: 'Verb',
  A: 'Adjective',
  D: 'Adverb',
  P: 'Preposition',
  C: 'Conjunction',
  T: 'Article',
  I: 'Interjection',
  R: 'Pronoun',
}

export function parseMorphology(code: string): string {
  if (!code) return ''
  const pos = PART_OF_SPEECH[code[0]?.toUpperCase()] ?? code[0]
  return `${pos} (${code})`
}
