# Contributing

## Add a project

Copy [nginx.md](projects/nginx.md) to `projects/your-project.md`. Update the YAML fields and write a short description below the second `---`. Each category gets a filter on the Projects page. [Logos](site/README.md#logos) are optional.

- `containers` counts required containers and defaults to `1`. For example, [MikroTik Proxy Manager](projects/mikrotik-proxy-manager.md) uses `2` for the manager and Traefik.
- `cpu_idle_percent` is the average percentage of total CPU capacity across all cores after startup with no client traffic. Enter `0.5` for 0.5%.
- `ram_mb` is the approximate memory usage in MB at startup or idle.

Use `~` for unknown CPU or RAM values. The site shows a dash for missing data and `<0.01%` for positive CPU readings below 0.01%.

### Measure idle CPU and RAM

Follow the [RB5009 measurement method](benchmarks/idle/rb5009.md#method). Record the device, RouterOS version and image. Measure for five minutes without client traffic. Discard the interval if a container restarts.

For multi-container projects, run all required containers together. Sum their CPU percentages over the same interval and their memory readings in bytes at the end. Convert bytes to MB by dividing by 1,000,000. Round only the totals.

## Add a CPU benchmark

1. Copy [hap-ax2.md](benchmarks/hap-ax2.md) to `benchmarks/your-device.md` and update the specs. Use `Unknown` for missing information and `—` for fields that do not apply. You can omit `url` and add test notes above the log, as in [chr-vps.md](benchmarks/chr-vps.md).
2. Replace both sysbench results in the `log` block. Keep the `threads: 1` and `threads: 4` lines and the exact `events per second` values.
3. After building, check the rounded values in the table and chart in `site/dist/benchmark.html` against your logs.

For single-thread Docker results, add a row to [docker.md](benchmarks/docker.md) at the measured precision. Edit shared test instructions in [benchmark_cpu.md](benchmarks/benchmark_cpu.md) outside the generated sections.

## Update RouterOS Apps

Edit [apps.md](apps/apps.md). Keep both sections and the four columns in their current order. Link each exact RouterOS app name to its project or container repository. Separate architecture IDs with commas.

Run `npm --prefix site run check:apps` from the repository root to compare names and architectures with the [MikroTik catalog](https://manual.mikrotik.com/docs/containers/apps/available-apps/). Review categories, descriptions and links manually. Update the snapshot date only after the check passes.

The check runs separately from the build and leaves files unchanged. Differences and download or parsing errors return a nonzero exit code. [GitHub Actions](.github/workflows/check-apps.yml) also runs it every Monday at 06:17 UTC and on request.

## Before opening a pull request

[Build and preview the site](site/README.md#preview). Check the affected pages and include any regenerated changes to [benchmark_cpu.md](benchmarks/benchmark_cpu.md).
