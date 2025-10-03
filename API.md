# API — Crypto & Macro News Radar

- **Entity**: `{ id, type: 'token'|'company'|'person'|'protocol', name, tickers?, chains?, aliases[] }`
- **Alert**: `{ id, name, query, filters, channels[], isActive, createdAt }`

## Endpoints

### GET /articles

Query: `q, topic, entity, sentiment, source, since, until, limit, cursor, dedup=true|false`
Example: `/articles?q=SEC+ETF&entity=BTC&since=2025-10-01T00:00:00Z&dedup=true`
Response: `{ items: Article[], nextCursor? }`

### GET /articles/{id}

Response: `Article & { raw? , threads: string[], related: Article[] }`

### GET /search

Full‑text + semantic.
Query: `q, k=10, since, until` → `{ items: Article[], nextCursor? }`

### GET /entities

Query: `q, type, limit, cursor` → `{ items: Entity[] }`

### GET /entities/{id}

Response: `Entity & { recent: Article[], topics[], sentimentTrend[] }`

### POST /alerts

Body: `{ name, query, filters?, channels: { email?, telegram?, webhook? }, throttleSec?, isActive? }`
Response: `Alert`

### GET /alerts

List → `{ items: Alert[] }`

### PATCH /alerts/{id}

Partial update; toggle `isActive`.

### WS /stream

Subprotocol JWT. Messages:

- `news.update` → `Article`
- `alert.fire` → `{ alertId, articleId }`

### Webhooks

- Event types: `alert.fire`, `article.created`
- Signature: `X-Signature: sha256=...` (HMAC secret)

## Examples

**Create Alert**

```http
POST /alerts
Content-Type: application/json
{
"name": "BTC ETF",
"query": "(ETF OR 'exchange-traded fund') AND (BTC OR Bitcoin)",
"filters": { "sentiment": ["positive","neutral"], "sources": ["sec.gov","coindesk.com"] },
"channels": { "email": "me@example.com" },
"throttleSec": 300
}
```
Steam

CONNECT wss://api.yourapp.com/v1/stream
SUBSCRIBE { "topic": "alerts" }


Status & Health

GET /health → { status: 'ok', time }

GET /metrics → Prometheus format
