import type { Testament } from '@bibleos/types'

// ─── Book data ────────────────────────────────────────────────────────────────

export interface BookMeta {
  name: string
  abbreviations: string[]
  testament: Testament
  chapters: number
  order: number
}

export const BIBLE_BOOKS: BookMeta[] = [
  { name: 'Genesis',      abbreviations: ['gen','ge','gn'],              testament: 'OLD', chapters: 50,  order: 1  },
  { name: 'Exodus',       abbreviations: ['exo','ex','exod'],            testament: 'OLD', chapters: 40,  order: 2  },
  { name: 'Leviticus',    abbreviations: ['lev','le','lv'],              testament: 'OLD', chapters: 27,  order: 3  },
  { name: 'Numbers',      abbreviations: ['num','nu','nm','nb'],         testament: 'OLD', chapters: 36,  order: 4  },
  { name: 'Deuteronomy',  abbreviations: ['deu','dt','deut'],            testament: 'OLD', chapters: 34,  order: 5  },
  { name: 'Joshua',       abbreviations: ['jos','josh'],                 testament: 'OLD', chapters: 24,  order: 6  },
  { name: 'Judges',       abbreviations: ['jdg','judg'],                 testament: 'OLD', chapters: 21,  order: 7  },
  { name: 'Ruth',         abbreviations: ['rut','ru'],                   testament: 'OLD', chapters: 4,   order: 8  },
  { name: '1 Samuel',     abbreviations: ['1sa','1sam','1s'],            testament: 'OLD', chapters: 31,  order: 9  },
  { name: '2 Samuel',     abbreviations: ['2sa','2sam','2s'],            testament: 'OLD', chapters: 24,  order: 10 },
  { name: '1 Kings',      abbreviations: ['1ki','1kgs','1k'],            testament: 'OLD', chapters: 22,  order: 11 },
  { name: '2 Kings',      abbreviations: ['2ki','2kgs','2k'],            testament: 'OLD', chapters: 25,  order: 12 },
  { name: '1 Chronicles', abbreviations: ['1ch','1chr','1chron'],        testament: 'OLD', chapters: 29,  order: 13 },
  { name: '2 Chronicles', abbreviations: ['2ch','2chr','2chron'],        testament: 'OLD', chapters: 36,  order: 14 },
  { name: 'Ezra',         abbreviations: ['ezr','ez'],                   testament: 'OLD', chapters: 10,  order: 15 },
  { name: 'Nehemiah',     abbreviations: ['neh','ne'],                   testament: 'OLD', chapters: 13,  order: 16 },
  { name: 'Esther',       abbreviations: ['est','esth'],                 testament: 'OLD', chapters: 10,  order: 17 },
  { name: 'Job',          abbreviations: ['job','jb'],                   testament: 'OLD', chapters: 42,  order: 18 },
  { name: 'Psalms',       abbreviations: ['psa','ps','pss'],             testament: 'OLD', chapters: 150, order: 19 },
  { name: 'Proverbs',     abbreviations: ['pro','prov','pr'],            testament: 'OLD', chapters: 31,  order: 20 },
  { name: 'Ecclesiastes', abbreviations: ['ecc','eccl','qoh'],           testament: 'OLD', chapters: 12,  order: 21 },
  { name: 'Song of Songs',abbreviations: ['sng','son','sos','ss'],       testament: 'OLD', chapters: 8,   order: 22 },
  { name: 'Isaiah',       abbreviations: ['isa','is'],                   testament: 'OLD', chapters: 66,  order: 23 },
  { name: 'Jeremiah',     abbreviations: ['jer','je'],                   testament: 'OLD', chapters: 52,  order: 24 },
  { name: 'Lamentations', abbreviations: ['lam','la'],                   testament: 'OLD', chapters: 5,   order: 25 },
  { name: 'Ezekiel',      abbreviations: ['ezk','eze','ezek'],           testament: 'OLD', chapters: 48,  order: 26 },
  { name: 'Daniel',       abbreviations: ['dan','da','dn'],              testament: 'OLD', chapters: 12,  order: 27 },
  { name: 'Hosea',        abbreviations: ['hos','ho'],                   testament: 'OLD', chapters: 14,  order: 28 },
  { name: 'Joel',         abbreviations: ['jol','joe','jl'],             testament: 'OLD', chapters: 3,   order: 29 },
  { name: 'Amos',         abbreviations: ['amo','am'],                   testament: 'OLD', chapters: 9,   order: 30 },
  { name: 'Obadiah',      abbreviations: ['oba','ob'],                   testament: 'OLD', chapters: 1,   order: 31 },
  { name: 'Jonah',        abbreviations: ['jon','jnh'],                  testament: 'OLD', chapters: 4,   order: 32 },
  { name: 'Micah',        abbreviations: ['mic','mi'],                   testament: 'OLD', chapters: 7,   order: 33 },
  { name: 'Nahum',        abbreviations: ['nam','na','nah'],             testament: 'OLD', chapters: 3,   order: 34 },
  { name: 'Habakkuk',     abbreviations: ['hab','hb'],                   testament: 'OLD', chapters: 3,   order: 35 },
  { name: 'Zephaniah',    abbreviations: ['zep','zph'],                  testament: 'OLD', chapters: 3,   order: 36 },
  { name: 'Haggai',       abbreviations: ['hag','hg'],                   testament: 'OLD', chapters: 2,   order: 37 },
  { name: 'Zechariah',    abbreviations: ['zec','zch','zech'],           testament: 'OLD', chapters: 14,  order: 38 },
  { name: 'Malachi',      abbreviations: ['mal','ml'],                   testament: 'OLD', chapters: 4,   order: 39 },
  { name: 'Matthew',      abbreviations: ['mat','mt','matt'],            testament: 'NEW', chapters: 28,  order: 40 },
  { name: 'Mark',         abbreviations: ['mrk','mk','mar'],             testament: 'NEW', chapters: 16,  order: 41 },
  { name: 'Luke',         abbreviations: ['luk','lk'],                   testament: 'NEW', chapters: 24,  order: 42 },
  { name: 'John',         abbreviations: ['jhn','jn','joh'],             testament: 'NEW', chapters: 21,  order: 43 },
  { name: 'Acts',         abbreviations: ['act','ac'],                   testament: 'NEW', chapters: 28,  order: 44 },
  { name: 'Romans',       abbreviations: ['rom','ro','rm'],              testament: 'NEW', chapters: 16,  order: 45 },
  { name: '1 Corinthians',abbreviations: ['1co','1cor','1corinthians'],  testament: 'NEW', chapters: 16,  order: 46 },
  { name: '2 Corinthians',abbreviations: ['2co','2cor','2corinthians'],  testament: 'NEW', chapters: 13,  order: 47 },
  { name: 'Galatians',    abbreviations: ['gal','ga'],                   testament: 'NEW', chapters: 6,   order: 48 },
  { name: 'Ephesians',    abbreviations: ['eph','ep'],                   testament: 'NEW', chapters: 6,   order: 49 },
  { name: 'Philippians',  abbreviations: ['php','phi','phil'],           testament: 'NEW', chapters: 4,   order: 50 },
  { name: 'Colossians',   abbreviations: ['col','co'],                   testament: 'NEW', chapters: 4,   order: 51 },
  { name: '1 Thessalonians',abbreviations:['1th','1thess','1ths'],       testament: 'NEW', chapters: 5,   order: 52 },
  { name: '2 Thessalonians',abbreviations:['2th','2thess','2ths'],       testament: 'NEW', chapters: 3,   order: 53 },
  { name: '1 Timothy',    abbreviations: ['1ti','1tim','1tm'],           testament: 'NEW', chapters: 6,   order: 54 },
  { name: '2 Timothy',    abbreviations: ['2ti','2tim','2tm'],           testament: 'NEW', chapters: 4,   order: 55 },
  { name: 'Titus',        abbreviations: ['tit','ti'],                   testament: 'NEW', chapters: 3,   order: 56 },
  { name: 'Philemon',     abbreviations: ['phm','phile','phlm'],         testament: 'NEW', chapters: 1,   order: 57 },
  { name: 'Hebrews',      abbreviations: ['heb','he'],                   testament: 'NEW', chapters: 13,  order: 58 },
  { name: 'James',        abbreviations: ['jas','ja','jm'],              testament: 'NEW', chapters: 5,   order: 59 },
  { name: '1 Peter',      abbreviations: ['1pe','1pet','1pt'],           testament: 'NEW', chapters: 5,   order: 60 },
  { name: '2 Peter',      abbreviations: ['2pe','2pet','2pt'],           testament: 'NEW', chapters: 3,   order: 61 },
  { name: '1 John',       abbreviations: ['1jn','1jo','1joh'],           testament: 'NEW', chapters: 5,   order: 62 },
  { name: '2 John',       abbreviations: ['2jn','2jo','2joh'],           testament: 'NEW', chapters: 1,   order: 63 },
  { name: '3 John',       abbreviations: ['3jn','3jo','3joh'],           testament: 'NEW', chapters: 1,   order: 64 },
  { name: 'Jude',         abbreviations: ['jud','jude'],                 testament: 'NEW', chapters: 1,   order: 65 },
  { name: 'Revelation',   abbreviations: ['rev','re','rv'],              testament: 'NEW', chapters: 22,  order: 66 },
]

