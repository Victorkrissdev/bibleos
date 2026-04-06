const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const BOOKS = {
  1:  { name: 'Genesis',         testament: 'OLD' },
  2:  { name: 'Exodus',          testament: 'OLD' },
  3:  { name: 'Leviticus',       testament: 'OLD' },
  4:  { name: 'Numbers',         testament: 'OLD' },
  5:  { name: 'Deuteronomy',     testament: 'OLD' },
  6:  { name: 'Joshua',          testament: 'OLD' },
  7:  { name: 'Judges',          testament: 'OLD' },
  8:  { name: 'Ruth',            testament: 'OLD' },
  9:  { name: '1 Samuel',        testament: 'OLD' },
  10: { name: '2 Samuel',        testament: 'OLD' },
  11: { name: '1 Kings',         testament: 'OLD' },
  12: { name: '2 Kings',         testament: 'OLD' },
  13: { name: '1 Chronicles',    testament: 'OLD' },
  14: { name: '2 Chronicles',    testament: 'OLD' },
  15: { name: 'Ezra',            testament: 'OLD' },
  16: { name: 'Nehemiah',        testament: 'OLD' },
  17: { name: 'Esther',          testament: 'OLD' },
  18: { name: 'Job',             testament: 'OLD' },
  19: { name: 'Psalms',          testament: 'OLD' },
  20: { name: 'Proverbs',        testament: 'OLD' },
  21: { name: 'Ecclesiastes',    testament: 'OLD' },
  22: { name: 'Song of Solomon', testament: 'OLD' },
  23: { name: 'Isaiah',          testament: 'OLD' },
  24: { name: 'Jeremiah',        testament: 'OLD' },
  25: { name: 'Lamentations',    testament: 'OLD' },
  26: { name: 'Ezekiel',         testament: 'OLD' },
  27: { name: 'Daniel',          testament: 'OLD' },
  28: { name: 'Hosea',           testament: 'OLD' },
  29: { name: 'Joel',            testament: 'OLD' },
  30: { name: 'Amos',            testament: 'OLD' },
  31: { name: 'Obadiah',         testament: 'OLD' },
  32: { name: 'Jonah',           testament: 'OLD' },
  33: { name: 'Micah',           testament: 'OLD' },
  34: { name: 'Nahum',           testament: 'OLD' },
  35: { name: 'Habakkuk',        testament: 'OLD' },
  36: { name: 'Zephaniah',       testament: 'OLD' },
  37: { name: 'Haggai',          testament: 'OLD' },
  38: { name: 'Zechariah',       testament: 'OLD' },
  39: { name: 'Malachi',         testament: 'OLD' },
  40: { name: 'Matthew',         testament: 'NEW' },
  41: { name: 'Mark',            testament: 'NEW' },
  42: { name: 'Luke',            testament: 'NEW' },
  43: { name: 'John',            testament: 'NEW' },
  44: { name: 'Acts',            testament: 'NEW' },
  45: { name: 'Romans',          testament: 'NEW' },
  46: { name: '1 Corinthians',   testament: 'NEW' },
  47: { name: '2 Corinthians',   testament: 'NEW' },
  48: { name: 'Galatians',       testament: 'NEW' },
  49: { name: 'Ephesians',       testament: 'NEW' },
  50: { name: 'Philippians',     testament: 'NEW' },
  51: { name: 'Colossians',      testament: 'NEW' },
  52: { name: '1 Thessalonians', testament: 'NEW' },
  53: { name: '2 Thessalonians', testament: 'NEW' },
  54: { name: '1 Timothy',       testament: 'NEW' },
  55: { name: '2 Timothy',       testament: 'NEW' },
  56: { name: 'Titus',           testament: 'NEW' },
  57: { name: 'Philemon',        testament: 'NEW' },
  58: { name: 'Hebrews',         testament: 'NEW' },
  59: { name: 'James',           testament: 'NEW' },
  60: { name: '1 Peter',         testament: 'NEW' },
  61: { name: '2 Peter',         testament: 'NEW' },
  62: { name: '1 John',          testament: 'NEW' },
  63: { name: '2 John',          testament: 'NEW' },
  64: { name: '3 John',          testament: 'NEW' },
  65: { name: 'Jude',            testament: 'NEW' },
  66: { name: 'Revelation',      testament: 'NEW' },
}

async function main() {
  console.log('Downloading KJV Bible...')
  const res = await fetch('https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json')
  if (!res.ok) throw new Error(`Failed to download: ${res.status}`)
  const data = await res.json()

  // Format: [{ "abbrev": "gn", "book": "Genesis", "chapters": [["verse1",...], ...] }]
  const verses = []
  data.forEach((book, bookIdx) => {
    const bookNum = bookIdx + 1
    book.chapters.forEach((chapter, chapterIdx) => {
      chapter.forEach((text, verseIdx) => {
        verses.push({ b: bookNum, c: chapterIdx + 1, v: verseIdx + 1, t: text })
      })
    })
  })
  console.log(`Downloaded ${verses.length} verses`)

  const translation = await prisma.translation.upsert({
    where: { code: 'kjv' },
    update: {},
    create: {
      code: 'kjv',
      name: 'King James Version',
      language: 'English',
      licenseType: 'OPEN',
    },
  })
  console.log(`Translation ready: ${translation.name}`)

  const BATCH = 500
  let imported = 0

  for (let i = 0; i < verses.length; i += BATCH) {
    const batch = verses.slice(i, i + BATCH)
    await prisma.bibleVerse.createMany({
      data: batch.map(v => ({
        translationId: translation.id,
        book: BOOKS[v.b]?.name ?? `Book ${v.b}`,
        bookOrder: v.b,
        chapter: v.c,
        verse: v.v,
        text: v.t,
        testament: BOOKS[v.b]?.testament ?? 'OLD',
      })),
      skipDuplicates: true,
    })
    imported += batch.length
    process.stdout.write(`\rImported ${imported}/${verses.length} verses`)
  }

  console.log('\nKJV import complete!')
}

main()
  .catch(err => { console.error(err); process.exit(1) })
  .finally(() => prisma.$disconnect())
