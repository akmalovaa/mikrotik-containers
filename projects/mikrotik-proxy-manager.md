---
name: MikroTik Proxy Manager
category: Proxy
repository: https://github.com/akmalovaa/mikrotik-proxy-manager
containers: 2
cpu_idle_percent: 0.0432 # Manager and Traefik on RB5009UPr+S+ (RouterOS 7.25.3)
ram_mb: 62 # 33,398,784 + 28,524,544 bytes at idle
---

Sync MikroTik proxy rules to a separate Traefik container
