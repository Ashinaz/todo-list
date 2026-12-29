import displayTodo from "./displayTodo.js"
export default function createDeleteBtn(todo, project, todoCard){
  const deleteBtn = document.createElement("button")
  deleteBtn.addEventListener("click", function deleteTodo(){
    console.log("Todo Deleted")
    const todoIndex = project.todos.indexOf(todo)
    project.todos.splice(todoIndex, 1)
    displayTodo(project)
  })
  deleteBtn.textContent = "Delete"
  todoCard.appendChild(deleteBtn)
}