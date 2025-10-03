# CONNECTORS

### Goals (MVP)

- Pull from allow‑listed RSS/Atom feeds.
- Convert to a normalized shape: `{ url, title, source, publishedAt, content? }`.
- Push into queue → normalize → dedupe → emit event/log.

### Rate Limits & Backoff

- Default: 60–300s per source.
- Retry with exponential backoff (2^n \* 1s) up to 5 attempts.

### Mapping

- `item.link` → `url`
- `item.title` → `title`
- `feed.title` host → `source`
- `item.isoDate || item.pubDate` → `publishedAt`
- `item.content || contentSnippet` → `content`

### Observability

- Metrics: ingest count, p95 latency, dedupe ratio.
- Logs: pino. Attach `source`, `jobId`, `durationMs`.

### Security

- Source allowlist; never fetch outside.
- Respect robots.txt & feed TOS.
