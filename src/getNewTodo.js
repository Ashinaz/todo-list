export const createNewTodo = (project) => ({
  newTodo: () => {
    console.log(`New Todo Created for ${project}`)
    project.todos.push(setNewTodo())
  }
})

const setNewTodo = () => {
  const expandBtn = document.createElement("button")
  expandBtn.addEventListener("click", expandBtn)
  const title = document.querySelector("#title").value
  const description = document.querySelector("#description").value
  const dueDate = document.querySelector("#dueDate").value
  const priority = document.querySelector("#priority").checked
  return { title, description, dueDate, priority }
}

const dialog = document.querySelector("dialog")

function expandTodo(){
  
}