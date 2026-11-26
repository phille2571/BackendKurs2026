import app from './app.js'
import { addTask } from './model/todo.js'

const port = process.env.PORT ?? 3000

addTask('Wash clothes')
addTask('Buy milk')
addTask('Call grandma')

app.listen(port, (error) => {
  if (error) {
    throw error
  }
  console.log(`Server listening on http://localhost:${port}`)
})
