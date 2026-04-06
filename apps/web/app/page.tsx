import Link from 'next/link'
import { BookOpen, Search, Headphones, Sparkles, GitBranch, BookMarked } from 'lucide-react'

const FEATURES = [
  {
    icon: BookOpen,
    title: 'Multi-Translation Reader',
    description: 'Read side-by-side in KJV, ESV, NIV, NASB, and more. Synchronized scrolling between panes.',
    href: '/esv/John/3',
  },
  {
    icon: GitBranch,
    title: 'Interlinear & Lexicon',
    description: 'See original Greek and Hebrew word-by-word with Strong\'s concordance numbers and full definitions.',
    href: '/study/interlinear',
  },
  {
    icon: Search,
    title: 'Full-Text Search',
    description: 'Elasticsearch-powered search across all translations. Filter by testament, book, and language.',
    href: '/search',
  },
  {
    icon: Sparkles,
    title: 'AI Study Assistant',
    description: 'Ask Claude AI about any verse. Get historical context, cross-references, and scholarly explanations.',
    href: '/ai',
  },
  {
    icon: Headphones,
    title: 'Audio Bible',
    description: 'Stream dramatized and narrated Bible audio. Download chapters for offline listening.',
    href: '/audio',
  },
  {
    icon: BookMarked,
    title: 'Notes & Highlights',
    description: 'Highlight verses in four colours, take rich notes, and export your study as Markdown.',
    href: '/study/lexicon',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="border-b border-stone-200 bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="font-serif font-bold text-xl text-primary">BibleOS</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
            <Link href="/esv/John/3" className="hover:text-primary transition-colors">Read</Link>
            <Link href="/study/interlinear" className="hover:text-primary transition-colors">Study</Link>
            <Link href="/search" className="hover:text-primary transition-colors">Search</Link>
            <Link href="/audio" className="hover:text-primary transition-colors">Audio</Link>
            <Link href="/ai" className="hover:text-primary transition-colors">AI</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-ghost">Sign in</Link>
            <Link href="/register" className="btn-primary">Get Started</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent rounded-full px-4 py-1.5 text-sm font-medium mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            Powered by Claude AI
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-primary leading-tight mb-6 text-balance">
            Study Scripture<br />
            <span className="text-accent">Like Never Before</span>
          </h1>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            The complete Bible study platform — interlinear text, Strong&apos;s concordance, AI-powered insights,
            audio Bible, and personal notes. All in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/esv/John/3" className="btn-primary text-base px-8 py-3">
              Start Reading
            </Link>
            <Link href="/register" className="btn-ghost border border-stone-200 text-base px-8 py-3">
              Create Free Account
            </Link>
          </div>
          <p className="text-xs text-stone-400 mt-4">Free to use. No credit card required.</p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-serif text-4xl font-bold text-primary mb-4">Everything You Need to Go Deeper</h2>
            <p className="text-lg text-stone-500 max-w-xl mx-auto">
              Professional-grade biblical scholarship tools, now accessible to everyone.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <Link key={feature.title} href={feature.href}>
                  <div className="card h-full hover:shadow-gold hover:border-accent/30 transition-all duration-300 group">
                    <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                      <Icon className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
                    </div>
                    <h3 className="font-serif font-semibold text-lg text-stone-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-stone-500 leading-relaxed">{feature.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-primary text-white text-center">
        <div className="max-w-2xl mx-auto">
          <BookOpen className="w-12 h-12 text-accent mx-auto mb-6" />
          <h2 className="font-serif text-4xl font-bold mb-4">Begin Your Study Today</h2>
          <p className="text-primary-100 text-lg mb-8 opacity-80">
            Join thousands of scholars, pastors, and believers studying the Word with BibleOS.
          </p>
          <Link href="/register" className="btn-accent text-base px-10 py-3 inline-block">
            Create Free Account
          </Link>
        </div>
      </section>

      <footer className="border-t border-stone-200 py-8 px-6 text-center text-sm text-stone-400">
        <p>© {new Date().getFullYear()} BibleOS. Built for the study of Scripture.</p>
      </footer>
    </div>
  )
}
