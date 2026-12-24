export default function displayTodo(project) {
  for (let todo of todos) {
    title.textContent = todo.title
    description.textContent = todo.description
    dueDate.textContent = todo.dueDate
    priority.textContent = todo.priority
    todoCard.appendChild(title)
    todoCard.appendChild(description)
    todoCard.appendChild(dueDate)
    todoCard.appendChild(priority)
    project.prepend(todoCard)
  }
}

import { todos } from "./createProject.js"

const todoCard = document.createElement("div")
todoCard.classList.toggle("todoCard")
const title = document.createElement("h1")
const description = document.createElement("p")
const dueDate = document.createElement("p")
const priority = document.createElement("p")