export default function closeDialog() {
  submitBtn.addEventListener("click", e => {
    e.preventDefault()
    dialog.close()
    console.log("New note saved!")
    newTodo()
  })
}
import newTodo from "./getNewTodo.js"

const submitBtn = document.querySelector("dialog > form > button")

const dialog = document.querySelector("dialog")