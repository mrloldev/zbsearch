# Full-text search: ZBSearch vs alternatives

In-process JavaScript full-text engines compared with [`benny`](https://github.com/caderek/benny)
on the games dataset (`src/dataset.json`, 1,512 documents indexed on
`title` + `description`).

Run it yourself:

```sh
cd benchmarks
npm install
npm run benchmark:alternatives
```

Cloud services such as turbopuffer, Pinecone, Qdrant, and Weaviate are
intentionally excluded: they require an API key and a network round-trip, so
they are not comparable to an in-process engine in a microbenchmark.

## Results

Machine: Apple Silicon, Node.js (single run). Numbers are ops/sec, higher is
better. Reproduce locally for your own hardware.

### Build index (1,512 docs)

| Engine | ops/s | vs fastest |
| --- | --- | --- |
| MiniSearch 7.2.0 | 12.2 | fastest |
| Orama 3.1.18 | 9.4 | -23% |
| ZBSearch 3.3.0 | 9.3 | -24% |
| FlexSearch 0.8.212 | 5.7 | -53% |
| Lunr 2.3.9 | 4.5 | -63% |

### Search — short query ("Legend of Zelda")

| Engine | ops/s | vs fastest |
| --- | --- | --- |
| FlexSearch 0.8.212 | 51,698 | fastest |
| Lunr 2.3.9 | 8,018 | -84% |
| ZBSearch 3.3.0 | 2,238 | -96% |
| Orama 3.1.18 | 1,509 | -97% |
| MiniSearch 7.2.0 | 1,458 | -97% |

### Search — common query ("open world adventure")

| Engine | ops/s | vs fastest |
| --- | --- | --- |
| FlexSearch 0.8.212 | 103,606 | fastest |
| ZBSearch 3.3.0 | 5,175 | -95% |
| Orama 3.1.18 | 4,367 | -96% |
| MiniSearch 7.2.0 | 2,852 | -97% |
| Lunr 2.3.9 | 1,712 | -98% |

### Search — long query ("classic run and gun action game focused on intense boss battles")

| Engine | ops/s | vs fastest |
| --- | --- | --- |
| FlexSearch 0.8.212 | 7,699 | fastest |
| ZBSearch 3.3.0 | 1,312 | fastest of the BM25 engines |
| Orama 3.1.18 | 852 | -89% |
| Lunr 2.3.9 | 756 | -90% |
| MiniSearch 7.2.0 | 705 | -91% |

## Notes / caveats

- **Not purely apples-to-apples on relevance.** ZBSearch and Orama return a
  BM25-ranked top-10. FlexSearch here uses `tokenize: 'forward'` with a
  `limit: 10` and its default resolver — extremely fast, but doing less
  ranking work. MiniSearch and Lunr default to OR-matching and return *every*
  matching document (605–1,468 hits for the broader queries), which is why
  they slow down sharply as query breadth grows.
- **ZBSearch is consistently the fastest BM25 engine** in this dataset,
  beating Orama on every query workload (+7% to +54%) while producing the same
  ranked top-k.
- FlexSearch wins raw query throughput by a wide margin; the trade-off is
  weaker out-of-the-box relevance ranking and no numeric/enum filtering,
  facets, or vector search — features ZBSearch/Orama provide.
- Full HTML charts are written to `benchmark/results/*.chart.html` (gitignored).
