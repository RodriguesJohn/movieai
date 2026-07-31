import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import OpenAI from 'openai'

type ChatMessage = { role: 'user' | 'assistant' | 'system'; content: string }

function resolveCatalogPath() {
  const candidates = [
    join(process.cwd(), 'server', 'catalog.json'),
    join(process.cwd(), 'web', 'server', 'catalog.json'),
  ]
  for (const path of candidates) {
    try {
      return readFileSync(path, 'utf8')
    } catch {
      /* try next */
    }
  }
  throw new Error('catalog.json not found')
}

function catalogText() {
  const catalog = JSON.parse(resolveCatalogPath()) as {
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

export async function handleChat(messages: ChatMessage[]) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return {
      status: 500,
      body: {
        error:
          'OPENAI_API_KEY is missing. Add it in Vercel Project Settings → Environment Variables.',
      },
    }
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return { status: 400, body: { error: 'messages array required' } }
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

${catalogText()}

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

  return { status: 200, body: { reply } }
}
