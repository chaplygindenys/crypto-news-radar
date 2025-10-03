---

## FE_GUIDE.md

```markdown
# Frontend Guide — Crypto & Macro News Radar

## Stack

- React + Vite + TypeScript
- TanStack Query (server state), Zustand (local state)
- TailwindCSS (+ headless UI), React Router
- Markdown rendering for summaries; dayjs

## Folders

src/ app/ (routes, layout, error boundaries) components/ (cards, lists, badges, charts) features/ articles/ (query, list, detail) alerts/ (form, list) entities/ (profile) lib/ (api client, auth, utils) store/ (zustand slices) styles/
```

## API Client

- Wrap fetch with baseURL, auth header, retry (exponential backoff), abort controllers.
- Query keys: `['articles', params]`, `['article', id]`, `['entities', params]`, `['alerts']`.

## Routing

- `/` Top Stories
- `/article/:id`
- `/entities/:id`
- `/alerts`

## UI Patterns

- Cards with source + time‑ago + badges (topics, sentiment). Always show source link.
- Skeletons for lists + details; error toasts with retry.
- Filters panel: time window, sources (multi‑select), topics, sentiment.

## Realtime

- WS client with auto‑reconnect; update toast: “New stories — Refresh”.

## Accessibility & i18n

- Keyboard navigation for lists; `aria-live` for alert fires.
- Locale files for labels; relative time; 24h/12h via user pref.

## Testing

- Vitest + React Testing Library: critical flows (list render, filter, alert create).
- Cypress for E2E smoke: ingest → list → open → create alert → receive mock webhook.

## Performance

- Virtualized lists for long feeds.
- Image lazy loading; avoid heavy markdown features.
- Cache query results by params; set `staleTime` (e.g., 30s).

## Copilot Prompts (ready to paste)

- _Component scaffold_: “Create a `<ArticleCard>` that shows title, source favicon, time‑ago, sentiment badge, and opens `/article/:id` on click.”
- _Query hook_: “Write a `useArticles(params)` hook with TanStack Query that accepts `{ q, topic, entity, sentiment, since, until }` and paginates by cursor.”
- _Alert form_: “Build a controlled form with zod that posts to `/alerts` and shows success toast.”

## Definition of Done (FE)

- Data states (loading/empty/error) handled.
- Keyboard + screen reader OK.
- Telemetry event on key actions.
- All text selectable; links open in new tab when external.
