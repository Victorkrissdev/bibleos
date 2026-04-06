import { PrismaClient } from '@prisma/client'
import { createIndex, indexVerses } from '@bibleos/search-engine'
import type { SearchResult } from '@bibleos/types'

const prisma = new PrismaClient()
const BATCH = 1000

async function main() {
  console.log('Creating Elasticsearch index...')
  await createIndex()
  console.log('Index ready.')

  const translations = await prisma.translation.findMany()
  if (translations.length === 0) {
    console.error('No translations found in database. Import Bible data first.')
    process.exit(1)
  }

  for (const translation of translations) {
    console.log(`Indexing translation: ${translation.code} (${translation.name})`)
    let skip = 0
    let total = 0

    while (true) {
      const verses = await prisma.bibleVerse.findMany({
        where: { translationId: translation.id },
        orderBy: [{ book: 'asc' }, { chapter: 'asc' }, { verse: 'asc' }],
        take: BATCH,
        skip,
      })

      if (verses.length === 0) break

      const docs: SearchResult[] = verses.map(v => ({
        id: v.id,
        book: v.book,
        chapter: v.chapter,
        verse: v.verse,
        text: v.text,
        translation: translation.code,
        testament: v.testament as 'OT' | 'NT',
        highlight: '',
        score: 0,
      }))

      await indexVerses(docs)
      total += verses.length
      skip += BATCH
      console.log(`  ${translation.code}: indexed ${total} verses`)
    }

    console.log(`  Done: ${translation.code}`)
  }

  console.log('Elasticsearch indexing complete.')
}

main()
  .catch(err => { console.error(err); process.exit(1) })
  .finally(() => prisma.$disconnect())
