# Run your first container on RouterOS

[Official MikroTik container guide](https://manual.mikrotik.com/docs/containers/)

Start Nginx and check its welcome page from the **RouterOS terminal** in WinBox or over SSH. No port forwarding is needed.

Tested with `nginx:alpine` on an RB5009 (ARM64) running RouterOS 7.25.3. The `container` package was installed and `container: yes` was already set.

> [!WARNING]
> **Before you start**
>
> **Security.** Run containers at your own risk. Only use images you trust. An attacker could exploit a vulnerability to gain root access to your router and leave a backdoor that persists after you remove the container. [Read MikroTik’s security warning](https://manual.mikrotik.com/docs/containers/#disclaimer).
>
> **Storage.** Keep container files, volumes and temporary data off the router’s built-in storage. Use an external drive or, on CHR, a separate virtual disk.

## 1. Check the router

```routeros
/system/resource/print
/system/package/print where name=container
/system/device-mode/print
/disk/print
```

- **CPU** — Check `architecture-name`. RouterOS containers require ARM, ARM64 or x86 and an image built for that CPU.
- **Package** — If `container` is missing or marked `X`, [install or enable it](https://manual.mikrotik.com/docs/getting-started/installation-and-upgrade/packages/) for your RouterOS version and architecture. This requires a reboot.
- **Disk** — [MikroTik recommends](https://manual.mikrotik.com/docs/containers/#requirements) at least 100 MB/s for sequential reads and writes and 10,000 random IOPS. Replace `usb1` throughout with the mount point of your [mounted disk](https://manual.mikrotik.com/docs/hardware/disks/) (flag `M`).

If [device mode](https://manual.mikrotik.com/docs/system-information-and-utilities/device-mode/) shows **`container: yes`**, continue to step 2.

<details>
<summary>Enable containers if you see <code>container: no</code> (reboots the router)</summary>

Make sure you have physical access to the router or control of the CHR virtual machine.

```routeros
/system/device-mode/update container=yes
```

Within five minutes, briefly press the mode or reset button, or power the device off and back on. On CHR, stop and start the VM. A normal reboot cancels the change. After startup, check for `container: yes` again.

</details>

## 2. Prepare storage and networking

Check the [shared container settings](https://manual.mikrotik.com/docs/cli-reference/container/config/).

```routeros
/container/config/print
```

The examples use Docker Hub, the default when `registry-url` is unset. Set `tmpdir` only if it does not already point to your disk.

```routeros
/container/config/set tmpdir=usb1/temp
```

Use `10.200.0.0/24` only if it is free. The router is the gateway (`10.200.0.1`). Nginx gets `10.200.0.10` on a [virtual Ethernet interface (veth)](https://manual.mikrotik.com/docs/containers/veth/).

Run this block **once**. Already have a container bridge and a free veth? Skip the block and use your veth name and container IP below.

```routeros
/interface/bridge/add name=br-container
/ip/address/add address=10.200.0.1/24 interface=br-container
/interface/veth/add name=veth-nginx address=10.200.0.10/24 gateway=10.200.0.1
/interface/bridge/port/add bridge=br-container interface=veth-nginx
```

## 3. Download and start Nginx

RouterOS needs DNS and internet access to pull the image. Use a unique name and an unused `root-dir` for each container.

```routeros
/container/add name=guide-nginx remote-image=nginx:alpine interface=veth-nginx root-dir=usb1/guide-nginx logging=yes
```

Repeat this check until the [status flag](https://manual.mikrotik.com/docs/cli-reference/container/) changes from `E` (downloading or extracting) to **`S` (stopped)**.

```routeros
/container/print where name=guide-nginx
```

Start Nginx by name.

```routeros
/container/start guide-nginx
/container/print where name=guide-nginx
```

## 4. Check the web page

If you see `N` (starting), repeat only the `print` command. Once you see **`R` (running)**, [fetch](https://manual.mikrotik.com/docs/system-information-and-utilities/fetch/) the page from the router.

```routeros
/tool/fetch url="http://10.200.0.10/" output=user
```

Look for **`code: 200`** and **Welcome to nginx!** in the HTML. You can also open `http://10.200.0.10/` from a LAN client that routes through this MikroTik.

<details>
<summary>Troubleshooting</summary>

- **Download failed (`F`) or Nginx stopped.** Read the container log. Check DNS, registry access and free space on the disk.
- **The router cannot reach Nginx.** Check that `veth-nginx` is running with `10.200.0.10/24` and belongs to `br-container`.
- **Only the LAN client times out.** Check the client's route to the container and the router's `forward` rules for TCP port 80.

```routeros
/log/print where topics~"container"
/interface/veth/print where name=veth-nginx
/interface/bridge/port/print where interface=veth-nginx
```

</details>

To check the Nginx version, open a shell in the running container.

```routeros
/container/shell guide-nginx
```

Type `nginx -v`, then `exit` to return to RouterOS.

## 5. Stop or remove the test container

```routeros
/container/stop guide-nginx
/container/print where name=guide-nginx
```

Wait for `T` (stopping) to change to `S`. You can restart Nginx with `/container/start guide-nginx` or **delete the container and its files** with the command below.

```routeros
/container/remove guide-nginx
```

<details>
<summary>Remove the test network too</summary>

Skip this if you want to run the benchmark below. Only remove the network if you created it in step 2 and nothing else uses it.

```routeros
/interface/bridge/port/remove [find where bridge=br-container and interface=veth-nginx]
/interface/veth/remove veth-nginx
/ip/address/remove [find where interface=br-container and address="10.200.0.1/24"]
/interface/bridge/remove br-container
```

</details>

## Optional CPU benchmark

After removing Nginx, reuse the veth for the [CPU comparison](../benchmarks/benchmark_cpu.md). The `sysbench` image supports ARM64 and AMD64. Run the test when the router can spare a CPU core.

```routeros
/container/add name=sysbench remote-image=zyclonite/sysbench:latest interface=veth-nginx root-dir=usb1/sysbench cmd="cpu --threads=1 run" logging=yes
/container/print where name=sysbench
```

Wait for `S`, then run `/container/start sysbench`. The test exits on its own. Read `events per second` in `/log/print where message~"sysbench"`.
