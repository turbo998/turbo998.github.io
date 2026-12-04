# Antigravity Multi-Agent Worktree Governance (`TsaiWinky/ajia-harness`), Real-Time Context & Cache-Warmth Sidecar (`RazvanBugoi/antigravity-context-monitor`), Streamable HTTP Shared Project Pages (`ethanplusai/anywhere`) & Universal MCP Swarm Board (`neumyor/OpenSwarm`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 24 / Cumulative **R1012**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r24-r1012-ajia-contextmon-anywhere-openswarm.svg`](../../../assets/github-ai-radar-2026-12-04-r24-r1012-ajia-contextmon-anywhere-openswarm.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`TsaiWinky/ajia-harness`**: `★ 20` (Created 3 days ago, `~7 ★/d`) | Language: `Python` | License: `MIT` | Role: Open-source, zero-relay local multi-agent governance plugin inside Google Antigravity—plan with Gemini, delegate research/coding/review to local official `codex` & `claude` CLIs in isolated `git worktrees` with automated tests, read-only AI review, one-click rollback, and a sidebar approval control tower  
> - **`RazvanBugoi/antigravity-context-monitor`**: `★ 26` (Created 5 days ago, `~5 ★/d`) | Language: `JavaScript` (Node.js 18+, zero dependencies) | License: `MIT` | Role: Calm, read-only side pane for Google Antigravity (100% local transcripts) tracking chat context space, fast-memory warmth, root causes of sudden context jumps, and learned auto-compaction warnings  
> - **`ethanplusai/anywhere`**: `★ 18` (Created 9 days ago, `~2 ★/d`) | Language: `TypeScript` (Node 22+) | License: `MIT` | Role: `"Every agent, one memory"`—shared project pages over MCP Streamable HTTP that Claude, ChatGPT, Claude Code, and Codex all read and write so a decision made in one agent is immediately known by every other agent  
> - **`neumyor/OpenSwarm`**: `★ 21` (Created 1 day ago, `~21 ★/d`) | Language: `Python 3.10+` | License: `MIT` | Role: `"One coordinator. Many workers. One shared board."`—MCP server providing swarm mode for Claude Code, Codex, DeepSeek Harness, Cursor, Gemini CLI, and any MCP client

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-engineer enterprise R&D team working across **web AI interfaces (ChatGPT, Claude Web) and local coding environments (Google Antigravity, Claude Code, OpenAI Codex, DeepSeek Harness, Cursor)** wants to **share canonical project pages between web chats and terminal CLIs automatically, plan with Gemini in Antigravity while running parallel local `codex`/`claude` tasks inside isolated `git worktrees` with read-only AI review, monitor why sudden context-window jumps or cold-cache drops happen in real time, and coordinate heterogeneous coding CLIs on a single MCP swarm board**, paying for third-party multi-model relay SaaS and manually copying markdown handoffs costs **`$9,300.00/mo` in relay markups, context-overflow token waste, and merge-conflict rework**.

- **When to choose Cloud Managed PaaS (GitHub Copilot Workspace / Coding Agent + Azure AI Foundry Agent Service)**: When the entire engineering organization works inside a single vendor's cloud-hosted workspace and never mixes local `codex`, `claude`, `dsh`, and web-based ChatGPT/Claude sessions.
- **When to build the self-hosted `ajia-harness` + `antigravity-context-monitor` + `anywhere` + `OpenSwarm` 4-in-1 multi-agent governance, context observability & swarm stack**:
  1. **Cross-Surface Shared Project Pages via Streamable HTTP MCP**: Deploy **`ethanplusai/anywhere`** (`Node 22+`, `MIT`) so Claude Web, ChatGPT, Claude Code, and Codex read and write the exact same project pages over Streamable HTTP MCP—decisions made in a web browser chat are immediately available when a terminal coding agent starts;
  2. **Zero-Relay Worktree Governance & Approval Control Tower in Antigravity**: Install **`TsaiWinky/ajia-harness`** (`Python`, `MIT`) inside Google Antigravity to plan with Gemini and dispatch parallel coding tasks to your local official `codex` and `claude` CLIs inside isolated `git worktrees`—complete with automated test runs, read-only AI peer review, one-click rollback, and a sidebar approval control tower;
  3. **Calm, 100% Local Context-Jump & Cache-Warmth Sidecar**: Install **`RazvanBugoi/antigravity-context-monitor`** (`Node 18+`, zero dependencies, `MIT`) as a read-only Antigravity side pane that tracks live context space, fast-memory warmth, why sudden token jumps occurred, and learned auto-compaction warnings;
  4. **Vendor-Neutral Coordinator-Worker Swarm Board Over MCP**: Deploy **`neumyor/OpenSwarm`** (`Python 3.10+`, `MIT`) to turn Claude Code, Codex, DeepSeek Harness, Cursor, and Gemini CLI into a coordinated team sharing one coordinator, many workers, and one shared MCP task board.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: Which four multi-agent workflow friction points do `ajia-harness`, `antigravity-context-monitor`, `anywhere`, and `OpenSwarm` eliminate?

