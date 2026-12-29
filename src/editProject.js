import function editProj(project){
  const editBtn = document.createElement("button")
  editBtn.addEventListener("click", openEditDialog)
}

function openEditDialog(){
  projDialog.showModal()
  saveProjBtn.addEventListener("click", saveProjEdit)
}

function saveProjEdit(){
  
}

const projDialog = document.querySelector(".project-dialog")
const saveProjBtn = document.querySelector(".project-dialog > form > button")
const projTitle = document.querySelector("#project-title")