export { addProject }

let projects = []

function addProject(project){
  console.log("=======================")
  console.log(`Before adding new project`)
  projects.push(project)
  console.log(`After adding new project`)
  console.log("=======================")
}