# Web-to-Local Coding Agent Bridge (`andrewngcanton-gif/MCP-SuperAssistant-G`), First-Party Custom MCP Folder-Jail Tunnel (`mrkaylabs/easy-mcp`), 1-Second Pre-Hydrated CoW Git Worktrees (`pierre-borckmans/clove`) & SEP-1865 On-Device Telemetry App (`super-juejue/antigravity_monitor_mcp`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 14 / Cumulative **R1002**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r14-r1002-superassistant-easymcp-clove-agmonitor.svg`](../../../assets/github-ai-radar-2026-12-04-r14-r1002-superassistant-easymcp-clove-agmonitor.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`andrewngcanton-gif/MCP-SuperAssistant-G`**: `★ 225` (Created 10 days ago, `~22 ★/d`) | Language: `TypeScript` | License: `GPL-3.0` | Role: Turns Google AI Studio and Gemini Web into a local multi-turn coding agent via MCP with WebCodex and RTK output compression  
> - **`mrkaylabs/easy-mcp`**: `★ 106` (Created 14 days ago, `~8 ★/d`) | Language: `JavaScript` | License: `MIT` | Role: Connects a local project folder to Claude Web, ChatGPT, or Gemini using official first-party custom MCP connectors (folder jail on, shell off by default; Cloudflare Quick Tunnel or persistent Tailscale Funnel)  
> - **`pierre-borckmans/clove`**: `★ 75` (Created 9 days ago, `~8 ★/d`) | Language: `Rust` | License: `MIT` | Role: Creates a ready git worktree in `~1.0s` (`0.00s` image clone + `0.70s` mount + `0.21s` checkout) with `node_modules`, `pnpm`, `mise`, and `direnv` already installed via copy-on-write from a golden image  
> - **`super-juejue/antigravity_monitor_mcp`**: `★ 61` (Created 8 days ago, `~8 ★/d`) | Language: `TypeScript` (Node.js 22.5+) | License: `MIT` | Role: Local-first MCP App (`SEP-1865`) for real-time Antigravity Desktop telemetry—tracking tokens, cache efficiency, models, subagent rollups, tool calls, and storage 100% on-device

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-engineer enterprise R&D team wants to **connect existing web AI subscriptions (Claude Web, ChatGPT, Gemini, Google AI Studio) safely to local project folders, spin up isolated git worktrees with pre-installed `node_modules` in 1 second for parallel coding agents, and audit subagent token burn and prompt cache hit rates 100% on-device**, relying on unbounded per-token cloud coding APIs, 5–10 minute `pnpm install` waits on every new worktree, and external cloud observability SaaS costs **`$9,400.00/mo` in direct spend and idle engineering time**.

- **When to choose Cloud Managed PaaS (GitHub Codespaces Prebuilds + GitHub Copilot Coding Agent + Azure Monitor / Application Insights)**: When all engineering environments are standardized on cloud-hosted dev containers, corporate firewall policy prohibits any local tunnel listener (even Tailscale Funnel), and telemetry must stream into a central Azure Log Analytics workspace.
- **When to build the self-hosted `MCP-SuperAssistant-G` + `easy-mcp` + `clove` + `antigravity_monitor_mcp` 4-in-1 local acceleration stack**:
  1. **Dual-Mode Web-to-Local MCP Connectivity**:
     - For **100% ToS-compliant, zero-browser-automation file syncing**, deploy **`mrkaylabs/easy-mcp`** (`MIT`) using the AI client's official first-party custom MCP connector over Tailscale Funnel with folder jail enabled and shell execution disabled by default;
     - For **automated multi-turn local read/edit/build/test loops on Google AI Studio & Gemini Web** in sandboxed dev environments, use **`andrewngcanton-gif/MCP-SuperAssistant-G`** (`GPL-3.0`) with built-in WebCodex and RTK log compression;
  2. **1.0-Second Pre-Hydrated Copy-on-Write Git Worktrees**: Deploy **`pierre-borckmans/clove`** (`Rust`, `MIT`) to mount new git worktrees in `~1.0s` with `node_modules`, `pnpm`, `mise`, and `direnv` already populated from a golden image—eliminating dependency installation bottlenecks across parallel agent branches;
  3. **100% On-Device Subagent & Cache FinOps Telemetry**: Deploy **`super-juejue/antigravity_monitor_mcp`** (`TypeScript`, `MIT`), an `SEP-1865` MCP App that tracks token usage, cache hit efficiency, subagent rollups, and tool-call latency entirely on the local machine.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: Both `mrkaylabs/easy-mcp` and `andrewngcanton-gif/MCP-SuperAssistant-G` connect web AI interfaces to local codebases—how do their security models and architectures differ?

