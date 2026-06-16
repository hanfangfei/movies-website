import { promises as fs } from 'fs'
import path from 'path'

const MOVIES_PATH = '/Users/hff/Downloads/movies.json'

let cachedMovies = null

export async function getMovies() {
  if (cachedMovies) return cachedMovies
  const raw = await fs.readFile(MOVIES_PATH, 'utf-8')
  const data = JSON.parse(raw)
  cachedMovies = data.movies
  return cachedMovies
}

export async function searchMovies(keyword) {
  const movies = await getMovies()
  if (!keyword?.trim()) return movies
  const kw = keyword.trim().toLowerCase()
  return movies.filter(m => {
    const title = m.title.toLowerCase()
    const director = m.director.name.toLowerCase()
    const genres = m.genre.join('').toLowerCase()
    return title.includes(kw) || director.includes(kw) || genres.includes(kw)
  })
}

export async function getMovieByTitle(title) {
  const movies = await getMovies()
  return movies.find(m => m.title === title) || null
}
