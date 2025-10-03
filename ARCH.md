# Architecture — Crypto & Macro News Radar

- **Enricher**: topics (keyword + rules), entities (dictionary + fuzzy), sentiment, LLM summary.
- **API Service** (NestJS): REST/WS, auth (JWT/API key), search, alerts.
- **Alert Service**: rules engine, schedules, channel dispatch (email/Telegram/webhook) with retry.

## Storage

- **Postgres**: articles (metadata), entities, alerts, users.
- **OpenSearch/PG trigram**: full‑text; optional embeddings.
- **Redis**: queues, caches, rate limits, WS pub/sub.

## Queue/Stream

- NATS or RabbitMQ. Topics: `ingest.raw`, `article.normalized`, `article.enriched`, `alert.fire`.

## Data Model (simplified)

- `articles(id, url, title, source, published_at, fetched_at, text, lang, summary, sentiment, topics[], entity_ids[], duplicate_of)`
- `entities(id, type, name, aliases[], tickers[], chains[])`
- `alerts(id, user_id, name, query, filters, channels, throttle_sec, active)`

## Sequences

**New Item**

1. Ingest → store raw → normalize.
2. Deduper returns canonical `duplicate_of` or new id.
3. Enricher adds topics/entities/sentiment/summary.
4. Index for search; emit WS `news.update`.
5. Alert engine evals rules → deliver.

## Security & Compliance

- Source allowlist; HMAC signatures for webhooks.
- Secrets via env/SM; per‑user API keys; RBAC.
- PII‑free by design; only emails/usernames.

## Observability

- Structured logs; per‑stage latency metrics; DLQ for failures.
- Dashboards: ingest rate, dedupe ratio, alert latency.

## Deployment

- Docker Compose (dev), Helm (prod).
- Blue/green for API; workers horizontally scalable.

## Cost Controls

- Batch LLM calls; cache summaries; truncate inputs.

## Agency Chain (for Copilot prompts)

- **Planner** → creates source list + rules.
- **Backend Agent** → builds endpoints/schemas/tests.
- **Summarizer Agent** → templates for LLM summaries.
- **QA Agent** → alert replay tests + contract tests.
- **Reviewer** → lint, threat model, cost report.

## Definition of Done (Backend)

- Idempotent ingestion; replay safe.
- At‑least‑once delivery; DLQ monitored.
- 90th percentile end‑to‑end < 60s.
