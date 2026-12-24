export default function openDialog(project) {
  dialog.showModal()
  closeDialog(project)
}
import closeDialog from "./closeDialog.js"

const dialog = document.querySelector("dialog")