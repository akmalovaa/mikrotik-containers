# Website

The site builds four pages from Markdown. See the [contributing guide](../CONTRIBUTING.md) to add projects, update Apps or share benchmarks. Edit the [setup guide](../setup_guide/guide.md) directly.

## Preview

From the repository root, use Node.js 24 and npm.

```bash
npm --prefix site ci
npm --prefix site run build
```

Open `site/dist/index.html` in a browser. Rebuild after edits. Relative paths work both locally and on [mikrotik.akmalov.com](https://mikrotik.akmalov.com/).

The build refreshes the tables and logs in [benchmark_cpu.md](../benchmarks/benchmark_cpu.md). Include the updated Markdown with your changes. GitHub Actions only publishes the HTML and assets.

## How the files fit together

| File | Purpose |
|---|---|
| [build.mjs](build.mjs) | Assemble the pages and copy assets into `dist/` |
| [content.mjs](content.mjs) | Read Markdown files with YAML headers and update generated sections |
| [catalog.mjs](catalog.mjs) | Render the Projects page and the catalog controls shared with Apps |
| [apps.mjs](apps.mjs) | Read the setup instructions and app table from [apps.md](../apps/apps.md) |
| [check-apps.mjs](check-apps.mjs) | Compare the local Apps catalog with MikroTik's published list |
| [benchmark.mjs](benchmark.mjs) | Read device specs and sysbench logs and assemble the comparison tables |
| [documents.mjs](documents.mjs) | Render the guide and build the chart from the benchmark table |
| [layout.mjs](layout.mjs) | Shared navigation and footer |
| [assets/](assets/) | Styles, browser interactions, illustrations and logos |

## Logos

For Projects, `site/assets/logos/example.svg` matches `projects/example.md`. For Apps, check the shared logos in [apps.mjs](apps.mjs) first. Use `site/assets/logos/apps/<app>.svg` or `.webp` with the exact RouterOS name.

Existing logos come from [Dashboard Icons](https://github.com/homarr-labs/dashboard-icons) under the [Apache 2.0 license](assets/logos/LICENSE). Record renamed files in [NOTICE.txt](assets/logos/NOTICE.txt).

## Publish

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. The [workflow](../.github/workflows/pages.yml) builds pull requests and publishes successful builds from `main`. To publish the current version after enabling Pages, run **Build and publish the site** from the Actions tab on `main`.
