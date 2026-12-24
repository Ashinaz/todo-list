export default function newTodo() {
  const todo = setNewTodo(title.value, description.value, dueDate.value, priority.checked)
  todos.push(todo)
}
import { todos } from "./createProject.js"

const title = document.querySelector("#title")
const description = document.querySelector("#description")
const dueDate = document.querySelector("#dueDate")
const priority = document.querySelector("#priority")

const setNewTodo = (title, description, dueDate, priority) => {
  return { title, description, dueDate, priority }
}