import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { catalog, projects } from './catalog.mjs'
import { appsPage } from './apps.mjs'
import { benchmarkSections } from './benchmark.mjs'
import { updateMarkdown } from './content.mjs'
import { documentFiles, documentPage } from './documents.mjs'
import { layout } from './layout.mjs'

updateMarkdown('../' + documentFiles.benchmark, benchmarkSections())

const pages = {
  index: catalog(),
  apps: appsPage(),
  guide: documentPage('guide'),
  benchmark: documentPage('benchmark')
}

rmSync('dist', { recursive: true, force: true })
mkdirSync('dist')
cpSync('assets', 'dist/assets', { recursive: true })
if (existsSync('../setup_guide/images')) cpSync('../setup_guide/images', 'dist/images', { recursive: true })
const inter = 'node_modules/@fontsource-variable/inter'
cpSync(inter + '/files/inter-latin-wght-normal.woff2', 'dist/assets/inter.woff2')
cpSync(inter + '/LICENSE', 'dist/assets/inter-license.txt')

for (const [page, content] of Object.entries(pages)) {
  writeFileSync(`dist/${page}.html`, layout(page, content))
}

console.log(`Built ${projects.length} projects, apps, setup guide and benchmark in site/dist/`)
