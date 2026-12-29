import { addProject } from "./projectManager.js"
import dialogHandler from "./todoDialogHandler.js"
import { createNewTodo } from "./getNewTodo.js"
import { editProj } from "./editProject.js"
export default function createProject() {
  newProjBtn.addEventListener("click", () => {
    projTitle.textContent = "New Project"
    projDialog.showModal()
    saveProj()
  })
}

const newProjBtn = document.querySelector(".container > button")
const projectsContainer = document.querySelector(".project-container")
const projDialog = document.querySelector(".project-dialog")
const saveProjBtn = document.querySelector(".project-dialog > form > button")
const projTitle = document.querySelector("#project-title")
const dialogTitle = document.querySelector(".project-dialog > form > h2")

function saveProj(){
  const projectHeader = document.createElement("h1")
  saveProjBtn.addEventListener("click", function save(e){
    e.preventDefault()
    const newProjContainer = document.createElement("div")
    const buttonContainer = document.createElement("div")
    buttonContainer.classList.toggle("project-buttons")
    const newProj = createProj(newProjContainer)
    projectHeader.textContent = projTitle.value
    newProj.name = projectHeader
    clearDialog()
    addProject(newProj)
    newProjContainer.appendChild(projectHeader)
    newProjContainer.appendChild(buttonContainer)
    newProj.buttonContainer = buttonContainer
    editProj(newProj)
    dialogHandler(newProj)
    projectsContainer.appendChild(newProj.container)
    projDialog.close()
    saveProjBtn.removeEventListener("click", save)
  })
}

export function clearDialog(){
  projTitle.value = ""
}

const createProj = (projectContainer) => {
  let project = {
    container: projectContainer,
    todos: []
  }

  return Object.assign(
    project,
    todo(project),
    createNewTodo(project),
  )
}

const todo = (project) => ({
  addTodo: (todo) => {
    project.todos.push(todo)
  }
})