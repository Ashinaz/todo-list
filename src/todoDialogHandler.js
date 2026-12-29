import { displayProjects } from "./projectManager.js"
export default function dialogHandler(project) {
  const newBtn = document.createElement("button")
  newBtn.textContent = "New Todo"
  newBtn.addEventListener("click", () => {
    dialogTitle.textContent = "New Todo"
    dialog.showModal()
    closeDialog(project)
  })
  project.buttonContainer.appendChild(newBtn)
}

const dialog = document.querySelector(".todo-dialog")
const submitBtn = document.querySelector(".todo-dialog > form > button")
const dialogTitle = document.querySelector(".todo-dialog > form > h2")

function closeDialog(project) {
  submitBtn.addEventListener("click", function closeEvent(e){
    console.log("FORM SUBMITTED FOR NEW TODO")
    e.preventDefault()
    dialog.close()
    project.newTodo()
    clearDialog()
    displayProjects()
    submitBtn.removeEventListener("click", closeEvent)
  })
}

export function clearDialog() {
  const title = document.querySelector("#title")
  const description = document.querySelector("#description")
  const dueDate = document.querySelector("#dueDate")
  const priority = document.querySelector("#priority")
  title.value = ""
  description.value = ""
  dueDate.value = ""
  priority.checked = false
}