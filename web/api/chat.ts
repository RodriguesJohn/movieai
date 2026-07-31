import type { VercelRequest, VercelResponse } from '@vercel/node'
import { handleChat } from '../server/chatHandler'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  try {
    const result = await handleChat(req.body?.messages ?? [])
    res.status(result.status).json(result.body)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Chat request failed'
    res.status(500).json({ error: message })
  }
}
