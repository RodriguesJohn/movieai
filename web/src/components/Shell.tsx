import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { ChatPanel } from './ChatPanel'
import {
  applyTheme,
  getStoredTheme,
  toggleTheme,
  type Theme,
} from '../lib/theme'
import { loadWatchlist } from '../lib/watchlist'
import './Shell.css'

export function Shell() {
  const [savedCount, setSavedCount] = useState(0)
  const [chatOpen, setChatOpen] = useState(true)
  const [theme, setTheme] = useState<Theme>(() => getStoredTheme())

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const sync = () => setSavedCount(loadWatchlist().length)
    sync()
    window.addEventListener('lobby-watchlist', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('lobby-watchlist', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  return (
    <div className={`shell ${chatOpen ? 'is-chat-open' : ''}`}>
      <div className="shell__glow" aria-hidden="true" />
      <div className="shell__grain" aria-hidden="true" />
      <header className="shell__header">
        <Link to="/" className="shell__brand">
          <span className="shell__mark" aria-hidden="true" />
          Lobby
        </Link>
        <nav className="shell__nav" aria-label="Primary">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/saved">
            Saved{savedCount > 0 ? ` (${savedCount})` : ''}
          </NavLink>
          <button
            type="button"
            className="shell__theme-toggle"
            onClick={() => setTheme((t) => toggleTheme(t))}
            aria-label={
              theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
            }
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
          <button
            type="button"
            className={`shell__chat-toggle ${chatOpen ? 'is-on' : ''}`}
            onClick={() => setChatOpen((v) => !v)}
            aria-pressed={chatOpen}
          >
            {chatOpen ? 'Hide agent' : 'Ask agent'}
          </button>
        </nav>
      </header>
      <main className="shell__main">
        <Outlet />
      </main>
      <footer className="shell__footer">
        <p>
          Film data and posters courtesy of{' '}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
          >
            TMDb
          </a>
          . Lobby uses the TMDb API but is not endorsed or certified by TMDb.
          Chat replies use OpenAI via a local server route—your API key stays on
          the server.
        </p>
      </footer>
      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  )
}

export function StateBlock({
  title,
  body,
  action,
}: {
  title: string
  body: string
  action?: ReactNode
}) {
  return (
    <div className="state-block" role="status">
      <h2>{title}</h2>
      <p>{body}</p>
      {action}
    </div>
  )
}
