import { type FormEvent, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Poster } from '../components/Poster'
import { MOVIES, MOOD_CHIPS, type Mood } from '../data/movies'
import './HomePage.css'

export function HomePage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [moods, setMoods] = useState<Mood[]>([])
  const [filter, setFilter] = useState('')

  function toggleMood(mood: Mood) {
    setMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood],
    )
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (moods.length) params.set('moods', moods.join(','))
    navigate(`/results?${params.toString()}`)
  }

  const movies = useMemo(() => {
    const q = filter.trim().toLowerCase()
    return MOVIES.filter((m) => {
      const matchesMood =
        moods.length === 0 || moods.some((mood) => m.moods.includes(mood))
      const matchesText =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q) ||
        m.genres.some((g) => g.toLowerCase().includes(q))
      return matchesMood && matchesText
    }).sort((a, b) => a.title.localeCompare(b.title))
  }, [filter, moods])

  return (
    <section className="home">
      <div className="home__hero">
        <div className="home__intro">
          <h1 className="home__brand">Lobby</h1>
          <p className="home__lede">Pick a vibe—or browse the posters.</p>
        </div>

        <form className="home__form" onSubmit={onSubmit}>
          <div className="home__ask-row">
            <label className="visually-hidden" htmlFor="mood-query">
              What are you in the mood for?
            </label>
            <input
              id="mood-query"
              className="home__input"
              type="text"
              placeholder="Rainy night, funny under 100 min, mind-bending…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn btn--primary home__cta" type="submit">
              Find film
            </button>
          </div>

          <div className="chip-row" role="group" aria-label="Mood chips">
            {MOOD_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className={`chip ${moods.includes(chip.id) ? 'is-on' : ''}`}
                aria-pressed={moods.includes(chip.id)}
                onClick={() => toggleMood(chip.id)}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </form>
      </div>

      <div className="home__catalog" id="catalog">
        <div className="home__catalog-head">
          <h2>Posters</h2>
          <div className="home__catalog-tools">
            <label className="home__catalog-search">
              <span className="visually-hidden">Search movies</span>
              <input
                type="search"
                placeholder="Search title, director, genre…"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </label>
            <p className="home__catalog-count" aria-live="polite">
              {movies.length}
            </p>
          </div>
        </div>

        {movies.length === 0 ? (
          <p className="home__catalog-empty">No titles match that filter.</p>
        ) : (
          <ul className="home__grid">
            {movies.map((movie) => (
              <li key={movie.id}>
                <Link to={`/movie/${movie.id}`} className="home__card">
                  <div className="home__poster">
                    <Poster movie={movie} size="w342" />
                  </div>
                  <div className="home__meta">
                    <h3>{movie.title}</h3>
                    <p>
                      {movie.year} · {movie.runtime} min
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
