const todoContainer = document.querySelector(".container > .todo-container")

const todoCard = document.createElement("div")
todoCard.classList.toggle("todoCard")
const title = document.createElement("h1")
const description = document.createElement("p")
const dueDate = document.createElement("p")
const priority = document.createElement("p")