import type { Movie } from '../data/movies'

const KEY = 'lobby-watchlist-v1'

export function loadWatchlist(): number[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'number') : []
  } catch {
    return []
  }
}

export function saveWatchlist(ids: number[]) {
  localStorage.setItem(KEY, JSON.stringify(ids))
}

export function toggleWatchlist(id: number): number[] {
  const current = loadWatchlist()
  const next = current.includes(id)
    ? current.filter((x) => x !== id)
    : [id, ...current]
  saveWatchlist(next)
  return next
}

export function isSaved(id: number, ids: number[] = loadWatchlist()) {
  return ids.includes(id)
}

export function moviesFromIds(ids: number[], catalog: Movie[]) {
  return ids
    .map((id) => catalog.find((m) => m.id === id))
    .filter((m): m is Movie => Boolean(m))
}
