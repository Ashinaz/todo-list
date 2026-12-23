export default function openDialog() {
  dialog.showModal()
  closeDialog()
}
import closeDialog from "./closeDialog.js"

const dialog = document.querySelector("dialog")