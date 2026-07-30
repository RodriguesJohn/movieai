import type { Plugin } from 'vite'
import { loadEnv } from 'vite'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import OpenAI from 'openai'

type ChatMessage = { role: 'user' | 'assistant' | 'system'; content: string }

const __dirname = dirname(fileURLToPath(import.meta.url))

function loadCatalogText() {
  const raw = readFileSync(join(__dirname, 'catalog.json'), 'utf8')
  const catalog = JSON.parse(raw) as {
    id: number
    title: string
    year: number
    moods: string[]
    vibe: string
  }[]
  return catalog
    .map(
      (m) =>
        `- [${m.id}] ${m.title} (${m.year}) · moods: ${m.moods.join(', ')} · ${m.vibe}`,
    )
    .join('\n')
}

function readBody(req: import('http').IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (c) => chunks.push(Buffer.from(c)))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function resolveApiKey(root: string, mode: string) {
  const env = loadEnv(mode, root, '')
  if (env.OPENAI_API_KEY?.trim()) return env.OPENAI_API_KEY.trim()
  if (process.env.OPENAI_API_KEY?.trim()) return process.env.OPENAI_API_KEY.trim()

  const envPath = join(root, '.env')
  if (existsSync(envPath)) {
    const raw = readFileSync(envPath, 'utf8')
    const match = raw.match(/^\s*OPENAI_API_KEY\s*=\s*(.+)\s*$/m)
    if (match?.[1]) {
      return match[1].trim().replace(/^['"]|['"]$/g, '')
    }
  }
  return ''
}

export function lobbyChatApi(): Plugin {
  return {
    name: 'lobby-chat-api',
    configureServer(server) {
      const apiKey = resolveApiKey(server.config.root, server.config.mode)
      const catalogText = loadCatalogText()

      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/chat') || req.method !== 'POST') {
          next()
          return
        }

        res.setHeader('Content-Type', 'application/json')

        if (!apiKey) {
          res.statusCode = 500
          res.end(
            JSON.stringify({
              error:
                'OPENAI_API_KEY is missing. Add it to web/.env and restart the dev server.',
            }),
          )
          return
        }

        try {
          const body = JSON.parse(await readBody(req)) as {
            messages?: ChatMessage[]
          }
          const messages = body.messages ?? []
          if (!Array.isArray(messages) || messages.length === 0) {
            res.statusCode = 400
            res.end(JSON.stringify({ error: 'messages array required' }))
            return
          }

          const openai = new OpenAI({ apiKey })
          const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            temperature: 0.7,
            messages: [
              {
                role: 'system',
                content: `You are Lobby, a concise film concierge inside a movie recommendation web app.
Help the user decide what to watch tonight. Prefer titles from THIS catalog (use the numeric id in brackets when you recommend):

${catalogText}

Rules:
- Recommend only from the catalog above unless the user asks about something outside it—then say it is not in Lobby yet.
- When you recommend, include the movie id like [[id:496243]] so the UI can link to it.
- Give a short honest reason for each pick (mood, pacing, tone). Offer 1–3 titles, not a dump.
- Keep replies tight and conversational. No markdown tables.
- If the user is vague, ask one clarifying question OR make a confident pick and say what assumption you made.`,
              },
              ...messages
                .filter((m) => m.role === 'user' || m.role === 'assistant')
                .map((m) => ({ role: m.role, content: m.content })),
            ],
          })

          const reply =
            completion.choices[0]?.message?.content?.trim() ||
            'I could not form a reply. Try again.'

          res.statusCode = 200
          res.end(JSON.stringify({ reply }))
        } catch (err) {
          const message =
            err instanceof Error ? err.message : 'Chat request failed'
          res.statusCode = 500
          res.end(JSON.stringify({ error: message }))
        }
      })
    },
  }
}
