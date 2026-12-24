export default function closeDialog() {
  submitBtn.addEventListener("click", e => {
    e.preventDefault()
    dialog.close()
    console.log("New note saved!")
    displayTodo
  })
}
import displayTodo from "./displayTodo.js"

const submitBtn = document.querySelector("dialog > form > button")

const dialog = document.querySelector("dialog")