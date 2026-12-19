---
name: SCTGDesk Server
category: Misc
repository: https://github.com/sctg-development/sctgdesk-server
containers: 2
cpu_idle_percent: 0.0331 # hbbs and hbbr from sctg/sctgdesk-server:latest on RB5009UPr+S+ (RouterOS 7.25.3)
ram_mb: 7 # 6,238,208 + 1,236,992 bytes at idle
---

Host a RustDesk-compatible ID server, relay and web console for remote desktop access
