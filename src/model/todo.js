const tasks = []

export function addTask(task) {
  if (!task) {
    throw new Error('Please enter a valid task.')
  }
  tasks.push(task)
  return tasks.length
}

export function getTasks() {
  return [...tasks]
}

export function deleteTask(number) {
  if (number < 1 || number > tasks.length) {
    throw new Error('Please enter a valid task number.')
  }
  return tasks.splice(number - 1, 1)[0]
}

export function clearTasks() {
  tasks.length = 0
}

export function getTasksAsJson() {
  const list = []

  for (let i = 0; i < tasks.length; i++) {
    list.push({ number: i + 1, task: tasks[i] })
  }

  return JSON.stringify(list, null, 2)
}

export function getTaskList() {
  return tasks.map((task, index) => ({ id: index + 1, task }))
}

export function getTask(id) {
  return getTaskList().find((item) => item.id === id)
}
