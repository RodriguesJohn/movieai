# Lobby (MovieAIApp web)

React web app for the MovieAIApp discovery PRD: mood → tonight’s pick with reason → detail → local saves.

## Run

```bash
cd web
npm install
npm run dev
```

## What’s in v1

- Ask screen with free-text mood + vibe chips
- Concierge results: one primary pick, mood forks (warmer/darker/faster/slower), alternatives
- Title detail with explainable “why”
- Saved list in `localStorage` (no accounts)
- Empty / loading / no-match / not-found states
- TMDb-grounded catalog IDs + poster attribution

## Stack

Vite · React 19 · TypeScript · React Router

Catalog is a curated local set of real TMDb titles (no API key required for the prototype). Live TMDb search can replace `src/lib/recommend.ts` later.
