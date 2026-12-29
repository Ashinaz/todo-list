import { loadProjects } from "./projectManager.js"
export default function addTagCompleteBtn(todo){
  const tagBtn = document.createElement("button")
  tagBtn.addEventListener("click", () => {
    todo.container.classList.remove("priority")
    todo.container.classList.remove("non-priority")
    todo.container.classList.toggle("complete")
    loadProjects()
  })
  tagBtn.textContent = "Complete"
  todo.container.appendChild(tagBtn)
}