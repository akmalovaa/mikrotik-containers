# MikroTik RouterOS containers

This project documents containers for MikroTik routers and Cloud Hosted Router (CHR) virtual machines. Write documentation in English using GitHub Markdown. Ask for explicit confirmation before changing a live router or VM.

## Build and verify

Run commands from the repository root. The [Pages workflow](.github/workflows/pages.yml) uses Node.js 24.

```bash
npm --prefix site ci
npm --prefix site run build
```

The [build](site/build.mjs) recreates `site/dist/` and updates the marked sections of [benchmark_cpu.md](benchmarks/benchmark_cpu.md). Edit the sources below and preserve the HTML comment markers. Include regenerated Markdown with the source changes.

| Page in `site/dist/` | Edit | Generated Markdown sections |
|---|---|---|
| `index.html` | [projects/](projects/) | — |
| `apps.html` | [apps/apps.md](apps/apps.md) | — |
| `guide.html` | [setup_guide/guide.md](setup_guide/guide.md) | — |
| `benchmark.html` | [Device logs and Docker results](benchmarks/) | `devices`, `logs` and `docker` in [benchmark_cpu.md](benchmarks/benchmark_cpu.md) |

Check the affected pages, Markdown tables, code fences, links and image paths. Report which commands you ran. See [site/README.md](site/README.md) for the site code and publishing workflow.

## RouterOS Apps

When refreshing [apps/apps.md](apps/apps.md), run the [catalog check](site/check-apps.mjs) separately from the build. It needs network access and leaves local files unchanged.

```bash
npm --prefix site run check:apps
```

The check compares app names and CPU architectures with the [official MikroTik list](https://manual.mikrotik.com/docs/containers/apps/available-apps.md). The [GitHub Actions workflow](.github/workflows/check-apps.yml) schedules it for Mondays at 06:17 UTC and supports manual runs.

- `Added` means the app appears only in the official list. `Removed` means it appears only locally. `Architectures` shows the local values followed by the official values.
- Differences and download or parsing errors both return a nonzero exit code. If the check cannot read the catalog, report that verification failed and leave the snapshot date unchanged.
- Keep the `Quick setup` and `Available apps` sections and the four columns in order (`App`, `Category`, `Description`, `Architectures`). Link the exact RouterOS name to the project or container repository, for example `[caddy](https://github.com/caddyserver/caddy)`. The copy button uses that name.
- Separate architecture IDs with commas. The [Apps renderer](site/apps.mjs) recognizes `arm`, `arm_v5`, `arm64` and `x86`. Review categories, descriptions and repository links manually. After updating the table, rerun the check, update the snapshot date once it passes and rebuild.

## Projects and logos

Use one file per project in [projects/](projects/). Follow [nginx.md](projects/nginx.md) for the YAML fields and short description. Set `cpu_idle_percent` to the container's average percentage of total CPU capacity across all cores after startup with no client traffic (0–100). Use approximate startup or idle RAM in MB for `ram_mb`. Use `~` for either value if unknown. Support compatibility and resource claims with evidence. Include the device, RouterOS version and image for tested setups.

Logos are optional. Match `projects/<id>.md` with `site/assets/logos/<id>.svg`. For Apps, use `site/assets/logos/apps/<app>.svg` or `.webp`. Check shared logos in [apps.mjs](site/apps.mjs) before adding a duplicate. Record renamed Dashboard Icons files in [NOTICE.txt](site/assets/logos/NOTICE.txt).

### Run a project and measure idle CPU and RAM

1. Confirm the test and cleanup with the user. Follow the [RouterOS setup guide](setup_guide/guide.md) to start each required container on a free veth with a fresh directory on external storage. Leave port forwarding off.
2. Verify the services work together. Follow the [measurement method](benchmarks/idle/rb5009.md#method) over SSH. Sample `usage_usec` and uptime five minutes apart without client traffic. Read `memory-current` in bytes at the end. Discard the interval if any container restarted.
3. Calculate `CPU % = 100 × Δusage_usec / (Δseconds × 1,000,000 × core count)` per container. Sum percentages and bytes before rounding. Divide total bytes by 1,000,000 for MB. Keep private addresses, hostnames and credentials out of the repository.
4. Remove only the test containers, mounts and data. Verify cleanup.

## CPU benchmarks

Use one file per router or CHR configuration in [benchmarks/](benchmarks/). Follow [hap-ax2.md](benchmarks/hap-ax2.md) for the specifications and original sysbench values in a `log` block with `threads: 1` and `threads: 4`. Verify each rounded events-per-second value in the table and chart against the logs.

Add single-thread Docker results to [docker.md](benchmarks/docker.md) at the measured precision. Edit shared test instructions in [benchmark_cpu.md](benchmarks/benchmark_cpu.md) outside the generated sections.

## Setup guide and RouterOS documentation

Check RouterOS syntax against the official manual. Use `routeros` fences for router commands and `bash` for host commands. Keep bridge names, veth interfaces, addresses and storage paths consistent across steps. Store screenshots in `setup_guide/images/` and link them from [guide.md](setup_guide/guide.md) as `images/<file>`.

1. Search the official [MikroTik manual index](https://manual.mikrotik.com/llms.txt) by topic or CLI path, such as `/container`.
2. Follow the matching Markdown link to check syntax and examples. For a manual page URL, remove any trailing slash and append `.md`, as in [containers.md](https://manual.mikrotik.com/docs/containers.md). Read the response as text even if the server returns `application/octet-stream`.

Use [llms-full.txt](https://manual.mikrotik.com/llms-full.txt) for full-text searches across the manual and [sitemap.xml](https://manual.mikrotik.com/sitemap.xml) to list published page URLs.

## Local instructions

Edit `AGENTS.md` directly. Keep `CLAUDE.md` as a relative symlink to it.
