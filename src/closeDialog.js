export default function closeDialog(project) {
  submitBtn.addEventListener("click", e => {
    console.log("FORM SUBMITTED FOR NEW TODO")
    e.preventDefault()
    dialog.close()
    clearDialog()
    project.newTodo()
    displayProjects()
  })
}
import { displayProjects } from "./projectManager.js"

const submitBtn = document.querySelector("dialog > form > button")

const dialog = document.querySelector("dialog")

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