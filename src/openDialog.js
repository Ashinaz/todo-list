export default function openDialog() {
  dialog.showModal()
  closeDialog()
}
import closeDialog from "./closeDialog"

const dialog = document.querySelector("dialog")