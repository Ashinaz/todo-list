export default function displayTodo(project) {
  clearProjectDiv(project)
  for (let todo of project.todos) {
    const todoCard = document.createElement("div")
    todoCard.classList.toggle("todoCard")
    const title = document.createElement("h2")
    const description = document.createElement("p")
    const dueDate = document.createElement("p")
    const priority = document.createElement("p")
    addContent(todo, project, title, description, dueDate, priority, todoCard)
  }
}

function addContent(todo, project, title, description, dueDate, priority, todoCard) {
  const newTodoBtn = project.container.lastChild
  title.textContent = todo.title
  description.textContent = todo.description
  dueDate.textContent = todo.dueDate
  priority.textContent = todo.priority
  todoCard.appendChild(title)
  todoCard.appendChild(description)
  todoCard.appendChild(dueDate)
  todoCard.appendChild(priority)
  if(todo.priority) {
    project.container.prepend(todoCard)
    todoCard.classList.toggle("priority")
  } else {
    project.container.appendChild(todoCard)
    todoCard.classList.toggle("non-priority")
  }
  project.container.appendChild(newTodoBtn)
}

function clearProjectDiv(project) {
  const newTodoBtn = project.container.lastChild
  project.container.textContent = ""
  project.container.appendChild(newTodoBtn)
}