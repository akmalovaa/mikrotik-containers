export const repository = 'https://github.com/akmalovaa/mikrotik-containers'

export function escape(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

const icons = {
  projects: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  guide: '<path d="M12 6C9 4 5 4 2 5v15q5-2 10 0 5-2 10 0V5c-3-1-7-1-10 1v14"/>',
  benchmark: '<path d="M5 20v-6m7 6V4m7 16V9" stroke-width="3"/>',
  arrow: '<path d="M6 18 18 6M6 6h12v12"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
  ram: '<path d="M2 6h20v10h-2v3H4v-3H2zM4 16h16M7 10v2m5-2v2m5-2v2"/>',
  container: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2" stroke-width="2.3"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.63 22.4c.58.1.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.74-1.55-2.56-.3-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.64 1.59.24 2.76.12 3.05a4.44 4.44 0 0 1 1.18 3.09c0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.16c0 .31.21.66.79.55A11.5 11.5 0 0 0 12 .7Z"/>'
}

export function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
}

const pages = { index: 'Projects', apps: 'Apps', guide: 'Setup guide', benchmark: 'Benchmark' }

export function layout(page, content) {
  const links = Object.entries(pages).map(([id, title]) =>
    `<a href="${id}.html" ${id === page ? 'aria-current="page"' : ''}>${title}</a>`).join('')
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <title>${pages[page]} · MikroTik Containers</title>
  <link rel="icon" href="assets/mark.svg">
  <link rel="stylesheet" href="assets/style.css">
  <script defer src="assets/main.js"></script>
</head>
<body>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="index.html"><img width="34" height="34" src="assets/mark.svg" alt="">MikroTik Containers</a>
      <nav aria-label="Main">${links}</nav>
      <a class="github" href="${repository}" target="_blank" rel="noopener">${icon('github')} GitHub ${icon('arrow')}</a>
    </div>
  </header>
  <main>${content}</main>
  <footer class="wrap"><span>MikroTik Containers</span>
    <a href="${repository}/blob/main/CONTRIBUTING.md">Contribute on GitHub ${icon('arrow')}</a>
  </footer>
</body>
</html>`
}
