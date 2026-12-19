# pgvector Memory Example

Standalone note for storing agent memory with pgvector.

See the full SQL example in the blockwave-modules repository:

https://github.com/minikwave/blockwave-modules/blob/main/examples/softagent-pgvector.sql

## Principles
- HNSW index recommended
- Tune `hnsw.ef_search` at query time
- No SoftAgent core dependency
- Works with Aiven Postgres
