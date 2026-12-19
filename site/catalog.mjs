import { existsSync, readdirSync } from 'node:fs'
import { readEntry } from './content.mjs'
import { escape, icon, repository } from './layout.mjs'

const resourceNote = 'We measure CPU and RAM usage after startup while each service is idle. These figures are a rough guide to minimum requirements. Expect higher usage under load.'
const catalogKey = 'CPU and RAM totals include all required containers. CPU usage is a percentage of total capacity across all cores. Container counts exclude optional services. A dash (—) means no data.'

function idleCpu(percent) {
  if (percent === null) return '—'
  if (percent > 0 && percent < 0.01) return '<0.01%'
  return `${Number(percent.toFixed(2))}%`
}

function project(file) {
  const path = '../projects/' + file
  const { fields, body: description } = readEntry(path)
  const { name, category, repository, containers = 1, cpu_idle_percent, ram_mb } = fields
  if (![name, category, repository, description].every(value => typeof value === 'string' && value.trim()))
    throw Error(`${path}: please supply a name, category, repository and description`)
  if (!/^https:\/\/[^\s]+$/.test(repository)) throw Error(`${path}: expected an HTTPS repository URL`)
  if (!Number.isSafeInteger(containers) || containers < 1)
    throw Error(`${path}: use a positive integer for containers`)
  if (cpu_idle_percent !== null && (!Number.isFinite(cpu_idle_percent) || cpu_idle_percent < 0 || cpu_idle_percent > 100))
    throw Error(`${path}: use a number from 0 to 100 or ~ for cpu_idle_percent`)
  if (ram_mb !== null && !(Number.isFinite(ram_mb) && ram_mb > 0))
    throw Error(`${path}: use a positive number or ~ for ram_mb`)
  return { id: file.slice(0, -3), name, category, repository, containers, cpu_idle_percent, ram_mb, description }
}

export const projects = readdirSync('../projects').filter(file => file.endsWith('.md')).map(project)
  .sort((a, b) => (a.ram_mb ?? Infinity) - (b.ram_mb ?? Infinity) || a.name.localeCompare(b.name))
if (!projects.length) throw Error('The projects directory is empty')

const groups = Object.groupBy(projects, p => p.category)
const categories = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length || a.localeCompare(b))

export function cardHeading({ name, category, repository, logo }) {
  return `<div class="identity">
      <h3><a href="${escape(repository)}" target="_blank" rel="noopener" title="View repository for ${escape(name)} in a new tab">
        ${logo}
        <span class="name">${escape(name)}</span>${icon('arrow')}
      </a></h3>
      <span>${escape(category)}</span>
    </div>`
}

function card({ id, name, category, repository, containers, cpu_idle_percent, ram_mb, description }) {
  const fallback = ['mktxp', 'snmp-exporter'].includes(id) ? 'logos/prometheus.svg' : 'mark.svg'
  const image = existsSync(`assets/logos/${id}.svg`) ? `logos/${id}.svg` : fallback
  const logo = `<img src="assets/${escape(image)}" width="40" height="40" alt="">`
  return `<div class="project" data-category="${escape(category)}">
    ${cardHeading({ name, category, repository, logo })}
    <p>${escape(description)}</p>
    <div class="resources">
      <span>${icon('cpu')} CPU <strong>${escape(idleCpu(cpu_idle_percent))}</strong></span>
      <span>${icon('ram')} RAM <strong>${ram_mb ? '~' + ram_mb + ' MB' : '—'}</strong></span>
      <span>${icon('container')} Containers <strong>${containers}</strong></span>
    </div>
  </div>`
}

export function catalog() {
  return `<section class="hero">
    <div class="wrap">
      <div class="intro">
        <h1>RouterOS <span>Containers</span></h1>
        <p>Compare estimated minimum CPU and RAM requirements for self-hosted services on MikroTik routers and CHR</p>
        <div class="actions">
          <a class="primary" href="guide.html">${icon('guide')} Setup guide</a>
          <a href="benchmark.html">${icon('benchmark')} CPU benchmark</a>
        </div>
      </div>
      <img class="router" src="assets/router.svg" alt="" width="580" height="320">
    </div>
  </section>` + catalogList({
    name: 'Projects',
    items: categories.flatMap(category => groups[category]),
    categories,
    render: card,
    note: `<p>${resourceNote}</p><p>${catalogKey}</p><p>See the <a href="${repository}/blob/main/benchmarks/idle/rb5009.md">RB5009 test results</a> or follow the <a href="guide.html">Nginx setup guide</a>.</p>`
  })
}

export function catalogList({ name, items, categories, render, extraFilter = '', note }) {
  const type = name.toLowerCase()
  return `<section class="wrap catalog" aria-labelledby="${type}">
    <div class="toolbar">
      <h2 id="${type}">${name} <span aria-live="polite">${items.length}</span></h2>
      ${extraFilter}
      <label class="search" hidden>
        ${icon('search')}<input type="search" aria-label="Search ${type}" placeholder="Search ${type}…">
        <kbd>/</kbd>
      </label>
      <div class="views" role="group" aria-label="Catalog view" hidden>
        <button aria-pressed="false" aria-label="Grid view">${icon('projects')}</button>
        <button aria-pressed="true" aria-label="List view">${icon('list')}</button>
      </div>
    </div>
    <div class="filters" role="group" aria-label="Category" hidden>
      <button aria-pressed="true" data-category="">All</button>
      ${categories.map(c => `<button aria-pressed="false" data-category="${escape(c)}">${escape(c)}</button>`).join('')}
    </div>
    <div class="cards list">${items.map(render).join('')}</div>
    <div class="empty" hidden>No matching ${type}. <button>Clear filters</button></div>
    <div class="note">${note}</div>
  </section>`
}
