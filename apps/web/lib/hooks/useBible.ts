import { useQuery } from '@tanstack/react-query'
import type { BibleVerse, Translation } from '@bibleos/types'

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'

async function fetchVerses(translation: string, book: string, chapter: number): Promise<BibleVerse[]> {
  const res = await fetch(`${API}/api/bible/${translation}/${book}/${chapter}`)
  if (!res.ok) throw new Error('Failed to fetch verses')
  const data = await res.json()
  return data.verses ?? []
}

async function fetchVerse(id: string): Promise<BibleVerse> {
  const res = await fetch(`${API}/api/bible/verse/${id}`)
  if (!res.ok) throw new Error('Failed to fetch verse')
  return res.json()
}

async function fetchTranslations(): Promise<Translation[]> {
  const res = await fetch(`${API}/api/bible/translations`)
  if (!res.ok) throw new Error('Failed to fetch translations')
  const data = await res.json()
  return data.translations ?? []
}

export function useVerses(translation: string, book: string, chapter: number) {
  return useQuery({
    queryKey: ['verses', translation, book, chapter],
    queryFn: () => fetchVerses(translation, book, chapter),
    staleTime: 10 * 60 * 1000,
  })
}

export function useVerse(id: string) {
  return useQuery({
    queryKey: ['verse', id],
    queryFn: () => fetchVerse(id),
    enabled: !!id,
  })
}

export function useTranslations() {
  return useQuery({
    queryKey: ['translations'],
    queryFn: fetchTranslations,
    staleTime: Infinity,
  })
}
