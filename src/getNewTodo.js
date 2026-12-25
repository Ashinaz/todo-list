export default function newTodo() {
  const todo = setNewTodo(title.value, description.value, dueDate.value, priority.checked)
  todos.push(todo)
}

const setNewTodo = () => {
  const title = document.querySelector("#title").value
  const description = document.querySelector("#description").value
  const dueDate = document.querySelector("#dueDate").value
  const priority = document.querySelector("#priority").checked
  return { title, description, dueDate, priority }
}