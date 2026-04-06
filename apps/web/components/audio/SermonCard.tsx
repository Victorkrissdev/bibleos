'use client'

import { Play, Download, Clock } from 'lucide-react'
import type { AudioTrack } from '@bibleos/types'
import { usePlayerStore } from '@/lib/stores/playerStore'

interface SermonCardProps {
  track: AudioTrack
}

function formatDuration(secs?: number): string {
  if (!secs) return '—'
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

const TYPE_COLORS: Record<string, string> = {
  BIBLE: 'bg-primary/10 text-primary',
  SERMON: 'bg-amber-100 text-amber-700',
  DEVOTIONAL: 'bg-green-100 text-green-700',
}

export function SermonCard({ track }: SermonCardProps) {
  const { setCurrentTrack, setIsPlaying, addToQueue } = usePlayerStore()

  const handlePlay = () => {
    setCurrentTrack(track)
    setIsPlaying(true)
  }

  return (
    <div className="card group flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mb-2 ${TYPE_COLORS[track.type] ?? 'bg-stone-100 text-stone-600'}`}>
            {track.type}
          </span>
          <h3 className="text-sm font-semibold text-stone-900 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {track.title}
          </h3>
          {track.book && (
            <p className="text-xs text-stone-400 mt-1">
              {track.book}{track.chapter ? ` · Chapter ${track.chapter}` : ''}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 text-xs text-stone-400">
        <Clock className="w-3 h-3" />
        <span>{formatDuration(track.durationSecs)}</span>
      </div>

      <div className="flex items-center gap-2 mt-auto">
        <button
          onClick={handlePlay}
          className="flex-1 flex items-center justify-center gap-2 bg-primary text-white text-xs font-semibold py-2 rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Play className="w-3.5 h-3.5" />
          Play
        </button>
        <button
          onClick={() => addToQueue(track)}
          className="px-3 py-2 border border-stone-200 rounded-lg text-xs text-stone-500 hover:border-primary hover:text-primary transition-colors"
          title="Add to queue"
        >
          +
        </button>
        <a
          href={track.s3Url}
          download
          className="px-2 py-2 border border-stone-200 rounded-lg text-xs text-stone-500 hover:border-primary hover:text-primary transition-colors"
          title="Download"
        >
          <Download className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  )
}
