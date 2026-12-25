import displayTodo from "./displayTodo.js"
export { addProject, displayProjects }

let projects = []

function addProject(project){
  projects.push(project)
}

function displayProjects(){
  for(let project of projects){
    console.log(project)
    displayTodo(project)
  }
}