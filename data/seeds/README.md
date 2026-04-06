# BibleOS Data Seeds

## Prerequisites

- PostgreSQL running (via `docker compose up -d` in `infra/`)
- `.env` file configured at repo root
- `pnpm install` completed
- Prisma migrated: `pnpm --filter @bibleos/api exec prisma migrate dev --name init`

## Scripts

### 1. Import Strong's Concordance

Imports the full Strong's Greek (G1–G5624) and Hebrew (H1–H8674) lexicon entries into the `StrongsLexicon` table.

```bash
cd /path/to/bibleos
pnpm tsx data/seeds/import-strongs.ts
```

Expects a JSON file at `data/seeds/strongs-data.json` with shape:
```json
[
  {
    "strongsNumber": "G1",
    "originalWord": "Α",
    "transliteration": "Alpha",
    "pronunciation": "al'-fah",
    "definition": "the first letter of the Greek alphabet",
    "extendedDefinition": "Alpha: the first letter...",
    "language": "GREEK"
  }
]
```

### 2. Index Bible verses into Elasticsearch

After importing Bible translations into Postgres, run this to sync verses into Elasticsearch for full-text search:

```bash
pnpm tsx data/scripts/index-bible.ts
```

## Obtaining Source Data

- **Strong's Concordance JSON**: Available from open-source projects such as `openscriptures/strongs` on GitHub.
- **Bible Translation Text**: Ensure you have the appropriate license for any translation you import. The World English Bible (WEB) and KJV are public domain.
