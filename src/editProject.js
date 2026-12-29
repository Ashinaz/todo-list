import function editProj(project){
  const editBtn = document.createElement("button")
  editBtn.addEventListener("click", openEditDialog)
  project.buttonContainer.appendChild(editBtn)
}

function openEditDialog(){
  projDialog.showModal()
  projTitle.value = project.name
  saveProjBtn.addEventListener("click", saveProjEdit)
}

function saveProjEdit(){
  project.name = projTitle.value
  saveProjBtn.removeEventListener("click", saveProjEdit)
}

const projDialog = document.querySelector(".project-dialog")
const saveProjBtn = document.querySelector(".project-dialog > form > button")
const projTitle = document.querySelector("#project-title")