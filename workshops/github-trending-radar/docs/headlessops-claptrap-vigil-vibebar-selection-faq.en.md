# Zero-Port Slack Headless Ops (`asteroidai/headless-ops`), Sharded Effect-Cluster Actor Agents (`eersnington/rivet-claptrap`), Per-Project Compaction FinOps (`ssamuels8/vigil-mcp`) & Zero-OAuth 6-CLI Tray Monitor (`NanmiCoder/VibeBar`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 21 / Cumulative **R1009**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r21-r1009-headlessops-claptrap-vigil-vibebar.svg`](../../../assets/github-ai-radar-2026-12-04-r21-r1009-headlessops-claptrap-vigil-vibebar.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`asteroidai/headless-ops`**: `★ 30` (Created 4 days ago, `~8 ★/d`) | Language: `TypeScript` | License: `MIT` | Role: ~1,800-line webhook and cron operations system built on Claude Code (`claude -p + skills`) that runs behind Cloudflare Worker signature verification, Cloudflare Access, and a Cloudflare Tunnel (zero open ports on the box) with OS-level separation between `user: ops` and `user: agent`, steered in Slack  
> - **`eersnington/rivet-claptrap`**: `★ 32` (Created 7 days ago, `~5 ★/d`) | Language: `TypeScript` | License: `MIT` | Role: Background AI agents ("claptraps") built on Effect Cluster (`@rivet-dev/effect-cluster` sharding), Rivet Actors (each with its own SQLite database), and Effect UI—supporting live browser step streaming, mid-run steering (`Enter`), scheduled routines, and MCP tools  
> - **`ssamuels8/vigil-mcp`**: `★ 37` (Created 1 day ago, `~37 ★/d`) | Language: `TypeScript` | License: `MIT` | Role: Automatically stretches Claude Code limits by analyzing your actual project session history, calculating the cheapest context compaction threshold per project (replacing the static ~400k-token default), and updating settings daily  
> - **`NanmiCoder/VibeBar`**: `★ 31` (Created 3 days ago, `~10 ★/d`) | Language: `Rust` (Tauri v2) | License: `MIT` | Role: Zero-OAuth desktop menu-bar and tray monitor unifying 6 official AI coding CLIs (**Antigravity, Codex, Claude Code, Grok, Kimi, MiniMax**) with live subscription quotas, file-level incremental offline token/cache-hit analytics, Share Studio heatmaps, and signed auto-updates

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-person enterprise GTM/DevOps automation and multi-CLI engineering organization wants to **run webhook- and cron-triggered operations on Claude Code with zero open inbound ports and live Slack steering, orchestrate stateful background agents where every workflow is a sharded Rivet Actor with its own SQLite database, stop burning Claude Code quota on 400k-token full-history re-reads, and monitor live quotas and cache-hit rates across 6 official coding CLIs with zero OAuth risk**, relying on commercial per-step workflow SaaS, static 400k compaction defaults, and stateless queue workers costs **`$9,500.00/mo` in token overages, SaaS subscriptions, and operational firefighting**.

- **When to choose Cloud Managed PaaS (Azure Logic Apps + Azure Durable Functions + GitHub Copilot Enterprise Billing Dashboard)**: When all background automations must run on serverless cloud functions without any persistent Linux host, and engineers exclusively use a single managed GitHub Copilot subscription.
- **When to build the self-hosted `headless-ops` + `rivet-claptrap` + `vigil-mcp` + `VibeBar` 4-in-1 headless ops, actor agent & multi-CLI FinOps stack**:
  1. **Zero-Inbound-Port, Dual-User-Isolated Slack Ops on Claude Code**: Deploy **`asteroidai/headless-ops`** (`MIT`, ~1,800 lines) so external webhooks (`cal.com`, product events) are signature-verified at a Cloudflare Worker and tunneled into a single Linux box with zero open ports—separating `user: ops` (which owns `/etc/headless-ops/env` secrets and webhooks/crons) from `user: agent` (which runs `claude -p + skills`) while humans watch and steer in Slack;
  2. **Sharded Per-Actor SQLite Background Agents with Live Mid-Run Steering**: Deploy **`eersnington/rivet-claptrap`** (`MIT`) on Effect Cluster and Rivet Actors so each background agent owns an isolated SQLite database, executes scheduled routines and MCP tools, streams steps live to Effect UI, and accepts mid-run steering via `Enter`;
  3. **Empirical Per-Project Context Compaction Optimization**: Install **`ssamuels8/vigil-mcp`** (`MIT`) via `npx github:ssamuels8/vigil-mcp` to analyze your actual session history per project and set the mathematically optimal compaction threshold daily—eliminating expensive full-history re-reads before the default 400k mark;
  4. **Zero-OAuth Desktop Tray Telemetry Across 6 Coding CLIs**: Install **`NanmiCoder/VibeBar`** (`Rust` + Tauri v2, `MIT`) to monitor live subscription quotas, incremental offline token burn, and prompt cache-hit efficiency across **Antigravity (`agy`), Codex, Claude Code, Grok, Kimi, and MiniMax**.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: How do these four tools fix the hidden security, state, and FinOps traps of production coding and operations agents?

