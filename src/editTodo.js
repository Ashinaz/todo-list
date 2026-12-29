import { loadProjects } from "./projectManager.js"
import { clearDialog } from "./todoDialogHandler.js"
export function addEditBtn(todo, project){
  const expandBtn = document.createElement("button")
  expandBtn.addEventListener("click", function expandTodo(){
    title.value = todo.title
    description.value = todo.description
    dueDate.value = todo.dueDate
    priority.checked = todo.priority
    dialogTitle.textContent = "Edit Todo"
    dialog.showModal()
    saveBtn.addEventListener("click", function saveEditTodo(e){
      e.preventDefault()
      todo.title = title.value
      todo.description = description.value
      todo.dueDate = dueDate.value
      todo.priority = priority.checked
      loadProjects()
      dialog.close()
      clearDialog()
      saveBtn.removeEventListener("click", saveEditTodo)
    })
  })
  expandBtn.textContent = "See More"
  todo.expandBtn = expandBtn
}

const dialog = document.querySelector(".todo-dialog")
const saveBtn = document.querySelector(".todo-dialog > form > button")
const dialogTitle = document.querySelector(".todo-dialog > form > h2")

const title = document.querySelector("#title")
const description = document.querySelector("#description")
const dueDate = document.querySelector("#dueDate")
const priority = document.querySelector("#priority")