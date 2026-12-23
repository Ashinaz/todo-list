export default function closeDialog() {
  submitBtn.addEventListener("click", e => {
    e.preventDefault()
    dialog.close()
    newNote()
  })
}
import newNote from "./getNewNote.js"

const submitBtn = document.querySelector("dialog > form > button")

const dialog = document.querySelector("dialog")