import { useMemo, useState } from 'react'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { Poster } from '../components/Poster'
import { StateBlock } from '../components/Shell'
import { getMovieById } from '../data/movies'
import { isSaved, loadWatchlist, toggleWatchlist } from '../lib/watchlist'
import './DetailPage.css'

export function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const reason =
    (location.state as { reason?: string } | null)?.reason ??
    'Catalog title with grounded metadata—not an invented suggestion.'

  const movie = useMemo(() => getMovieById(Number(id)), [id])
  const [savedIds, setSavedIds] = useState(loadWatchlist)

  if (!movie) {
    return (
      <StateBlock
        title="Title not found"
        body="That film isn’t in the local catalog. Head back and pick another."
        action={
          <button className="btn btn--primary" onClick={() => navigate('/')}>
            Back to ask
          </button>
        }
      />
    )
  }

  function onSave() {
    const next = toggleWatchlist(movie.id)
    setSavedIds(next)
    window.dispatchEvent(new Event('lobby-watchlist'))
  }

  const saved = isSaved(movie.id, savedIds)
  const tmdbUrl = `https://www.themoviedb.org/movie/${movie.id}`

  return (
    <article className="detail">
      <button
        type="button"
        className="detail__back"
        onClick={() => {
          if (window.history.length > 1) navigate(-1)
          else navigate('/')
        }}
      >
        ← Back
      </button>

      <div className="detail__grid">
        <div className="detail__poster">
          <Poster movie={movie} size="w780" />
        </div>
        <div className="detail__copy">
          <h1>{movie.title}</h1>
          <p className="detail__meta">
            {movie.year} · {movie.runtime} min · {movie.director}
          </p>
          <p className="detail__genres">{movie.genres.join(' · ')}</p>
          <p className="detail__reason">
            <strong>Why this:</strong> {reason}
          </p>
          <p className="detail__overview">{movie.overview}</p>
          <div className="detail__actions">
            <button
              type="button"
              className={`btn btn--ghost ${saved ? 'is-saved' : ''}`}
              onClick={onSave}
              aria-pressed={saved}
            >
              {saved ? 'Saved' : 'Save for later'}
            </button>
            <a
              className="btn btn--primary"
              href={tmdbUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open on TMDb
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
