# MikroTik CPU comparison for RouterOS containers

<!-- Edit device files and Docker results in benchmarks/. The site build refreshes the tables and logs. -->

For home use, I recommend **at least 1 GB of RAM** for running RouterOS containers.

I ran the [sysbench CPU test](https://github.com/akopytov/sysbench/blob/master/src/tests/cpu/sb_cpu.c) in a container on each device, first with one thread and then with four.

<!-- devices -->

| Device | [hAP ax²](https://mikrotik.com/product/hap_ax2) | [hAP ax³](https://mikrotik.com/product/hap_ax3) | [RB5009UG+S+IN](https://mikrotik.com/product/rb5009ug_s_in) | CHR on a VPS |
|:---|---:|---:|---:|---:|
| Architecture | ARM64 | ARM64 | ARM64 | x86-64 |
| CPU | IPQ-6010 | IPQ-6010 | 88F7040 | Unknown |
| Cores | 4 | 4 | 4 | 1 vCPU |
| Rated frequency | 864 MHz | 864–1,800 MHz | 350–1,400 MHz | Unknown |
| RAM | 1 GB | 1 GB | 1 GB | 1 GB |
| Internal storage | 128 MB | 128 MB | 1 GB | — |
| USB | None | USB 3.0 | USB 3.0 | — |
| **1 thread (events/s)** | 401 | 841 | 1,276 | 2,492 |
| **4 threads (events/s)** | 1,603 | 3,348 | 5,093 | 2,483 |

<!-- end devices -->

<details>
<summary>Test setup and original sysbench logs</summary>

The routers and the Cloud Hosted Router (CHR) VM used the same [sysbench image](https://hub.docker.com/r/zyclonite/sysbench).

The [setup guide](../setup_guide/guide.md) shows how to create the `sysbench` container. Run each test separately and read the `events per second` value in `/log/print` after the container stops.

```routeros
/container/set sysbench cmd="cpu --threads=1 run"
/container/start sysbench
```

```routeros
/container/set sysbench cmd="cpu --threads=4 run"
/container/start sysbench
```

<!-- logs -->

**hAP ax²**

```log
threads: 1
sysbench: CPU speed: 401.24 events per second

threads: 4
sysbench: CPU speed: 1602.72 events per second
```

**hAP ax³**

```log
threads: 1
sysbench: CPU speed: 841 events per second

threads: 4
sysbench: CPU speed: 3347.89 events per second
```

**RB5009UG+S+IN**

```log
threads: 1
sysbench: CPU speed: 1276 events per second

threads: 4
sysbench: CPU speed: 5093.27 events per second
```

**CHR on a VPS**

CHR ran on a Red Hat KVM VPS with one vCPU.

```log
threads: 1
sysbench: CPU speed: 2491.79 events per second

threads: 4
sysbench: CPU speed: 2483.32 events per second
```

<!-- end logs -->

</details>

## Single-thread results on other CPUs using Docker

<!-- docker -->

| CPU | 1 thread (events/s) |
|:---|---:|
| Intel N100 | 2,951.01 |
| AMD Ryzen 5 5600G | 4,711.98 |
| AMD Ryzen 7 8745H | 5,390.37 |
| Apple M4 (Mac mini) | 11,129.84 |

<!-- end docker -->

```bash
docker run --rm zyclonite/sysbench cpu --threads=1 run
```
