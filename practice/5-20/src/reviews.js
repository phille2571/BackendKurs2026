import express from 'express'
import { requireLogin } from './auth.js'
import { getFilm } from './film.js'
import { getReviewsOf, getReviewOf, addReview, deleteReviewOf } from './review.js'

const router = express.Router()

// Every route of the reviews needs a login, and works on the reviews of the user in the token
router.use(requireLogin)

/** A whole number from the URL, or undefined when it is not one. */
function toId(value) {
  return /^\d+$/.test(value) ? Number(value) : undefined
}

router.get('/', async (req, res) => {
  res.json(await getReviewsOf(req.user.id))
})

router.get('/:id', async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const review = await getReviewOf(id, req.user.id)
  if (!review) {
    return res.status(404).json({ error: `Review ${id} not found` })
  }
  res.json(review)
})

router.post('/', async (req, res) => {
  const { film_id, stars } = req.body ?? {}
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    return res.status(400).json({ error: 'stars must be a whole number from 1 to 5' })
  }
  if (!Number.isInteger(film_id) || !(await getFilm(film_id))) {
    return res.status(400).json({ error: `Film ${film_id} not found` })
  }
  const id = await addReview(req.user.id, req.body)
  res.status(201).json(await getReviewOf(id, req.user.id))
})

router.delete('/:id', async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const deleted = await deleteReviewOf(id, req.user.id)
  if (deleted === 0) {
    return res.status(404).json({ error: `Review ${id} not found` })
  }
  res.json({ message: `Review ${id} deleted` })
})

export default router
