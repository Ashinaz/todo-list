import { loadProjects } from "./projectManager.js"
export default function createDeleteBtn(todo, project){
  const deleteBtn = document.createElement("button")
  deleteBtn.addEventListener("click", function deleteTodo(){
    delete project.todos[todo]
    loadProjects()
  })
}