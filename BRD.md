# BRD — Crypto & Macro News Radar (MVP)

- Normalize, dedupe, classify (topic), summarize (short + long), sentiment score.
- Full‑text search + filters (time, topic, entity, sentiment, source).
- Realtime alerts by rule (keyword/entity/topic/sentiment) → email/Telegram/Webhook.
- Basic entity pages (token/company/person) with recent news timeline.

## 4) Non‑Goals (MVP)

- Price charts/TA, trading execution, portfolio tracking.
- Fancy dashboards or multi-tenant billing.
- Deep LLM research/Q&A over entire internet.

## 5) Scope (In)

- Source connectors (RSS, JSON APIs, webhooks), ingestion scheduler.
- Content pipeline: clean → enrich → embed → store.
- API (REST + WS) + minimal FE.
- Auth (API key + JWT), basic RBAC: `admin`, `user`.

## 6) Success & KPIs

- TTD (time-to-digest) < 60s from publish to summary.
- Dedupe precision > 95% within 1h window.
- Alert latency p95 < 10s.
- Weekly active users; alert click‑through.
- Coverage: ≥ 90% of curated source list active daily.

## 7) Constraints & Assumptions

- Respect robots.txt and TOS; prefer official feeds/APIs.
- Rate limits: backoff + caching.
- LLM costs capped via batching and short contexts.
- Storage: 30 days hot, 365 days warm.

## 8) Key Risks & Mitigations

- **Hallucinations** — Keep summaries grounded with quoted bullets + source links.
- **Spam/Scams** — Source allowlist + heuristic scoring.
- **Duplicates** — Hash title+url+shingles; vector near‑dup check.
- **Latency** — Parallel ingestion; queue; incremental summaries.
- **Legal** — Store URLs, excerpts; no full scraping beyond fair use.

## 9) User Flows (MVP)

1. User opens Home → sees Top Stories (by impact/engagement).
2. Click story → detail with multi‑source threads, summary, tags, entities, sentiment, timeline.
3. Create Alert → choose query, entities, sentiment, channels.
4. Daily Digest email → top 10 with sources.

## 10) Milestones

- **M1 (Week 1–2)**: Sources, ingestion, storage, REST `/articles` + `/search`.
- **M2 (Week 3)**: Dedupe + summaries + entities.
- **M3 (Week 4)**: Alerts (email/Telegram/webhook) + WS stream.
- **M4 (Week 5)**: Minimal FE app + deploy + observability.

## 11) Acceptance Criteria

- Given a new article, pipeline stores, tags, summarizes within 60s.
- Search supports `q`, `topic[]`, `entity[]`, `sentiment`, `since`, `until`, `source[]`.
- Alerts fire reliably with retries + audit log.
- Every UI item cites its sources.
