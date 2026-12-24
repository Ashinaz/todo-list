export default function closeDialog(project) {
  submitBtn.addEventListener("click", e => {
    e.preventDefault()
    dialog.close(project)
    console.log("New note saved!")
    getTodo()
    displayTodo()
  })
}
import getTodo from "./getNewTodo.js"
import displayTodo from "./displayTodo.js"

const submitBtn = document.querySelector("dialog > form > button")

const dialog = document.querySelector("dialog")