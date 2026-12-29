import { format } from "date-fns"
export const createNewTodo = (project) => ({
  newTodo: () => {
    console.log(`New Todo Created for ${project}`)
    const todo = setNewTodo()
    project.todos.push(todo)
  }
})

const setNewTodo = () => {
  const title = document.querySelector("#title").value
  const description = document.querySelector("#description").value
  const dueDate = document.querySelector("#dueDate").value
  const priority = document.querySelector("#priority").checked
  const container = document.createElement("div")
  container.classList.toggle("todoCard")

  const formattedDate = format(dueDate, "'Due Date: 'PPPP")

  return { title, description, formattedDate, priority, container }
}