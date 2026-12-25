import openDialog from "./openDialog.js"
export default function dialogHandler(project) {
  const newBtn = document.createElement("button")
  newBtn.textContent = "New Todo"
  newBtn.addEventListener("click", () => {
    openDialog(project)
  })
  project.container.appendChild(newBtn)
}