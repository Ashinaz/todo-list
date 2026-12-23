import openDialog from "./openDialog.js"
export default function dialogHandler() {
  newBtn.addEventListener("click", () => {
    openDialog()
  })
}

const newBtn = document.querySelector(".container > button")