import dialogHandler from "./dialogHandler.js"
export default function createProject() {
  newProjBtn.addEventListener("click", () => {
    const newProj = document.createElement("div")
    dialogHandler(newProj)
    projectsContainer.appendChild(newProj)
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
    {},
    project,
    addTodo,
  )
}

function addTodo(project, todo) {
  let todos = project.todos
  todos.push(todo)
}