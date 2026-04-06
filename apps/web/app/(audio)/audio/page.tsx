'use client'

import { useState } from 'react'
import { SermonCard } from '@/components/audio/SermonCard'
import { AudioPlayer } from '@/components/audio/AudioPlayer'
import { Sidebar } from '@/components/ui/Sidebar'
import { useQuery } from '@tanstack/react-query'
import type { AudioTrack } from '@bibleos/types'
import { usePlayerStore } from '@/lib/stores/playerStore'
import { Headphones, BookOpen, Mic } from 'lucide-react'

async function fetchTracks(type: string): Promise<AudioTrack[]> {
  const res = await fetch(`/api/audio?type=${type}`)
  if (!res.ok) return []
  const data = await res.json()
  return data.tracks ?? []
}

const TABS = [
  { id: 'BIBLE', label: 'Audio Bible', icon: BookOpen },
  { id: 'SERMON', label: 'Sermons', icon: Mic },
  { id: 'DEVOTIONAL', label: 'Devotionals', icon: Headphones },
]

export default function AudioPage() {
  const [activeTab, setActiveTab] = useState('BIBLE')
  const { currentTrack } = usePlayerStore()

  const { data: tracks = [], isLoading } = useQuery({
    queryKey: ['audio', activeTab],
    queryFn: () => fetchTracks(activeTab),
  })

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-primary mb-2">Audio Library</h1>
            <p className="text-stone-500 text-sm mb-8">Listen to the Bible, sermons, and devotionals.</p>

            <div className="flex gap-2 mb-8">
              {TABS.map(tab => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="card animate-pulse h-40 bg-stone-100" />
                ))}
              </div>
            )}

            {!isLoading && tracks.length === 0 && (
              <div className="text-center py-20 text-stone-400">
                <Headphones className="w-12 h-12 mx-auto mb-4 opacity-40" />
                <p className="font-serif text-lg">No audio tracks available yet.</p>
                <p className="text-sm mt-1">Audio content will appear here once uploaded.</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tracks.map(track => (
                <SermonCard key={track.id} track={track} />
              ))}
            </div>
          </div>
        </div>

        {currentTrack && <AudioPlayer />}
      </div>
    </div>
  )
}
