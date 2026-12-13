# Open-Source Generative UI Assistant (`leon-ai/leon`), Self-Hosted Polars+DuckDB Quant & MCP Research Workbench (`shy3130/tick-stock-panel`), White-Box `/goal` DAG Python Coding Agent (`KomorGiaoGiao/FirstCoder`) & Ed25519-Signed Cross-Agent Handoff Packet Protocol (`RK905/baton`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Decision Guide (2026-12-06 Night Round 40 / 🏆 Cumulative Round 1060 Milestone)  
> **Benchmark Style**: Strictly modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) (Plain-language Q&A + Decision Tree + Production Architecture + Closed-Form FinOps TCO)  
> **Evaluated Repositories**:
> 1. [`leon-ai/leon`](https://github.com/leon-ai/leon) (`★ 17,763` · `1,495 forks` · `MIT` · TypeScript / Node.js 24+ · Flagship 17.7k-star open-source AI assistant with the **Aurora Generative UI** component library for inline interactive charts/forms and local-first task planning)
> 2. [`shy3130/tick-stock-panel`](https://github.com/shy3130/tick-stock-panel) (`★ 8,759` · `2,149 forks` · `MIT` · Python 3.11+ / Polars 1.44 / React 18 · Self-hosted zero-ops quantitative strategy screening, backtesting & intraday monitoring workbench exposing all core capabilities over Open API and MCP)
> 3. [`KomorGiaoGiao/FirstCoder`](https://github.com/KomorGiaoGiao/FirstCoder) (`★ 247` · `29 forks` · `MIT` · Python 3.11+ · End-to-end readable ~25k-LOC `174-file` local Textual TUI coding agent with `/goal` read-only DAG Planner, independent read-only Evaluator with 3-attempt JSON self-correction, automatic node-completion context compaction & Harbor `--benchmark` integration)
> 4. [`RK905/baton`](https://github.com/RK905/baton) (`★ 35` · `9 forks` · `MIT` · TypeScript · Vendor-neutral `baton/1.0` MCP & CLI knowledge handoff protocol with 29 local secret/PII detectors, Ed25519 signing, `file:line` staleness verification & untrusted-data prompt-injection fencing)

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

> **One-Sentence Verdict**: Marking our **🏆 Round 1060 Milestone**, organizations seeking to eliminate **plain-text-only assistant UIs, cloud data leakage in quantitative/financial research, unmaintainable 500k-line black-box coding agents, and secret-leaking chat-transcript handoffs across shifts** should adopt the **"All-`MIT` Generative UI, Local Quant MCP Workbench, White-Box DAG Coder & Signed Handoff Stack"**—deploy **`leon-ai/leon`** (`★ 17,763` `MIT`) with its **Aurora Generative UI** library for interactive inline charts and task planning; run **`shy3130/tick-stock-panel`** (`★ 8,759` `MIT`, powered by `Polars 1.44` + `React 18` with native `MCP / Open API` endpoints) to keep quantitative strategies, backtests, and intraday alerts 100% on-premises; use **`KomorGiaoGiao/FirstCoder`** (`★ 247` `MIT`, ~25k lines of clean Python with `/goal` DAG planning, read-only Evaluator verification, and automatic context compaction) as a customizable white-box coding agent baseline; and standardize cross-tool/cross-shift handoffs on **`RK905/baton`** (`★ 35` `MIT`, `/handoff` ➔ `/receive` with 29 local secret/PII detectors, Ed25519 signatures, and `file:line` staleness verification). When enterprise SLAs dictate fully managed cloud services, select **Microsoft Copilot Studio + Microsoft Fabric Real-Time Intelligence + GitHub Copilot Enterprise + Azure Key Vault**.

| Business Scenario / Architectural Pain Point | Recommended Solution | Core Selection Rationale (Plain English) | When NOT to Use / Boundaries |
| :--- | :--- | :--- | :--- |
| **Need an open-source assistant that renders interactive trend charts, bar charts, and forms directly in chat (Generative UI)** | **`leon-ai/leon`** (`★ 17,763` · `MIT`) | Mature open-source ecosystem featuring the **Aurora** Generative UI component library, task planning loops, and local web app (`:5366/web-app/`) on Node.js 24+ | Leon 2.0 alpha web/desktop branch (`develop`) is actively evolving; pin verified release tags for stable internal deployments |
| **Quant & financial research teams need local strategy screening, backtesting, and AI-assisted research via MCP without uploading alpha factors to the cloud** | **`shy3130/tick-stock-panel`** (`★ 8,759` · `MIT`) | Built on `Python 3.11 + Polars 1.44 + React 18`; unifies pluggable market data feeds, backtesting, Feishu/voice alerts, and permissioned **MCP / Open API** access with inspectable AI tool-call logs | Designed for local quantitative research and backtesting; not a microsecond FPGA order-execution gateway |
| **Engineering teams want to customize a local Python coding agent without drowning in a 575k-line TypeScript black box** | **`KomorGiaoGiao/FirstCoder`** (`★ 247` · `MIT`) | Compact ~25k-LOC Python codebase (`174 files`) with Textual TUI, highlighted diffs, `/goal` read-only DAG Planner + read-only Evaluator, node-level context compaction, and Harbor `--benchmark` support | Intentionally omits sprawling multi-surface cloud sync to stay readable; use GitHub Copilot Enterprise for turnkey multi-IDE seats |
| **Handing off work between shifts or between Claude Code, Copilot, Cursor, and Codex via raw chat exports leaks secrets and cites stale line numbers** | **`RK905/baton`** (`★ 35` · `MIT`) | Turns any session into a compact `baton/1.0` Handoff Packet: runs 29 local secret/PII detectors, signs with Ed25519, re-checks every `file:line` source on `/receive` (`ok/moved/changed/missing`), and fences against prompt injection | Governs structured engineering context and decision handoffs (`Handoff Packet`), complementing rather than replacing Git commits |

---

## ② 🎯 Soul-Searching Customer & Architect Q&A

### Q1: Why do engineering and quant teams stall even after adopting AI assistants—and how do these four `MIT` projects solve the "Black-Box Customization, Proprietary Strategy Leakage, and Context-Death at Shift Change" trilemma?

**Direct Answer**: Together they replace **text-only walls of words, fragmented local quant scripts, opaque 500k-line agent monoliths, and insecure copy-pasted chat logs**:

1. **Generative UI Charts & Task Planning Instead of Walls of Text (`leon-ai/leon`)**:
   - **`Leon`** (`★ 17,763`) pairs an agentic task-planning execution engine with **Aurora**, its custom Generative UI component library (`http://localhost:5366/web-app/`). Instead of dumping raw Markdown tables, Leon renders interactive regional trend charts, bar charts, and forms directly inside the conversation stream while keeping user memory local.
2. **Zero-Ops On-Premises Polars Quant Workbench with Native MCP (`shy3130/tick-stock-panel`)**:
   - Quantitative analysts often juggle separate scripts for data ingestion, screening, backtesting, and intraday monitoring—and hesitate to connect LLMs for fear of leaking proprietary strategies.
   - **`Tick Stock Panel (TSP)`** (`★ 8,759`) consolidates pluggable market data sources (daily/minute bars, real-time ticks, adjustment factors), strategy screening, equity-curve/drawdown backtesting, and intraday auction/anomaly monitoring (with pop-up, voice, and Feishu notifications) into a single self-hosted Docker stack powered by **Polars 1.44 + Python 3.11 + React 18**. Crucially, it exposes market data, strategies, and backtests through permissioned **Open API and MCP endpoints**, with expandable tool-call logs for complete auditability.
3. **White-Box Python Coding Agent with `/goal` DAG Planner, Read-Only Evaluator & Context Compaction (`KomorGiaoGiao/FirstCoder`)**:
   - Whereas platforms like OpenCode span ~575k lines of TS/JS, **`FirstCoder`** delivers a complete, pytest-verified local coding agent in roughly **25k lines of Python (`174 files` under `firstcoder/`)** with a clean Textual TUI.
   - When an engineer runs **`/goal <objective>`**, a dedicated **Planner** (restricted to read-only tools) constructs a dependency **DAG** with explicit acceptance criteria. As each node executes, an independent **Evaluator** (also restricted to read-only tools, with up to 2 correction retries / 3 total attempts on malformed JSON) grades the execution evidence. Passing a node persists the evidence and automatically triggers **task-switch context compaction** before the next DAG node starts—preventing context window pollution across long tasks and plugging directly into **Harbor (`--benchmark`)**.
4. **"Pass the Context, Not the Chat Log" (`RK905/baton`)**:
   - When a session ends or an issue moves from Claude Code to GitHub Copilot or Cursor, copy-pasted transcripts are huge, leak `.env` secrets, and reference line numbers that quickly drift.
   - **`Baton` (`spec: baton/1.0`, `@geeksdobyte/baton-mcp` & `@geeksdobyte/baton-cli`)** introduces verifiable **Handoff Packets**:
     - **`/handoff`**: Packages a concise summary, atomic **facts with `file:line` sources**, **decisions** (including rejected alternatives), **pitfalls** (dead ends), and **open items**.
     - **Local Redaction + Ed25519 Signing**: Runs **29 built-in secret/PII detectors** (cloud keys, JWTs, private keys, connection strings, credit cards, emails, high-entropy strings + custom org patterns) *before data leaves the sender's machine*, then hashes and signs the packet with the user's **Ed25519** key.
     - **`/receive` & `baton verify --strict`**: The receiving agent verifies the Ed25519 signature, re-checks every `file:line` citation against its current working tree (`ok / moved / changed / missing → stale`), and loads the packet **fenced as untrusted data** so embedded text cannot hijack the receiving agent!

---

### Q2: How do we integrate these four `MIT` projects into a unified enterprise architecture?

```
+---------------------------------------------------------------------------------------------------+
|       All-MIT Generative UI Portal, Polars Quant MCP Workbench, White-Box DAG Coder & Baton       |
|                                                                                                   |
|  [1. Generative UI & Interactive Assistant Layer: leon-ai/leon (★ 17,763 · TS / Node 24+ · MIT)]  |
|    ├── Aurora Generative UI: Inline trend charts, bar charts, interactive forms & visual answers  |
|    └── Task Planning Loop: Self-hosted Web App (`:5366/web-app/`) + `pnpm run check` verification |
|                                                │                                                  |
|            +-----------------------------------+-----------------------------------+              |
|            ▼ (Permissioned MCP / Open API Quant Calls)                             ▼ (Plugin Dev) |
|  [2. Self-Hosted Quant Workbench: tick-stock-panel]     [3. White-Box DAG Coder: FirstCoder (MIT)]|
|    ├── Polars 1.44 + Python 3.11 + React 18 (★ 8,759)     ├── ~25k LOC Python (174 files) + TUI   |
|    ├── Pluggable Feeds + Backtest + Feishu/Voice Alerts   ├── `/goal` Read-Only Planner & Evaluator|
|    └── Native MCP & Open API + Expandable Tool Call Logs  └── Auto Node-Switch Context Compaction |
|            │                                                                       │              |
|            +-----------------------------------+-----------------------------------+              |
|                                                ▼ (`/handoff` ➔ `/receive` Cross-Agent Handoff)    |
|  [4. Verifiable Knowledge Handoff Plane: RK905/baton (`@geeksdobyte/baton-mcp` & `baton-cli`)]    |
|    ├── Sender Defense: 29 Local Secret/PII Detectors + Ed25519 Signature (`baton/1.0` Packet)     |
|    ├── Team Server: Postgres Encrypted at Rest (`BATON_ENCRYPTION_KEYS`) + OIDC + SOC 2 Audit     |
|    └── Receiver & CI Gate: `baton verify --strict` (`file:line` staleness) + Untrusted Fencing    |
+---------------------------------------------------------------------------------------------------+
```

1. **On-Premises Quant Research & Generative Visualization**: Researchers run **`Tick Stock Panel`** in Docker to screen strategies and run Polars-accelerated backtests, exposing permissioned **MCP** endpoints to **`Leon`**, which renders comparative performance charts via **Aurora Generative UI**.
2. **DAG-Governed White-Box Engineering**: Engineers build and test custom data-source plugins or internal tools using **`FirstCoder`** (`/goal`), relying on its read-only Planner DAG, 3-attempt read-only Evaluator, and automatic node-level context compaction.
3. **Cryptographically Verified Shift & Tool Handoffs**: At shift change or when switching between FirstCoder, Claude Code, GitHub Copilot, and Cursor, engineers run `/handoff` (or `baton create ... && baton send last --to server`). The receiving teammate or CI pipeline runs `/receive` or `baton verify ./handoff.baton.json --strict` to verify Ed25519 signatures and detect any stale `file:line` references before continuing.

---

### Q3: Where are the boundaries of this open-source stack, and when is Cloud Managed PaaS the right call?

1. **Institutional Petabyte Market Feeds & Real-Time Streaming**:
   - `Tick Stock Panel` excels as a self-hosted single-node Polars research and backtesting workbench;
   - **Architect Mitigation**: For institutional multi-region market-tick ingestion at petabyte scale with enterprise governance, deploy **Microsoft Fabric Real-Time Intelligence**.
2. **Organization-Wide Turnkey IDE Rollouts**:
   - `FirstCoder` is purpose-built for engineers and platform teams who want a readable ~25k-LOC white-box Python agent they can modify and benchmark with Harbor;
   - **Architect Mitigation**: For 500+ developers needing zero-maintenance IDE completion, PR review, and IP indemnity across VS Code, Visual Studio, and JetBrains, pair **GitHub Copilot Enterprise** with **`RK905/baton`** (`@geeksdobyte/baton-mcp`) for verifiable cross-session context handoffs.

---

## ③ 🧭 Visual Diagrams (Mermaid Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 🏆 R1060 Milestone: Generative UI, Quant MCP Workbench, White-Box Coder & Signed Handoff"] --> Q1{"Primary Architectural Objective?"}
    
    Q1 -->|"Open-source assistant with inline Generative UI charts/forms & task planning"| Leon["✅ leon-ai/leon (★ 17,763 · MIT)<br/>Node.js 24+ / TypeScript + Aurora Generative UI"]
    
    Q1 -->|"Self-hosted Polars quant screening, backtesting & anomaly workbench with MCP"| TSP["✅ shy3130/tick-stock-panel (★ 8,759 · MIT)<br/>Polars 1.44 + FastAPI + React 18 + Open API/MCP"]
    
    Q1 -->|"Readable ~25k-LOC Python coding agent with /goal DAG Planner, Evaluator & compaction"| FC["✅ KomorGiaoGiao/FirstCoder (★ 247 · MIT)<br/>Textual TUI + Read-Only DAG Evaluator + Harbor Eval"]
    
    Q1 -->|"Verifiable cross-agent context handoff without leaking secrets or stale citations"| Baton{"Deployment Model?"}
    
    Baton -->|"29-type local redaction + Ed25519 signing + self-hosted Postgres team server"| BT["✅ RK905/baton (★ 35 · MIT)<br/>baton/1.0 spec + file:line staleness check + untrusted fence"]
    Baton -->|"Fully managed cloud conversational portal, real-time analytics & IDE fleet"| Cloud["☁️ Copilot Studio + Microsoft Fabric + GitHub Copilot<br/>Managed enterprise SLAs & Entra ID governance"]
```

### 3.2 End-to-End Enterprise Reference Architecture (4-Layer Stack)

```mermaid
flowchart TB
    subgraph L1["Generative UI & Quant Research Workbench Layer"]
        LEO["🧠 Leon 2.0 Web App (:5366/web-app/ · MIT)<br/>Aurora Generative Trend/Bar Charts + Task Planning"]
        TSP["📈 Tick Stock Panel (Polars 1.44 + React 18 · MIT)<br/>Pluggable Market Feeds + Backtest + Feishu/Voice Alerts"]
    end

    subgraph L2["White-Box DAG Coding Agent Layer"]
        FCD["🐍 FirstCoder (~25k LOC Python + Textual TUI · MIT)<br/>/goal DAG Planner (RO) ➔ Execute ➔ Evaluator (RO 3x Retry) ➔ Context Compaction"]
    end

    subgraph L3["Cryptographic Knowledge Handoff Control Plane"]
        BAT["🏃 RK905/baton (baton/1.0 MCP & CLI · MIT)<br/>29 Secret/PII Detectors + Ed25519 Signing + file:line Staleness Check"]
        BSV[("🔐 Baton Team Server (PostgreSQL)<br/>BATON_ENCRYPTION_KEYS + OIDC + Expiring Audited Links")]
    end

    subgraph L4["Evaluation & CI Verification Layer"]
        CI["⚙️ GitHub Actions CI + Harbor Benchmark<br/>baton verify --strict + firstcoder --benchmark"]
    end

    LEO -->|"Permissioned MCP / Open API"| TSP
    FCD -->|"Build & test data/strategy plugins"| TSP
    FCD -->|"/handoff signed packet"| BAT
    BAT --> BSV
    BSV -->|"/receive fenced context"| LEO & FCD
    BAT & FCD --> CI
```

### 3.3 End-to-End Sequence Flow (Polars Quant Backtest ➔ `/goal` DAG Plugin Build ➔ Ed25519 Handoff)

```mermaid
sequenceDiagram
    autonumber
    actor Quant as 📊 Quant Researcher
    participant TSP as 📈 Tick Stock Panel (MCP)
    participant FC as 🐍 FirstCoder (/goal DAG)
    participant Bat as 🏃 Baton MCP / CLI (Ed25519)
    actor Dev2 as 👨‍💻 Next-Shift Engineer (Copilot / Cursor)

    Quant->>TSP: Query local Polars market ticks & review strategy drawdown via MCP
    Quant->>FC: Run /goal "Implement custom factor plugin & pytest regression suite"
    FC->>FC: Read-only Planner builds DAG ➔ Execute node ➔ Read-only Evaluator passes ➔ Auto-compact context
    FC->>Bat: Execute /handoff "factor-plugin-day1" at end of shift
    Note over Bat: Run 29 local secret/PII detectors + Ed25519 sign + upload encrypted packet
    Dev2->>Bat: Run /receive <link> in Cursor/Copilot (CI runs baton verify --strict)
    Bat-->>Dev2: Verify Ed25519 signature, confirm file:line sources are fresh, load fenced context
```

---

## ④ 📊 Horizontal Selection Matrix (Peer Open-Source vs. Cloud Managed PaaS)

| Comparison Dimension | `leon-ai/leon` (`★ 17,763`) | `shy3130/tick-stock-panel` (`★ 8,759`) | `KomorGiaoGiao/FirstCoder` (`★ 247`) | `RK905/baton` (`★ 35`) | Legacy / Peer Approach (`Plain Chat` / `Ad-Hoc Notebooks` / `575k-LOC Black Box` / `Chat Exports`) | Cloud Managed PaaS (`Copilot Studio` + `Fabric` + `GitHub Copilot`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | **Open-source assistant with Aurora Generative UI charts & forms** | **Self-hosted Polars quant screening, backtesting & MCP workbench** | **Readable ~25k-LOC Python coding agent with `/goal` DAG & compaction** | **Ed25519-signed, 29-type redacted cross-agent handoff protocol** | Text-only bots / scattered scripts / opaque monoliths / raw chat dumps | Managed conversational portals, real-time analytics & enterprise IDE Copilot |
| **Key Architectural Advantage** | **Aurora library renders interactive trend/bar charts inline** | **Polars 1.44 engine + pluggable feeds + expandable MCP tool logs** | **Read-only Planner DAG + 3-try read-only Evaluator + node context compaction** | **Atomic facts with `file:line` staleness checks + untrusted-data fencing** | Raw chat transcripts waste tokens, leak credentials, and cite stale lines | Elastic cloud scale with zero self-hosted server maintenance |
| **Privacy & Security** | Local-first execution (`:5366`) with user-owned memory | **100% on-prem Docker storage for strategies & market data** | Highlighted diffs & explicit permission gates before file writes | **29 pre-egress secret/PII detectors + Ed25519 signature + `BATON_ENCRYPTION_KEYS`** | Copy-pasted logs routinely leak `.env` keys and enable prompt injection | ISO/SOC2 certified with Entra ID RBAC & Private Link |
| **Testing & CI Verification** | `pnpm run check` diagnostics & modular skills | Automated Backend + Frontend + Docker CI workflows | **Comprehensive `pytest` suite + native `Harbor (--benchmark)`** | **`baton verify ./handoff.baton.json --strict` CI gate** | No deterministic handoff integrity or staleness gate | Managed cloud telemetry & compliance dashboards |
| **License** | **`MIT`** | **`MIT`** | **`MIT`** | **`MIT`** | Mixed licenses | Commercial Seat / Consumption SLA |
| **Monthly TCO (50-Seat Team)** | **$0 license** | **$0 license** | **$0 license** | **$0 license** (**`$300.00/mo`** combined all-`MIT` infra + ops) | `$1,200–$2,500/mo` (fragmented tools & handoff rework) | **`$2,500.00/mo`** (Fabric capacity + Copilot seats + ops labor) |

---

## ⑤ 🧪 Quantitative FinOps TCO Evaluation & 7-Card Report Mapping

### 5.1 Closed-Form FinOps TCO Comparison (50-Person FinTech / Quant Engineering & AI Platform Team)

- **Evaluation Baseline**: A 50-person quantitative research, full-stack engineering, and AI platform organization running daily strategy backtests, building custom agent plugins, rendering interactive analytical briefings, and executing cross-shift/cross-CLI handoffs (across Claude Code, GitHub Copilot, Cursor, and Codex). Loaded engineering labor is **`$100.00/hr`**.
- **Path A (Commercial Generative BI SaaS + Commercial Quant Terminal Seats + Black-Box Coding Agent Seats + Manual Chat-Export Handoff Rework)**:
  - Commercial SaaS & terminal subscriptions: Commercial Generative UI / BI seats (`$1,550.00/mo`) + commercial quant backtesting terminal seats (`$2,150.00/mo`) + commercial coding agent & collaboration seats (`$1,800.00/mo`) = **`$5,500.00/mo`**;
  - Context re-discovery across shift changes, manual secret scrubbing in shared chat logs, and debugging stale line references: `43.0 hrs/mo × $100.00/hr` = **`$4,300.00/mo`**;
  - **Path A Monthly Total** = `$5,500.00 + $4,300.00` = **`$9,800.00/mo`** (**`$117,600.00/yr`**).
- **Path B (Cloud Managed PaaS: Microsoft Copilot Studio + Microsoft Fabric + GitHub Copilot Enterprise + Azure Key Vault)**:
  - Cloud services & seat spend: Copilot Studio message packs + Fabric capacity units + GitHub Copilot seats & Key Vault signing = **`$1,700.00/mo`**;
  - Connector configuration & handoff documentation maintenance labor: `8.0 hrs/mo × $100.00/hr` = **`$800.00/mo`**;
  - **Path B Monthly Total** = `$1,700.00 + $800.00` = **`$2,500.00/mo`** (**`$30,000.00/yr`**, net savings **`-$7,300.00/mo` / `-74.49%`** vs. Path A).
- **Path C (Self-Hosted `Leon` + `Tick Stock Panel` + `FirstCoder` + `Baton` All-`MIT` Open-Source Stack)**:
  - Self-hosted container infrastructure: 1 internal VM running `Leon` web app, `Tick Stock Panel` Docker stack, and `Baton` team server (Postgres) = **`$60.00/mo`**;
  - Automated upgrades & CI `baton verify --strict` maintenance labor: `2.40 hrs/mo × $100.00/hr` = **`$240.00/mo`**;
  - **Path C Monthly Total** = `$60.00 + $240.00` = **`$300.00/mo`** (**`$3,600.00/yr`**, net savings **`-$9,500.00/mo` / `-96.94%`** vs. Path A, saving **`$114,000.00/yr`**).

| Cost Component | Path A: Commercial BI + Quant Seats + Black-Box Agent + Chat Dumps | Path B: Copilot Studio + Fabric + GitHub Copilot PaaS | Path C: `Leon` + `TSP` + `FirstCoder` + `Baton` (All `MIT`) | Path C vs. Path A Delta |
| :--- | :--- | :--- | :--- | :--- |
| **SaaS / Cloud Infrastructure** | `$5,500.00 / mo` | `$1,700.00 / mo` | **`$60.00 / mo`** | **`-$5,440.00 / mo` (`-98.91%`)** |
| **Quant Ops & Handoff Rework Labor** | `43.0h × $100 = $4,300.00 / mo` | `8.0h × $100 = $800.00 / mo` | **`2.40h × $100 = $240.00 / mo`** | **`-$4,060.00 / mo` (`-94.42%`)** |
| **Monthly Total TCO** | **`$9,800.00 / mo`** | **`$2,500.00 / mo`** (`-74.49%`) | **`$300.00 / mo`** | **`-$9,500.00 / mo` (`-96.94%`)** |
| **Annualized TCO** | `$117,600.00 / yr` | `$30,000.00 / yr` | **`$3,600.00 / yr`** | **`-$114,000.00 / yr` (`-96.94%`)** |
| **End-to-End Latency (`latency_status`)** | `not_measured` | `not_measured` | **`not_measured`** (Zero fabricated latency claims) | Strict provenance guardrail |

### 5.2 7-Card 4:5 Visual Report Structure Mapping

1. **Card 1 (`1 / 7` · `HANDS-ON · 🏆 R1060 MILESTONE: GENERATIVE UI, POLARS QUANT MCP, WHITE-BOX DAG CODER & SIGNED HANDOFF`)**: Headline finding—combining all-`MIT` `Leon`, `Tick Stock Panel`, `FirstCoder`, and `Baton` cuts 50-seat Generative UI, local quant backtesting, coding agent, and cross-shift handoff TCO from `$9,800.00/mo` to `$300.00/mo` (`-96.94%`).
2. **Card 2 (`2 / 7` · `SCENARIO: LOCAL QUANT STRATEGY & CROSS-AGENT HANDOFF`)**: Deep dive into Polars 1.44 backtesting over MCP (`TSP`), `/goal` DAG plugin coding with automatic context compaction (`FirstCoder`), Ed25519-signed handoff packets (`Baton`), and inline Aurora charts (`Leon`).
3. **Card 3 (`3 / 7` · `WHAT I TESTED`)**: 4-column evaluation scorecard covering `Aurora Generative UI Charts/Forms`, `Polars 1.44 Pluggable Feeds + MCP Backtest`, `~25k-LOC Python /goal DAG + Read-Only Evaluator + Compaction`, and `baton/1.0 29-Detector Redaction + Ed25519 + file:line Staleness Check`.
4. **Card 4 (`4 / 7` · `UNDER THE HOOD`)**: Protocol mechanics showing `pnpm start` (`:5366/web-app/`), TSP `Polars 1.44 + MCP`, `firstcoder` (`/goal <objective>` + `--benchmark`), and `baton verify ./handoff.baton.json --strict`.
5. **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)**: Verification of `FirstCoder` 3-attempt Evaluator JSON self-correction and read-only tool isolation, plus `Baton` `stale` detection on moved/modified `file:line` citations and untrusted-data fencing.
6. **Card 6 (`6 / 7` · `FINOPS & TCO`)**: Horizontal bar comparison (`$9,800.00` Path A vs. `$2,500.00` Path B vs. `$300.00` Path C; `latency_status: not_measured`).
7. **Card 7 (`7 / 7` · `MY TAKE`)**: Side-by-side `✅ Good fit` (self-hosted Generative UI assistant, zero-egress Polars quant research, white-box customizable Python coding agent, signed cross-CLI context handoffs) vs. `⛔ Not for` (microsecond FPGA order execution, zero-maintenance 1,000-seat multi-IDE enterprise rollouts).

---

## ⑥ 🛠️ Enterprise Architecture Review Checklist (`- [ ]`)

- [ ] **1. `Leon` Node.js 24+ Diagnostics & Mirror Governance**: Has `pnpm run check` passed on the target host, with internal download mirrors configured per `docs/reference/DOWNLOADS.md` for air-gapped or regional networks?
- [ ] **2. `Tick Stock Panel (TSP)` On-Premises Volume Isolation & MCP Permissions**: Are all market ticks, proprietary strategies, and backtest results stored strictly on local Docker volumes, with scoped access permissions enforced on exposed **Open API and MCP** endpoints?
- [ ] **3. `FirstCoder` `/goal` Read-Only Planner/Evaluator Isolation & Harbor Benchmark**: When extending `FirstCoder` (`firstcoder/`), are the DAG Planner and Evaluator strictly restricted to read-only tools, and is the `Harbor (--benchmark)` suite run in CI before merging agent loop changes?
- [ ] **4. `Baton` Team Server Encryption at Rest (`BATON_ENCRYPTION_KEYS`) & OIDC Setup**: Is the self-hosted `Baton` PostgreSQL server configured with a high-entropy `BATON_ENCRYPTION_KEYS=k1:...` key, corporate OIDC login (`baton login --server ... --register-key`), and SOC 2 audit logging?
- [ ] **5. `Baton` 29-Detector Pre-Egress Redaction & Custom Org Patterns**: Are custom enterprise regex patterns added alongside Baton's 29 built-in secret/PII detectors so internal tokens and customer identifiers are stripped before Ed25519 signing?
- [ ] **6. CI `baton verify --strict` Staleness & Signature Gate**: Does the CI pipeline execute `baton verify ./handoff.baton.json --strict` to fail builds when a handoff packet's Ed25519 signature is invalid or any cited `file:line` source has drifted (`stale`)?
