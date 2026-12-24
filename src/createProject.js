import dialogHandler from "./dialogHandler.js"
export default function createProject() {
  newProjBtn.addEventListener("click", () => {
    const newProj = document.createElement("div")
    dialogHandler(newProj)
    projectsContainer.appendChild(newProj)
  })
}

const newProjBtn = document.querySelector(".container > button")
const projectsContainer = document.querySelector(".project-container")
export const todos = []