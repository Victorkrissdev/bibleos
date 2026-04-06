import type { AIRequest } from '@bibleos/types'

export async function askAI(request: AIRequest): Promise<Response> {
  const res = await fetch('/api/ai/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  if (!res.ok) throw new Error('AI request failed')
  return res
}

export async function summarizeChapter(book: string, chapter: number): Promise<string> {
  const res = await fetch('/api/ai/summarize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ book, chapter }),
  })
  if (!res.ok) throw new Error('Summarize failed')
  const data = await res.json()
  return data.summary ?? ''
}

export async function explainVerse(
  verseId: string,
  mode: 'simple' | 'scholarly' = 'simple'
): Promise<string> {
  const res = await fetch('/api/ai/explain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ verseId, mode }),
  })
  if (!res.ok) throw new Error('Explain failed')
  const data = await res.json()
  return data.explanation ?? ''
}
