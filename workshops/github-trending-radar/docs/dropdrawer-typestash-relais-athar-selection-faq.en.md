# Edge-Screen P2P `DropDrawer`, 1-Docker Self-Hosted Font Hub (`Typestash`), Portable Windows Multi-AI Conductor (`Relais`) & Cited Learning Trace Map (`Athar`) Selection Guide (2026-12-01 Night Round 44 · R988)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`StackTao/DropDrawer` (Self-Hostable Cross-Platform Screen-Edge File Drop Drawer with P2P Direct Transfer, Cloud Relay & Browser Links), `jatinkrmalik/typestash` (One-Docker-Command Self-Hosted Font Gallery, Live Type Tester & Glyph Map Inspector), `Underspace1/relais` (Portable Single-Folder Windows Multi-AI Hub Where Claude Conducts ChatGPT, Grok, Gemini, Perplexity & Local LLMs), and `OmarAxis/Athar` (Cited Multi-Year Learner Trace & Root-Cause Struggle Map Built on Meska Brain with Strict Synthetic-Data Guardrails)** alongside Azure Container Apps and OneDrive Enterprise.

![2026-12-01 R44 R988 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r44-r988-dropdrawer-typestash-relais-athar.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When developers and QA engineers want to drag files, builds, or screenshots into a drawer docked at the edge of their desktop screen and pick them up immediately on Android or another PC via **P2P direct connections, cloud-drive relays, or browser download links***: Choose **`StackTao/DropDrawer`** (`35★` in 7 days, `5★/d`, `11 forks`, `MIT`, Dart/Flutter, 5-language UI).
2. **When design systems and frontend engineering teams want a self-hosted home for every font they own—deployed with **one Docker command** so every device can browse collections, test live typography, inspect glyph maps, and download fonts in any browser**: Choose **`jatinkrmalik/typestash`** (`36★` in 10 days, `4★/d`, `MIT`, JavaScript + Docker, E2E tested).
3. **When Windows users want a portable, single-folder AI hub where **Claude acts as conductor** over **ChatGPT (`Codex`), Grok (`Grok Build`), Gemini (`Antigravity CLI` / Nano Banana), Perplexity (cited web search), and local models**—connecting directly to existing paid subscriptions or OpenRouter/API keys in one window**: Choose **`Underspace1/relais`** (`39★` in 13 days, `3★/d`, JavaScript).
4. **When EdTech and L&D architects want to evaluate a multi-year **cited learning map** that traces where a learner is strong, where they struggle, and where an upstream struggle originated—while enforcing a strict **synthetic-data-only (`SECURITY.md`)** privacy boundary before school deployment**: Choose **`OmarAxis/Athar`** (`37★` in 13 days, `3★/d`, `5 forks`, `Apache-2.0`, Python, includes zero-install Windows bundle with embedded model).
5. **Closed-Form FinOps Verdict (10,000 monthly cross-device P2P file drops, self-hosted font/glyph checks, multi-AI conductor routings, and cited learning-trace evaluations = 100 batches)**:
   - **Path A (Commercial File-Transfer SaaS + Per-Seat Cloud Font Managers + Paid Multi-Model Desktop Wrappers + Commercial EdTech Analytics SaaS)**: `$5,020.00/mo` fixed base + `$40.80/mo × 100` usage = **`$9,100.00/mo`**;
   - **Path B (OneDrive Enterprise + Azure Container Apps + Azure AI Foundry Router + Microsoft Education Insights)**: `$2,240.00/mo` base + `$1,170.00/mo` usage = **`$3,410.00/mo`** (**62.53% savings** vs Path A with enterprise M365 governance and SLA);
   - **Path C (Self-Hosted Open-Source Stack: `DropDrawer` + `Typestash` + `Relais` + `Athar`)**: `$56.00/mo` single-Docker/workstation base + `$224.00/mo` subscription-reusing conductor & P2P zero-egress usage = **`$280.00/mo`** (saving **`$8,820.00/mo`** or **96.92%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: How does `Underspace1/relais` let Windows developers combine existing paid AI subscriptions in a single folder without paying twice for API tokens?
- **Plain-Spoken Breakdown**:
  - **Subscription Reuse + Role-Based Conductor Routing**: Most multi-model desktop apps ignore your existing flat-rate subscriptions and force you to buy pay-as-you-go API credits for every model. `Relais` runs portably in a single folder on Windows and connects directly to your official subscription CLIs (`Claude Code`, `Codex`, `Grok Build`, `Antigravity CLI`) *or* OpenRouter/API keys. Claude acts as the conductor: delegating images and retouching to Gemini (Nano Banana), source-backed web search to Perplexity, second opinions and code review to ChatGPT and Grok, and primary code authoring to Claude.

### Q2: How do `jatinkrmalik/typestash` and `StackTao/DropDrawer` eliminate everyday design-to-device friction?
- **One-Command Font Stash + Screen-Edge P2P Staging**:
  1. Instead of zipping `.ttf`/`.otf` files across chat channels, `Typestash` hosts your entire font library via one Docker command with live type testing, glyph maps, and one-click browser downloads across every workstation.
  2. When a build or visual asset is ready, dragging it to the screen edge in `DropDrawer` stages it for instant pickup on Android or another PC via P2P direct transfer, cloud-drive relay, or a browser link.

### Q3: Why is `OmarAxis/Athar`'s explicit "synthetic data only" stage gate an important pattern for enterprise and educational AI?
- **Privacy-by-Design Stage Gating**: `Athar` builds a multi-year cited learning trace map showing teachers not just *where* a learner struggles today, but *where* that struggle started in earlier concepts. By shipping a self-contained offline model bundle and explicitly prohibiting real student PII (`SECURITY.md`) until formal school/clinical validation is complete, it models responsible stage-gated AI engineering.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Screen-Edge P2P Drawer, Docker Font Hub, Windows Multi-AI Conductor & Cited Learning Map Selection"] --> B{"Primary Workflow Need?"}
    B -->|"1. Dragging Files to the Screen Edge & Picking Them Up Across Desktop/Mobile via P2P"| C{"Transfer Mode?"}
    C -->|"Screen-Edge Staging Drawer + P2P Direct / Cloud Relay / Web Link"| C1["StackTao/DropDrawer (MIT · Dart/Flutter · Win & Android)"]
    C -->|"Remote MCP Node 0-Token Binary File Expose"| C2["iamr0s/agent-mcp (manage_expose)"]

    B -->|"2. Self-Hosting a Searchable Font Gallery, Type Tester & Glyph Inspector in 1 Docker Command"| D{"Asset Scope?"}
    D -->|"Browser-Accessible Font Manager with Glyph Maps & Live Previews"| D1["jatinkrmalik/typestash (MIT · Docker + E2E Tested)"]
    D -->|"Cross-Drive Zero-Copy PSD/PSB/TIFF & Video Vault"| D2["xiyunyun/PrismVault"]

    B -->|"3. Orchestrating Claude, ChatGPT, Grok, Gemini, Perplexity & Local LLMs in 1 Windows Window"| E{"Account Backing?"}
    E -->|"Official Subscription CLIs (Claude/Codex/Grok/AGY) or OpenRouter Keys"| E1["Underspace1/relais (Portable Single-Folder Windows Hub)"]
    E -->|"Browser-Tab 5-Platform Web AI Router"| E2["wanghuayu666/Web-AI-Router"]

    B -->|"4. Tracing Multi-Year Learner Strengths & Root-Cause Struggles with Cited Evidence"| F{"Data Governance?"}
    F -->|"Cited Learning Trace Map + Embedded Offline Model + Synthetic-Data Guardrail"| F1["OmarAxis/Athar (Apache-2.0 · Python)"]
    F -->|"Local Active-Recall Feynman Whiteboard"| F2["Tasihi89/vibe-learning"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph ConductorHub["1. Portable Windows Multi-AI Conductor (Relais)"]
        REL["Underspace1/relais<br/>(Claude Conducts Gemini Images, Perplexity Search, Codex/Grok Review & Local AI)"]
    end

    subgraph AssetAndFont["2. Docker Font Hub & Screen-Edge P2P Staging"]
        TPS["jatinkrmalik/typestash (Docker)<br/>(Self-Hosted Font Gallery · Type Tester · Glyph Maps)"]
        DRP["StackTao/DropDrawer<br/>(Screen-Edge Drop Drawer · P2P Direct / Cloud Relay / Web Link)"]
    end

    subgraph TraceMap["3. Cited Root-Cause Learning Map (Athar)"]
        ATH["OmarAxis/Athar (Apache-2.0)<br/>(Multi-Year Cited Learner Trace · Synthetic-Data Privacy Gate)"]
    end

    REL -->|"Fetches Approved Fonts"| TPS
    REL -->|"Drops Built Packages to Edge Drawer"| DRP
    REL -->|"Evaluates Synthetic Curriculum Traces"| ATH
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Full-Stack & Design Systems Architect
    participant Rel as Underspace1/relais (Multi-AI Conductor)
    participant Font as jatinkrmalik/typestash (Docker Font Hub)
    participant Ath as OmarAxis/Athar (Cited Learning Map)
    participant Drop as StackTao/DropDrawer (P2P Edge Drawer)

    Dev->>Rel: Enters prompt in single-folder Windows Relais hub; Claude delegates search to Perplexity, visuals to Gemini & review to Codex/Grok
    Rel->>Font: Queries self-hosted Typestash Docker container to inspect glyph maps and pull approved brand fonts
    Rel->>Ath: Runs Athar on synthetic learner trajectories to generate a cited root-cause struggle map
    Dev->>Drop: Drags packaged Windows/Android build into the screen-edge DropDrawer for instant P2P pickup on mobile test device
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `StackTao/DropDrawer` | `jatinkrmalik/typestash` | `Underspace1/relais` | `OmarAxis/Athar` | Open-Source Peers (Chat-App File Transfers / Raw Shared Font Folders / API-Only Wrappers / Uncited Scores) | Managed Cloud / Commercial PaaS (Enterprise Cloud Drives + Commercial Font Clouds + Multi-Model SaaS) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Self-hostable screen-edge file drop drawer with P2P, cloud relay & web links | 1-Docker-command self-hosted font manager, type tester & glyph map viewer | Portable Windows multi-AI hub where Claude conducts 5+ providers | Cited multi-year learner trace map on synthetic data (`Meska Brain`) | Messaging-app self-chats, unindexed `.ttf` folders, or API-only chat wrappers | Commercial cloud storage, per-seat enterprise font clouds & EdTech SaaS |
| **Best-Fit Scenario** | Fast cross-device file staging and pickup between desktop and mobile | Centralizing team fonts with live browser previews and glyph inspection | Combining Claude Code, Codex, Grok Build, Antigravity CLI, and Perplexity on Windows | Prototyping cited root-cause learning analytics safely on synthetic data | Single-device workflows with system fonts only | Global brand agencies and regulated enterprise education platforms |
| **Key Differentiator** | **Screen-edge drawer UX + P2P direct + cloud relay + browser link** in 5 languages | **1 Docker command** + live type tester + glyph maps + E2E test suite | **Works with existing paid CLI subscriptions** or OpenRouter keys in 1 portable folder | **Cited root-cause struggle traces** + zero-install offline model zip + strict `SECURITY.md` | Chat apps compress images and cap file sizes; API-only wrappers waste existing CLI subscriptions | 99.9% SLA and commercial font licensing indemnification, at high per-seat cost |
| **Integration Effort** | Very Low (Windows installer + Android APK) | Very Low (Single Docker command) | Very Low (Portable Windows folder) | Very Low (`git clone` or zero-install Windows zip with embedded model) | Low–Medium | Low–Medium |
| **Ops Complexity** | Very Low (Direct P2P or existing cloud drive) | Very Low (Stateless Docker container) | Very Low (Local desktop execution) | Very Low (100% offline synthetic-data execution) | Medium | Low (Managed cloud) |
| **License** | `MIT` | `MIT` | Open-source repo | `Apache-2.0` | `MIT` / `Apache-2.0` | Commercial subscription |
| **Monthly TCO (10k workflows)** | Included in **`$280.00/mo`** stack | Included in **`$280.00/mo`** stack | Included in **`$280.00/mo`** stack | Included in **`$280.00/mo`** stack | `~$590.00–$1,280.00/mo` (including duplicate API token billing & manual file-transfer overhead) | **Path A: `$9,100.00/mo`** / **Path B (Azure): `$3,410.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 40-person full-stack engineering, design systems, and L&D technology organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning cross-device P2P artifact staging, self-hosted font/glyph inspections, multi-AI conductor routing, and synthetic-data learning trace evaluations.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Commercial File Relay SaaS + Per-Seat Cloud Font Managers + Paid Multi-Model Wrappers + EdTech SaaS | Path B: Azure Governed Stack (OneDrive Enterprise + Azure Container Apps + Azure AI Foundry Router + Education Insights) | Path C: Self-Hosted Open-Source Stack (`DropDrawer` + `Typestash` + `Relais` + `Athar`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,020.00 / mo`** (`$1,820` commercial cloud font seats + `$1,700` multi-model & file-transfer SaaS + `$1,500` EdTech analytics seats) | **`$2,240.00 / mo`** (OneDrive Enterprise + Container Apps + Foundry router pool) | **`$56.00 / mo`** (Single `Typestash` Docker container & local workstation amortization) |
| **Marginal Cost per 100 Workflows** | **`$40.80 / 100 runs`** (Duplicate pay-as-you-go API tokens on top of subscriptions + cloud file-relay egress) | **`$11.70 / 100 runs`** (Managed multi-model routing tokens + cloud storage bandwidth) | **`$2.24 / 100 runs`** (`Relais` reuses existing CLI subscriptions + `DropDrawer` free LAN P2P transfers) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,080.00 / mo`** (`100 × $40.80`) | **`$1,170.00 / mo`** (`100 × $11.70`) | **`$224.00 / mo`** (`100 × $2.24`) |
| **Total Monthly TCO** | **`$9,100.00 / mo`** (Baseline) | **`$3,410.00 / mo`** (Saves `$5,690.00/mo`, **-62.53%** vs Path A) | **`$280.00 / mo`** (Saves **`$8,820.00/mo`**, **-96.92%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[P2P-First Cross-Device Artifact Staging] Deploy `StackTao/DropDrawer` Across Dev & QA Devices**: Prefer direct P2P transfer for internal builds and screenshots, and enforce expiration controls on external browser links.
- [ ] **[Centralized Containerized Font Governance] Host Approved Fonts in `jatinkrmalik/typestash`**: Organize licensed and open-source fonts into collections and verify glyph coverage via the browser inspector before bundling into production apps.
- [ ] **[Reuse Official Subscription CLIs on Windows] Route Multi-AI Tasks Through `Underspace1/relais`**: Connect existing `Claude Code`, `Codex`, `Grok Build`, and `Antigravity CLI` accounts so specialized subtasks execute without duplicate API token billing.
- [ ] **[Enforce Synthetic-Data-Only Guardrails in `Athar`] Follow `OmarAxis/Athar`'s `SECURITY.md` Policy**: Restrict stage-2 cited learning trace evaluations strictly to synthetic datasets and never ingest real learner PII prior to formal compliance certification.
