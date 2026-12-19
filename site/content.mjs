import { readFileSync, writeFileSync } from 'node:fs'
import { parse } from 'yaml'

// Project and benchmark files share the same YAML header and Markdown body.
export function readEntry(path) {
  const match = readFileSync(path, 'utf8').match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) throw Error(`${path}: put the fields between two --- lines`)
  try {
    return { fields: parse(match[1]), body: match[2].trim() }
  } catch (error) {
    throw Error(`${path}: ${error.message}`)
  }
}

// Only replace generated sections so surrounding prose stays editable.
export function updateMarkdown(path, sections) {
  const original = readFileSync(path, 'utf8')
  let markdown = original
  for (const [name, content] of Object.entries(sections)) {
    const start = `<!-- ${name} -->`
    const end = `<!-- end ${name} -->`
    const from = markdown.indexOf(start)
    const to = markdown.indexOf(end)
    if (from < 0 || to < from) throw Error(`${path}: expected ${start} and ${end}`)
    markdown = markdown.slice(0, from + start.length) + `\n\n${content}\n\n` + markdown.slice(to)
  }
  if (markdown !== original) writeFileSync(path, markdown)
}
