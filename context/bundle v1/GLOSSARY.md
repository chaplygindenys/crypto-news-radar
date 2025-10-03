# Glossary — Crypto & Macro News Radar

**Source** — Origin domain/feed or webhook sender.
**Ingestion** — Fetching items from sources on schedule.
**Normalization** — Clean HTML, extract text, canonicalize URL, detect language.
**Deduplication** — Grouping near‑identical items; keep one canonical article.
**Shingles** — Overlapping n‑grams used for near‑duplicate detection.
**MinHash** — Probabilistic technique to estimate Jaccard similarity for shingles.
**Embedding** — Vector representation for semantic similarity/search.
**Entity** — Token/company/person/protocol recognized in text.
**Topic** — High‑level category/tag (e.g., ETFs, L2s, Regulation, DeFi Hacks).
**Sentiment** — Polarity score: negative/neutral/positive (or −1..+1).
**Summary** — LLM‑generated abstract with citations.
**Alert** — Rule that triggers notifications when new items match.
**Rule Filters** — Constraints like entities, topics, sources, sentiment, time.
**Throttle** — Minimum interval between two alerts from same rule.
**WS (WebSocket)** — Realtime push channel for updates.
**Webhook** — HTTP POST to client endpoint on events; signed via HMAC.
**DLQ (Dead Letter Queue)** — Queue for failed messages to reprocess.
**TTD (Time‑to‑Digest)** — Time from publish to summarized & served.
**Allowlist** — Approved sources; blocklist is rejected list.
**Grounding** — Citing sources to prevent LLM hallucination.
**ETL** — Extract, Transform, Load pipeline.
**Backoff** — Retry with increasing delay; jitter to avoid thundering herd.
**p95/p99** — 95th/99th percentile latency.
**Idempotent** — Safe to retry without duplicating effects.
**Observability** — Logs, metrics, traces for system health.
**RBAC** — Role‑based access control.
**HMAC** — Keyed hash for verifying payload integrity.
