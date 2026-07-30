import { MOVIES, type Mood, type Movie } from '../data/movies'

export type MoodFork = 'warmer' | 'darker' | 'faster' | 'slower'

export type Recommendation = {
  movie: Movie
  reason: string
  score: number
}

export type RecommendInput = {
  query: string
  moods: Mood[]
  fork?: MoodFork | null
  excludeIds?: number[]
}

const FORK_MOODS: Record<MoodFork, Mood[]> = {
  warmer: ['cozy', 'romantic', 'uplifting', 'funny'],
  darker: ['dark', 'tense'],
  faster: ['fast', 'tense', 'funny'],
  slower: ['slow', 'cozy', 'romantic'],
}

const QUERY_ALIASES: Record<string, Mood[]> = {
  rainy: ['cozy', 'romantic', 'slow'],
  rain: ['cozy', 'romantic', 'slow'],
  date: ['romantic', 'cozy'],
  comedy: ['funny'],
  laugh: ['funny'],
  scare: ['tense', 'dark'],
  horror: ['dark', 'tense'],
  scary: ['dark', 'tense'],
  thrill: ['tense', 'fast'],
  action: ['fast', 'tense'],
  think: ['mind-bending'],
  weird: ['mind-bending'],
  twist: ['mind-bending'],
  feel: ['uplifting', 'cozy'],
  hope: ['uplifting'],
  comfort: ['cozy'],
  short: ['fast'],
  long: ['slow'],
  quiet: ['slow', 'cozy'],
  space: ['mind-bending'],
  family: ['uplifting', 'cozy', 'funny'],
  kids: ['funny', 'uplifting'],
  romance: ['romantic'],
  love: ['romantic'],
  crime: ['dark', 'tense'],
  heist: ['tense', 'fast'],
  animated: ['uplifting', 'funny'],
  anime: ['mind-bending', 'romantic'],
  classic: ['cozy', 'romantic', 'slow'],
}

function extractMoodsFromQuery(query: string): Mood[] {
  const q = query.toLowerCase()
  const found = new Set<Mood>()
  for (const [alias, moods] of Object.entries(QUERY_ALIASES)) {
    if (q.includes(alias)) moods.forEach((m) => found.add(m))
  }
  const allMoods: Mood[] = [
    'cozy',
    'tense',
    'funny',
    'mind-bending',
    'romantic',
    'dark',
    'uplifting',
    'slow',
    'fast',
  ]
  for (const mood of allMoods) {
    if (q.includes(mood.replace('-', ' ')) || q.includes(mood)) found.add(mood)
  }
  return [...found]
}

function maxRuntimeFromQuery(query: string): number | null {
  const under = query.match(/under\s+(\d+)/i)
  if (under) return Number(under[1])
  const minutes = query.match(/(\d+)\s*(min|minutes)/i)
  if (minutes) return Number(minutes[1])
  if (/short|quick|tonight only/i.test(query)) return 110
  return null
}

function buildReason(movie: Movie, moods: Mood[], query: string): string {
  const overlap = movie.moods.filter((m) => moods.includes(m))
  if (overlap.length && query.trim()) {
    return `Matches “${query.trim()}” through ${overlap.slice(0, 2).join(' + ')} — ${movie.vibe}.`
  }
  if (overlap.length) {
    return `Picked for ${overlap.slice(0, 2).join(' + ')}: ${movie.vibe}.`
  }
  if (query.trim()) {
    return `Closest catalog match for “${query.trim()}” — ${movie.vibe}.`
  }
  return `A strong default for tonight — ${movie.vibe}.`
}

function scoreMovie(
  movie: Movie,
  targetMoods: Mood[],
  query: string,
  maxRuntime: number | null,
): number {
  let score = 0
  const q = query.toLowerCase()

  for (const mood of targetMoods) {
    if (movie.moods.includes(mood)) score += 3
  }

  for (const genre of movie.genres) {
    if (q.includes(genre.toLowerCase())) score += 2
  }

  if (q.includes(movie.title.toLowerCase())) score += 8
  if (q.includes(movie.director.toLowerCase().split(' ')[0] ?? '')) score += 2

  if (maxRuntime != null) {
    if (movie.runtime <= maxRuntime) score += 2
    else score -= 4
  }

  // Slight preference for mid-length films when no signal
  if (targetMoods.length === 0 && !query.trim()) {
    score += movie.runtime >= 95 && movie.runtime <= 140 ? 1 : 0
  }

  return score
}

export function recommend(input: RecommendInput): Recommendation[] {
  const fromQuery = extractMoodsFromQuery(input.query)
  const forkMoods = input.fork ? FORK_MOODS[input.fork] : []
  const targetMoods = [
    ...new Set([...input.moods, ...fromQuery, ...forkMoods]),
  ]
  const maxRuntime = maxRuntimeFromQuery(input.query)
  const exclude = new Set(input.excludeIds ?? [])

  const ranked = MOVIES.filter((m) => !exclude.has(m.id))
    .map((movie) => ({
      movie,
      score: scoreMovie(movie, targetMoods, input.query, maxRuntime),
      reason: '',
    }))
    .map((item) => ({
      ...item,
      reason: buildReason(item.movie, targetMoods, input.query),
    }))
    .sort((a, b) => b.score - a.score || b.movie.year - a.movie.year)

  const bestScore = ranked[0]?.score ?? 0
  if (bestScore <= 0 && (targetMoods.length > 0 || input.query.trim())) {
    // Soft fallback: return a few high-quality defaults rather than empty
    // only when we truly have nothing — empty is better for "no matches" UX when score all 0 and query is nonsense
    const nonsense = input.query.trim().length > 2 && fromQuery.length === 0 && input.moods.length === 0
    if (nonsense && ranked.every((r) => r.score <= 0)) {
      return []
    }
  }

  if (ranked.every((r) => r.score <= 0) && !input.query.trim() && targetMoods.length === 0) {
    return ranked.slice(0, 5).map((r) => ({
      ...r,
      reason: `A strong default for tonight — ${r.movie.vibe}.`,
    }))
  }

  const positive = ranked.filter((r) => r.score > 0)
  return (positive.length ? positive : ranked).slice(0, 5)
}

export function applyFork(
  current: Recommendation[],
  fork: MoodFork,
  query: string,
  moods: Mood[],
): Recommendation[] {
  const exclude = current.map((r) => r.movie.id)
  const next = recommend({ query, moods, fork, excludeIds: exclude })
  if (!next.length) return current
  // Keep one previous as alternate; lead with new pick
  return [next[0], ...current.filter((c) => c.movie.id !== next[0].movie.id)].slice(0, 5)
}
