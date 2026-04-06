import { Suspense } from 'react'
import { ChapterNav } from '@/components/bible/ChapterNav'
import { SplitScreen } from '@/components/bible/SplitScreen'
import { Sidebar } from '@/components/ui/Sidebar'

interface Props {
  params: Promise<{ translation: string; book: string; chapter: string }>
}

async function getChapterVerses(translation: string, book: string, chapter: string) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'
  try {
    const res = await fetch(`${apiUrl}/api/bible/${translation}/${book}/${chapter}`, {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return []
    const data = await res.json()
    return data.verses ?? []
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props) {
  const { translation, book, chapter } = await params
  return {
    title: `${book} ${chapter} (${translation.toUpperCase()})`,
    description: `Read ${book} chapter ${chapter} in the ${translation.toUpperCase()} translation.`,
  }
}

export default async function ReaderPage({ params }: Props) {
  const { translation, book, chapter } = await params
  const verses = await getChapterVerses(translation, book, chapter)

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <ChapterNav
          translation={translation}
          book={book}
          chapter={parseInt(chapter, 10)}
        />
        <div className="flex-1 overflow-y-auto">
          <Suspense fallback={<div className="p-8 text-stone-400 text-sm">Loading chapter…</div>}>
            <SplitScreen
              primaryTranslation={translation}
              book={book}
              chapter={parseInt(chapter, 10)}
              primaryVerses={verses}
            />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
