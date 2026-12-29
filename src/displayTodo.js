export default function displayTodo(project) {
  const projectHeader = project.name
  clearProjectDiv(project)
  for (let todo of project.todos) {
    clearTodoContainer(todo)
    const title = document.createElement("h2")
    const dueDate = document.createElement("p")
    addContent(todo, project, title, dueDate)
  }
  project.container.prepend(projectHeader)
}
import { addEditBtn } from "./editTodo.js"
import addDeleteBtn from "./deleteTodo.js"
import addCompleteBtn from "./markCompleteTodo.js"

function addContent(todo, project, title, dueDate) {
  const newTodoBtn = project.container.lastChild
  title.textContent = todo.title
  dueDate.textContent = todo.dueDate
  addEditBtn(todo, project)
  console.log(todo.container)
  todo.container.appendChild(title)
  todo.container.appendChild(dueDate)
  todo.container.appendChild(todo.expandBtn)
  addCompleteBtn(todo)
  addDeleteBtn(todo, project,)
  if(todo.priority) {
    project.container.prepend(todo.container)
    todo.container.classList.add("priority")
    todo.container.classList.remove("non-priority")
  } else {
    project.container.appendChild(todo.container)
    todo.container.classList.add("non-priority")
    todo.container.classList.remove("priority")
  }
  project.container.appendChild(newTodoBtn)
}

function clearProjectDiv(project) {
  const newTodoBtn = project.container.lastChild
  project.container.textContent = ""
  project.container.appendChild(newTodoBtn)
}

function clearTodoContainer(todo){
  todo.container.textContent = ""
}