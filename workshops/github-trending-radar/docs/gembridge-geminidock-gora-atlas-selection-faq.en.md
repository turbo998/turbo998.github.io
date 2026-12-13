# OAuth 2.1 Remote MCP Bridge (`mingzi206-gh/GemBridge`), Zero-Popup macOS Background Subagent (`hejingzhouai/geminidock`), 8-Branch Self-Hosted Multi-Agent Orchestrator (`coytx/gora`) & Interactive Codebase Box Map Plugin (`papapitufo/atlas`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Decision Guide (GitHub Trending AI Radar `2026-12-13` Night Round 5 / 🏆 **Cumulative Round `R1130` Milestone!**)
> **Covered Projects**: [`mingzi206-gh/GemBridge`](https://github.com/mingzi206-gh/GemBridge) (Track B Breakout **`79 ★/d`**, **`★ 554`**, `60 forks`, `MIT`, `stars_today: not_measured`, Python: 2-dependency (`starlette`, `uvicorn`) OAuth 2.1 Remote MCP server and Local MCP Hub launched via `uvx gembridge up`; bridges cloud web AI clients like Gemini Web and Claude Web directly to local repositories over HTTPS with automatic pre-mutation snapshots, diff rollback, and 45%–61% losslessly slimmed MCP schemas) · [`hejingzhouai/geminidock`](https://github.com/hejingzhouai/geminidock) (Track B Breakout **`651 ★/d`**, **`★ 651`**, `78 forks`, `MIT`, `stars_today: not_measured`, Python/Swift: zero-dependency CLI and MCP server using a native Swift `AXUIElement` helper and pre-warmed `conv_pool.json` to turn macOS `/Applications/Gemini.app` Task Mode into a pure-background, zero-popup, zero-focus-stealing subagent for Antigravity, Codex, Claude Code, and Cursor with 4 anti-crosstalk guardrails) · [`coytx/gora`](https://github.com/coytx/gora) (Track B Breakout **`62 ★/d`**, **`★ 495`**, `30 forks`, `AGPL-3.0`, `stars_today: not_measured`, TypeScript: self-hosted multi-agent orchestrator on your own Linux SSH server that splits a goal into up to **50 dependency-tracked tasks**, runs **8 parallel agents on isolated Git branches**, fails over across Claude/ChatGPT/Kimi/local models on quota limits, and sends interactive approval cards to mobile/Telegram with one-click Undo) · [`papapitufo/atlas`](https://github.com/papapitufo/atlas) (Track B Breakout **`121 ★/d`**, **`★ 725`**, `52 forks`, `MIT`, `stars_today: not_measured`, JavaScript: `/atlas` Claude Code plugin that combines semantic capability grouping with a deterministic static builder—extracting real imports, database tables, external services, and Git history—into an interactive drill-down nested box map of the codebase and its diffs)
> **Core Enterprise Scenarios**: Engineering teams combining multiple AI subscriptions (Claude, ChatGPT/Codex, Gemini, Kimi) across web, desktop, and CLI surfaces hit four operational bottlenecks: **(1) cloud web AI clients run inside isolated vendor VMs that cannot reach local repositories or local `stdio` MCP tools, forcing error-prone manual copy-pasting without rollback safety; (2) naive desktop UI automation steals window focus, pops menus, and overwrites the system clipboard; (3) hitting a single vendor's 5-hour rate limit stalls feature delivery while parallel agents clobber shared working trees; and (4) reviewing multi-agent PRs across dozens of flat file diffs hides architectural boundary violations and database table impacts**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer integration architecture, peer comparison matrix, and closed-form FinOps TCO analysis for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdicts)

1. **Need to bridge cloud web AI clients (Gemini Web, Claude Web) directly to local repositories and local `stdio` MCP servers over HTTPS with OAuth 2.1 security and 1-click snapshot rollback** ➔ Choose **[`mingzi206-gh/GemBridge`](https://github.com/mingzi206-gh/GemBridge) (`79 ★/d`, `★ 554`, `MIT`)**.
   - **Plain-English Mechanism**: Run `uvx gembridge up` (only 2 Python dependencies: `starlette` and `uvicorn`). `GemBridge` exposes a Streamable HTTP `/mcp` endpoint protected by OAuth 2.1 (`PKCE S256` + 2-minute one-time pairing codes), slims MCP tool schemas by 45%–61% to save context quota, and takes automatic pre-mutation snapshots for instant diff rollback.
2. **Need to turn macOS `/Applications/Gemini.app` Task Mode into a silent, zero-popup MCP subagent that offloads unit tests and single-file fixes from your primary coding agent** ➔ Choose **[`hejingzhouai/geminidock`](https://github.com/hejingzhouai/geminidock) (`651 ★/d`, `★ 651`, `MIT`)**.
   - **Plain-English Mechanism**: Using a native Swift `AXUIElement` helper and a pre-allocated conversation pool (`conv_pool.json`), `geminidock` dispatches tasks to the official macOS Gemini app completely in the background—never raising windows, touching the mouse, or altering the clipboard—while enforcing 4 anti-crosstalk locks (`dispatch.lock` PID lease, busy-state checks, canonical path disambiguation, and `.gemini-task/<id>/result.md` isolation).
3. **Need a self-hosted orchestrator on your own Linux server that splits a feature request into 50 DAG tasks across 8 parallel Git branches with automatic multi-vendor quota failover** ➔ Choose **[`coytx/gora`](https://github.com/coytx/gora) (`62 ★/d`, `★ 495`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: `gora` decomposes high-level goals into up to 50 dependency-ordered tasks running 8 agents concurrently on separate Git branches. When Claude hits a rate limit, `gora` seamlessly continues the task on ChatGPT, Kimi, or a local model, routing blocking questions to your phone or Telegram with one-click Undo.
4. **Need an interactive, drill-down nested box map (`/atlas`) enriched with real imports, database tables, and Git diff overlays to review multi-agent changes** ➔ Choose **[`papapitufo/atlas`](https://github.com/papapitufo/atlas) (`121 ★/d`, `★ 725`, `MIT`)**.
   - **Plain-English Mechanism**: Run `/atlas` in Claude Code. Claude groups the repository by functional capability while a deterministic builder injects ground-truth imports, DB tables, external APIs, and Git history into a single interactive HTML page where architects double-click boxes to inspect changes from system level down to individual files.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How should an enterprise choose between this 4-repo open-source stack (Path C), Cloud Managed PaaS (GitHub Codespaces + Managed MCP Gateways + Cloud PR Visualization, Path B), and Unbridged Web Copy-Paste + Quota Stalls + Flat Diff Review (Path A)?

- **4-Layer Remote MCP Bridging, Silent Background Subagent Offload, 8-Branch Failover Orchestration & Interactive Architecture Map Reference Stack (Path C)**:
  1. **OAuth 2.1 Cloud-to-Local MCP & Snapshot Bridge Layer ➔ `mingzi206-gh/GemBridge`**: Connects cloud web AI interfaces to local repositories and `stdio` MCP tools with 2-minute pairing codes, 45%–61% schema compression, and automatic rollback checkpoints.
  2. **Zero-Popup macOS Subagent Offload Layer ➔ `hejingzhouai/geminidock`**: Routes routine single-file fixes, unit test generation, and doc updates to background `Gemini.app` task slots via `AXUIElement`, preserving primary Claude Code / Codex high-effort quota.
  3. **Self-Hosted 8-Branch DAG & Quota-Failover Server Layer ➔ `coytx/gora`**: Executes up to 50 dependency-tracked tasks across 8 isolated Git branches on a self-hosted Linux server, failing over automatically across model subscriptions.
  4. **Fact-Grounded Interactive Architecture Review Layer ➔ `papapitufo/atlas`**: Generates a drill-down nested box diagram (`/atlas`) combining semantic grouping with verified imports, DB tables, and diff highlights before merge.
- **When to prefer Cloud Managed PaaS (Path B)?**
  - When all developers work exclusively inside cloud-hosted GitHub Codespaces backed by a single unlimited enterprise API agreement, choose **GitHub Codespaces + Managed MCP Gateways** (`$2,500.00/mo` for a 45-person team).
- **When to choose this open-source 4-repo stack (Path C)?**
  - When the engineering team wants to **bridge cloud web AI clients safely to local repos with instant rollback, offload routine tasks silently in the background, orchestrate 8-branch parallel tasks with automatic vendor failover, and review changes via interactive architecture maps**, Path C cuts monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (saving **`$9,500.00/mo`** or **`96.94%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Start `GemBridge` and `geminidock` on developer workstations**:
   - Launch `uvx gembridge up` to expose scoped local repositories and `stdio` MCP servers over OAuth 2.1 with automatic pre-mutation snapshots; register `geminidock` as an MCP subagent in Claude Code / Codex / Cursor to handle unit tests, type annotations, and localized bug fixes in the background.
2. **Step 2: Deploy `gora` on an internal Linux SSH server for parallel multi-branch execution**:
   - Configure `gora` with the team's ordered model providers (Claude, ChatGPT, Kimi, local models) so multi-step features run 8 branches in parallel with mobile/Telegram human-in-the-loop cards.
3. **Step 3: Run `/atlas` prior to PR merge**:
   - Generate the interactive `/atlas` architecture box map on completed branches so reviewers can verify module boundaries, database table changes, and external service calls before merging.

### Q3: What are the key security and compliance guardrails?

- **Architect Guardrails**:
  1. **Respect `hejingzhouai/geminidock` task boundaries and subscription terms**: As documented by the author, treat subscription quotas as normal personal usage limits (**never use multi-account rotation to abuse rate limits**), and keep complex multi-file refactorings, high-reasoning debugging, and host auth commands (`git push`/`ssh`) on your primary coding harness rather than `Gemini.app` Task Mode.
  2. **Scope `mingzi206-gh/GemBridge` workspaces and keep pre-mutation snapshots enabled**: Only pair trusted workspaces via the loopback console (`127.0.0.1`), enforce 2-minute one-time OAuth 2.1 pairing codes, and keep automatic snapshot checkpoints enabled for instant rollback.
  3. **Isolate `coytx/gora` (`AGPL-3.0`) on private SSH hosts and verify release checksums**: Because `gora` is `AGPL-3.0` and ships unsigned desktop builds in `0.0.x`, verify `SHA256SUMS` before installation and run its server strictly inside your private network or Tailscale mesh.

---

## 3. 🧭 Visual Architecture & Selection Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 5 (R1130 Milestone) GemBridge + geminidock + gora + atlas Architecture](../../../assets/github-ai-radar-2026-12-13-r5-r1130-gembridge-geminidock-gora-atlas.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Remote MCP Bridge, Silent Background Subagent, 8-Branch Orchestrator & Codebase Map"] --> B{"What is your primary multi-agent engineering bottleneck?"}
    B -- "100% cloud-hosted GitHub Codespaces with single-vendor enterprise API billing" --> C["Choose Cloud Managed PaaS<br/>(GitHub Codespaces + Managed MCP + Cloud PR View)"]
    B -- "Cloud web AI clients (Gemini/Claude Web) cannot safely edit local repos or use local MCPs" --> D["Choose mingzi206-gh/GemBridge<br/>(MIT · 79★/d · ★554 · OAuth 2.1 /mcp Bridge + Snapshot Rollback)"]
    B -- "Want macOS Gemini.app to offload unit tests/docs in background without stealing window focus" --> E["Choose hejingzhouai/geminidock<br/>(MIT · 651★/d · ★651 · Native Swift AXUIElement Zero-Popup Subagent)"]
    B -- "Single-vendor rate limits stall work; need 50-task DAG across 8 Git branches with failover" --> F["Choose coytx/gora<br/>(AGPL-3.0 · 62★/d · ★495 · Self-Hosted 8-Branch Multi-Engine Orchestrator)"]
    B -- "Hard to review architectural boundaries & DB table impacts across large multi-agent diffs" --> G["Choose papapitufo/atlas<br/>(MIT · 121★/d · ★725 · Interactive Drill-Down Codebase Box Map /atlas)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph RemoteMCP["1. OAuth 2.1 Cloud-to-Local MCP Bridge"]
        GEMB["mingzi206-gh/GemBridge (MIT · ★554)<br/>uvx gembridge up · Streamable HTTP /mcp · Snapshot Rollback"]
    end

    subgraph SubAgent["2. Zero-Popup Background Subagent Layer"]
        GEMB --> GDOCK["hejingzhouai/geminidock (MIT · ★651)<br/>Swift AXUIElement · 4-Lock conv_pool · Zero Focus Steal"]
    end

    subgraph Orchestrator["3. Self-Hosted 8-Branch Failover Layer"]
        GDOCK --> GORA["coytx/gora (AGPL-3.0 · ★495)<br/>50-Task DAG · 8 Parallel Git Branches · Claude/GPT/Kimi Failover"]
    end

    subgraph ArchMap["4. Fact-Grounded Codebase Box Map Layer"]
        GORA --> ATLAS["papapitufo/atlas (MIT · ★725)<br/>/atlas Drill-Down Box Map · Real Imports, DB Tables & Diffs"]
    end
```

### 3.3 End-to-End Remote MCP Snapshot Bridging, Silent Subagent Offload, 8-Branch Failover & Architecture Map Review Sequence

```mermaid
sequenceDiagram
    participant Dev as Architect / Developer (Desktop & Mobile)
    participant Bridge as mingzi206-gh/GemBridge (OAuth 2.1 MCP Bridge)
    participant Dock as hejingzhouai/geminidock (Zero-Popup Subagent)
    participant Gora as coytx/gora (8-Branch Server Orchestrator)
    participant Atlas as papapitufo/atlas (Interactive Codebase Map)

    Dev->>Bridge: 1. Run uvx gembridge up and pair cloud Web AI via 2-min one-time OAuth 2.1 code
    Bridge-->>Dev: 2. Expose 45%-61% slimmed MCP schemas with automatic pre-mutation snapshot rollback
    Dev->>Dock: 3. Delegate unit-test and single-file tasks from primary agent to geminidock MCP
    Dock-->>Dev: 4. Lease background conv_pool slot via AXUIElement (0 popups) & write .gemini-task/<id>/result.md
    Dev->>Gora: 5. Submit multi-module goal; Gora splits into DAG tasks across 8 Git branches with quota failover
    Gora->>Atlas: 6. Run /atlas to combine semantic groups with real imports/DB tables into interactive review map
```

---

## 4. 📊 Peer Open-Source vs. Commercial Cloud Service Selection Matrix

| Dimension | `mingzi206-gh/GemBridge` (`★ 554`) | `hejingzhouai/geminidock` (`★ 651`) | `coytx/gora` (`★ 495`) | `papapitufo/atlas` (`★ 725`) | Cloud Managed PaaS (`GitHub Codespaces + Managed MCP`) | Unbridged Web Copy-Paste + Quota Stalls + Flat Diffs (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Architectural Role** | OAuth 2.1 Remote MCP (`/mcp`) & Local MCP Hub with snapshot rollback | Zero-popup macOS background subagent via native Swift `AXUIElement` | Self-hosted 50-task DAG, 8-branch parallel & quota-failover orchestrator | Interactive drill-down codebase & diff box map plugin (`/atlas`) | Cloud-hosted dev containers, managed gateways & PR viewers | Manual copy-paste between web AI & local IDE, rate-limit stalls & flat diffs |
| **Key Quantitative Metric** | **`79 ★/d`; 2 Python deps + `45%–61%` slimmed schemas + 1-click rollback** | **`651 ★/d`; 0 third-party deps + 4 anti-crosstalk locks + 0 focus steal** | **`62 ★/d`; up to 50 DAG tasks + 8 parallel branches + phone HITL cards** | **`121 ★/d`; semantic grouping + deterministic import/DB/Git builder** | 99.9% SLA, cloud container elasticity, centralized IAM | Frequent copy-paste corruption, 5-hour quota stalls & missed DB diff risks |
| **Best-Fit Scenario** | Connecting Gemini Web / Claude Web safely to local repos & `stdio` MCPs | Offloading unit tests, docs & localized fixes from primary coding CLIs | Running parallel multi-branch agent teams on a private Linux SSH server | Onboarding onto large repos and auditing multi-agent architectural changes | Cloud-only engineering teams on a single enterprise agreement | Unintegrated teams manually juggling multiple browser tabs and local IDEs |
| **License** | `MIT` | `MIT` | `AGPL-3.0` | `MIT` | Commercial Cloud PaaS (per core-hour / seat) | Mixed proprietary subscriptions & manual workflows |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` self-hosted SSH/tunnel + `2.40h` ops) | Same (`MIT` zero-cost local background subagent offload) | Same (single Linux SSH server orchestrating 8 parallel branches) | Same (`MIT` local HTML architecture map generator) | **`$2,500.00/mo`** (`$1,720.00` cloud + `7.8h` ops) | **`$9,800.00/mo`** (`$5,500.00` devboxes/overages + `43.0h` rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Evidence (`measured`)**: All four primary repositories in this round are verified in today's sealed GitHub Search API snapshot [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json) (LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`), with `stars_today` strictly recorded as **`not_measured`**: `mingzi206-gh/GemBridge` (`★ 554`, `60 forks`, `79 ★/d`, `MIT`), `hejingzhouai/geminidock` (`★ 651`, `78 forks`, `651 ★/d`, `MIT`), `coytx/gora` (`★ 495`, `30 forks`, `62 ★/d`, `AGPL-3.0`), and `papapitufo/atlas` (`★ 725`, `52 forks`, `121 ★/d`, `MIT`).
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `mingzi206-gh/GemBridge`'s 45%–61% schema reduction and `coytx/gora`'s 50-task / 8-branch parallel orchestration specifications are cited from their official READMEs.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: The closed-form monthly TCO comparison below models a **45-person hybrid AI software engineering team** (`$100.00/h` loaded engineering rate) and is deterministically verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Cloud Devbox & Unpooled API Overage Spend | Monthly Web Copy-Paste, Broken-Diff Rollback & Architecture Review Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Unbridged Web Copy-Paste + Quota Stalls + Flat Diff Review** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`GitHub Codespaces + Managed MCP`)** | `$1,720.00` | `7.8h` | `$780.00` | **`$2,500.00`** | `$30,000.00` | `-$7,300.00/mo` (`-74.49%`) |
| **Path C: Open-Source Stack (`GemBridge` + `geminidock` + `gora` + `atlas`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[OAuth 2.1 Remote MCP & Snapshot Rollback]**: Is `mingzi206-gh/GemBridge` configured with 2-minute one-time OAuth 2.1 pairing codes, scoped project directory whitelists, and automatic pre-mutation snapshot checkpoints?
- [ ] **[Background Subagent Task Partitioning]**: Are routine unit-test, documentation, and single-file tasks routed to `hejingzhouai/geminidock` while keeping multi-file architecture refactors and privileged shell commands on your primary high-effort coding agent?
- [ ] **[Self-Hosted Multi-Branch Isolation]**: Is `coytx/gora` (`AGPL-3.0`) deployed on an internal Linux SSH host with verified release `SHA256SUMS`, 8-branch Git isolation, and mobile/Telegram approval gates?
- [ ] **[Interactive Architecture Diff Gate]**: Do multi-branch PRs include a `/atlas` (`papapitufo/atlas`) drill-down box map verifying real import graphs and database table touchpoints?
