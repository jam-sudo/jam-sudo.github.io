const menu = document.querySelector('#menu')
const nav = document.querySelector('#nav')
menu.hidden = false
document.body.classList.add('interactive')

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  nav.classList.toggle('open', open)
}

menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')))
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})

const anchors = [...document.querySelectorAll('.jump a')]
const articles = anchors.map((link) => document.querySelector(link.hash))

function updateContents() {
  const index = articles.findLastIndex((article) => article.getBoundingClientRect().top <= 130)
  anchors.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', updateContents, { passive: true })
window.addEventListener('resize', updateContents)
updateContents()
