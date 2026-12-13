# `23ms` Rootless In-Process Go Linux/OCI Sandbox (`goccy/go-linux`), `0.5MB` Tailscale Native Remote Desktop CUA (`LewisOrton/tailremote`), Native Rust Agent Kanban (`igorsyrbu/openboard`) & Windows 11 Dynamic Island Shelf (`Rover1218/PixelPerch`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Decision Guide (GitHub Trending AI Radar `2026-12-13` Night Round 11 / Cumulative Round `R1136`)
> **Covered Projects**: [`goccy/go-linux`](https://github.com/goccy/go-linux) (Track B Breakout **`38 ★/d`**, **`★ 495`**, `10 forks`, `MIT`, `stars_today: not_measured`, Go: a real Linux kernel based on `unkernel` translated to pure Go that runs inside a single Go process, **boots in `23 milliseconds` on isolated memory**, and executes Linux binaries and OCI container images with **no daemon, no root, no hypervisor, and no cgo**, reaching nothing of the host except what its `Config` explicitly grants) · [`LewisOrton/tailremote`](https://github.com/LewisOrton/tailremote) (Track B Breakout **`73 ★/d`**, **`★ 806`**, `82 forks`, `AGPL-3.0`, `stars_today: not_measured`, C: **`0.5 MB` native cross-platform remote desktop** for macOS, Windows, and Linux/Omarchy built directly on **Tailscale** with a bundled `SKILL.md` for ultra-low-latency Computer-Use Agent automation and human takeover) · [`igorsyrbu/openboard`](https://github.com/igorsyrbu/openboard) (Track B Breakout **`49 ★/d`**, **`★ 488`**, `116 forks`, `MIT`, `stars_today: not_measured`, Rust: native macOS project management tool `OpenBoard.dmg` built in Rust with dedicated workflow lanes for AI coding agents) · [`Rover1218/PixelPerch`](https://github.com/Rover1218/PixelPerch) (Track B Breakout **`116 ★/d`**, **`★ 698`**, `57 forks`, `MIT`, `stars_today: not_measured`, Rust: single-file pure-Rust Dynamic Island and glass dock taskbar replacement for Windows 11, available on the Microsoft Store, integrating a drag-and-drop file shelf, clipboard manager, calendar, and media HUD)
> **Core Enterprise Scenarios**: Enterprise AI platform, sandbox security, and remote-operations teams face four persistent bottlenecks: **(1) running untrusted agent commands inside Kubernetes pods via Docker-in-Docker requires dangerous `--privileged` root daemons, while booting full cloud VMs takes several seconds; (2) commercial remote-desktop tools for CUA and human takeover route traffic through third-party relays, charge steep per-channel fees, and lack native `SKILL.md` agent bindings; (3) heavy web-based PM tools introduce unnecessary latency for local human-agent task orchestration; and (4) Windows 11 developers lose focus juggling files and prompt snippets across multiple agent terminals**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-layer integration architecture, peer comparison matrix, and closed-form FinOps TCO evaluation for a 40-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdicts)