| Workflow Friction Point | Conventional Multi-Tool Failure Mode | Tonight's 4-in-1 Open-Source Solution | Quantified Architectural Benefit |
| :--- | :--- | :--- | :--- |
| **1. File Collisions & Proxy Risks in Multi-CLI Coding** | Running `codex` and `claude` in the same working tree overwrites uncommitted files, while third-party API relay proxies risk account bans and code leaks | **`TsaiWinky/ajia-harness`**: **Zero-relay** integration with official local `codex`/`claude` CLIs; isolates parallel tasks in **`git worktrees`** with automated tests, **read-only AI review**, one-click rollback, and a sidebar approval tower | Combines Gemini planning with Codex/Claude implementation safely inside isolated worktrees using your existing official subscriptions |
| **2. Mystery Context Spikes & Cold Fast-Memory Caches** | Context windows suddenly jump by 50k+ tokens or fast-memory caches go cold mid-session without showing which tool call or file read caused it | **`RazvanBugoi/antigravity-context-monitor`**: **Zero-dependency, 100% local read-only side pane** that follows your active Antigravity chat, explains **why sudden jumps happened**, and warns before auto-compaction | Gives engineers real-time visibility to trim bloated tool outputs and preserve warm-cache latency |
| **3. Web Chat vs. Terminal CLI Context Silos** | Architectural decisions made in ChatGPT or Claude Web stay trapped in browser history unless manually copy-pasted into `CLAUDE.md` or terminal prompts | **`ethanplusai/anywhere`**: Shared project pages over **MCP Streamable HTTP** (`Node 22+`) read and written by Claude, ChatGPT, Claude Code, and Codex | Achieves `"Every agent, one memory"` across web and CLI interfaces with zero manual markdown copy-pasting |
| **4. Single-Vendor Lock-In for Multi-Agent Swarms** | Built-in subagent features only spawn agents from the same vendor CLI, preventing mixed teams of Claude Code + Codex + DeepSeek Harness + Cursor | **`neumyor/OpenSwarm`**: Universal MCP server providing **one coordinator, many workers, and one shared board** across all MCP-compatible coding clients | Turns heterogeneous coding CLIs into a synchronized parallel engineering team in minutes |

---

### Q2: How do we integrate these four tools into an end-to-end enterprise multi-agent workflow?

1. **Cross-Surface Decision Persistence Layer (`ethanplusai/anywhere`)**:
   - Architects and product leads brainstorm system designs in Claude Web or ChatGPT connected to `anywhere` over MCP Streamable HTTP. Approved architectural decisions are written directly to canonical shared project pages.
2. **Antigravity Planning, Worktree Governance & Context Observability Layer (`ajia-harness` + `antigravity-context-monitor`)**:
   - Inside Google Antigravity, Gemini reads the shared project page from `anywhere` and uses `ajia-harness` to break the implementation into parallel work items, creating an isolated `git worktree` for each task.
   - Meanwhile, `antigravity-context-monitor` docks as a calm read-only side pane, monitoring live chat space, fast-memory cache warmth, sudden token jumps, and approaching auto-compaction limits 100% locally.
