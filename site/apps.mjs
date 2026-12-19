import { existsSync, readFileSync } from 'node:fs'
import { marked } from 'marked'
import { cardHeading, catalogList } from './catalog.mjs'
import { escape, icon } from './layout.mjs'

const platforms = { arm: 'ARM', arm_v5: 'ARM v5', arm64: 'ARM64', x86: 'x86' }
const sharedLogos = {
  chr: 'mikrotik-proxy-manager', pihole: 'pi-hole',
  'homeassistant-thread': 'home-assistant', 'nextcloud-whiteboard': 'nextcloud',
  'opencloud-extended': 'opencloud'
}

function appLogo(id) {
  const logo = sharedLogos[id] ?? id
  const files = [`apps/${logo}.svg`, `apps/${logo}.webp`, `${logo}.svg`]
  const file = files.find(file => existsSync('assets/logos/' + file))
  return file
    ? `<img src="assets/logos/${file}" loading="lazy" width="40" height="40" alt="">`
    : `<span class="initial" aria-hidden="true">${id[0].toUpperCase()}</span>`
}

function appCard({ id, repository, category, description, archs }) {
  return `<div class="project app" data-category="${escape(category)}" data-archs="${archs.join(' ')}">
    ${cardHeading({ name: id, category, repository, logo: appLogo(id) })}
    <p>${escape(description)}</p>
    <div class="architectures" aria-label="Supported CPU architectures">
      ${archs.map(arch => `<span>${platforms[arch]}</span>`).join('')}
    </div>
    <button class="copy-name" title="Copy app name" aria-label="Copy app name ${id}" hidden>
      ${icon('copy')}<span role="status"></span>
    </button>
  </div>`
}

export function appsPage() {
  const tokens = marked.lexer(readFileSync('../apps/apps.md', 'utf8'))
  const sections = tokens.filter(token => token.type === 'heading' && token.depth === 2)
  const table = tokens.find(token => token.type === 'table')
  if (sections.length !== 2 || !table?.rows.length) throw Error('apps.md needs setup and catalog sections with an app table')
  const intro = marked.parser(tokens.slice(0, tokens.indexOf(sections[0])))
    .replaceAll('<a href="https://', '<a target="_blank" rel="noopener" href="https://')
  const setupTitle = escape(sections[0].text)
  const setup = tokens.slice(tokens.indexOf(sections[0]) + 1, tokens.indexOf(sections[1]))
  const steps = setup.find(token => token.type === 'list' && token.ordered)
  const note = marked.parser(tokens.slice(tokens.indexOf(sections[1]) + 1, tokens.indexOf(table)))
  const ids = new Set()
  const items = table.rows.map(row => {
    const [name, category, description, architectures] = row.map(cell => cell.text.trim())
    const [link] = row[0].tokens
    if (link?.type !== 'link' || link.raw !== name || !/^https:\/\/[^\s|]+$/.test(link.href))
      throw Error(`apps/apps.md: use [app-name](https://...) for "${name}"`)
    const id = link.text
    const archs = architectures.split(/,\s*/)
    if (!/^[a-z0-9_-]+$/.test(id) || ids.has(id) || !category || !description ||
        !archs.every(arch => Object.hasOwn(platforms, arch))) {
      throw Error(`apps.md: check name, category, description and architectures for "${id}"`)
    }
    ids.add(id)
    return { id, repository: link.href, category, description, archs }
  })
  const extraFilter = `<select aria-label="CPU architecture" hidden>
    <option value="">All architectures</option>
    ${Object.entries(platforms).map(([key, title]) => `<option value="${key}">${title}</option>`).join('')}
  </select>`
  return `<section class="hero apps-hero">
    <div class="wrap">
      <div class="intro">${intro}</div>
      <details class="quick-setup" open>
        <summary>${setupTitle}${steps ? `<span>${steps.items.length} steps</span>` : ''}</summary>
        <h2>${setupTitle}</h2>
        ${marked.parser(setup)}
      </details>
    </div>
  </section>` + catalogList({
    name: 'Apps', items, render: appCard, extraFilter,
    categories: [...new Set(items.map(item => item.category))].sort(),
    note
  })
}
