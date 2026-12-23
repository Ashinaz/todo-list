const submitBtn = document.querySelector("dialog > form > button")

submitBtn.addEventListener("click", e => {
  e.preventDefault()
  dialog.close()
})

const dialog = document.querySelector("dialog")