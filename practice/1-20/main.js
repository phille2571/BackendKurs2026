import { addTask, getTasks, deleteTask, getTasksAsJson } from './todo.js'

addTask('Wash clothes')
addTask('Do the dishes')
addTask('Go for a walk')

function printTasks() {
  const tasks = getTasks()

  if (tasks.length === 0) {
    console.log('Your to-do list is empty')
    return
  }
  console.log('To-do list: ')

  for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`)
  }
}

function printTasksFromJson() {
  const list = JSON.parse(getTasksAsJson())

  if (list.length === 0) {
    console.log('To-do list is empty.')
    return
  }

  console.log('To-do list: ')
  for (let i = 0; i < list.length; i++) {
    console.log(`${list[i].number}. ${list[i].task}`)
  }
}
printTasks()

const removedTask = deleteTask(2)
console.log(`Task "${removedTask}" was removed.`)
printTasks()

try {
  deleteTask(42)
} catch (error) {
  console.log(error.message)
}

console.log(getTasksAsJson())
printTasksFromJson()
