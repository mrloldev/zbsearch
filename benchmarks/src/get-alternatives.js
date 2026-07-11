import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import * as orama from '@orama/orama'
import * as zbsearch from 'zbsearch'
import FlexSearch from 'flexsearch'
import MiniSearch from 'minisearch'
import lunr from 'lunr'
import dataset from './dataset.json' with { type: 'json' }

const require = createRequire(import.meta.url)

// Some packages (e.g. flexsearch) don't expose ./package.json via exports,
// so resolve the manifest from the module's own directory instead.
function packageVersion(name) {
  try {
    return require(`${name}/package.json`).version
  } catch {
    const entry = require.resolve(name)
    const dir = entry.slice(0, entry.lastIndexOf('node_modules') + 'node_modules'.length)
    return JSON.parse(readFileSync(`${dir}/${name}/package.json`, 'utf8')).version
  }
}

export const versions = {
  zbsearch: packageVersion('zbsearch'),
  orama: packageVersion('@orama/orama'),
  flexsearch: packageVersion('flexsearch'),
  minisearch: packageVersion('minisearch'),
  lunr: packageVersion('lunr')
}

export const DOCUMENT_COUNT = dataset.length

// The dataset ships without ids; assign a stable string id per record so
// every engine indexes and returns comparable documents (ZBSearch/Orama
// require string document ids).
const documents = dataset.map((record, index) => ({ id: String(index), ...record }))

const schema = {
  title: 'string',
  description: 'string',
  rating: 'number',
  genres: 'enum[]'
}

const queries = {
  short: 'Legend of Zelda',
  common: 'open world adventure',
  long: 'classic run and gun action game focused on intense boss battles'
}

// --- ZBSearch ------------------------------------------------------------

const zbDb = zbsearch.create({ schema })
zbsearch.insertMultiple(zbDb, documents, 100)

// --- Orama ---------------------------------------------------------------

const oramaDb = orama.create({ schema })
orama.insertMultiple(oramaDb, documents, 100)

// --- FlexSearch ----------------------------------------------------------
// Document index over the same title + description fields.

const flexDb = new FlexSearch.Document({
  document: {
    id: 'id',
    index: ['title', 'description']
  },
  tokenize: 'forward'
})
for (const doc of documents) {
  flexDb.add(doc)
}

// --- MiniSearch ----------------------------------------------------------

const miniDb = new MiniSearch({
  fields: ['title', 'description'],
  storeFields: ['title']
})
miniDb.addAll(documents)

// --- Lunr ----------------------------------------------------------------
// Lunr indexes are immutable once built.

const lunrDb = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('description')
  for (const doc of documents) {
    this.add(doc)
  }
})

// Lunr throws on its query-syntax metacharacters, so keep the term plain.
function lunrSafe(term) {
  return term.replace(/[:~^*+\-()]/g, ' ')
}

function makeCase(term) {
  return {
    zbsearch: () => zbsearch.search(zbDb, { term }),
    orama: () => orama.search(oramaDb, { term }),
    flexsearch: () => flexDb.search(term, { limit: 10 }),
    minisearch: () => miniDb.search(term),
    lunr: () => lunrDb.search(lunrSafe(term))
  }
}

export const searchShort = makeCase(queries.short)
export const searchCommon = makeCase(queries.common)
export const searchLong = makeCase(queries.long)

export const buildIndex = {
  zbsearch: () => {
    const db = zbsearch.create({ schema })
    zbsearch.insertMultiple(db, documents, 100)
  },
  orama: () => {
    const db = orama.create({ schema })
    orama.insertMultiple(db, documents, 100)
  },
  flexsearch: () => {
    const db = new FlexSearch.Document({
      document: { id: 'id', index: ['title', 'description'] },
      tokenize: 'forward'
    })
    for (const doc of documents) db.add(doc)
  },
  minisearch: () => {
    const db = new MiniSearch({
      fields: ['title', 'description'],
      storeFields: ['title']
    })
    db.addAll(documents)
  },
  lunr: () => {
    lunr(function () {
      this.ref('id')
      this.field('title')
      this.field('description')
      for (const doc of documents) this.add(doc)
    })
  }
}
