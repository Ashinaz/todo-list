export default newNote = Object.assign(
  {},
  title.value,
  description.value,
  dueDate.value,
  priority.value,
)

const title = document.querySelector("dialog > form > div > input[name='title']")
const description = document.querySelector("dialog > form > div > textarea")
const dueDate = document.querySelector("dialog > form > div > input[name='dueDate']")
const priority = document.querySelector("dialog > form > div > input[name='priority']")
