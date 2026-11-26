import express from 'express'
import apiRouter from './route/api.js'

const app = express()

app.use((req, res, next) => {
  console.log(req.method, req.url)
  next()
})

app.get('/', (req, res) => {
  res.send('Hello World\n')
})

app.use('/api', apiRouter)

export default app