1. **Need to boot an isolated Linux kernel and run OCI container images in `23 milliseconds` inside a standard Go process with zero root privileges, zero daemons, zero hypervisors, and zero `cgo`** ➔ Choose **[`goccy/go-linux`](https://github.com/goccy/go-linux) (`38 ★/d`, `★ 495`, `MIT`)**.
   - **Plain-English Mechanism**: `go-linux` translates a real Linux kernel (`unkernel` with 64-bit ARM emulation) into pure Go. Any Go service can instantiate an isolated Linux machine in its own memory in `23 ms` and run OCI container images—touching zero host files or network interfaces unless explicitly passed via `Config`.
2. **Need a `0.5 MB` native remote desktop built directly on your Tailscale mesh with a bundled `SKILL.md` for low-latency Computer-Use Agents and instant human takeover** ➔ Choose **[`LewisOrton/tailremote`](https://github.com/LewisOrton/tailremote) (`73 ★/d`, `★ 806`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Written in C at just `0.5 MB` across macOS, Windows, and Linux, `tailremote` streams ultra-low-latency desktop sessions peer-to-peer over Tailscale without public relay servers and ships a `SKILL.md` so AI agents can drive remote GUIs natively.
3. **Need a fast, native Rust project manager on macOS (`OpenBoard.dmg`) designed specifically for planning and tracking tasks alongside AI coding agents** ➔ Choose **[`igorsyrbu/openboard`](https://github.com/igorsyrbu/openboard) (`49 ★/d`, `★ 488`, `MIT`)**.
   - **Plain-English Mechanism**: Eliminates bloated browser PM tabs by giving developers a native Rust Kanban board structured around human-plus-agent execution.
4. **Need a single-file Rust Dynamic Island and file/clipboard staging shelf on Windows 11 to streamline multi-agent desktop workflows** ➔ Choose **[`Rover1218/PixelPerch`](https://github.com/Rover1218/PixelPerch) (`116 ★/d`, `★ 698`, `MIT`)**.
   - **Plain-English Mechanism**: Verified on the Microsoft Store, `PixelPerch` adds an interactive top-of-screen Dynamic Island and glass dock in one small Rust binary—letting engineers stage files, screenshots, and clipboard prompts across agent windows effortlessly.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How should an enterprise choose between this 4-repo open-source stack (Path C), Cloud Managed PaaS (Azure Container Apps Dynamic Sessions + Azure Virtual Desktop + Azure Boards, Path B), and Heavy Cloud VM Sandboxes + Commercial Remote Desktop SaaS (Path A)?

- **4-Layer `23ms` Rootless Go-Linux Sandbox, `0.5MB` Tailscale CUA, Native Rust Agent Kanban & Desktop Shelf Reference Architecture (Path C)**:
  1. **Native Human-Agent Task & File Staging Layer ➔ `igorsyrbu/openboard` + `Rover1218/PixelPerch`**: Organizes agent work items on macOS (`openboard`) and stages multi-window files/clipboards on Windows 11 (`PixelPerch`).
  2. **`23ms` Rootless In-Process OCI Sandbox Layer ➔ `goccy/go-linux`**: Executes untrusted agent CLI tools and OCI container images inside a pure-Go memory-isolated Linux kernel in `23 ms` without root, Docker daemons, or KVM.
  3. **`0.5MB` Tailscale Remote Desktop CUA Layer ➔ `LewisOrton/tailremote`**: Connects agents (`SKILL.md`) and human operators to remote macOS/Windows/Linux desktops over encrypted Tailscale tunnels.
- **When to prefer Cloud Managed PaaS (Path B)?**
  - When scaling hardware-virtualized Hyper-V sessions across thousands of untrusted external tenants alongside managed enterprise VDI pools, choose **Azure Container Apps Dynamic Sessions + Azure Virtual Desktop** (`$2,400.00/mo` for a 40-person team).
- **When to choose this open-source 4-repo stack (Path C)?**
  - When the platform team needs **`23ms` rootless OCI sandboxes inside unprivileged Kubernetes pods or Go binaries, zero-seat-fee Tailscale remote desktop CUA, and snappy native Rust desktop tooling**, Path C cuts monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (saving **`$9,310.00/mo`** or **`96.98%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Embed `goccy/go-linux` into your Go agent orchestrator**:
   - Import `github.com/goccy/go-linux` so every tool invocation spawns a fresh `23 ms` in-memory Linux instance with an explicit minimal `Config`, running OCI utilities without requiring privileged container flags.
2. **Step 2: Deploy `tailremote` across Tailscale-enrolled workstation and lab nodes**:
   - Install the `0.5 MB` `tailremote` binary on target hosts, restrict access via Tailscale ACL tags, and load its `SKILL.md` into your Computer-Use Agent for GUI tasks and human handoff.
3. **Step 3: Equip engineers with `openboard` (macOS) and `PixelPerch` (Windows 11)**:
   - Standardize local agent task tracking and drag-and-drop file/clipboard staging across developer machines.

### Q3: What are the key security and architectural guardrails?

- **Architect Guardrails**:
  1. **Match `goccy/go-linux` (emulated ARM64 in pure Go) to CLI/script sandboxing vs. heavy native GPU compute**: Because `go-linux` runs an emulated 64-bit ARM processor in pure Go memory, it is ideal for **`23ms` rootless CLI tools, shell scripts, and parser sandboxes**, whereas heavy native tensor training should run on dedicated GPU nodes.
  2. **Enforce Tailscale ACLs and `AGPL-3.0` service isolation for `LewisOrton/tailremote`**: Lock down `tailremote` connections using Tailscale identity/tag ACLs and run it as an unmodified standalone binary.

---

## 3. 🧭 Visual Architecture & Selection Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 11 (R1136) go-linux + tailremote + openboard + PixelPerch Architecture](../../../assets/github-ai-radar-2026-12-13-r11-r1136-golinux-tailremote-openboard-pixelperch.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Rootless Go-Linux OCI Sandbox, Tailscale Remote Desktop CUA & Native Rust Workspaces"] --> B{"What is your primary agent sandbox & remote operations bottleneck?"}
    B -- "Multi-tenant public cloud SaaS needing hardware Hyper-V dynamic sessions & AVD" --> C["Choose Cloud Managed PaaS<br/>(ACA Dynamic Sessions + Azure Virtual Desktop)"]
    B -- "Need 23ms Linux/OCI container execution inside a Go process with 0 root, 0 daemon & 0 KVM" --> D["Choose goccy/go-linux<br/>(MIT · 38★/d · ★495 · 23ms In-Process Go Linux Kernel & OCI Runner)"]
    B -- "Need 0.5MB ultra-low-latency remote desktop over Tailscale with bundled CUA SKILL.md" --> E["Choose LewisOrton/tailremote<br/>(AGPL-3.0 · 73★/d · ★806 · 0.5MB Native Tailscale Remote Desktop)"]
    B -- "Want a native Rust macOS Kanban board built for orchestrating personal & AI agent tasks" --> F["Choose igorsyrbu/openboard<br/>(MIT · 49★/d · ★488 · Native Rust macOS Agent Project Manager)"]
    B -- "Need a single-file Rust Dynamic Island & file/clipboard shelf on Windows 11" --> G["Choose Rover1218/PixelPerch<br/>(MIT · 116★/d · ★698 · Win11 Rust Dynamic Island & Glass Dock)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph DeskUX["1. Native Rust Kanban & Staging Layer"]
        OBRD["igorsyrbu/openboard (MIT · ★488)<br/>macOS Kanban · Rover1218/PixelPerch (MIT · ★698) Win11 Dynamic Island"]
    end

    subgraph GoSandbox["2. 23ms Rootless Go-Linux OCI Layer"]
        OBRD --> GOLX["goccy/go-linux (MIT · ★495)<br/>Pure-Go Linux Kernel · 23ms Boot · No Root/Daemon/KVM/cgo"]
    end

    subgraph TailCUA["3. 0.5MB Tailscale Remote CUA Layer"]
        GOLX --> TREM["LewisOrton/tailremote (AGPL-3.0 · ★806)<br/>0.5MB Native C Binary · Tailscale Mesh · SKILL.md CUA & Takeover"]
    end
```

### 3.3 End-to-End Task Dispatch, `23ms` In-Process Go-Linux Sandbox & `0.5MB` Tailscale CUA Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer (OpenBoard / PixelPerch)
    participant GoLx as goccy/go-linux (23ms In-Process Linux)
    participant Tail as LewisOrton/tailremote (0.5MB Tailscale CUA)
    participant Host as Remote Lab / Target Desktop

    Eng->>GoLx: 1. Dispatch agent task from OpenBoard and stage context files via PixelPerch shelf
    GoLx-->>GoLx: 2. Boot isolated Linux kernel in Go memory in 23ms (0 root/daemon) & run OCI tool image
    GoLx->>Tail: 3. Invoke tailremote SKILL.md over Tailscale mesh for GUI verification step
    Tail->>Host: 4. Stream ultra-low-latency desktop via 0.5MB native daemon with instant human takeover
```

---

## 4. 📊 Peer Open-Source vs. Commercial Cloud Service Selection Matrix

| Dimension | `goccy/go-linux` (`★ 495`) | `LewisOrton/tailremote` (`★ 806`) | `igorsyrbu/openboard` (`★ 488`) | `Rover1218/PixelPerch` (`★ 698`) | Cloud Managed PaaS (`ACA Dynamic Sessions + AVD`) | Heavy Cloud VMs + Commercial Remote Desktop SaaS (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Architectural Role** | Pure-Go in-process Linux kernel & OCI container runner (`23ms` boot) | `0.5 MB` native remote desktop on Tailscale with `SKILL.md` | Native Rust macOS project manager for humans & AI agents | Single-file Rust Dynamic Island & glass dock for Windows 11 | Managed cloud Hyper-V container sessions & enterprise VDI | Slow multi-second cloud VMs & expensive commercial remote-desktop seats |
| **Key Quantitative Metric** | **`38 ★/d`; `23 ms` boot + 0 daemon, 0 root, 0 hypervisor, 0 `cgo`** | **`73 ★/d`; `0.5 MB` native binary + Tailscale P2P + `SKILL.md`** | **`49 ★/d`; native Rust `OpenBoard.dmg` with agent task lanes** | **`116 ★/d`; 1 small Rust file + MS Store verified + file shelf** | 99.9% SLA, hardware Hyper-V isolation, Entra ID RBAC | Multi-second VM cold starts, root Docker daemon risks & high SaaS bills |
| **Best-Fit Scenario** | Rootless CLI/OCI sandboxing inside unprivileged K8s pods or Go apps | Low-latency remote GUI automation (CUA) & human takeover on Tailscale | Local-first task planning and AI coding agent coordination on Mac | Staging files, screenshots & clipboard prompts across Win11 AI apps | High-scale multi-tenant code interpreters & corporate VDI | Legacy teams provisioning full VMs per task and paying per-seat remote fees |
| **License** | `MIT` | `AGPL-3.0` | `MIT` | `MIT` | Commercial Cloud PaaS (per session-hour / vCPU) | Proprietary Software |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` Go hosts/mesh + `2.32h` ops) | Same (runs over existing Tailscale mesh with $0 relay fees) | Same (`MIT` local macOS app with $0 per-seat fees) | Same (`MIT` lightweight Rust utility) | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` VMs/remote SaaS + `42.5h` ops rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Evidence (`measured`)**: All four primary repositories in this round are verified in today's sealed GitHub Search API snapshot [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json) (LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`), with `stars_today` strictly recorded as **`not_measured`**: `goccy/go-linux` (`★ 495`, `10 forks`, `38 ★/d`, `MIT`), `LewisOrton/tailremote` (`★ 806`, `82 forks`, `73 ★/d`, `AGPL-3.0`), `igorsyrbu/openboard` (`★ 488`, `116 forks`, `49 ★/d`, `MIT`), and `Rover1218/PixelPerch` (`★ 698`, `57 forks`, `116 ★/d`, `MIT`).
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `goccy/go-linux`'s `23 ms` boot time and `LewisOrton/tailremote`'s `0.5 MB` binary footprint are cited from their official READMEs.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: The closed-form monthly TCO comparison below models a **40-person enterprise agent sandbox and remote operations team** (`$100.00/h` loaded engineering rate) and is deterministically verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Cloud VM Sandbox & Commercial Remote-Desktop SaaS Spend | Monthly VM Cold-Start Wait, Root Daemon Hardening & Context-Switch Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Heavy Cloud VM Sandboxes + Commercial Remote SaaS + Root Daemons** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`ACA Dynamic Sessions + AVD`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`go-linux` + `tailremote` + `openboard` + `PixelPerch`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Rootless `23ms` In-Process OCI Sandboxing]**: Have you evaluated `goccy/go-linux` (`MIT`) with a minimal `Config` grant to run untrusted agent CLI tools inside unprivileged Kubernetes pods without Docker-in-Docker root daemons?
- [ ] **[Tailscale ACL-Gated Remote CUA]**: Is `LewisOrton/tailremote` (`AGPL-3.0`, `0.5 MB`) restricted via Tailscale tag ACLs and deployed as a standalone binary for CUA and human takeover sessions?
- [ ] **[Native macOS Agent Kanban]**: Are macOS engineers using `igorsyrbu/openboard` (`MIT`) to separate human-reviewed milestones from autonomous agent work items?
- [ ] **[Win11 Staging Shelf Hygiene]**: Have Windows 11 users configured `Rover1218/PixelPerch` (`MIT`) to auto-clear sensitive tokens from clipboard history after staging agent prompts?
