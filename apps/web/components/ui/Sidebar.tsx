'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, Search, Headphones, Sparkles, GitBranch, BookMarked, Settings, ChevronLeft } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Reader', href: '/esv/John/1', icon: BookOpen },
  { label: 'Search', href: '/search', icon: Search },
  { label: 'Interlinear', href: '/study/interlinear', icon: GitBranch },
  { label: 'Lexicon', href: '/study/lexicon', icon: BookMarked },
  { label: 'Audio', href: '/audio', icon: Headphones },
  { label: 'AI Study', href: '/ai', icon: Sparkles },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'shrink-0 h-full border-r border-stone-200 bg-white flex flex-col transition-all duration-200',
        collapsed ? 'w-16' : 'w-56'
      )}
    >
      {/* Logo */}
      <div className="h-14 border-b border-stone-100 flex items-center px-4 gap-3">
        <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center shrink-0">
          <BookOpen className="w-3.5 h-3.5 text-white" />
        </div>
        {!collapsed && (
          <span className="font-serif font-bold text-primary">BibleOS</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(item => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href.split('/').slice(0, 2).join('/'))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'sidebar-nav-item',
                isActive && 'active',
                collapsed && 'justify-center px-2'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && item.label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-stone-100 p-2">
        <Link
          href="/settings"
          className={cn('sidebar-nav-item', collapsed && 'justify-center px-2')}
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings className="w-4 h-4 shrink-0" />
          {!collapsed && 'Settings'}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn('sidebar-nav-item w-full mt-1', collapsed && 'justify-center px-2')}
        >
          <ChevronLeft className={cn('w-4 h-4 shrink-0 transition-transform', collapsed && 'rotate-180')} />
          {!collapsed && 'Collapse'}
        </button>
      </div>
    </aside>
  )
}
