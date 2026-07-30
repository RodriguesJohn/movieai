import { useMemo, useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Poster } from '../components/Poster'
import { StateBlock } from '../components/Shell'
import type { Mood } from '../data/movies'
import {
  applyFork,
  recommend,
  type MoodFork,
  type Recommendation,
} from '../lib/recommend'
import { isSaved, loadWatchlist, toggleWatchlist } from '../lib/watchlist'
import './ResultsPage.css'

const FORKS: { id: MoodFork; label: string }[] = [
  { id: 'warmer', label: 'Warmer' },
  { id: 'darker', label: 'Darker' },
  { id: 'faster', label: 'Faster' },
  { id: 'slower', label: 'Slower' },
]

function parseMoods(raw: string | null): Mood[] {
  if (!raw) return []
  return raw.split(',').filter(Boolean) as Mood[]
}

export function ResultsPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const query = params.get('q') ?? ''
  const moods = useMemo(() => parseMoods(params.get('moods')), [params])

  const [recs, setRecs] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [activeFork, setActiveFork] = useState<MoodFork | null>(null)
  const [savedIds, setSavedIds] = useState(loadWatchlist)

  useEffect(() => {
    setLoading(true)
    setActiveFork(null)
    const timer = window.setTimeout(() => {
      setRecs(recommend({ query, moods }))
      setLoading(false)
    }, 420)
    return () => window.clearTimeout(timer)
  }, [query, moods])

  const primary = recs[0]
  const alternatives = recs.slice(1)

  function runFork(fork: MoodFork) {
    setLoading(true)
    setActiveFork(fork)
    window.setTimeout(() => {
      setRecs((current) => applyFork(current, fork, query, moods))
      setLoading(false)
    }, 380)
  }

  function onSave(id: number) {
    const next = toggleWatchlist(id)
    setSavedIds(next)
    window.dispatchEvent(new Event('lobby-watchlist'))
  }

  if (!query && moods.length === 0) {
    return (
      <StateBlock
        title="Tell Lobby what you need"
        body="Start from a mood or a short description so we can pick with intent."
        action={
          <button className="btn btn--primary" onClick={() => navigate('/')}>
            Ask again
          </button>
        }
      />
    )
  }

  if (!loading && recs.length === 0) {
    return (
      <StateBlock
        title="No clear matches"
        body="Try softening the ask—fewer constraints, or a vibe chip like Cozy or Funny."
        action={
          <button className="btn btn--primary" onClick={() => navigate('/')}>
            Rephrase
          </button>
        }
      />
    )
  }

  return (
    <section className="results">
      <div className="results__top">
        <Link to="/" className="results__back">
          ← New ask
        </Link>
        <p className="results__context">
          {query ? `For “${query}”` : 'From your mood chips'}
          {moods.length ? ` · ${moods.join(', ')}` : ''}
        </p>
      </div>

      {loading || !primary ? (
        <div className="results__loading" aria-live="polite">
          <div className="results__skeleton-poster" />
          <div className="results__skeleton-copy">
            <div className="sk sk--lg" />
            <div className="sk" />
            <div className="sk sk--sm" />
          </div>
        </div>
      ) : (
        <article className="tonight">
          <p className="tonight__label">Tonight’s pick</p>
          <div className="tonight__grid">
            <Link
              to={`/movie/${primary.movie.id}`}
              className="tonight__poster-link"
              state={{ reason: primary.reason }}
            >
              <div className="tonight__poster">
                <Poster movie={primary.movie} size="w780" />
              </div>
            </Link>
            <div className="tonight__copy">
              <h1>
                <Link
                  to={`/movie/${primary.movie.id}`}
                  state={{ reason: primary.reason }}
                >
                  {primary.movie.title}
                </Link>
              </h1>
              <p className="tonight__meta">
                {primary.movie.year} · {primary.movie.runtime} min ·{' '}
                {primary.movie.genres.slice(0, 2).join(', ')}
              </p>
              <p className="tonight__reason">{primary.reason}</p>
              <div className="tonight__actions">
                <Link
                  className="btn btn--primary"
                  to={`/movie/${primary.movie.id}`}
                  state={{ reason: primary.reason }}
                >
                  See details
                </Link>
                <button
                  type="button"
                  className={`btn btn--ghost ${isSaved(primary.movie.id, savedIds) ? 'is-saved' : ''}`}
                  onClick={() => onSave(primary.movie.id)}
                  aria-pressed={isSaved(primary.movie.id, savedIds)}
                >
                  {isSaved(primary.movie.id, savedIds) ? 'Saved' : 'Save'}
                </button>
              </div>

              <div className="forks">
                <p className="forks__label">Nudge the vibe</p>
                <div className="chip-row">
                  {FORKS.map((fork) => (
                    <button
                      key={fork.id}
                      type="button"
                      className={`chip ${activeFork === fork.id ? 'is-on' : ''}`}
                      onClick={() => runFork(fork.id)}
                    >
                      {fork.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      )}

      {alternatives.length > 0 && !loading && (
        <section className="alts" aria-label="Alternatives">
          <h2>Also worth a look</h2>
          <ul className="alts__list">
            {alternatives.map((rec) => (
              <li key={rec.movie.id}>
                <Link
                  to={`/movie/${rec.movie.id}`}
                  state={{ reason: rec.reason }}
                  className="alts__card"
                >
                  <div className="alts__poster">
                    <Poster movie={rec.movie} size="w342" />
                  </div>
                  <div>
                    <h3>{rec.movie.title}</h3>
                    <p>{rec.reason}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  )
}
