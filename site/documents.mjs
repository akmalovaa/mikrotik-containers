import { readFileSync } from 'node:fs'
import { Marked, Renderer } from 'marked'
import { escape, icon, repository } from './layout.mjs'

export const documentFiles = {
  guide: 'setup_guide/guide.md',
  benchmark: 'benchmarks/benchmark_cpu.md'
}

// Read the same two rows that readers see in the Markdown table.
function chart({ header, rows }) {
  const results = ['1 thread', '4 threads'].map(label => {
    const row = rows.find(row => row[0].text.includes(label + ' (events/s)'))
    if (!row) throw Error(`Missing ${label} (events/s) in benchmark_cpu.md`)
    return row.slice(1).map(cell => Number(cell.text.replaceAll(',', '')))
  })
  const max = Math.max(...results.flat())
  if (!results.flat().every(value => Number.isFinite(value) && value > 0)) throw Error('Check the events/s rows in benchmark_cpu.md')
  const devices = header.slice(1).map((cell, index) => {
    const name = cell.tokens[0].text
    const bars = results.map(row => {
      const value = row[index]
      return `<div class="bar"><i style="width:${100 * value / max}%"></i><b>${value.toLocaleString('en-US')}</b></div>`
    })
    return `<div class="device"><span>${escape(name)}</span><div>${bars.join('')}</div></div>`
  })
  return `<figure>
    <figcaption>CPU speed <span>events/s</span></figcaption>
    <div class="legend"><span>1 thread</span><span>4 threads</span></div>
    ${devices.join('')}
  </figure>`
}

const defaults = new Renderer()

export function documentPage(page) {
  const file = documentFiles[page]
  const guide = page === 'guide'
  const headings = []
  const markdown = new Marked({
    walkTokens(token) {
      if (token.type !== 'link') return
      const [path, anchor] = token.href.split('#')
      for (const [name, source] of Object.entries(documentFiles)) {
        if (path === '../' + source) token.href = name + '.html' + (anchor ? '#' + anchor : '')
      }
    },
    renderer: {
      heading(token) {
        if (token.depth !== 2) return false
        const title = this.parser.parseInline(token.tokens)
        const id = token.text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
        headings.push(`<a href="#${id}">${title}</a>`)
        return `<h2 id="${id}">${title}</h2>`
      },
      table(token) {
        const graph = token.header[0].text === 'Device' ? chart(token) : ''
        return `${graph}<div class="table-wrap" tabindex="0">${defaults.table.call(this, token)}</div>`
      },
      code(token) {
        const label = token.lang === 'routeros' ? 'RouterOS' : escape(token.lang || 'Text')
        return `<div class="snippet"><div>${label}<button hidden>Copy</button></div>${defaults.code(token)}</div>`
      }
    }
  })
  const html = markdown.parse(readFileSync('../' + file, 'utf8'))
    .replaceAll('<p>[!WARNING]\n<strong>', '<p><strong>')
    .replaceAll('[!WARNING]', '<strong>Warning</strong><br>')
  const contents = guide ? `<aside><strong>On this page</strong>${headings.join('')}</aside>` : ''
  return `<div class="wrap document ${guide ? 'guide' : 'benchmark'}">
    <article>
      <div class="label">${guide ? icon('guide') + ' Setup guide' : icon('benchmark') + ' Benchmark'}</div>
      ${html}
      <a class="source" href="${repository}/blob/main/${file}">View Markdown on GitHub ${icon('arrow')}</a>
    </article>
    ${contents}
  </div>`
}
