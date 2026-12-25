export default function newTodo(project) {
  const todo = setNewTodo()
  project.todos.push(todo)
}

const setNewTodo = () => {
  const title = document.querySelector("#title").value
  const description = document.querySelector("#description").value
  const dueDate = document.querySelector("#dueDate").value
  const priority = document.querySelector("#priority").checked
  return { title, description, dueDate, priority }
}