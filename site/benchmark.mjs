import { readdirSync, readFileSync } from 'node:fs'
import { marked } from 'marked'
import { readEntry } from './content.mjs'

const specs = {
  architecture: 'Architecture',
  cpu: 'CPU',
  cores: 'Cores',
  frequency: 'Rated frequency',
  ram: 'RAM',
  storage: 'Internal storage',
  usb: 'USB'
}

function scores(body, path) {
  const logs = marked.lexer(body).filter(token => token.type === 'code' && token.lang === 'log')
  const runs = logs.flatMap(log => log.text.trim().split(/(?=^threads:)/im))
  const results = {}
  for (const run of runs) {
    const threads = run.match(/^threads:\s*(1|4)\s*$/im)?.[1]
    const speeds = [...run.matchAll(/(?:^|\s)(\d+(?:\.\d+)?)\s+events per second\b/gi)]
    if (!threads || threads in results || speeds.length !== 1)
      throw Error(`${path}: provide one sysbench result each for "threads: 1" and "threads: 4"`)
    const value = Math.round(Number(speeds[0][1]))
    if (!Number.isSafeInteger(value) || value <= 0) throw Error(`${path}: invalid events per second for threads: ${threads}`)
    results[threads] = value
  }
  for (const threads of [1, 4]) {
    if (!results[threads]) throw Error(`${path}: missing "threads: ${threads}" in the log block`)
  }
  return results
}

function device(file) {
  const path = '../benchmarks/' + file
  const { fields, body } = readEntry(path)
  for (const key of ['name', ...Object.keys(specs)]) {
    const value = fields[key]
    if (key !== 'name' && Number.isFinite(value)) continue
    if (typeof value !== 'string' || !value.trim() || /[|\r\n]/.test(value))
      throw Error(`${path}: supply a single value for ${key}`)
  }
  const { name, url } = fields
  if (url != null && !/^https:\/\/[^\s|]+$/.test(url)) throw Error(`${path}: use an HTTPS product URL or omit url`)
  return { file, fields, title: url ? `[${name}](${url})` : name, body, results: scores(body, path) }
}

export function benchmarkSections() {
  const devices = readdirSync('../benchmarks')
    .filter(file => file.endsWith('.md') && !['docker.md', 'benchmark_cpu.md'].includes(file))
    .map(device)
    .sort((a, b) => a.results[1] - b.results[1] || a.fields.name.localeCompare(b.fields.name))
  if (!devices.length) throw Error('Add at least one device to benchmarks/')

  const names = new Map()
  for (const { file, fields: { name } } of devices) {
    if (names.has(name)) throw Error(`benchmarks/: ${file} and ${names.get(name)} share the name "${name}"`)
    names.set(name, file)
  }

  const row = (label, cell) => `| ${label} | ${devices.map(cell).join(' | ')} |`
  const table = [
    row('Device', d => d.title),
    `|:---|${'---:|'.repeat(devices.length)}`,
    ...Object.entries(specs).map(([key, label]) => row(label, d => d.fields[key])),
    row('**1 thread (events/s)**', d => d.results[1].toLocaleString('en-US')),
    row('**4 threads (events/s)**', d => d.results[4].toLocaleString('en-US'))
  ].join('\n')
  const logs = devices.map(d => `**${d.fields.name}**\n\n${d.body}`).join('\n\n')
  const docker = readFileSync('../benchmarks/docker.md', 'utf8').trim()
  return { devices: table, logs, docker }
}
