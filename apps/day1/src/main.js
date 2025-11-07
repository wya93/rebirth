const doms = document.getElementById('list').getElementsByTagName('li')
for (let element of doms) {
  element.addEventListener('click', () => {
    console.log(element.innerText)
  })
}
document.getElementById('list').addEventListener(
  'click',
  () => {
    console.log(3224)
  },
  true,
)
