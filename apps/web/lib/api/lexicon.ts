import type { StrongsEntry, VerseWord } from '@bibleos/types'

export async function lookupStrongs(strongsNumber: string): Promise<StrongsEntry | null> {
  const res = await fetch(`/api/lexicon/word?strongs=${encodeURIComponent(strongsNumber)}`)
  if (!res.ok) return null
  return res.json()
}

export async function searchLexicon(
  query: string,
  lang: 'greek' | 'hebrew' = 'greek'
): Promise<StrongsEntry[]> {
  const res = await fetch(`/api/lexicon/search?q=${encodeURIComponent(query)}&lang=${lang}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.results ?? []
}

export async function getVerseWords(verseId: string): Promise<VerseWord[]> {
  const res = await fetch(`/api/lexicon/verse-words/${verseId}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.words ?? []
}