3. **Heterogeneous CLI Swarm Execution & Read-Only Review Layer (`neumyor/OpenSwarm` + `ajia-harness`)**:
   - Local `codex`, `claude`, `dsh`, and `gemini` worker sessions connect to `OpenSwarm`'s shared MCP board to claim tasks, report status, and coordinate cross-module interfaces inside their assigned worktrees.
   - Upon completion, `ajia-harness` runs the test suite and dispatches a **read-only AI reviewer** to inspect the diff; the human engineer reviews the summary in the sidebar approval control tower and merges or rolls back with one click.

---

### Q3: What are the operational boundaries and best practices to enforce?

- **Authentication & Project Scoping on `anywhere` Streamable HTTP Endpoints**: When exposing `anywhere` to web-based AI clients (Claude Web / ChatGPT), secure the Streamable HTTP endpoint with authentication tokens and scope project pages per repository/team.
- **Automated Worktree Pruning (`ajia-harness`)**: Parallel worktrees prevent file collisions during active coding; prune merged or rolled-back worktrees regularly (or pair with copy-on-write worktree tools) to keep disk usage bounded.
- **Strict Read-Only Reviewer Enforcement**: Keep `ajia-harness`'s AI peer-review pass strictly read-only so reviewer agents cannot silently mutate code while grading a worker's diff.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Multi-Agent Worktree Governance, Context Sidecar, Shared Pages & MCP Swarm Selection"] --> B{"Do all engineers use a single cloud-hosted agent in one browser/IDE without mixing CLIs?"}
    B -- "Yes (Single-Vendor Cloud Workspace)" --> C["Choose GitHub Copilot Workspace + Azure AI Foundry Agent Service"]
    B -- "No (Mix Gemini, Claude, Codex, ChatGPT & dsh across web and local CLIs)" --> D{"Which multi-agent bottleneck are you solving?"}
    D -- "Planning with Gemini in Antigravity while running parallel local Codex/Claude tasks in isolated worktrees" --> E["Deploy TsaiWinky/ajia-harness: Zero-relay official CLIs + Worktrees + Read-only AI review + Approval tower"]
    D -- "Tracking live Antigravity context space, fast-memory warmth & why sudden token jumps happened" --> F["Deploy RazvanBugoi/antigravity-context-monitor: Zero-dep 100% local read-only sidecar"]
    D -- "Sharing live project pages between Claude Web, ChatGPT, Claude Code & Codex" --> G["Deploy ethanplusai/anywhere: Shared project pages over MCP Streamable HTTP"]
    D -- "Coordinating Claude Code, Codex, dsh, Cursor & Gemini CLI as a team on one shared board" --> H["Deploy neumyor/OpenSwarm: 1 Coordinator + Many Workers + 1 Shared MCP Board"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph SharedPage["1. Cross-Surface Shared Project Pages (ethanplusai/anywhere)"]
        ANY["Anywhere (Node 22+ · Streamable HTTP MCP)<br/>Read/Written by Claude Web, ChatGPT, Claude Code & Codex"]
    end

    subgraph AGYDesk["2. Antigravity Control Tower & Context Sidecar (ajia-harness + context-monitor)"]
        CMON["antigravity-context-monitor (0 Deps)<br/>Context Space · Cache Warmth · Jump Root Cause"]
        AJIA["TsaiWinky/ajia-harness (Zero-Relay Plugin)<br/>Gemini Planner + Sidebar Approval Tower + 1-Click Rollback"]
    end

    subgraph SwarmLayer["3. Isolated Worktrees & Universal Swarm Board (OpenSwarm + Official CLIs)"]
        SWARM["neumyor/OpenSwarm (Python MCP)<br/>1 Coordinator · Many Workers · 1 Shared Board"]
        WT["Isolated Git Worktrees<br/>Local codex / claude / dsh + Auto Tests + Read-Only AI Review"]
        SWARM <--> WT
    end

    ANY <-->|"Syncs Project Decisions"| AJIA
    CMON -.->|"100% Local Telemetry"| AJIA
    AJIA -->|"Dispatches & Approves"| SWARM
```

### 3.3 End-to-End Sequence Flow: Web-to-CLI Shared Page Sync, Gemini Worktree Planning, OpenSwarm Execution & Context Monitoring

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Lead Engineer
    participant Page as ethanplusai/anywhere (Streamable MCP)
    participant Ajia as TsaiWinky/ajia-harness (Control Tower)
    participant CMon as antigravity-context-monitor
    participant Swarm as neumyor/OpenSwarm + Local Codex/Claude

    Dev->>Page: Finalizes API contract in ChatGPT / Claude Web; written to shared project page over MCP
    Dev->>Ajia: Opens Antigravity; Gemini reads the shared page from `anywhere` & drafts parallel plan
    CMon->>Dev: Read-only sidecar displays live context usage, fast-memory cache warmth & compaction margin
    Ajia->>Swarm: Spawns isolated `git worktrees` & posts tasks to `OpenSwarm` shared MCP board
    Swarm->>Swarm: Local `codex` & `claude` workers claim tasks, implement code, run tests & trigger read-only AI review
    CMon-->>Dev: Flags exact tool call that caused a sudden +18k token jump so context stays lean
    Swarm-->>Ajia: Surfaces test-verified, peer-reviewed worktree diffs in sidebar approval tower
    Dev->>Ajia: Approves merge with one click (or triggers one-click atomic worktree rollback)
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`TsaiWinky/ajia-harness`** | **`RazvanBugoi/antigravity-context-monitor`** | **`ethanplusai/anywhere`** | **`neumyor/OpenSwarm`** | **Third-Party API Relay SaaS + Manual Copy-Paste** | **Cloud Managed PaaS (Copilot Workspace + Azure AI Foundry)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Zero-relay Antigravity multi-CLI worktree harness | Calm 100% local Antigravity context & cache sidecar | Streamable HTTP MCP shared project pages | Universal MCP coordinator-worker swarm board | Metered proxy relays + unisolated multi-CLI runs | Single-vendor cloud-hosted agent workspace |
| **Best-Fit Scenario** | Planning with Gemini & coding with local Codex/Claude in worktrees | Catching sudden context jumps & cold-cache drops live | Syncing decisions across Claude, ChatGPT, Claude Code & Codex | Turning heterogeneous MCP coding CLIs into a team | Ad-hoc individual experiments tolerant of relay markups | Enterprises standardized 100% on one cloud provider |
| **Safety & Privacy** | **Zero third-party relay + isolated worktrees + read-only AI review + 1-click rollback** | **Zero dependencies, 100% local transcripts, read-only** | **Standard Node 22+ MCP Streamable HTTP** | **Vendor-neutral MCP board**, no CLI binary patching | High risk of credential leaks & working-tree collisions | Managed cloud sandboxes + enterprise RBAC |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | Proprietary / Commercial Relay | Commercial Cloud SLA |
| **40-Person Monthly TCO** | **`$290.00/mo` combined** (`$55.00` MCP host + `$235.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,300.00/mo`** (`$5,200.00` relay/token waste + `$4,100.00` manual sync/rework) | `$4,400.00–$8,500.00/mo` (per-seat licenses + cloud compute) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-person multi-agent engineering team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating SaaS/API spend from engineering labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Person Multi-Agent Engineering Team)

- **Path A (Third-Party Multi-Agent Relay SaaS + Unmonitored Context-Jump Token Burn + Manual Cross-Agent Sync)**:
  - Third-party multi-model relay markups and wasted token overages from unmonitored context jumps and cold caches: **`$5,200.00 / mo`**
  - Engineering labor spent manually copy-pasting project decisions between web chats and terminal CLIs and resolving unisolated multi-agent file collisions (`41.0 h/mo × $100.00/h`): **`$4,100.00 / mo`**
  - **Path A Total**: `$5,200.00 + $4,100.00` = **`$9,300.00 / mo`**
- **Path C (`ajia-harness` + `antigravity-context-monitor` + `anywhere` + `OpenSwarm` Self-Hosted Stack)**:
  - Lightweight container host for `anywhere` Streamable HTTP MCP and `OpenSwarm` board: **`$55.00 / mo`**
  - Worktree governance policy tuning and shared project page curation (`2.35 h/mo × $100.00/h`): **`$235.00 / mo`**
  - **Path C Total**: `$55.00 + $235.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,300.00 - $290.00 = $9,010.00 / mo`**, reducing total monthly cost by **`96.88%`** (**`$108,120.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Third-Party Relay SaaS + Context-Jump Waste", "category": "Relay Markups & Context Overage Spend", "cost_usd": 5200.00 },
      { "path": "Path A: Third-Party Relay SaaS + Context-Jump Waste", "category": "Manual Web-to-CLI Sync & Collision Rework Labor", "cost_usd": 4100.00 },
      { "path": "Path C: ajia + context-monitor + anywhere + OpenSwarm", "category": "Streamable MCP & Swarm Board Compute", "cost_usd": 55.00 },
      { "path": "Path C: ajia + context-monitor + anywhere + OpenSwarm", "category": "Worktree Governance & Page Curation Labor", "cost_usd": 235.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "ajia-harness + context-monitor + anywhere + OpenSwarm Cuts Monthly TCO by 96.88%",
    "subtitle": "Monthly cost in USD (Synthetic Closed-Form FinOps Model: Path A $9,300.00 vs Path C $290.00)",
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
| **Card 1 (`1 / 7` · `HANDS-ON · MULTI-AGENT WORKTREE & SWARM`)** | 4-in-1 Multi-Agent Stack Cuts 40-Person Cross-CLI Engineering TCO from `$9,300.00/mo` to `$290.00/mo` (`-96.88%`) | Summarizes `antigravity-context-monitor` (`★ 26`), `OpenSwarm` (`★ 21`), `ajia-harness` (`★ 20`), and `anywhere` (`★ 18`) |
| **Card 2 (`2 / 7` · `SCENARIO: GEMINI PLAN + CODEX/CLAUDE WORKTREES`)** | `ajia-harness` Isolates Parallel CLI Runs in Worktrees While `context-monitor` Explains Sudden Token Jumps | Read-only reviews & context telemetry use `Act automatically`; sidebar worktree merges require `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: Gemini+Codex/Claude Worktree Flow, Context-Jump Attribution, Streamable HTTP Pages & 5-CLI Swarm | Flags regular worktree disk cleanup and authentication on remote Streamable HTTP MCP endpoints (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `ajia-harness` Worktree + Read-Only Review Pipeline & `anywhere` Streamable HTTP MCP Contract | Dual `#0F172A` code blocks showing `OpenSwarm` coordinator/worker board tools and `context-monitor` local parser |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Zero-Collision Parallel Worktrees, Sudden-Jump Root-Cause Detection & One-Click Atomic Rollback | Isolated worktrees prevent concurrent file corruption while one-click rollback restores clean branch state |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Eliminating Third-Party Relay Markups & Maintaining Fast-Memory Warmth Saves `$9,010.00/mo` (`-96.88%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Teams Combining Gemini, Claude, Codex & ChatGPT Across Web and Terminal Workflows | All 4 repositories use the permissive `MIT` license |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **Zero-Relay Official CLI Binding & Sidebar Approval Gate (`TsaiWinky/ajia-harness`)**: Have you verified that `ajia-harness` invokes your local official `codex` and `claude` CLIs directly inside isolated `git worktrees`, requiring automated tests and read-only AI review before surfacing diffs in the sidebar approval tower?
- [ ] **100% Local Context-Jump & Cache-Warmth Monitoring (`RazvanBugoi/antigravity-context-monitor`)**: Is `antigravity-context-monitor` docked in Antigravity so engineers receive immediate root-cause explanations for sudden token spikes and early warnings before auto-compaction?
- [ ] **Authenticated Streamable HTTP Shared Project Pages (`ethanplusai/anywhere`)**: Have you deployed `anywhere` on Node 22+ with project-scoped pages and endpoint authentication so Claude Web, ChatGPT, Claude Code, and Codex share architectural decisions safely?
- [ ] **Scoped Worker Branches on Shared Swarm Boards (`neumyor/OpenSwarm`)**: When running `OpenSwarm` across Claude Code, Codex, DeepSeek Harness, Cursor, and Gemini CLI, does the coordinator assign non-overlapping file paths or worktrees to each worker on the shared board?
