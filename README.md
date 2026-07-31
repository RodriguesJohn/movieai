# MovieAI / Lobby

AI film concierge — mood picks, poster catalog, and a side chat agent.

## Local

```bash
cd web
cp .env.example .env   # add OPENAI_API_KEY=
npm install
npm run dev
```

Open http://127.0.0.1:5173

## Deploy on Vercel

**Recommended:** In the Vercel project → Settings → General → **Root Directory** = `web`.

Also add Environment Variable `OPENAI_API_KEY` (Production + Preview).

The repo-root `vercel.json` builds `web/` if Root Directory stays `/`. SPA routes rewrite to `index.html` so client paths like `/movie/123` do not 404.
