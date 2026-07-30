# Tools and integrations

## In use today

| Tool | Role |
|------|------|
| **Cursor** | Local development and Discovery doc authoring |
| **This `discovery/` folder** | Product source of truth (pre-GitHub) |
| **Vite / React** | Web app in `web/` |
| **TMDb** (catalog + images) | Grounded title IDs and posters; attribution in UI footer |
| **OpenAI** (`OPENAI_API_KEY` in `web/.env`) | Side chat agent via `/api/chat` Vite middleware — key never sent to the browser |

## Secrets and config

- `web/.env` — local secrets (gitignored). `OPENAI_API_KEY=` required for chat.
- `web/.env.example` — template without values.
- Do **not** prefix the OpenAI key as `VITE_…`; that would ship it to the browser.
- Restart `npm run dev` after changing `.env` so the chat middleware reloads the key.

Related: [tech-stack.md](tech-stack.md), [open-questions.md](../prd/open-questions.md).
