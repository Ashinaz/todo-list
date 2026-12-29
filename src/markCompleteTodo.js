export default function addTagCompleteBtn(todo, project, todoCard){
  const tagBtn = document.createElement("button")
  tagBtn.addEventListener("click", () => {
    todoCard.disabled = true
  })
  tagBtn.textContent = "Complete"
  todoCard.appendChild(tagBtn)
}