import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Highlight } from '@bibleos/types'

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'

async function fetchHighlights(): Promise<Highlight[]> {
  const res = await fetch(`${API}/api/highlights`, { credentials: 'include' })
  if (!res.ok) throw new Error('Failed to fetch highlights')
  const data = await res.json()
  return data.highlights ?? []
}

async function createHighlight(verseId: string, color: string): Promise<Highlight> {
  const res = await fetch(`${API}/api/highlights`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ verseId, color }),
  })
  if (!res.ok) throw new Error('Failed to create highlight')
  return res.json()
}

async function deleteHighlight(id: string): Promise<void> {
  const res = await fetch(`${API}/api/highlights/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  })
  if (!res.ok) throw new Error('Failed to delete highlight')
}

export function useHighlights() {
  const qc = useQueryClient()

  const query = useQuery({
    queryKey: ['highlights'],
    queryFn: fetchHighlights,
  })

  const add = useMutation({
    mutationFn: ({ verseId, color }: { verseId: string; color: string }) =>
      createHighlight(verseId, color),
    onMutate: async ({ verseId, color }) => {
      await qc.cancelQueries({ queryKey: ['highlights'] })
      const prev = qc.getQueryData<Highlight[]>(['highlights'])
      qc.setQueryData<Highlight[]>(['highlights'], old => [
        ...(old ?? []),
        { id: `temp-${Date.now()}`, userId: '', verseId, color, createdAt: new Date().toISOString() },
      ])
      return { prev }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(['highlights'], ctx.prev)
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ['highlights'] }),
  })

  const remove = useMutation({
    mutationFn: deleteHighlight,
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ['highlights'] })
      const prev = qc.getQueryData<Highlight[]>(['highlights'])
      qc.setQueryData<Highlight[]>(['highlights'], old => (old ?? []).filter(h => h.id !== id))
      return { prev }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(['highlights'], ctx.prev)
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ['highlights'] }),
  })

  return {
    highlights: query.data ?? [],
    isLoading: query.isLoading,
    addHighlight: add.mutate,
    removeHighlight: remove.mutate,
  }
}