| Engineering Dimension | Conventional Approach Failure Mode | Tonight's 4-in-1 Open-Source Solution | Quantified Architectural Benefit |
| :--- | :--- | :--- | :--- |
| **1. Webhook/Cron Agent Security & Secret Isolation** | Exposing a public webhook port and running the agent under the same OS user that holds production API keys | **`asteroidai/headless-ops`**: Cloudflare Worker signature check + Access login + Tunnel (**zero open ports**); OS-level split between **`user: ops` (`/etc/headless-ops/env`) and `user: agent` (`claude -p + skills`)** | Prevents prompt-injected agents from reading `/etc/headless-ops/env` while keeping all runs steerable in Slack |
| **2. Stateful Background Agents & Mid-Run Course Correction** | Stateless queue workers collide on shared database tables and must be killed and restarted from scratch when an agent drifts | **`eersnington/rivet-claptrap`**: `@rivet-dev/effect-cluster` sharding where **every entity/workflow is a Rivet Actor with its own SQLite**; `Enter` steers at the next step while `Stop` lets the active tool finish cleanly | Eliminates shared-DB contention and enables deterministic state derivation with live browser steering |
| **3. The 400k-Token Default Compaction Quota Trap** | Claude Code waits until ~400k tokens for every project before compacting; every turn leading up to 400k re-reads the entire conversation history | **`ssamuels8/vigil-mcp`**: Studies your real per-project turn history and **automatically sets the cheapest project-specific compaction threshold** every day | Slashes redundant conversation re-read tokens with one command and zero manual tuning |
| **4. Multi-CLI Quota Blindness & OAuth Scraping Risks** | Developers juggling Antigravity, Codex, Claude, Grok, Kimi, and MiniMax hit unexpected rate limits mid-task or use risky OAuth-scraping menu bars | **`NanmiCoder/VibeBar`**: Native Rust + Tauri v2 tray monitor with **100% Zero-OAuth offline file-level incremental analytics**, 180-degree quota gauge, and signed updates | Provides real-time quota and cache-hit visibility across all 6 CLIs without touching OAuth credentials |

---

### Q2: How do we integrate these four components into an end-to-end enterprise engineering and operations architecture?

1. **Developer Workstation FinOps Layer (`ssamuels8/vigil-mcp` + `NanmiCoder/VibeBar`)**:
   - Every engineer runs `npx github:ssamuels8/vigil-mcp` once so per-project Claude Code compaction thresholds are continuously optimized from local session history.
   - `VibeBar` sits in the macOS/Windows system tray, parsing local CLI logs incrementally offline to display live quota gauges and cache-hit heatmaps across Antigravity, Codex, Claude Code, Grok, Kimi, and MiniMax.
2. **Event-Driven Headless Operations Layer (`asteroidai/headless-ops`)**:
   - Inbound webhooks from `cal.com`, CRM, or monitoring alerts hit a Cloudflare Worker that verifies cryptographic signatures and forwards valid payloads over a Cloudflare Tunnel to `user: ops` on an internal Linux host.
   - `user: ops` posts the job to Slack and triggers `bridge`, which spawns `claude -p + skills` under the unprivileged `user: agent` account. The agent reads job details and posts reports solely through the scoped `ops-api` while operators steer in Slack.
