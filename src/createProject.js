import { addProject } from "./projectManager.js"
import dialogHandler from "./dialogHandler.js"
import { createNewTodo } from "./getNewTodo.js"
export default function createProject() {
  newProjBtn.addEventListener("click", () => {
    const newProjContainer = document.createElement("div")
    const newProj = createProj(newProjContainer)
    console.log(newProj)
    addProject(newProj)
    dialogHandler(newProj)
    projectsContainer.appendChild(newProj.container)
  })
}

const newProjBtn = document.querySelector(".container > button")
const projectsContainer = document.querySelector(".project-container")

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
    let todos = project.todos
    todos.push(todo)
  }
})