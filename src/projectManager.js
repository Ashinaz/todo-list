import { clearDialog } from "./createProject.js"
import displayTodo from "./displayTodo.js"
export { addProject, displayProjects }

let projects = []

function addProject(project){
  projects.push(project)
}

function displayProjects(){
  for(let project of projects){
    projectsContainer.appendChild(project.container)
    displayTodo(project)
  }
}

function loadProject(){
  clearDialog()
  displayProjects()
}

const projectsContainer = document.querySelector(".project-container")