import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: {
    default: 'BibleOS – Study the Word',
    template: '%s | BibleOS',
  },
  description:
    'A comprehensive Bible study platform with interlinear text, Strong\'s lexicon, AI-powered insights, and audio Bible.',
  keywords: ['Bible study', 'interlinear', "Strong's concordance", 'lexicon', 'scripture'],
  openGraph: {
    title: 'BibleOS – Study the Word',
    description: 'Comprehensive Bible study with Greek & Hebrew tools, AI insights, and audio.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-surface antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
