import { addProject } from "./projectManager.js"
import dialogHandler from "./dialogHandler.js"
import createNewTodo from "./getNewTodo.js"
export default function createProject() {
  newProjBtn.addEventListener("click", () => {
    const newProjContainer = document.createElement("div")
    const newProj = createProj(newProjContainer)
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
    {},
    project,
    addTodo,
    createNewTodo
  )
}

function addTodo(project, todo) {
  let todos = project.todos
  todos.push(todo)
}

const setNewTodo = () => {
  const title = document.querySelector("#title").value
  const description = document.querySelector("#description").value
  const dueDate = document.querySelector("#dueDate").value
  const priority = document.querySelector("#priority").checked
  return { title, description, dueDate, priority }
}

function newTodo(project) {
  project.todos.push(setNewTodo())
}