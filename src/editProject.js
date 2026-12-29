export function editProj(project){
  const editBtn = document.createElement("button")
  editBtn.addEventListener("click", function openEditDialog(){
    projDialog.showModal()
    projTitle.value = project.name
  saveProjBtn.addEventListener("click", function saveProjEdit(e){
    e.preventDefault()
    project.name = projTitle.value
    projDialog.close()
    saveProjBtn.removeEventListener("click", saveProjEdit)
})
})
  project.buttonContainer.appendChild(editBtn)
}

const projDialog = document.querySelector(".project-dialog")
const saveProjBtn = document.querySelector(".project-dialog > form > button")
const projTitle = document.querySelector("#project-title")