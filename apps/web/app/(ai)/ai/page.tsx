'use client'

import { Sidebar } from '@/components/ui/Sidebar'
import { ChatPanel } from '@/components/ai/ChatPanel'
import { VerseContext } from '@/components/ai/VerseContext'
import { useState } from 'react'
import type { BibleVerse } from '@bibleos/types'

export default function AIPage() {
  const [contextVerse, setContextVerse] = useState<BibleVerse | null>(null)

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-72 border-r border-stone-200 bg-white overflow-y-auto p-4 shrink-0">
          <h2 className="font-serif text-lg font-semibold text-primary mb-4">Verse Context</h2>
          <VerseContext onVerseSelect={setContextVerse} selectedVerse={contextVerse} />
        </div>
        <div className="flex-1 overflow-hidden">
          <ChatPanel contextVerse={contextVerse} />
        </div>
      </div>
    </div>
  )
}
