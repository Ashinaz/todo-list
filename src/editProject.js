import { clearDialog } from "./createProject.js"
import { displayProjects } from "./projectManager.js"
export function editProj(project){
  const editBtn = document.createElement("button")
  editBtn.addEventListener("click", function openEditDialog(){
    dialogTitle.textContent = "Edit Project"
    projDialog.showModal()
    projTitle.value = project.name.textContent
  saveProjBtn.addEventListener("click", function saveProjEdit(e){
    e.preventDefault()
    console.log(project.name)
    project.name.textContent = projTitle.value
    displayProjects()
    clearDialog()
    projDialog.close()
    saveProjBtn.removeEventListener("click", saveProjEdit)
})
})
  editBtn.textContent = "Edit Title"
  project.buttonContainer.appendChild(editBtn)
}

const projDialog = document.querySelector(".project-dialog")
const saveProjBtn = document.querySelector(".project-dialog > form > button")
const projTitle = document.querySelector("#project-title")
const dialogTitle = document.querySelector(".project-dialog > form > h2")