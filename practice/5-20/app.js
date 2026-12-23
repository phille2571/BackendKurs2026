import express from 'express'
import api from './src/api.js'
import reviews from './src/reviews.js'
import helmet from 'helmet'

const app = express()
const port = process.env.PORT ?? 3000

app.use(helmet())
app.use(express.json())

app.use((req, res, next) => {
  console.log(req.method, req.url, req.body ?? '')
  next()
})

app.use('/api', api)
app.use('/api/reviews', reviews)

// Every other path: 404 with an error as JSON
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// An error in a route, such as a database that does not answer: 500 with an error as JSON. Express knows an error
// handler by its four parameters.
app.use((error, req, res, _next) => {
  console.error(error)
  res.status(500).json({ error: 'Something went wrong on the server' })
})

app.listen(port, (error) => {
  if (error) {
    throw error
  }
  console.log(`Films listening on http://localhost:${port}`)
})
