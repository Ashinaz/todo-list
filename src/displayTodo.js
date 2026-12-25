export default function displayTodo(project) {
  for (let todo of todos) {
    title.textContent = todo.title
    description.textContent = todo.description
    dueDate.textContent = todo.dueDate
    priority.textContent = todo.priority
    todoCard.appendChild(title)
    todoCard.appendChild(description)
    todoCard.appendChild(dueDate)
    todoCard.appendChild(priority)
    project.container.prepend(todoCard)
}

function clearProjectDiv(project) {
  const newTodoBtn = project.container.lastChild
  project.container.textContent = ""
  project.container.appendChild(newTodoBtn)
}