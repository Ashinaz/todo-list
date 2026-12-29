export default function displayTodo(project) {
  const projectHeader = project.name
  clearProjectDiv(project)
  for (let todo of project.todos) {
    const todoCard = document.createElement("div")
    todoCard.classList.toggle("todoCard")
    const title = document.createElement("h2")
    const dueDate = document.createElement("p")
    addContent(todo, project, title, dueDate, todoCard)
  }
  project.container.prepend(projectHeader)
}
import { addEditBtn } from "./editTodo.js"
import addDeleteBtn from "./deleteTodo.js"
import addCompleteBtn from "./markCompleteTodo.js"

function addContent(todo, project, title, dueDate, todoCard) {
  const newTodoBtn = project.container.lastChild
  title.textContent = todo.title
  dueDate.textContent = todo.dueDate
  addEditBtn(todo, project)
  todoCard.appendChild(title)
  todoCard.appendChild(dueDate)
  todoCard.appendChild(todo.expandBtn)
  addCompleteBtn(todo, project, todoCard)
  addDeleteBtn(todo, project, todoCard)
  if(todo.priority) {
    project.container.prepend(todoCard)
    todoCard.classList.toggle("priority")
  } else {
    project.container.appendChild(todoCard)
    todoCard.classList.toggle("non-priority")
  }
  project.container.appendChild(newTodoBtn)
}

function clearProjectDiv(project) {
  const newTodoBtn = project.container.lastChild
  project.container.textContent = ""
  project.container.appendChild(newTodoBtn)
}