import b from 'benny'
import {
  versions,
  buildIndex,
  searchShort,
  searchCommon,
  searchLong,
  DOCUMENT_COUNT
} from './src/get-alternatives.js'

const labels = {
  zbsearch: `ZBSearch ${versions.zbsearch}`,
  orama: `Orama ${versions.orama}`,
  flexsearch: `FlexSearch ${versions.flexsearch}`,
  minisearch: `MiniSearch ${versions.minisearch}`,
  lunr: `Lunr ${versions.lunr}`
}

const engines = ['zbsearch', 'orama', 'flexsearch', 'minisearch', 'lunr']
const datasetLabel = `${DOCUMENT_COUNT.toLocaleString()} docs`

function compare(suiteName, cases) {
  return b.suite(
    suiteName,
    ...engines.map((engine) => b.add(labels[engine], cases[engine])),
    b.cycle(),
    b.complete(),
    b.save({ file: suiteName, version: '1.0.0' }),
    b.save({ file: suiteName, format: 'chart.html' })
  )
}

await compare(`build index (${datasetLabel})`, buildIndex)
await compare(`search short query (${datasetLabel})`, searchShort)
await compare(`search common query (${datasetLabel})`, searchCommon)
await compare(`search long query (${datasetLabel})`, searchLong)
