const catalog = document.querySelector('.catalog')
const setup = document.querySelector('.quick-setup')
if (setup) {
  const mobile = matchMedia('(max-width: 760px)')
  const updateSetup = () => { setup.open = !mobile.matches }
  updateSetup()
  mobile.addEventListener('change', updateSetup)
}

if (catalog) {
  const items = catalog.querySelectorAll('.project')
  const architecture = catalog.querySelector('select')
  const search = catalog.querySelector('input')
  const filters = catalog.querySelector('.filters')
  const views = catalog.querySelector('.views')
  const empty = catalog.querySelector('.empty')

  const normalize = value => value.toLowerCase().replace(/[\s_-]/g, '')

  function update() {
    const category = filters.querySelector('[aria-pressed=true]').dataset.category
    const term = normalize(search.value)
    let count = 0
    for (const item of items) {
      item.hidden = (category && item.dataset.category !== category) ||
        (architecture?.value && !item.dataset.archs.split(' ').includes(architecture.value)) ||
        !normalize(item.textContent).includes(term)
      if (!item.hidden) count++
    }
    catalog.querySelector('h2 span').textContent = count
    empty.hidden = count > 0
    catalog.querySelector('kbd').hidden = search.value.length > 0
  }

  for (const group of [filters, views]) {
    group.hidden = false
    for (const button of group.children) {
      button.addEventListener('click', () => {
        group.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false')
        button.setAttribute('aria-pressed', 'true')
        if (group === views) {
          catalog.querySelector('.cards').classList.toggle('list', button === views.lastElementChild)
        } else update()
      })
    }
  }
  search.parentElement.hidden = false
  search.addEventListener('input', update)
  if (architecture) {
    architecture.hidden = false
    architecture.addEventListener('change', update)
  }
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.metaKey && !event.ctrlKey && event.target !== search) {
      event.preventDefault()
      search.focus()
    }
  })
  empty.querySelector('button').addEventListener('click', () => {
    search.value = ''
    if (architecture) architecture.value = ''
    filters.firstElementChild.click()
    search.focus()
  })
  update()
}

for (const button of document.querySelectorAll('.snippet button, .copy-name')) {
  if (!navigator.clipboard) continue
  button.hidden = false
  const name = button.closest('.app')?.querySelector('.name')
  const feedback = button.querySelector('[role=status]') ?? button
  const initial = feedback.textContent
  button.addEventListener('click', async () => {
    const source = name ?? button.closest('.snippet').querySelector('code')
    try {
      await navigator.clipboard.writeText(source.textContent.trimEnd())
      feedback.textContent = 'Copied!'
    } catch {
      feedback.textContent = 'Copy failed'
    }
    setTimeout(() => { feedback.textContent = initial }, 1800)
  })
}
