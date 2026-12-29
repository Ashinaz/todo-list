import { loadProjects } from "./projectManager.js"
export default function addTagCompleteBtn(todoCard){
  const tagBtn = document.createElement("button")
  tagBtn.addEventListener("click", () => {
    todoCard.classList.toggle("complete")
  })
  tagBtn.textContent = "Complete"
  todoCard.appendChild(tagBtn)
}