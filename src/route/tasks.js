import express from 'express'
import { getTaskList, getTask } from '../model/todo.js'

const router = express.Router()

function toId(value) {
  return /^\d+$/.test(value) ? Number(value) : undefined
}

router.get('/', (req, res) => {
  res.json(getTaskList())
})

router.get('/:id', (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id < 0) {
    return res.status(400).json({ error: 'The id must be a positive integer' })
  }

  const task = getTask(id)
  if (task === undefined) {
    return res.status(404).json({ error: `No task with id ${id}` })
  }

  res.json(task)
})

export default router
