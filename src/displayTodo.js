export default function displayTodo(project) {
  clearProjectDiv(project)
  for (let todo of project.todos) {
    const todoCard = document.createElement("div")
    todoCard.classList.toggle("todoCard")
    const title = document.createElement("h2")
    const dueDate = document.createElement("p")
    addContent(todo, project, title, dueDate, todoCard)
  }
}
import { clearDialog } from "./todoDialogHandler.js"

function addContent(todo, project, title, dueDate, todoCard) {
  const newTodoBtn = project.container.lastChild
  const expandBtn = document.createElement("button")
  expandBtn.addEventListener("click", function expandTodo(){
    dialogTitle.value = todo.title
    dialogDescription.value = todo.description
    dialogDueDate.value = todo.dueDate
    dialogPriority.checked = todo.priority
    dialog.showModal()
    saveBtn.addEventListener("click", function saveEditTodo(e){
      e.preventDefault()
      todo.title = dialogTitle.value
      todo.description = dialogDescription.value
      todo.dueDate = dialogDueDate.value
      todo.priority = dialogPriority.checked
      displayTodo(project)
      dialog.close()
      clearDialog()
      saveBtn.removeEventListener("click", saveEditTodo)
    })
  })
  title.textContent = todo.title
  dueDate.textContent = todo.dueDate
  todoCard.appendChild(title)
  todoCard.appendChild(dueDate)
  todoCard.appendChild(expandBtn)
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

const dialog = document.querySelector("dialog")
const saveBtn = document.querySelector("dialog > form > button")

const dialogTitle = document.querySelector("#title")
const dialogDescription = document.querySelector("#description")
const dialogDueDate = document.querySelector("#dueDate")
const dialogPriority = document.querySelector("#priority")