import { create } from 'zustand'
import type { AudioTrack } from '@bibleos/types'

interface PlayerState {
  currentTrack: AudioTrack | null
  isPlaying: boolean
  queue: AudioTrack[]
  setCurrentTrack: (track: AudioTrack) => void
  setIsPlaying: (playing: boolean) => void
  addToQueue: (track: AudioTrack) => void
  removeFromQueue: (id: string) => void
  clearQueue: () => void
  playNext: () => void
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  queue: [],

  setCurrentTrack: (track) => set({ currentTrack: track, isPlaying: true }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  addToQueue: (track) => set(s => ({ queue: [...s.queue, track] })),
  removeFromQueue: (id) => set(s => ({ queue: s.queue.filter(t => t.id !== id) })),
  clearQueue: () => set({ queue: [] }),

  playNext: () => {
    const { queue } = get()
    if (queue.length === 0) {
      set({ isPlaying: false })
      return
    }
    const [next, ...rest] = queue
    set({ currentTrack: next, queue: rest, isPlaying: true })
  },
}))
