// ─── Enums ───────────────────────────────────────────────────────────────────

export type Testament = 'OLD' | 'NEW'
export type OriginalLanguage = 'GREEK' | 'HEBREW' | 'ARAMAIC'
export type SubscriptionTier = 'FREE' | 'PRO' | 'SCHOLAR'
export type AudioType = 'BIBLE' | 'SERMON' | 'DEVOTIONAL'
export type LicenseType = 'OPEN' | 'LICENSED'

// ─── Bible ───────────────────────────────────────────────────────────────────

export interface Translation {
  id: string
  code: string
  name: string
  language: string
  licenseType: LicenseType
}

export interface BibleVerse {
  id: string
  translationId: string
  book: string
  bookOrder: number
  chapter: number
  verse: number
  text: string
  testament: Testament
  words?: VerseWord[]
}

export interface VerseWord {
  id: string
  verseId: string
  wordPosition: number
  originalWord: string
  translatedWord?: string
  strongsId?: string
  morphology?: string
  strongs?: StrongsEntry
  // interlinear extras
  transliteration?: string
  strongsNumber?: string
  definition?: string
}

export interface InterlinearWord {
  originalWord: string
  transliteration?: string
  translatedWord?: string
  strongsNumber?: string
  morphology?: string
  definition?: string
}

// ─── Lexicon ─────────────────────────────────────────────────────────────────

export interface StrongsEntry {
  id: string
  strongsNumber: string
  originalWord: string
  transliteration: string
  language: OriginalLanguage
  definition: string
  usageExamples?: unknown
  extendedDef?: string
}

export interface LexiconSearchResult {
  entries: StrongsEntry[]
  total: number
}

// ─── Notes & Highlights ──────────────────────────────────────────────────────

export interface Note {
  id: string
  userId: string
  verseId: string
  content: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface Highlight {
  id: string
  userId: string
  verseId: string
  color: string
  createdAt: string
}

export interface Bookmark {
  id: string
  userId: string
  verseId: string
  label?: string
  createdAt: string
}

// ─── Search ──────────────────────────────────────────────────────────────────

export interface SearchFilters {
  testament?: string
  book?: string
  language?: string
  translation?: string
}

export interface SearchQuery {
  query: string
  filters?: SearchFilters
  page?: number
  limit?: number
}

export interface SearchResult {
  id: string
  reference: string
  book: string
  chapter: number
  verse: number
  text: string
  translation: string
  score?: number
}

// ─── Audio ───────────────────────────────────────────────────────────────────

export interface AudioTrack {
  id: string
  type: AudioType
  title: string
  book?: string
  chapter?: number
  s3Url: string
  durationSecs?: number
  uploadedBy?: string
  createdAt: string
}

export interface Playlist {
  id: string
  name: string
  tracks: AudioTrack[]
}

// ─── AI ──────────────────────────────────────────────────────────────────────

export interface AIRequest {
  question: string
  verseRef?: string
  context?: string
  mode?: 'simple' | 'scholarly'
}

export interface AIResponse {
  answer: string
  references?: string[]
  model: string
}

// ─── User ────────────────────────────────────────────────────────────────────

export interface User {
  id: string
  email: string
  name?: string
  avatarUrl?: string
  subscriptionTier: SubscriptionTier
  createdAt: string
}

export interface UserSession {
  user: User
  expires: string
}

// ─── Reading Plan ────────────────────────────────────────────────────────────

export interface ReadingPlanDay {
  day: number
  passages: string[]
  completed?: boolean
}

export interface ReadingPlan {
  id: string
  userId: string
  title: string
  schedule: ReadingPlanDay[]
  progress: Record<string, boolean>
  createdAt: string
}

export interface PlanProgress {
  planId: string
  daysCompleted: number
  totalDays: number
  currentDay: number
  percentComplete: number
}
