import openDialog from "./openDialog.js"
export default function dialogHandler(project) {
  const newBtn = document.createElement("button")
  newBtn.addEventListener("click", () => {
    openDialog()
  })
  project.appendChild(newBtn)
}