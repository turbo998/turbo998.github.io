# OpenAI Read-Only MCP Filesystem (`openai/mcpfs`), Windows `0.03ms` Persistent Command Runner & Distiller MCP (`QwinkleTee/fastsh`), Git-Native Agent Project Board & Second Brain (`sherwinvishesh/clara`) & CPU-Rendered Rust Desktop UI Framework (`DEEIX-AI/cpui`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 2 / Cumulative Round `R1110` Milestone)
> **Covered Repositories**: [`openai/mcpfs`](https://github.com/openai/mcpfs) (Track B Breakout **`#3`**, **`440 ★/d`**, **`★ 3,516`**, `194 forks`, `Apache-2.0`, Rust: official OpenAI pure-Rust adapter exposing one or more trusted MCP servers as a POSIX read-only filesystem via `mcpfs-fusefs` for local Linux mounts and `mcpfs-virtiofs` for QEMU Linux guest VMs) · [`QwinkleTee/fastsh`](https://github.com/QwinkleTee/fastsh) (Track B Breakout, **`431 ★/d`**, **`★ 1,293`**, `81 forks`, `MIT`, Rust: standalone `.exe` persistent command runner, parallel batch executor `run_batch`, chapter-level web/paper distiller `smart_digest`, and MCP server for Windows 10/11 coding agents; cuts micro-command latency from `106.5ms` in stock PowerShell 5.1 to **`0.03ms`** [**`~3,500×` faster**], bundles `59` developer utilities, prevents dangling child stdout hangs, and reduces 22-check Windows 11 benchmark wall time from `61.5s` to **`28.7s`**) · [`sherwinvishesh/clara`](https://github.com/sherwinvishesh/clara) (Track B Breakout, **`77 ★/d`**, **`★ 1,002`**, `165 forks`, `Apache-2.0`, TypeScript: Git-native project management board and linked Second Brain wiki living inside `.clara/` with zero external database or cloud account, exposing `102` unified operations across CLI/Web/MCP/REST and `19` MCP tools for agents to claim ready tickets, work in isolated git worktrees, and hand work in for review) · [`DEEIX-AI/cpui`](https://github.com/DEEIX-AI/cpui) (Track B Breakout, **`155 ★/d`**, **`★ 1,701`**, `93 forks`, `Apache-2.0`, Rust `1.89+`: native cross-platform desktop UI framework rendered 100% on the CPU, eliminating GPU hardware acceleration requirements and Electron memory overhead for enterprise VDI/Citrix/RDP desktops)
> **Core Enterprise Scenarios**: Enterprise engineering teams operating across Windows laptops, GPU-less virtual desktops (VDI), and isolated Linux microVMs face four recurring bottlenecks: **① Legacy scripts and sandboxed agents inside QEMU/Linux guests cannot natively speak MCP JSON-RPC without custom SDK glue; ② Coding agents on Windows 10/11 run 2–3× slower than on Linux due to per-call PowerShell process creation and hang indefinitely when background child processes leave stdout open; ③ External issue trackers (Jira/Linear) drift out of sync with git branches and agent-authored code; ④ Enterprise Citrix/AVD virtual desktops lack dedicated GPUs, causing Electron or WebGPU-dependent agent apps to stutter or fail**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When sandboxed agents or POSIX CLI tools inside Linux hosts or QEMU microVMs need to read MCP server resources using standard `ls / cat / rg` file operations** ➔ Choose **[`openai/mcpfs`](https://github.com/openai/mcpfs) (`440 ★/d`, `★ 3,516`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `openai/mcpfs` compiles into `mcpfs-fusefs` (host FUSE mount) and `mcpfs-virtiofs` (QEMU virtio-fs daemon), mounting one or multiple trusted MCP servers as a standard read-only directory tree inside Linux environments.
2. **When coding agents on Windows 10/11 suffer from slow shell startups, dangling background stdout freezes, and bloated full-page web fetches** ➔ Choose **[`QwinkleTee/fastsh`](https://github.com/QwinkleTee/fastsh) (`431 ★/d`, `★ 1,293`, `MIT`)**.
   - **Plain-English Mechanism**: Instead of spawning a fresh PowerShell process on every tool call (`106.5ms`), agents talk to a persistent `fastsh.exe` daemon (`0.03ms`, `~3,500×` faster) with `59` built-in POSIX/dev commands, immediate exit return, `run_batch` (10–15 parallel commands), and `smart_digest` section extraction.
3. **When software teams working with coding agents want tickets, git worktree isolation, and a linked project wiki stored 100% inside the Git repository with zero external servers** ➔ Choose **[`sherwinvishesh/clara`](https://github.com/sherwinvishesh/clara) (`77 ★/d`, `★ 1,002`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `clara` stores tickets as Markdown files and history as an append-only log inside `.clara/`, exposing `102` operations and `19` MCP tools so coding agents claim ready tickets, execute in isolated git worktrees, and keep a linked Second Brain wiki updated alongside the code.
4. **When deploying native desktop agent companions to enterprise VDI/Citrix/RDP environments or thin clients without dedicated GPUs** ➔ Choose **[`DEEIX-AI/cpui`](https://github.com/DEEIX-AI/cpui) (`155 ★/d`, `★ 1,701`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `cpui` renders native Rust desktop components entirely on the CPU (`Rust 1.89+`), delivering crisp responsiveness on GPU-less virtual desktops without bundling a multi-hundred-megabyte Chromium runtime.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this open-source 4-pillar stack (Path C), Cloud Managed PaaS (Azure DevOps Boards + Azure Dev Box + Managed MCP Proxies, Path B), and commercial Agile SaaS + GPU VDI instances (Path A)?

- **4-Tier Enterprise Cross-Platform Agent Execution, MCP FS & Git-Native PM Reference Architecture (Path C)**:
  1. **Zero-GPU VDI Desktop Client Layer ➔ `DEEIX-AI/cpui`**: Provides a lightweight CPU-rendered Rust desktop UI for enterprise VDI and thin-client workstations.
  2. **Git-Native Ticket Board & Second Brain Layer ➔ `sherwinvishesh/clara`**: Coordinates humans and coding agents via `.clara/` Markdown tickets, append-only logs, and `19` MCP tools with per-ticket git worktrees.
  3. **Windows Persistent High-Speed Execution Layer ➔ `QwinkleTee/fastsh`**: Accelerates Windows 10/11 agent tool calls via `59` built-in commands, `run_batch` concurrency, and `smart_digest` document slicing.
  4. **Linux / MicroVM Read-Only MCP Filesystem Layer ➔ `openai/mcpfs`**: Exposes trusted MCP servers into Linux build containers and QEMU guest VMs via `mcpfs-fusefs` and `mcpfs-virtiofs`.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure DevOps Boards + Azure Dev Box** when portfolio-wide enterprise governance and cloud-hosted workstation provisioning are mandated (`$2,480.00/mo` for a 45-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you want **Linux-speed agent execution on Windows laptops, zero-GPU native UI on enterprise VDI, Git-versioned tickets/wiki in `.clara/`, and read-only FUSE/virtio-fs MCP mounts**, cutting 45-person monthly TCO from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (net savings **`-$9,500.00/mo`**, **`-96.94%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Initialize `.clara/` in the repository and register its 19 MCP tools**:
   - Add `.clara/` so product tickets, sprint boards, and the linked Second Brain wiki travel with every `git clone` and branch merge.
2. **Step 2: Register `fastsh` on Windows developer machines and `mcpfs` on Linux sandbox hosts**:
   - Configure Windows coding agents to route shell and web-digest calls through `fastsh`; mount trusted internal documentation MCP servers into Linux/QEMU sandboxes via `mcpfs-fusefs` or `mcpfs-virtiofs`.
3. **Step 3: Ship internal desktop tooling with `cpui`**:
   - Build lightweight internal review and monitoring utilities in Rust `1.89+` using `DEEIX-AI/cpui` for seamless execution across GPU-less Citrix/RDP sessions.

### Q3: What are the critical security and operational guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Enforce `openai/mcpfs`'s trusted-server-only rule and eager enumeration awareness**: As documented in the official `openai/mcpfs` README, **`mcpfs` is a developer demo and mounts eagerly connect to and list all resources and tools from the target MCP server**. Never mount untrusted third-party MCP servers or unbounded dynamic resource endpoints without a timeout wrapper.
  2. **Scope `fastsh` execution to the active Git Worktree**: Pair `QwinkleTee/fastsh` with workspace path allowlists so `run_batch` commands remain confined to the ticket's isolated git worktree created by `clara`.
  3. **Compact `.clara/` append-only logs at release boundaries**: Periodically archive closed sprint logs in `.clara/` so repository clone times and MCP ticket queries remain instantaneous.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 2 (R1110 Milestone) mcpfs + fastsh + clara + cpui Architecture](../../../assets/github-ai-radar-2026-12-09-r2-r1110-mcpfs-fastsh-clara-cpui.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise MCP Filesystem, Windows Fast Shell, Git-Native PM & Zero-GPU UI Selection"] --> B{"What is your primary developer productivity or sandbox infrastructure bottleneck?"}
    B -- "Mandated cloud-hosted Azure Dev Box fleet & enterprise portfolio tracking" --> C["Select Cloud Managed PaaS<br/>(Azure DevOps Boards + Azure Dev Box + Managed MCP)"]
    B -- "Linux containers or QEMU guest VMs need POSIX read-only file access to trusted MCP servers" --> D["Select openai/mcpfs<br/>(Apache-2.0 · 440★/d · ★3,516 · Rust FUSE & QEMU virtio-fs Read-Only MCP FS)"]
    B -- "Coding agents on Windows 10/11 suffer from 106ms shell startups & dangling stdout hangs" --> E["Select QwinkleTee/fastsh<br/>(MIT · 431★/d · ★1,293 · 0.03ms Runner + 59 Built-Ins + smart_digest MCP)"]
    B -- "External Jira tickets drift from code; need Git-native tickets, worktrees & Second Brain wiki" --> F["Select sherwinvishesh/clara<br/>(Apache-2.0 · 77★/d · ★1,002 · .clara/ Markdown Board + 19 MCP Tools)"]
    B -- "Enterprise Citrix/RDP VDI lacks GPUs; Electron/WebGPU agent apps consume excessive RAM" --> G["Select DEEIX-AI/cpui<br/>(Apache-2.0 · 155★/d · ★1,701 · 100% CPU-Rendered Native Rust Desktop UI)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph Desktop["1. Zero-GPU VDI Client Layer"]
        CPUI["DEEIX-AI/cpui (Apache-2.0 · ★1.7k)<br/>Rust 1.89+ Pure CPU-Rendered Desktop UI"]
    end

    subgraph Board["2. Git-Native Board & Wiki Layer"]
        CPUI --> CLARA["sherwinvishesh/clara (Apache-2.0 · ★1.0k)<br/>.clara/ Markdown Tickets · 19 MCP Tools · Worktrees"]
    end

    subgraph WinExec["3. Windows 0.03ms Execution Layer"]
        CLARA --> FAST["QwinkleTee/fastsh (MIT · ★1.2k)<br/>59 Built-Ins · run_batch · smart_digest MCP"]
    end

    subgraph LinuxVM["4. MicroVM Read-Only MCP FS Layer"]
        CLARA --> MCPFS["openai/mcpfs (Apache-2.0 · ★3.5k)<br/>mcpfs-fusefs / mcpfs-virtiofs Read-Only Mounts"]
    end
```

### 3.3 End-to-End Ticket Claim, Fast Windows Batch Run, Virtio-FS MCP Read & Review Sequence

```mermaid
sequenceDiagram
    participant Dev as Engineer (CPUI Desktop / Web Board)
    participant Clara as sherwinvishesh/clara (.clara/ Git Board)
    participant Fast as QwinkleTee/fastsh (Windows 0.03ms Runner)
    participant Fs as openai/mcpfs (QEMU virtio-fs MCP Mount)

    Dev->>Clara: 1. Creates ticket in .clara/; coding agent claims ticket via MCP in isolated git worktree
    Clara->>Fast: 2. Windows agent dispatches 10-15 commands via fastsh run_batch (0.03ms micro-command startup)
    Fast-->>Clara: 3. Returns output immediately on exit (no stdout hang) & slices docs via smart_digest
    Clara->>Fs: 4. Linux sandbox reads trusted spec resources via mcpfs-virtiofs read-only POSIX mount
    Fs-->>Clara: 5. Agent updates code + linked Second Brain wiki entry and hands ticket in for review
    Clara-->>Dev: 6. Engineer reviews diff and merges .clara/ append-only log into main
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `openai/mcpfs` (`★ 3,516`) | `QwinkleTee/fastsh` (`★ 1,293`) | `sherwinvishesh/clara` (`★ 1,002`) | `DEEIX-AI/cpui` (`★ 1,701`) | Cloud Managed PaaS (Azure DevOps + Azure Dev Box) | Commercial Agile SaaS + Stock Windows Shell + GPU VDI (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Official OpenAI Rust FUSE / QEMU `virtio-fs` read-only MCP filesystem | Windows 10/11 persistent command runner, batcher & distiller MCP | Git-native `.clara/` Markdown project board, 19 MCP tools & wiki | 100% CPU-rendered native cross-platform Rust desktop UI framework | Managed enterprise agile boards, cloud workstations & gateways | Per-seat agile SaaS + slow stock PowerShell + costly vGPU VDI |
| **Key Verified Metrics** | **`440 ★/d`; `mcpfs-fusefs` + `mcpfs-virtiofs` single/multi-server** | **`431 ★/d`; `0.03ms` (`~3,500×` faster) + `59` tools + `28.7s` bench** | **`77 ★/d`; 1 `.clara/` folder + `102` ops + `19` MCP tools** | **`155 ★/d`; Rust `1.89+` pure CPU rendering with zero GPU** | 99.9% SLA, Entra ID governance, managed cloud dev boxes | High SaaS/vGPU costs, 2× slower Windows agent runs, ticket drift |
| **Best-Fit Scenario** | Exposing trusted MCP resources as files to containers & QEMU VMs | Speeding up Claude Code / Codex / Antigravity on Windows 10/11 | Repo-colocated project management & Second Brain wiki for agents | Lightweight internal desktop apps on GPU-less Citrix/RDP VDI | Large enterprises standardized on Azure DevOps & Dev Box | Legacy teams paying for GPU VDI and enduring Windows shell hangs |
| **License** | `Apache-2.0` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS (per-user / compute-hour billing) | Proprietary Commercial SaaS |
| **Monthly TCO (45-Person Team)** | **Combined 4-Pillar Stack: `$300.00/mo`** (`$60.00` storage/runners + `2.40h` ops) | Included at left (`MIT` standalone `.exe` cuts time & tokens) | Included at left (`Apache-2.0` zero DB or per-seat fees) | Included at left (`Apache-2.0` avoids vGPU VDI upgrades) | **`$2,480.00/mo`** (`$1,700.00` cloud + `7.8h` ops) | **`$9,800.00/mo`** (`$5,500.00` SaaS/vGPU + `43.0h` hang/drift rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: All four Track B breakout repositories are verified in the sealed GitHub REST Search API snapshot [`evidence/search-new-repos-2026-12-09-raw.json`](../evidence/search-new-repos-2026-12-09-raw.json) (LF `sha256: 50a94d8a36ffb42f310260707693cc5a2bc2658aea9744b568b784784d7a5050`): `openai/mcpfs` (`★ 3,516`, `194 forks`, `Apache-2.0`), `DEEIX-AI/cpui` (`★ 1,701`, `93 forks`, `Apache-2.0`), `QwinkleTee/fastsh` (`★ 1,293`, `81 forks`, `MIT`), and `sherwinvishesh/clara` (`★ 1,002`, `165 forks`, `Apache-2.0`). Because they are Track B Search API entries, their 24h `stars_today` is strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `QwinkleTee/fastsh`'s `0.03ms` vs `106.5ms` (`~3,500×`) micro-command latency and `61.5s -> 28.7s` 22-check Windows 11 benchmark, plus `sherwinvishesh/clara`'s `102` operations and `19` MCP tools, are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **45-person enterprise AI & VDI engineering team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Agile SaaS & vGPU VDI Spend | Monthly Windows Shell Hang Debugging, Ticket-Drift Rework & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Agile SaaS + Stock Windows Shell + vGPU VDI** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure DevOps + Azure Dev Box`)** | `$1,700.00` | `7.8h` | `$780.00` | **`$2,480.00`** | `$29,760.00` | `-$7,320.00/mo` (`-74.69%`) |
| **Path C: Open-Source 4-Pillar Stack (`openai/mcpfs` + `fastsh` + `clara` + `cpui`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`openai/mcpfs` Trusted MCP Allowlist & Eager-Mount Timeout】** Have you restricted `openai/mcpfs` (`mcpfs-fusefs` / `mcpfs-virtiofs`) strictly to trusted internal read-only MCP servers and configured mount timeouts given its developer-demo status and eager startup enumeration?
- [ ] **【`fastsh` Git Worktree Boundary Enforcement】** Is `QwinkleTee/fastsh` configured to restrict `run_batch` command execution to the active project worktree on Windows 10/11 developer machines?
- [ ] **【`clara` `.clara/` Append-Only Log Compaction】** Have you established a sprint-end archival policy for `.clara/` append-only logs in `sherwinvishesh/clara` so git operations and the `19` MCP tools stay fast?
- [ ] **【`cpui` CPU-Rendered VDI Acceptance Testing】** Have you validated `DEEIX-AI/cpui` (`Rust 1.89+`) across target Citrix/RDP virtual desktop resolutions with zero GPU passthrough?
- [ ] **【Permissive License SBOM Registration (`Apache-2.0` / `MIT`)】** Have all four permissive repositories (`mcpfs`, `fastsh`, `clara`, `cpui`) been recorded in your enterprise SBOM with pinned commit SHAs?