| Dimension | **`mrkaylabs/easy-mcp`** (First-Party Connector + Folder Jail) | **`andrewngcanton-gif/MCP-SuperAssistant-G`** (Browser Extension Loop) | Architectural Selection Rule |
| :--- | :--- | :--- | :--- |
| **Connection Mechanism** | Uses the **official built-in custom MCP connector** in Claude Web, ChatGPT, or Gemini over Cloudflare Quick Tunnel or **Tailscale Funnel** | Chrome extension + local MCP bridge for Google AI Studio & Gemini Web with WebCodex integration | **Choose `easy-mcp` for enterprise ToS compliance** (no DOM scraping or cookie access); **choose `MCP-SuperAssistant-G` for automated AI Studio loops** |
| **Default Security Posture** | **Folder jail ON + Shell OFF by default**; cloud models reason on their own VMs while `easy-mcp` only syncs scoped files (shell granted explicitly for tests) | Automates multi-turn `read/search ➔ edit ➔ build/test ➔ return result` loops with **RTK** terminal output compression | `easy-mcp` enforces strict least-privilege file sync; `MCP-SuperAssistant-G` maximizes autonomous build-test iteration speed |
| **License Compliance** | **`MIT`** (safe for internal enterprise tooling & redistribution) | **`GPL-3.0`** (use as a standalone developer utility; never embed in proprietary software) | Standardize on `MIT`-licensed `easy-mcp` for corporate distribution |

---

### Q2: Why is pairing `pierre-borckmans/clove` with `super-juejue/antigravity_monitor_mcp` a game-changer for parallel coding agents?

1. **Eliminating the `node_modules` Cold-Start Penalty in `git worktree` (`clove`)**:
   - Standard `git worktree add` checks out tracked source files quickly, but leaves `.gitignore`d dependency directories (`node_modules`, build caches, virtualenvs) empty. Running 4 parallel coding agents on separate branches forces 4 separate `pnpm install` runs taking 3–10 minutes each.
   - **`pierre-borckmans/clove`** clones a golden image in `0.00s`, mounts it via copy-on-write in `0.70s`, checks out the target branch in `0.21s`, and applies `mise-trust` / `direnv-allow` in `0.04s`—delivering a **fully hydrated worktree in `1.0s`** and skipping `pnpm` setup completely when lockfiles match the golden image.
2. **Exposing Hidden Subagent Token Burn & Cache Misses (`antigravity_monitor_mcp`)**:
   - Modern agentic IDEs spawn background subagents that can silently multiply token consumption when prompt caches miss.
   - **`super-juejue/antigravity_monitor_mcp`** implements the **MCP Apps (`SEP-1865`)** specification on Node.js 22.5+ to visualize token usage, prompt cache efficiency, model breakdown, subagent rollups, tool-call counts, and local storage growth **100% on-device** with zero external data exfiltration.

---

### Q3: What are the operational boundaries and pitfalls to watch out for in production?

