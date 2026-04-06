import { PrismaClient } from '@prisma/client'
import { readFileSync } from 'fs'
import { resolve } from 'path'

const prisma = new PrismaClient()

interface StrongsRecord {
  strongsNumber: string
  originalWord: string
  transliteration: string
  pronunciation?: string
  definition: string
  extendedDefinition?: string
  language: 'GREEK' | 'HEBREW'
}

async function main() {
  const dataPath = resolve(__dirname, 'strongs-data.json')
  console.log(`Reading Strong's data from ${dataPath}`)

  const raw = readFileSync(dataPath, 'utf-8')
  const records: StrongsRecord[] = JSON.parse(raw)
  console.log(`Loaded ${records.length} entries`)

  const BATCH = 500
  let imported = 0

  for (let i = 0; i < records.length; i += BATCH) {
    const batch = records.slice(i, i + BATCH)
    await prisma.$transaction(
      batch.map(r =>
        prisma.strongsLexicon.upsert({
          where: { strongsNumber: r.strongsNumber },
          create: {
            strongsNumber: r.strongsNumber,
            originalWord: r.originalWord,
            transliteration: r.transliteration,
            pronunciation: r.pronunciation,
            definition: r.definition,
            extendedDefinition: r.extendedDefinition,
            language: r.language,
          },
          update: {
            originalWord: r.originalWord,
            transliteration: r.transliteration,
            pronunciation: r.pronunciation,
            definition: r.definition,
            extendedDefinition: r.extendedDefinition,
          },
        })
      )
    )
    imported += batch.length
    console.log(`Imported ${imported}/${records.length}`)
  }

  console.log('Strong\'s import complete.')
}

main()
  .catch(err => { console.error(err); process.exit(1) })
  .finally(() => prisma.$disconnect())
