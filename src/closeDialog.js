export default function closeDialog(project) {
  submitBtn.addEventListener("click", e => {
    e.preventDefault()
    dialog.close()
    console.log("New note saved!")
    getTodo(project)
    clearDialog()
    displayProjects()
  })
}
import getTodo from "./getNewTodo.js"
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