- **Cloudflare Bot Protection vs. Tailscale Funnel (`easy-mcp`)**: `easy-mcp`'s default Cloudflare Quick Tunnel generates a new URL on every restart and may block outbound requests from certain AI providers via Cloudflare Bot Protection. For stable enterprise workflows, **switch to Tailscale Funnel mode** (`https://<machine>.<tailnet>.ts.net`) inside a dedicated WSL distro or VM.
- **Filesystem Copy-on-Write Prerequisites (`clove`)**: `clove`'s `0.00s` image clone and `0.70s` mount rely on underlying copy-on-write filesystem semantics; verify filesystem support on Linux/macOS dev workstations and configure automated golden-image refreshes whenever `pnpm-lock.yaml` changes on `main`.
- **GPL-3.0 Isolation (`MCP-SuperAssistant-G`)**: Keep `MCP-SuperAssistant-G` strictly separated from proprietary source repositories to respect its `GPL-3.0` license.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Web-to-Local MCP, 1s Pre-Hydrated Worktrees & Local Telemetry Selection"] --> B{"Are all engineers working 100% inside cloud-hosted GitHub Codespaces with Prebuilds?"}
    B -- "Yes (Cloud Containers + Cloud Telemetry)" --> C["Choose GitHub Codespaces Prebuilds + GitHub Copilot + Azure Monitor"]
    B -- "No (Local/hybrid dev workstations, web AI subscriptions, or strict on-device telemetry privacy)" --> D{"Which bottleneck is slowing your team down most?"}
    D -- "Connecting Claude/ChatGPT/Gemini Web to local files with 100% ToS compliance & shell off" --> E["Deploy mrkaylabs/easy-mcp: First-party custom MCP connector + Tailscale Funnel + Folder Jail"]
    D -- "Turning Google AI Studio / Gemini Web into an automated read-edit-test loop" --> F["Deploy andrewngcanton-gif/MCP-SuperAssistant-G (WebCodex + RTK compression)"]
    D -- "Waiting 3-10 minutes for node_modules install on every new agent git worktree" --> G["Deploy pierre-borckmans/clove: ~1.0s Copy-on-Write git worktree with pre-installed dependencies"]
    D -- "Auditing Antigravity Desktop token usage, cache hits & subagent rollups 100% offline" --> H["Deploy super-juejue/antigravity_monitor_mcp (SEP-1865 On-Device MCP App)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph WebAI["1. Web AI Reasoning Clients"]
        CW["Claude Web / ChatGPT / Gemini<br/>(Official First-Party Custom MCP Connector)"]
        GS["Google AI Studio / Gemini Web<br/>(Automated Multi-Turn Coding Loop)"]
    end

    subgraph BridgeLayer["2. Local Folder-Jail & Compression Bridge (easy-mcp / SuperAssistant-G)"]
        EM["mrkaylabs/easy-mcp (MIT)<br/>Tailscale Funnel · Folder Jail On · Shell Off"]
        SA["MCP-SuperAssistant-G (GPL-3.0)<br/>WebCodex + RTK Log Compression"]
        CW <-->|"HTTPS MCP"| EM
        GS <-->|"Extension MCP Bridge"| SA
    end

    subgraph WorktreeLayer["3. ~1.0s Copy-on-Write Pre-Hydrated Worktrees (pierre-borckmans/clove)"]
        GOLD["Golden Image Snapshot<br/>(node_modules / pnpm / mise / direnv)"]
        WT1["clove Worktree #1 (feat/login)<br/>Ready in 1.0s"]
        WT2["clove Worktree #2 (fix/cache)<br/>Ready in 1.0s"]
        GOLD -->|"0.00s clone + 0.70s mount"| WT1
        GOLD -->|"0.00s clone + 0.70s mount"| WT2
    end

    subgraph TelemetryLayer["4. 100% On-Device SEP-1865 Telemetry (antigravity_monitor_mcp)"]
        MON["antigravity_monitor_mcp (MIT)<br/>Tokens / Cache Hit / Subagent Rollups / Storage"]
    end

    EM --> WT1
    SA --> WT2
    WT1 -.->|"On-Device Telemetry"| MON
    WT2 -.->|"On-Device Telemetry"| MON
```

### 3.3 End-to-End Sequence Flow: 1-Second Worktree Spawn, Guarded First-Party MCP Sync & On-Device Telemetry

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Engineer
    participant Clove as pierre-borckmans/clove
    participant Easy as mrkaylabs/easy-mcp (Folder Jail)
    participant WebLLM as Claude / ChatGPT / Gemini Web
    participant Mon as antigravity_monitor_mcp (SEP-1865)

    Dev->>Clove: Run `clove new feat/auth-guard`
    Clove-->>Dev: Mount CoW worktree in 1.0s (`node_modules` & `direnv` ready; skips `pnpm install`)
    Dev->>Easy: Expose scoped worktree folder via persistent Tailscale Funnel link (Shell OFF)
    WebLLM->>Easy: Read & sync code edits through official first-party Custom MCP Connector
    Dev->>Easy: Explicitly grant one-shot test execution permission in local dashboard
    Easy->>Clove: Run unit tests immediately against pre-mounted `node_modules`
    Mon->>Dev: Render 100% on-device SEP-1865 dashboard showing token usage, cache hit % & subagent rollups
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`mrkaylabs/easy-mcp`** | **`andrewngcanton-gif/MCP-SuperAssistant-G`** | **`pierre-borckmans/clove`** | **`super-juejue/antigravity_monitor_mcp`** | **Standard `git worktree` + Per-Token APIs + Cloud Tracing** | **Cloud Managed PaaS (Codespaces Prebuilds + Azure Monitor)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | First-party custom MCP local folder-jail tunnel | Gemini / AI Studio automated local coding bridge | `~1.0s` copy-on-write git worktrees with dependencies | `SEP-1865` 100% local real-time agent telemetry app | Cold worktree checkouts + metered APIs + cloud observability | Cloud prebuilt dev containers & enterprise monitoring |
| **Best-Fit Scenario** | ToS-safe file syncing between web AI and local folders | Rapid multi-turn read/edit/test loops on AI Studio | Spawning parallel coding agent sandboxes in 1 second | Auditing subagent token burn & cache efficiency offline | Single-branch workflows tolerant of cloud telemetry export | 100% cloud-hosted container engineering orgs |
| **Security & Privacy** | **Zero cookie scraping, folder jail ON, shell OFF by default** | Local tool loop with RTK log compression | Isolated CoW mounts prevent cross-branch pollution | **100% on-device telemetry**, zero cloud upload | Broad local shell access & external prompt logging | Container isolation + Microsoft Entra RBAC |
| **Provisioning Latency** | Paste persistent Tailscale Funnel link once | 3-minute Chrome extension + local bridge setup | **`~1.0s`** (`0.00s` clone + `0.70s` mount + `0.21s` checkout) | Instant Node.js 22.5+ `SEP-1865` MCP App | **3–10 minutes** per worktree for `pnpm install` | 15–45 seconds per cloud prebuild container |
| **License** | `MIT` | `GPL-3.0` | `MIT` | `MIT` | Proprietary / Mixed | Commercial Cloud SLA |
| **40-Engineer Monthly TCO** | **`$290.00/mo` combined** (`$58.00` tunnel/storage + `$232.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,400.00/mo`** (`$5,250.00` API/SaaS + `$4,150.00` wait/debug labor) | `$4,500.00–$8,800.00/mo` (compute hours + log ingestion) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-engineer team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating SaaS/API spend from engineering labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Engineer Team)

- **Path A (Unbounded Per-Token Coding APIs + Cloud Observability SaaS + Slow Worktree Dependency Re-Installs)**:
  - Metered coding agent API consumption, cloud devboxes, and commercial LLM observability SaaS seats: **`$5,250.00 / mo`**
  - Engineering wait and troubleshooting labor from repeated 3–10 minute `pnpm install` runs across agent branches and unmonitored subagent cache misses (`41.5 h/mo × $100.00/h`): **`$4,150.00 / mo`**
  - **Path A Total**: `$5,250.00 + $4,150.00` = **`$9,400.00 / mo`**
- **Path C (`MCP-SuperAssistant-G` + `easy-mcp` + `clove` + `antigravity_monitor_mcp` Self-Hosted / Local Stack)**:
  - Tailscale Funnel coordination and golden-image storage compute: **`$58.00 / mo`**
  - Operations labor for golden-image refreshes and tunnel maintenance (`2.32 h/mo × $100.00/h`): **`$232.00 / mo`**
  - **Path C Total**: `$58.00 + $232.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,400.00 - $290.00 = $9,110.00 / mo`**, reducing total cost by **`96.91%`** (**`$109,320.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Metered APIs + Cold Worktrees", "category": "Metered API & Cloud SaaS Spend", "cost_usd": 5250.00 },
      { "path": "Path A: Metered APIs + Cold Worktrees", "category": "Worktree Install Wait & Cache Debug Labor", "cost_usd": 4150.00 },
      { "path": "Path C: SuperAssistant-G + easy-mcp + clove + monitor", "category": "Tunnel & Golden Image Compute", "cost_usd": 58.00 },
      { "path": "Path C: SuperAssistant-G + easy-mcp + clove + monitor", "category": "Golden Image & Ops Maintenance Labor", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Web MCP Bridges + clove 1s Worktrees + Local Telemetry Cuts 40-Engineer TCO by 96.91%",
    "subtitle": "Monthly cost in USD (Synthetic Closed-Form FinOps Model: Path A $9,400.00 vs Path C $290.00)",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "category"
    }
  }
}
```

### 5.2 7-Card 4:5 Visual Report Mapping (Aligned with `workshops/github-trending-radar/cards.en.html`)

| Card | Headline-as-Finding & Core Evidence | Guardrails & Provenance |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7` · `HANDS-ON · PARALLEL AGENT WORKTREES`)** | 4-in-1 Local Acceleration Stack Cuts 40-Engineer Parallel Agent TCO from `$9,400.00/mo` to `$290.00/mo` (`-96.91%`) | Summarizes `MCP-SuperAssistant-G` (`★ 225`), `easy-mcp` (`★ 106`), `clove` (`★ 75`), and `antigravity_monitor_mcp` (`★ 61`) |
| **Card 2 (`2 / 7` · `SCENARIO: 1-SECOND WORKTREE & FOLDER JAIL`)** | `clove` Mounts Full-Dependency Worktrees in `1.0s` While `easy-mcp` Enforces Folder Jail & Shell-Off Defaults | Scoped file sync uses `Act automatically`; test shell execution requires explicit `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: First-Party Custom MCP Sync, RTK Multi-Turn Loop, `1.0s` CoW Mount & `SEP-1865` Telemetry | Flags Cloudflare Bot Protection blocks on Quick Tunnels and `GPL-3.0` licensing boundaries (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `clove new feat/login` Timing Breakdown (`0.00s + 0.70s + 0.21s + 0.04s`) & `SEP-1865` Telemetry Contract | Dual `#0F172A` code blocks showing `clove` mount trace and `easy-mcp` Tailscale Funnel configuration |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Cross-Worktree `node_modules` Isolation & Subagent Prompt-Cache Efficiency Under Parallel Load | CoW mounts isolate branch mutations while `antigravity_monitor_mcp` flags cache hit regressions |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Worktree Provisioning Drops from `300s+` to `1.0s`; Monthly Cost Drops by `$9,110.00/mo` (`-96.91%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Parallel Multi-Agent Branches & On-Device FinOps Auditing; Keep `GPL-3.0` Extensions Out of Proprietary Builds | `easy-mcp`, `clove`, and `antigravity_monitor_mcp` are `MIT`-licensed |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **First-Party Custom MCP & Tailscale Funnel (`mrkaylabs/easy-mcp`)**: Have you configured `easy-mcp` in **Tailscale Funnel mode** (`https://<machine>.<tailnet>.ts.net`) to avoid Cloudflare Bot Protection false positives while using official first-party custom MCP connectors?
- [ ] **Folder Jail ON & Shell OFF by Default**: Have you verified that `easy-mcp` runs with folder jail enabled and shell execution disabled by default, running inside a dedicated WSL distro or VM when shell access is granted for tests?
- [ ] **GPL-3.0 License Boundary (`MCP-SuperAssistant-G`)**: If engineers use `MCP-SuperAssistant-G` for Google AI Studio loops, is it strictly classified as an external developer utility and never linked into proprietary distributions?
- [ ] **Automated Golden-Image Refresh (`pierre-borckmans/clove`)**: Have you configured a post-merge hook on `main` to refresh `clove`'s golden image whenever `pnpm-lock.yaml` or dev-shell dependencies change so new worktrees stay at `~1.0s` startup?
- [ ] **100% On-Device Subagent FinOps Review (`super-juejue/antigravity_monitor_mcp`)**: Are engineers reviewing `antigravity_monitor_mcp`'s `SEP-1865` telemetry dashboard weekly to catch subagent token spikes and prompt-cache hit rate drops locally?
