# RouterOS **Apps**

Browse MikroTik’s preconfigured apps by category and CPU architecture

[Apps manual](https://manual.mikrotik.com/docs/containers/apps/) [Official catalog](https://manual.mikrotik.com/docs/containers/apps/available-apps/)

## Quick setup

> Use external storage and run only trusted apps [at your own risk](https://manual.mikrotik.com/docs/containers/#disclaimer)

1. **Prepare RouterOS** — install `container`, enable container mode and mount the drive
2. **Set up storage and LAN** — choose the disk, bridge and router IP in `/app/setup`
3. **Enable an app** — find it with `/app/print`, review its settings, then use WebFig or `/app/enable <app>`
4. **Check status** — `/app/print detail` shows `R` (running) and `ui-url` if available

## Available apps

App names and CPU architectures match the [MikroTik catalog](https://manual.mikrotik.com/docs/containers/apps/available-apps/) as of 18 December 2026. Each name links to the main project or its container repository. Categories are for browsing.

| App | Category | Description | Architectures |
|---|---|---|---|
| [backrest](https://github.com/garethgeorge/backrest) | Storage | Manage backups to local disks and cloud storage through a web interface | arm, arm64, x86 |
| [birdnet-go](https://github.com/tphakala/birdnet-go) | Media | Identify bird calls in live audio with BirdNET | arm64, x86 |
| [caddy](https://github.com/caddyserver/caddy) | Network | Serve websites with automatic HTTPS using Caddy 2 | arm, arm64, x86 |
| [calibre-web](https://github.com/janeczku/calibre-web) | Media | Browse, read and download books from a Calibre library | arm64, x86 |
| [chr](https://hub.docker.com/r/mikrotik/chr) | Network | Run MikroTik Cloud Hosted Router as a virtual machine | arm64, x86 |
| [cinny](https://github.com/cinnyapp/cinny) | Communication | Chat on the Matrix network with the Cinny client | arm64, x86 |
| [cloudflared](https://github.com/cloudflare/cloudflared) | Network | Connect private services to Cloudflare Tunnel | arm64, x86 |
| [code-server](https://github.com/coder/code-server) | Development | Open a remote VS Code workspace in your browser | arm64, x86 |
| [continuwuity](https://github.com/continuwuity/continuwuity) | Communication | Host a Matrix server written in Rust | arm64, x86 |
| [convertx](https://github.com/C4illin/ConvertX) | Productivity | Convert files between formats in a web browser | arm64, x86 |
| [copyparty](https://github.com/9001/copyparty) | Storage | Share files over the web and resume interrupted transfers | arm, arm64, x86 |
| [cryptpad](https://github.com/cryptpad/cryptpad) | Productivity | Edit shared documents with end-to-end encryption | arm64, x86 |
| [diagrams-net](https://github.com/jgraph/drawio) | Productivity | Draw diagrams and flowcharts with diagrams.net (draw.io) | arm64, x86 |
| [docker-with-dockge](https://github.com/louislam/dockge) | Development | Manage Docker Compose stacks with Dockge | arm64, x86 |
| [docker-with-komodo](https://github.com/moghtech/komodo) | Development | Manage servers, builds and Docker deployments with Komodo | arm64, x86 |
| [docker-with-portainer](https://github.com/portainer/portainer) | Development | Manage Docker containers through Portainer Community Edition | arm64, x86 |
| [docmost](https://github.com/docmost/docmost) | Productivity | Write team documentation in a shared wiki | arm64, x86 |
| [elasticsearch](https://github.com/elastic/elasticsearch) | Data | Index, search and analyze data across a cluster | arm64, x86 |
| [element](https://github.com/element-hq/element-web) | Communication | Join Matrix rooms and conversations with the Element client | arm64, x86 |
| [excalidraw](https://github.com/excalidraw/excalidraw) | Productivity | Sketch diagrams on a shared whiteboard | arm, arm64, x86 |
| [filegator](https://github.com/filegator/filegator) | Storage | Organize files and directories from a web browser | arm, arm64, x86 |
| [firefox](https://github.com/mozilla-firefox/firefox) | Productivity | Run the Mozilla Firefox browser in a container | arm64, x86 |
| [forgejo](https://codeberg.org/forgejo/forgejo) | Development | Host Git repositories and collaborate on changes with Forgejo | arm, arm64, x86 |
| [fossil](https://fossil-scm.org/home/dir) | Development | Track source code changes with Fossil version control | arm, arm64, x86 |
| [frigate](https://github.com/blakeblackshear/frigate) | Observability | Record camera feeds and detect objects locally | arm64, x86 |
| [gitea](https://github.com/go-gitea/gitea) | Development | Host Git projects and browse repositories through a web interface | arm64, x86 |
| [gitlab](https://gitlab.com/gitlab-org/gitlab) | Development | Manage Git repositories and software projects in GitLab | arm64, x86 |
| [goaway](https://github.com/pommee/goaway) | Network | Filter DNS queries and block ads from a web dashboard | arm, arm64, x86 |
| [grafana](https://github.com/grafana/grafana) | Observability | Build interactive dashboards for metrics and analytics | arm, arm64, x86 |
| [hedgedoc](https://github.com/hedgedoc/hedgedoc) | Productivity | Write Markdown notes together in real time | arm64, x86 |
| [hermes-agent](https://github.com/NousResearch/hermes-agent) | Automation | Run the Hermes Agent gateway and dashboard from Nous Research | arm64, x86 |
| [home-assistant](https://github.com/home-assistant/core) | Automation | Control smart home devices and automate routines with Home Assistant | arm64, x86 |
| [homeassistant-thread](https://github.com/home-assistant/core) | Automation | Run Home Assistant with Matter and Thread on hAP be³ Media (formerly listed as ha-otbr-matter) | arm64, x86 |
| [immich](https://github.com/immich-app/immich) | Media | Back up photos and videos to a personal media library | arm64, x86 |
| [influxdb](https://github.com/influxdata/influxdb) | Data | Store and query time series data | arm64, x86 |
| [inventree](https://github.com/inventree/InvenTree) | Productivity | Track parts, components and stock levels | arm64, x86 |
| [jackett](https://github.com/Jackett/Jackett) | Media | Query torrent trackers through a common API | arm64, x86 |
| [jellyfin](https://github.com/jellyfin/jellyfin) | Media | Organize and stream a personal media library | arm64, x86 |
| [jupyter-notebook](https://github.com/jupyter/notebook) | Development | Explore code and data in interactive Jupyter notebooks | arm64, x86 |
| [kimai](https://github.com/kimai/kimai) | Productivity | Record time spent on projects and client work | arm64, x86 |
| [librenms](https://github.com/librenms/librenms) | Observability | Discover network devices and monitor their status | arm64, x86 |
| [librespeed](https://github.com/librespeed/speedtest) | Network | Measure connection speeds from a web browser | arm64, x86 |
| [lidarr](https://github.com/Lidarr/Lidarr) | Media | Manage a music collection with Usenet and BitTorrent integration | arm64, x86 |
| [livebook](https://github.com/livebook-dev/livebook) | Development | Create interactive Elixir notebooks for code and data workflows | arm64, x86 |
| [lorawan-stack](https://github.com/TheThingsNetwork/lorawan-stack) | Network | Operate a public or private LoRaWAN network | arm64, x86 |
| [mediamanager](https://github.com/maxdorninger/MediaManager) | Media | Organize movies and TV shows using metadata from TVDB and TMDB | arm64, x86 |
| [metube](https://github.com/alexta69/metube) | Media | Download videos and playlists through a web interface for yt-dlp | arm64, x86 |
| [mikrodash](https://github.com/SecOps-7/MikroDash) | Observability | View MikroTik RouterOS data on a dashboard | arm64, x86 |
| [mosquitto](https://github.com/eclipse-mosquitto/mosquitto) | Automation | Exchange MQTT messages between devices using Eclipse Mosquitto | arm, arm64, x86 |
| [myip](https://github.com/jason5ng32/MyIP) | Network | Inspect your IP address and network information | arm64, x86 |
| [n8n](https://github.com/n8n-io/n8n) | Automation | Connect services and automate workflows | arm64, x86 |
| [netbox](https://github.com/netbox-community/netbox) | Network | Document network infrastructure and IP address assignments | arm64, x86 |
| [nextcloud](https://github.com/nextcloud/server) | Storage | Share files and collaborate in a private Nextcloud workspace | arm, arm64, x86 |
| [nextcloud-whiteboard](https://github.com/nextcloud/whiteboard) | Productivity | Draw with other users on a live Nextcloud whiteboard | arm, arm64, x86 |
| [nocodb](https://github.com/nocodb/nocodb) | Data | Work with database records in a shared no-code workspace | arm64, x86 |
| [nodered](https://github.com/node-red/node-red) | Automation | Build event-driven flows with Node-RED | arm64, x86 |
| [ntfy](https://github.com/binwiederhier/ntfy) | Communication | Send push notifications to phones and desktops over HTTP | arm, arm64, x86 |
| [nzbget](https://github.com/nzbgetcom/nzbget) | Media | Download files from Usenet using NZB files | arm64, x86 |
| [odoo](https://github.com/odoo/odoo) | Productivity | Manage sales, inventory, accounting and other business tasks | arm64, x86 |
| [onlyoffice-docs](https://github.com/ONLYOFFICE/DocumentServer) | Productivity | Edit documents, spreadsheets and presentations together in ONLYOFFICE | arm64, x86 |
| [opencloud](https://github.com/opencloud-eu/opencloud) | Storage | Store and share files with OpenCloud | arm64, x86 |
| [opencloud-extended](https://github.com/opencloud-eu/opencloud) | Storage | Run OpenCloud with Collabora Online, Radicale and Apache Tika | arm64, x86 |
| [openwebrx](https://github.com/jketterl/openwebrx) | Media | Listen to a software-defined radio receiver through a browser | arm, arm64, x86 |
| [openwebui-ollama](https://github.com/open-webui/open-webui) | Automation | Chat with local language models using Open WebUI and Ollama | arm64, x86 |
| [otbr](https://github.com/openthread/ot-br-posix) | Automation | Connect Thread devices through an OpenThread Border Router tuned for hAP be³ Media | arm, arm64, x86 |
| [paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | Productivity | Archive scanned documents and search their contents | arm64, x86 |
| [partdb](https://github.com/Part-DB/Part-DB-server) | Productivity | Catalog electronic components and parts with Part-DB | arm, arm64, x86 |
| [pihole](https://github.com/pi-hole/docker-pi-hole) | Network | Block advertising domains for the whole network with Pi-hole | arm, arm64, x86 |
| [plex](https://github.com/linuxserver/docker-plex) | Media | Stream personal videos, music and photos to TVs and mobile devices | arm64, x86 |
| [pmacct-netflow](https://github.com/pmacct/pmacct) | Observability | Collect NetFlow records with pmacct and explore them in Grafana | arm64, x86 |
| [prowlarr](https://github.com/Prowlarr/Prowlarr) | Media | Manage Usenet and torrent indexers for media applications | arm64, x86 |
| [rabbitmq](https://github.com/rabbitmq/rabbitmq-server) | Data | Route messages between services over AMQP or MQTT | arm, arm64, x86 |
| [radarr](https://github.com/Radarr/Radarr) | Media | Manage movie libraries with Usenet and BitTorrent integration | arm64, x86 |
| [redlib](https://github.com/redlib-org/redlib) | Communication | Browse Reddit through a privacy-focused web interface | arm, arm64, x86 |
| [restic-server](https://github.com/restic/rest-server) | Storage | Receive remote backups from restic clients over REST | arm, arm64, x86 |
| [roundcube](https://github.com/roundcube/roundcubemail) | Communication | Read and send email with an IMAP webmail client | arm, arm64, x86 |
| [rustfs](https://github.com/rustfs/rustfs) | Storage | Store objects using an Amazon S3-compatible API | arm64, x86 |
| [searxng](https://github.com/searxng/searxng) | Productivity | Search multiple engines from one privacy-focused interface | arm, arm64, x86 |
| [smokeping](https://github.com/oetiker/SmokePing) | Observability | Track network latency and packet loss over time | arm64, x86 |
| [snipeit](https://github.com/grokability/snipe-it) | Productivity | Track equipment and asset assignments with Snipe-IT | arm64, x86 |
| [solr](https://github.com/apache/solr) | Data | Index content and run full-text searches with Apache Solr | arm64, x86 |
| [sonarr](https://github.com/Sonarr/Sonarr) | Media | Manage TV series with Usenet and BitTorrent integration | arm64, x86 |
| [sonatype-nexus](https://github.com/sonatype/nexus-public) | Development | Host software packages, build artifacts and AI models in Nexus | arm64, x86 |
| [speedketchup](https://github.com/gatispei/speedketchup) | Observability | Schedule internet speed tests and review the results in a browser | arm, arm_v5, arm64, x86 |
| [stalwart](https://github.com/stalwartlabs/stalwart) | Communication | Host email and collaboration services | arm64, x86 |
| [syncthing](https://github.com/syncthing/syncthing) | Storage | Keep files in sync across multiple devices | arm64, x86 |
| [technitium](https://github.com/TechnitiumSoftware/DnsServer) | Network | Run an authoritative or recursive DNS server | arm, arm64, x86 |
| [transmission](https://github.com/transmission/transmission) | Media | Manage BitTorrent transfers | arm64, x86 |
| [upsnap](https://github.com/seriousm4x/UpSnap) | Network | Wake devices on your LAN through a web interface | arm, arm64, x86 |
| [uptime-kuma](https://github.com/louislam/uptime-kuma) | Observability | Monitor service availability and uptime | arm, arm64, x86 |
| [urbackup-client](https://github.com/uroni/urbackup_backend) | Storage | Send backups to an UrBackup server | arm, arm64, x86 |
| [urbackup-server](https://github.com/uroni/urbackup_backend) | Storage | Manage backups from UrBackup clients in a web dashboard | arm64, x86 |
| [vaultwarden](https://github.com/dani-garcia/vaultwarden) | Productivity | Host a password vault compatible with Bitwarden clients | arm, arm64, x86 |
| [victoria-logs](https://github.com/VictoriaMetrics/VictoriaLogs) | Observability | Store and query logs with VictoriaLogs | arm, arm_v5, arm64, x86 |
| [victoria-metrics](https://github.com/VictoriaMetrics/VictoriaMetrics) | Observability | Collect and query time series metrics with VictoriaMetrics | arm, arm_v5, arm64, x86 |
| [viseron](https://github.com/roflcoopter/viseron) | Observability | Record local camera streams and detect motion, faces and objects | arm, arm64, x86 |
| [warracker](https://github.com/sassanix/Warracker) | Productivity | Keep product details and warranty records in one place | arm64, x86 |
| [wbo](https://github.com/lovasoa/whitebophir) | Productivity | Draw together on a shared web whiteboard | arm64, x86 |
| [webtop](https://github.com/linuxserver/docker-webtop) | Productivity | Access an Alpine Linux XFCE desktop from a browser | arm64, x86 |
| [wordpress](https://github.com/WordPress/WordPress) | Productivity | Publish a website or blog with WordPress | arm64, x86 |
| [zabbix](https://github.com/zabbix/zabbix) | Observability | Monitor network infrastructure and services | arm64, x86 |
| [zulip](https://github.com/zulip/zulip) | Communication | Organize team chat by channel and topic | arm64, x86 |
