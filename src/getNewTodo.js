export default function newTodo(project) {
  project.todos.push(setNewTodo())
}

const setNewTodo = () => {
  const title = document.querySelector("#title").value
  const description = document.querySelector("#description").value
  const dueDate = document.querySelector("#dueDate").value
  const priority = document.querySelector("#priority").checked
  return { title, description, dueDate, priority }
}