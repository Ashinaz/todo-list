import { displayProjects } from "./projectManager.js"
export default function dialogHandler(project) {
  const newBtn = document.createElement("button")
  newBtn.textContent = "New Todo"
  newBtn.addEventListener("click", () => {
    openDialog(project)
  })
  project.container.appendChild(newBtn)
}

const dialog = document.querySelector("dialog")
const submitBtn = document.querySelector("dialog > form > button")

function openDialog(project) {
  dialog.showModal()
  closeDialog(project)
}

function closeDialog(project) {
  submitBtn.addEventListener("click", e => {
    console.log("FORM SUBMITTED FOR NEW TODO")
    e.preventDefault()
    dialog.close()
    clearDialog()
    project.newTodo()
    displayProjects()
  })
}

function clearDialog() {
  const title = document.querySelector("#title")
  const description = document.querySelector("#description")
  const dueDate = document.querySelector("#dueDate")
  const priority = document.querySelector("#priority")
  title.value = ""
  description.value = ""
  dueDate.value = ""
  priority.checked = false
}