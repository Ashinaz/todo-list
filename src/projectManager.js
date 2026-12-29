import displayTodo from "./displayTodo.js"
export { addProject, displayProjects }

let projects = []

function addProject(project){
  projects.push(project)
}

function displayProjects(){
  projectsContainer.textContent = ""
  for(let project of projects){
    projectsContainer.appendChild(project.container)
    displayTodo(project)
  }
}

const projectsContainer = document.querySelector(".project-container")