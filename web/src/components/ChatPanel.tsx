import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import './ChatPanel.css'

type Msg = { role: 'user' | 'assistant'; content: string }

const STARTERS = [
  'Something cozy for a rainy night',
  'Mind-bending but not bleak',
  'Funny under 2 hours',
  'Date-night romance',
]

function linkifyRecommendations(text: string) {
  const parts: Array<string | { id: number; label: string }> = []
  const re = /\[\[id:(\d+)\]\]/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = re.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    parts.push({ id: Number(match[1]), label: `Open #${match[1]}` })
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

export function ChatPanel({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: 'assistant',
      content:
        'Ask me what to watch. I’ll pick from Lobby’s catalog and tell you why.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading, open])

  async function send(content: string) {
    const trimmed = content.trim()
    if (!trimmed || loading) return

    const nextMessages: Msg[] = [...messages, { role: 'user', content: trimmed }]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content }) => ({ role, content })),
        }),
      })
      const data = (await res.json()) as { reply?: string; error?: string }
      if (!res.ok) throw new Error(data.error || 'Request failed')
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply || '…' },
      ])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    void send(input)
  }

  return (
    <aside
      className={`chat ${open ? 'is-open' : ''}`}
      aria-hidden={!open}
      aria-label="Lobby film agent"
    >
      <header className="chat__header">
        <div>
          <p className="chat__eyebrow">Agent</p>
          <h2>Ask Lobby</h2>
        </div>
        <button type="button" className="chat__close" onClick={onClose} aria-label="Close chat">
          ×
        </button>
      </header>

      <div className="chat__messages" role="log" aria-live="polite">
        {messages.map((msg, i) => (
          <div key={`${msg.role}-${i}`} className={`chat__bubble chat__bubble--${msg.role}`}>
            {msg.role === 'assistant'
              ? linkifyRecommendations(msg.content).map((part, j) =>
                  typeof part === 'string' ? (
                    <span key={j}>{part}</span>
                  ) : (
                    <Link key={j} className="chat__movie-link" to={`/movie/${part.id}`}>
                      View title
                    </Link>
                  ),
                )
              : msg.content}
          </div>
        ))}
        {loading && <div className="chat__bubble chat__bubble--assistant chat__typing">Thinking…</div>}
        <div ref={bottomRef} />
      </div>

      {error && <p className="chat__error">{error}</p>}

      {!loading && messages.length < 3 && (
        <div className="chat__starters">
          {STARTERS.map((s) => (
            <button key={s} type="button" className="chat__starter" onClick={() => void send(s)}>
              {s}
            </button>
          ))}
        </div>
      )}

      <form className="chat__form" onSubmit={onSubmit}>
        <label className="visually-hidden" htmlFor="chat-input">
          Message
        </label>
        <textarea
          id="chat-input"
          rows={2}
          placeholder="What should I watch tonight?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              void send(input)
            }
          }}
          disabled={loading}
        />
        <button className="btn btn--primary" type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
    </aside>
  )
}