const BOOK_MAP = new Map<string, BookMeta>()
for (const book of BIBLE_BOOKS) {
  BOOK_MAP.set(book.name.toLowerCase(), book)
  for (const abbr of book.abbreviations) {
    BOOK_MAP.set(abbr.toLowerCase(), book)
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

export function normalizeBookName(input: string): string {
  const book = BOOK_MAP.get(input.toLowerCase().trim())
  return book?.name ?? input
}

export function getBookOrder(book: string): number {
  return BOOK_MAP.get(book.toLowerCase())?.order ?? 0
}

export function getBooksInTestament(testament: Testament): BookMeta[] {
  return BIBLE_BOOKS.filter(b => b.testament === testament)
}

export function getAllBooks(): BookMeta[] {
  return BIBLE_BOOKS
}

export interface VerseRef {
  book: string
  chapter: number
  verse?: number
}

/**
 * Parses verse references:
 *   "John 3:16"  → { book: "John", chapter: 3, verse: 16 }
 *   "Jn 3:16"   → { book: "John", chapter: 3, verse: 16 }
 *   "JHN.3.16"  → { book: "John", chapter: 3, verse: 16 }
 *   "Genesis 1" → { book: "Genesis", chapter: 1 }
 */
export function parseVerseRef(ref: string): VerseRef | null {
  const cleaned = ref.trim().replace(/\./g, ' ')
  // Matches: (optional number)(name)(space)(chapter)(:verse)?
  const match = cleaned.match(/^(\d?\s*\w+(?:\s+\w+)*?)\s+(\d+)(?::(\d+))?$/i)
  if (!match) return null

  const [, bookRaw, chapterStr, verseStr] = match
  const bookMeta = BOOK_MAP.get(bookRaw.toLowerCase().replace(/\s+/g, ' ').trim())
  if (!bookMeta) return null

  return {
    book: bookMeta.name,
    chapter: parseInt(chapterStr, 10),
    ...(verseStr ? { verse: parseInt(verseStr, 10) } : {}),
  }
}

export function formatVerseRef(book: string, chapter: number, verse?: number): string {
  if (verse != null) return `${book} ${chapter}:${verse}`
  return `${book} ${chapter}`
}
