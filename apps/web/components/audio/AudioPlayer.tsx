'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2, List } from 'lucide-react'
import { usePlayerStore } from '@/lib/stores/playerStore'

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function AudioPlayer() {
  const { currentTrack, isPlaying, setIsPlaying, queue } = usePlayerStore()
  const audioRef = useRef<HTMLAudioElement>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    if (!audioRef.current || !currentTrack) return
    audioRef.current.src = currentTrack.s3Url
    if (isPlaying) audioRef.current.play().catch(() => {})
  }, [currentTrack])

  useEffect(() => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.play().catch(() => {})
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying])

  // Media Session API for background playback
  useEffect(() => {
    if (!currentTrack || !('mediaSession' in navigator)) return
    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentTrack.title,
      artist: currentTrack.book ?? 'BibleOS',
      album: 'BibleOS Audio',
    })
    navigator.mediaSession.setActionHandler('play', () => setIsPlaying(true))
    navigator.mediaSession.setActionHandler('pause', () => setIsPlaying(false))
  }, [currentTrack, setIsPlaying])

  if (!currentTrack) return null

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="border-t border-stone-200 bg-white px-6 py-3 flex items-center gap-4 shrink-0">
      <audio
        ref={audioRef}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime ?? 0)}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Track info */}
      <div className="min-w-0 w-48">
        <p className="text-sm font-semibold text-stone-900 truncate">{currentTrack.title}</p>
        {currentTrack.book && (
          <p className="text-xs text-stone-400 truncate">
            {currentTrack.book} {currentTrack.chapter ? `· Chapter ${currentTrack.chapter}` : ''}
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 mx-auto">
        <button
          onClick={() => {
            if (audioRef.current) audioRef.current.currentTime = Math.max(0, currentTime - 15)
          }}
          className="text-stone-500 hover:text-primary transition-colors"
          title="Rewind 15s"
        >
          <SkipBack className="w-5 h-5" />
        </button>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <button
          onClick={() => {
            if (audioRef.current) audioRef.current.currentTime = Math.min(duration, currentTime + 15)
          }}
          className="text-stone-500 hover:text-primary transition-colors"
          title="Forward 15s"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 flex-1">
        <span className="text-xs text-stone-400 w-10 text-right">{formatTime(currentTime)}</span>
        <div
          className="flex-1 h-1.5 bg-stone-200 rounded-full cursor-pointer relative group"
          onClick={e => {
            const rect = e.currentTarget.getBoundingClientRect()
            const ratio = (e.clientX - rect.left) / rect.width
            if (audioRef.current) audioRef.current.currentTime = ratio * duration
          }}
        >
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1/2"
            style={{ left: `${progress}%` }}
          />
        </div>
        <span className="text-xs text-stone-400 w-10">{formatTime(duration)}</span>
      </div>

      {/* Volume + Queue */}
      <div className="flex items-center gap-3">
        <Volume2 className="w-4 h-4 text-stone-400" />
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          defaultValue={1}
          onChange={e => { if (audioRef.current) audioRef.current.volume = parseFloat(e.target.value) }}
          className="w-20 accent-primary"
        />
        <button className="text-stone-400 hover:text-primary transition-colors" title={`${queue.length} in queue`}>
          <List className="w-4 h-4" />
          {queue.length > 0 && (
            <span className="ml-1 text-xs text-accent font-bold">{queue.length}</span>
          )}
        </button>
      </div>
    </div>
  )
}
