import dialogHandler from "./dialogHandler.js"
export default function createProject() {
  newProjBtn.addEventListener("click", () => {
    dialogHandler(newProj)
    projectsContainer.appendChild(newProj)
  })
}

const newProjBtn = document.querySelector(".container > button")
const projectsContainer = document.querySelector(".project-container")

const newProj = document.createElement("div")