import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Poster } from '../components/Poster'
import { MOVIES, MOOD_CHIPS, type Mood } from '../data/movies'
import './BrowsePage.css'

type SortKey = 'title' | 'year' | 'runtime'

export function BrowsePage() {
  const [filter, setFilter] = useState('')
  const [mood, setMood] = useState<Mood | 'all'>('all')
  const [sort, setSort] = useState<SortKey>('title')

  const movies = useMemo(() => {
    const q = filter.trim().toLowerCase()
    let list = MOVIES.filter((m) => {
      const matchesMood = mood === 'all' || m.moods.includes(mood)
      const matchesText =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q) ||
        m.genres.some((g) => g.toLowerCase().includes(q))
      return matchesMood && matchesText
    })

    list = [...list].sort((a, b) => {
      if (sort === 'year') return b.year - a.year
      if (sort === 'runtime') return a.runtime - b.runtime
      return a.title.localeCompare(b.title)
    })
    return list
  }, [filter, mood, sort])

  return (
    <section className="browse">
      <header className="browse__header">
        <div>
          <h1>Movies</h1>
          <p className="browse__lede">
            Browse the catalog by poster. Tap a title for details, or use Ask
            when you only know the vibe.
          </p>
        </div>
        <p className="browse__count" aria-live="polite">
          {movies.length} title{movies.length === 1 ? '' : 's'}
        </p>
      </header>

      <div className="browse__controls">
        <label className="browse__search">
          <span className="visually-hidden">Search movies</span>
          <input
            type="search"
            placeholder="Search title, director, genre…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </label>

        <label className="browse__sort">
          <span>Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
          >
            <option value="title">Title</option>
            <option value="year">Newest</option>
            <option value="runtime">Shortest</option>
          </select>
        </label>
      </div>

      <div className="chip-row browse__moods" role="group" aria-label="Filter by mood">
        <button
          type="button"
          className={`chip ${mood === 'all' ? 'is-on' : ''}`}
          onClick={() => setMood('all')}
        >
          All
        </button>
        {MOOD_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className={`chip ${mood === chip.id ? 'is-on' : ''}`}
            onClick={() => setMood(chip.id)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {movies.length === 0 ? (
        <p className="browse__empty">No titles match that filter.</p>
      ) : (
        <ul className="browse__grid">
          {movies.map((movie) => (
            <li key={movie.id}>
              <Link to={`/movie/${movie.id}`} className="browse__card">
                <div className="browse__poster">
                  <Poster movie={movie} size="w342" />
                </div>
                <div className="browse__meta">
                  <h2>{movie.title}</h2>
                  <p>
                    {movie.year} · {movie.runtime} min
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
