import express from 'express'
import { validateFilm } from './validate.js'
import { login, requireLogin } from './auth.js'
import {
  filterFilms,
  getFilm,
  getDirectors,
  addFilm,
  updateFilm,
  deleteFilm,
  getDirector,
} from './film.js'

const router = express.Router()

/** A whole number from the URL, or undefined when it is not one. */
function toId(value) {
  return /^\d+$/.test(value) ? Number(value) : undefined
}

router.post('/login', async (req, res) => {
  const token = await login(req.body?.username, req.body?.password)
  if (!token) {
    return res.status(401).json({ error: 'Wrong username or password' })
  }
  res.json({ token })
})

/** What is wrong with a film in the body, or undefined when it can be saved. */
async function filmError(film) {
  const error = validateFilm(film)
  if (error) {
    return error
  }
  if (!(await getDirector(film.director_id))) {
    return `Director ${film.director_id} not found`
  }
  return undefined
}

router.get('/films/:id', async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const film = await getFilm(id)
  if (!film) {
    return res.status(404).json({ error: `Film ${id} not found` })
  }
  res.json(film)
})

//Get /directors
router.get('/directors', async (req, res) => {
  res.json(await getDirectors())
})

router.get('/films', async (req, res) => {
  const { director_id, min_rating, search } = req.query
  const filter = {}

  if (director_id !== undefined) {
    filter.directorId = toId(director_id)
    if (filter.directorId === undefined) {
      return res.status(400).json({ error: 'director_id must be a whole number' })
    }
  }
  if (min_rating !== undefined) {
    filter.minRating = Number(min_rating)
    if (min_rating === '' || Number.isNaN(filter.minRating)) {
      return res.status(400).json({ error: 'min_rating must be a number' })
    }
  }
  if (search !== undefined) {
    filter.search = search
  }
  res.json(await filterFilms(filter))
})

router.post('/films', requireLogin, async (req, res) => {
  const error = await filmError(req.body)
  if (error) {
    return res.status(400).json({ error })
  }
  const id = await addFilm(req.body)
  res.location(`/api/films/${id}`)
  res.status(201).json(await getFilm(id))
})

router.put('/films/:id', requireLogin, async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const error = await filmError(req.body)
  if (error) {
    return res.status(400).json({ error })
  }
  const found = await updateFilm(id, req.body)
  if (found === 0) {
    return res.status(404).json({ error: `Film ${id} not found` })
  }
  res.json(await getFilm(id))
})

router.delete('/films/:id', requireLogin, async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const deleted = await deleteFilm(id)
  if (deleted === 0) {
    return res.status(404).json({ error: `Film ${id} not found` })
  }
  res.json({ message: `Film ${id} deleted` })
})

export default router
