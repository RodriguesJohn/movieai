# Tech stack

## Current state

Web prototype lives in [`web/`](../../web/).

| Layer | Choice | Why |
|-------|--------|-----|
| Client | **React 19** + **Vite** + **TypeScript** | Fast web vertical slice for the PRD core loop |
| Routing | **React Router** | Ask → results → detail → saved |
| Styling | Custom CSS (design tokens) | Distinctive cinema-lobby look without generic UI kit defaults |
| Catalog | Curated local TMDb-grounded titles | Real IDs/posters without requiring an API key for v1 demo |
| Persistence | `localStorage` watchlist | Saves in scope without accounts (R5 / PRD) |
| AI / ranking | Keyword + mood scoring in `recommend.ts` | Prototype stand-in for LLM/ranking pipeline |

## Still open

TODO: Live TMDb (or other) API for search beyond the curated set.
TODO: Hosted LLM for natural-language understanding.
TODO: Mobile (Expo/native) if product expands beyond web.
TODO: Auth / sync if accounts become in scope.
TODO: Analytics and error monitoring.

Related: [tools-and-integrations.md](tools-and-integrations.md), [design-requirements.md](../design/design-requirements.md).