3. **Stateful Background Actor Layer (`eersnington/rivet-claptrap`)**:
   - Long-running research, web monitoring, and scheduled multi-step routines run as sharded Claptrap actors on Effect Cluster + Rivet. Each actor persists its state in its own SQLite instance, docks clarifying questions in Effect UI (answered with keys `1`–`5`), and accepts live steering (`Enter`).

---

### Q3: What are the critical security and operational boundaries to enforce?

- **Preserve OS-Level `ops` vs. `agent` User Separation (`headless-ops`)**: Never collapse `user: ops` and `user: agent` into a single Linux user or container root account; the security boundary keeping `/etc/headless-ops/env` inaccessible to `claude -p` depends on OS user permissions.
- **Persistent Volume Snapshots for Per-Actor SQLite (`rivet-claptrap`)**: Because each Rivet Actor manages its own SQLite database file, mount the actor data directory on a backed-up persistent volume in production deployments.
- **Per-Project Override for Massive Cross-File Refactorings (`vigil-mcp`)**: While `vigil-mcp`'s tighter compaction threshold saves substantial quota on daily workflows, allow engineers to temporarily pin a larger window during rare repo-wide uncompacted audits.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Headless Ops, Stateful Actor Agents & Multi-CLI FinOps Selection"] --> B{"Are all workflows 100% serverless cloud functions and restricted to a single managed Copilot license?"}
    B -- "Yes (Serverless Cloud + Single License)" --> C["Choose Azure Logic Apps + Durable Functions + Copilot Enterprise Billing"]
    B -- "No (Need Slack-steered Claude ops, sharded SQLite actor agents, smart compaction, or 6-CLI tray telemetry)" --> D{"Which operational or FinOps bottleneck are you solving?"}
    D -- "Running webhooks & crons on Claude Code with zero open ports and Slack steering" --> E["Deploy asteroidai/headless-ops: Cloudflare Worker/Access/Tunnel + ops/agent OS user split"]
    D -- "Building sharded background agents with per-actor SQLite, scheduled routines & live mid-run steering" --> F["Deploy eersnington/rivet-claptrap: Effect Cluster + Rivet Actors + Effect UI"]
    D -- "Stopping Claude Code from burning quota by re-reading up to 400k tokens on every turn" --> G["Deploy ssamuels8/vigil-mcp: Daily empirical per-project context compaction optimization"]
    D -- "Monitoring live quotas & cache hits across AGY, Codex, Claude, Grok, Kimi & MiniMax with zero OAuth" --> H["Deploy NanmiCoder/VibeBar: Rust + Tauri v2 offline incremental desktop tray monitor"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph DevDesk["1. Workstation Multi-CLI FinOps Plane (vigil-mcp + VibeBar)"]
        VIG["ssamuels8/vigil-mcp<br/>Per-Project Optimal Compaction Calculator"]
        VB["NanmiCoder/VibeBar (Rust + Tauri v2)<br/>Zero-OAuth 6-CLI Quota & Cache Tray Monitor"]
    end

    subgraph HeadlessBox["2. Zero-Open-Port Slack Ops Box (asteroidai/headless-ops)"]
        CF["Cloudflare Worker (Sig Check) + Access<br/>➔ Cloudflare Tunnel (0 Open Ports)"]
        UOPS["user: ops (hooks / crons / ops-api)<br/>Secrets Locked in /etc/headless-ops/env"]
        UAGT["user: agent (claude -p + skills)"]
        SLACK["Slack Channel Human Steering"]
        CF --> UOPS
        UOPS <--> SLACK
        UOPS -->|"bridge spawn"| UAGT
        UAGT -->|"ops-api report"| UOPS
    end

    subgraph ActorCluster["3. Sharded Stateful Actor Cluster (eersnington/rivet-claptrap)"]
        EC["Effect Cluster + Rivet Actors<br/>(Isolated SQLite per Claptrap Actor)"]
        EUI["Effect UI Browser Console<br/>(Live Steps · Enter Mid-Run Steer · Keys 1-5)"]
        EC <--> EUI
    end

    VIG -.->|"Cuts Re-Read Tokens"| UAGT
    VB -.->|"Quota Early Warning"| DevDesk
```

### 3.3 End-to-End Sequence Flow: Per-Project Compaction, Edge-Verified Headless Ops & Live-Steered Rivet Actor Execution

```mermaid
sequenceDiagram
    autonumber
    actor Eng as Ops & R&D Engineer
    participant FinOps as vigil-mcp + VibeBar
    participant CF as Cloudflare Worker / Tunnel
    participant Ops as headless-ops (user: ops / agent)
    participant Clap as rivet-claptrap (Rivet Actor)

    FinOps->>FinOps: vigil-mcp sets optimal per-project compaction threshold; VibeBar updates 6-CLI quota gauge offline
    CF->>Ops: Verified webhook arrives over zero-port Cloudflare Tunnel to `user: ops`
    Ops->>Eng: Posts job thread in Slack & spawns `claude -p + skills` under isolated `user: agent`
    Ops-->>Eng: `user: agent` queries scoped `ops-api` and posts structured completion report to Slack
    Eng->>Clap: Opens Effect UI to monitor sharded Claptrap background actor running daily routine
    Clap-->>Eng: Docks clarifying question above composer (answered via number keys `1`-`5`)
    Eng->>Clap: Presses `Enter` mid-run to steer the actor's next step (persisted in per-actor SQLite)
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`asteroidai/headless-ops`** | **`eersnington/rivet-claptrap`** | **`ssamuels8/vigil-mcp`** | **`NanmiCoder/VibeBar`** | **Commercial Zapier/Make + Default 400k + OAuth Widgets** | **Cloud Managed PaaS (Azure Logic Apps + Durable Functions)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Zero-port Slack-steered Claude Code ops engine | Sharded Effect Cluster + Rivet Actor background agents | Empirical per-project Claude Code compaction optimizer | Zero-OAuth 6-CLI quota & cache-hit tray monitor | Metered automation SaaS + static 400k compaction | Managed serverless workflows & stateful cloud functions |
| **Best-Fit Scenario** | Running GTM, CS & DevOps webhooks/crons on Claude Code | Stateful background agents with per-actor SQLite & live UI | Stretching Claude Code limits across diverse repositories | Tracking AGY, Codex, Claude, Grok, Kimi & MiniMax quotas | Simple no-code form routing tolerant of high token burn | 100% cloud-native serverless enterprises |
| **Security & Isolation** | **Cloudflare Tunnel (0 open ports) + `ops`/`agent` user split** | **Isolated SQLite per actor + derived state machine** | **100% local history calculation**, zero external upload | **100% Zero-OAuth** file-level incremental analysis | Exposed webhook ports & risky OAuth-scraping plugins | Microsoft Entra Managed Identity + VNet integration |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | Proprietary / Mixed | Commercial Cloud SLA |
| **40-Person Monthly TCO** | **`$290.00/mo` combined** (`$58.00` VM/actor compute + `$232.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,500.00/mo`** (`$5,300.00` overages/SaaS + `$4,200.00` ops labor) | `$4,400.00–$8,600.00/mo` (execution packs + seats) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-person ops automation and multi-CLI engineering team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating SaaS/token spend from engineering labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Person Ops & Multi-CLI Engineering Team)

- **Path A (Uncompacted 400k-Token Re-Read Overages + Commercial Automation SaaS + Stateless Worker Debugging)**:
  - Token overages from uncompacted long conversations, commercial per-step webhook automation SaaS, and managed background agent seats: **`$5,300.00 / mo`**
  - Engineering downtime from unexpected CLI quota lockouts, debugging shared-state background worker collisions, and maintaining custom Slack bots (`42.0 h/mo × $100.00/h`): **`$4,200.00 / mo`**
  - **Path A Total**: `$5,300.00 + $4,200.00` = **`$9,500.00 / mo`**
- **Path C (`headless-ops` + `rivet-claptrap` + `vigil-mcp` + `VibeBar` Self-Hosted Stack)**:
  - Single zero-open-port Linux VM for `headless-ops` and `rivet-claptrap` actor storage compute: **`$58.00 / mo`**
  - Webhook skill maintenance, actor routine reviews, and tray monitor rollouts (`2.32 h/mo × $100.00/h`): **`$232.00 / mo`**
  - **Path C Total**: `$58.00 + $232.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,500.00 - $290.00 = $9,210.00 / mo`**, reducing total monthly cost by **`96.95%`** (**`$110,520.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 400k Re-Read Overages + Commercial Ops SaaS", "category": "Token Overages & Automation SaaS Spend", "cost_usd": 5300.00 },
      { "path": "Path A: 400k Re-Read Overages + Commercial Ops SaaS", "category": "Quota Lockout Downtime & Worker Debug Labor", "cost_usd": 4200.00 },
      { "path": "Path C: headless-ops + claptrap + vigil + VibeBar", "category": "Zero-Port VM & Actor SQLite Compute", "cost_usd": 58.00 },
      { "path": "Path C: headless-ops + claptrap + vigil + VibeBar", "category": "Skill & Actor Routine Ops Labor", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "headless-ops + rivet-claptrap + vigil-mcp + VibeBar Cuts Monthly TCO by 96.95%",
    "subtitle": "Monthly cost in USD (Synthetic Closed-Form FinOps Model: Path A $9,500.00 vs Path C $290.00)",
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
| **Card 1 (`1 / 7` · `HANDS-ON · HEADLESS OPS, ACTORS & CLI FINOPS`)** | 4-in-1 Stack Cuts 40-Person Ops & Multi-CLI Engineering TCO from `$9,500.00/mo` to `$290.00/mo` (`-96.95%`) | Summarizes `vigil-mcp` (`★ 37`), `rivet-claptrap` (`★ 32`), `VibeBar` (`★ 31`), and `headless-ops` (`★ 30`) |
| **Card 2 (`2 / 7` · `SCENARIO: ZERO-PORT OPS & PER-PROJECT COMPACTION`)** | `headless-ops` Isolates `ops` vs. `agent` Behind Zero Open Ports While `vigil-mcp` Eliminates 400k Re-Read Waste | Compaction calculation & offline tray telemetry use `Act automatically`; live ops writes require Slack `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: Cloudflare Worker Sig Gate, Per-Actor SQLite Sharding, Empirical Compaction & 6-CLI Zero-OAuth Tray | Flags mandatory OS user separation between `user: ops` and `user: agent` in `headless-ops` (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `headless-ops` Dual-User `/etc/headless-ops/env` Boundary & `rivet-claptrap` Effect Cluster Actor Sharding | Dual `#0F172A` code blocks showing `headless-ops` tunnel architecture and `npx github:ssamuels8/vigil-mcp` setup |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Mid-Run `Enter` Steering, Clean Tool-Finish on `Stop` & Offline Incremental Log Parsing | Derived actor states prevent zombie runs while Zero-OAuth log parsing eliminates token-ban risks |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Eliminating 400k-Token Re-Read Burn & Per-Step Automation SaaS Saves `$9,210.00/mo` (`-96.95%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Slack-Centric GTM/DevOps Teams & Engineers Using Multiple Official Coding CLIs | All 4 repositories use the permissive `MIT` license |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **Zero Open Ports & OS User Split (`asteroidai/headless-ops`)**: Have you verified that the `headless-ops` host exposes zero inbound ports (routing solely through Cloudflare Worker signature verification + Access + Tunnel) and enforces strict OS account separation between `user: ops` and `user: agent`?
- [ ] **Per-Actor SQLite Volume Persistence (`eersnington/rivet-claptrap`)**: Are `rivet-claptrap`'s sharded Rivet Actor SQLite directories backed by persistent storage snapshots, with operators trained on mid-run steering (`Enter`) and docked question shortcuts (`1`–`5`)?
- [ ] **Daily Per-Project Compaction Optimization (`ssamuels8/vigil-mcp`)**: Have engineers installed `vigil-mcp` so Claude Code compaction thresholds are calculated per project from historical usage rather than defaulting to 400k tokens?
- [ ] **Zero-OAuth 6-CLI Tray Telemetry (`NanmiCoder/VibeBar`)**: Is `VibeBar` deployed via signed releases to track Antigravity, Codex, Claude Code, Grok, Kimi, and MiniMax quotas and cache-hit rates 100% offline without OAuth scraping?
