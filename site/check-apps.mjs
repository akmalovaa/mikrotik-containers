import { readFileSync } from 'node:fs'
import { marked } from 'marked'

const source = 'https://manual.mikrotik.com/docs/containers/apps/available-apps.md'
const file = '../apps/apps.md'

// Both tables use the same first and last columns. Local app names are links.
function catalog(markdown, label) {
  const table = marked.lexer(markdown).find(token => token.type === 'table' &&
    token.header[0].text === 'App' && token.header.at(-1).text === 'Architectures')
  if (!table?.rows.length) throw Error(`No app table found in ${label}`)

  const apps = new Map()
  for (const row of table.rows) {
    const [name] = row[0].tokens
    const id = name?.type === 'link' ? name.text : row[0].text.trim()
    const archs = row.at(-1).text.split(',').map(value => value.trim()).sort()
    if (!/^[a-z0-9_-]+$/.test(id) || apps.has(id) || archs.includes(''))
      throw Error(`Invalid or duplicate app "${id}" in ${label}`)
    apps.set(id, archs.join(', '))
  }
  return apps
}

const local = catalog(readFileSync(file, 'utf8'), file)
const response = await fetch(source, { signal: AbortSignal.timeout(20000) })
if (!response.ok) throw Error(`HTTP ${response.status} fetching ${source}`)
const official = catalog(await response.text(), source)

const changes = []
for (const [id, archs] of official) {
  if (!local.has(id)) changes.push(`Added: ${id} (${archs})`)
  else if (local.get(id) !== archs) changes.push(`Architectures: ${id} (${local.get(id)} → ${archs})`)
}
for (const id of local.keys()) {
  if (!official.has(id)) changes.push(`Removed: ${id}`)
}

if (changes.length) {
  console.error(`MikroTik catalog changes since ${file}:\n${changes.join('\n')}`)
  process.exitCode = 1
} else {
  console.log(`All ${local.size} app names and CPU architectures match the MikroTik catalog.`)
}
