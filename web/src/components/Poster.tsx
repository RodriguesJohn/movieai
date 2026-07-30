import { useState } from 'react'
import { posterUrl, type Movie } from '../data/movies'
import './Poster.css'

export function Poster({
  movie,
  size = 'w500',
  className = '',
}: {
  movie: Movie
  size?: 'w342' | 'w500' | 'w780'
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`poster poster--fallback ${className}`}
        role="img"
        aria-label={`${movie.title} poster unavailable`}
      >
        <span>{movie.title}</span>
      </div>
    )
  }

  return (
    <img
      className={`poster ${className}`}
      src={posterUrl(movie.posterPath, size)}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
