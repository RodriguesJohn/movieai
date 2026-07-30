import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Poster } from '../components/Poster'
import { StateBlock } from '../components/Shell'
import { MOVIES } from '../data/movies'
import { loadWatchlist, moviesFromIds, toggleWatchlist } from '../lib/watchlist'
import './SavedPage.css'

export function SavedPage() {
  const [ids, setIds] = useState(loadWatchlist)
  const movies = moviesFromIds(ids, MOVIES)

  useEffect(() => {
    const sync = () => setIds(loadWatchlist())
    window.addEventListener('lobby-watchlist', sync)
    return () => window.removeEventListener('lobby-watchlist', sync)
  }, [])

  if (!movies.length) {
    return (
      <StateBlock
        title="Nothing saved yet"
        body="When a pick feels right, save it here. Your list stays on this device—no account."
        action={
          <Link className="btn btn--primary" to="/">
            Ask Lobby
          </Link>
        }
      />
    )
  }

  return (
    <section className="saved">
      <h1>Saved</h1>
      <p className="saved__lede">
        Local watchlist on this device. {movies.length} title
        {movies.length === 1 ? '' : 's'}.
      </p>
      <ul className="saved__list">
        {movies.map((movie) => (
          <li key={movie.id} className="saved__item">
            <Link to={`/movie/${movie.id}`} className="saved__link">
              <div className="saved__poster">
                <Poster movie={movie} size="w342" />
              </div>
              <div>
                <h2>{movie.title}</h2>
                <p>
                  {movie.year} · {movie.runtime} min
                </p>
              </div>
            </Link>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                const next = toggleWatchlist(movie.id)
                setIds(next)
                window.dispatchEvent(new Event('lobby-watchlist'))
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
