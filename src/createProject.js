import dialogHandler from "./dialogHandler"

const newProjBtn = document.querySelector(".container > button")
const projectsContainer = document.querySelector(".project-container")

const newProj = document.createElement("div")
dialogHandler(newProj)

projectsContainer.appendChild(newProj)