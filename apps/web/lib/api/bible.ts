import type { BibleVerse, Translation } from '@bibleos/types'

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'

export async function getVerses(translation: string, book: string, chapter: number): Promise<BibleVerse[]> {
  const res = await fetch(`${API}/api/bible/${translation}/${book}/${chapter}`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`Failed to fetch ${book} ${chapter} (${translation})`)
  const data = await res.json()
  return data.verses ?? []
}

export async function getVerse(id: string): Promise<BibleVerse> {
  const res = await fetch(`${API}/api/bible/verse/${id}`)
  if (!res.ok) throw new Error(`Verse ${id} not found`)
  return res.json()
}

export async function getTranslations(): Promise<Translation[]> {
  const res = await fetch(`${API}/api/bible/translations`, { next: { revalidate: 86400 } })
  if (!res.ok) throw new Error('Failed to load translations')
  const data = await res.json()
  return data.translations ?? []
}

export async function getBooks(): Promise<{ name: string; testament: string; chapters: number }[]> {
  const res = await fetch(`${API}/api/bible/books`, { next: { revalidate: 86400 } })
  if (!res.ok) throw new Error('Failed to load books')
  const data = await res.json()
  return data.books ?? []
}
