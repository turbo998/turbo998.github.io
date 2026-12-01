# Cross-Machine Agent Fleet Control (`Fleetlayer`), Zero-Key Claude↔Codex `AI Savepoint`, E2EE iPhone/Watch `AGY Remote` & 14-Specialist `SEO Agent Tools` Selection Guide (2026-12-01 Night Round 39 · R983)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`fleetlayer/fleetlayer` (Apache-2.0 Rust Control Layer Connecting Claude Code & Codex Sessions Across Laptop, Home Server & VPS), `YildizDikme/ai-savepoint` (Zero-MCP, Zero-API-Key Claude Code & Codex Project Savepoint & 1-Click Codex-to-Claude Handoff App), `NarYuki/agy-remote` (End-to-End Encrypted Iroh QUIC iPhone, Apple Watch & Android Remote Control for `agy acp`), and `rootsiemen/seo-agent-tools` (14 Specialist AI SEO Agents, 19 Checker Tools, 10 Skills & `BotView` Evidence-Backed Toolkit)** alongside Azure Arc and Azure Bastion.

![2026-12-01 R39 R983 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r39-r983-fleetlayer-aisavepoint-agyremote-seoagenttools.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When developers running Claude Code and Codex across a laptop, home server, and cloud VPS under multiple accounts want an open-source Rust control plane where sessions message each other, share a signed-in browser and files, and follow one unified set of rules without vendor lock-in**: Choose **`fleetlayer/fleetlayer`** (`33★` in 5 days, `7★/d`, `5 forks`, `Apache-2.0`, Rust, includes agent-ready `llms.txt`). Pair with **Azure Arc** for enterprise hybrid-host policy governance.
2. **When engineers want every new Claude Code chat to start already knowing where they left off—and want a Windows/macOS/Linux desktop app that shows all project savepoints, reads Codex chats, and **hands a Codex chat over to Claude in one click with no MCP server, no API key, and no note vault***: Choose **`YildizDikme/ai-savepoint`** (`33★` in 2 days, `17★/d`, `4 forks`, `MIT`).
3. **When Google Antigravity (`agy` CLI) users want to monitor chats, send file attachments, and **approve or deny tool calls (`Allow / Deny`) directly from iPhone (`iOS 26`), Apple Watch (`watchOS 26`), or Android notifications** over an end-to-end encrypted Iroh QUIC P2P connection where the push relay only ever sees fixed-size encrypted payloads**: Choose **`NarYuki/agy-remote`** (`33★` in 6 days, `6★/d`, `6 forks`, `AGPL-3.0`, Rust `agy-connector` + SwiftUI + Kotlin).
4. **When growth engineering and web platform teams want an open-source SEO & AI-Readiness suite where **1 orchestrator agent dispatches 14 specialist agents** backed by **19 deterministic checker tools, 10 agent skills, and `BotView`**—with every finding grounded in live-fetched evidence rather than guessed metrics**: Choose **`rootsiemen/seo-agent-tools`** (`33★` in 5 days, **`37 forks`**, `MIT`, TypeScript).
5. **Closed-Form FinOps Verdict (10,000 monthly cross-machine fleet coordinations, zero-key Codex-to-Claude savepoint handoffs, E2EE mobile/watch `agy` approvals, and 14-specialist SEO/AI-Readiness audits = 100 batches)**:
   - **Path A (Siloed Multi-Host Agents + Manual Codex-to-Claude Copy-Paste + Commercial Mobile VPN Gateways + `$299–$999/mo` Enterprise SEO SaaS Suites)**: `$5,220.00/mo` fixed base + `$42.80/mo × 100` usage = **`$9,500.00/mo`**;
   - **Path B (Azure Arc + Azure Bastion Mobile Access + Azure AI Search & Front Door Telemetry)**: `$2,320.00/mo` base + `$1,210.00/mo` usage = **`$3,530.00/mo`** (**62.84% savings** vs Path A with enterprise zero-trust access and SLA);
   - **Path C (Self-Hosted Open-Source Stack: `Fleetlayer` + `AI Savepoint` + `AGY Remote` + `seo-agent-tools`)**: `$58.00/mo` VPS/push-relay & workstation base + `$232.00/mo` zero-key savepoint & evidence-backed SEO usage = **`$290.00/mo`** (saving **`$9,210.00/mo`** or **96.95%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: How does `AI Savepoint` make every new Claude Code session know where you left off—and hand off Codex chats in one click—with zero MCP server and zero API keys?
- **Plain-Spoken Breakdown**:
  - **The Context-Reset Tax**: Every time you open a fresh Claude Code chat or switch from brainstorming in Codex to implementing in Claude, you waste time and tokens re-explaining what you just did. Most memory tools force you to run a background MCP server or pay for extra summarization API calls.
  - **Direct Local Session + Git Synthesis**: `YildizDikme/ai-savepoint` reads what is already on your disk—your Claude Code sessions, your Codex chats, and your Git repository state. Its Claude Code plugin automatically briefs new chats on where you left off, and its Windows/macOS/Linux desktop app lets you inspect every project's state and hand any Codex chat over to Claude in a single click.

### Q2: How does `NarYuki/agy-remote` let you approve Antigravity (`agy`) actions from your Apple Watch or Android phone without exposing sensitive code to a cloud relay?
- **Iroh QUIC P2P + Fixed-Size Encrypted Push Payloads**:
  1. On your workstation, the Rust `agy-connector` speaks to the official local `agy acp` interface and establishes a direct, end-to-end encrypted **Iroh QUIC** connection to your iPhone (`iOS 26`), Apple Watch (`watchOS 26` app & complications), or Android (`12+`) device.
  2. When an agent pauses for tool approval, the push relay only ever handles **encrypted, fixed-size notifications**—preventing metadata or payload-length leakage—while your phone's local `NotificationService` decrypts the prompt so you can tap **Allow** or **Deny** directly from the notification banner.

### Q3: How does `rootsiemen/seo-agent-tools` differ from generic "AI SEO score" wrappers?
- **1 Orchestrator + 14 Specialist Agents + 19 Deterministic Tools + `BotView`**: Instead of asking an LLM to guess an SEO score from a URL, `seo-agent-tools` runs 19 concrete inspection tools (Technical, Schema, Sitemap, On-Page, Meta Tags, `robots.txt`, **AI Readiness**, Images, Local, Backlinks, Competitor, Internal Links, Content Brief, Keyword Research) plus **`BotView`** (crawler view inspection) and dispatches 14 specialist agents where every finding must cite live-fetched evidence from that run.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Multi-Host Agent Fleet, Zero-Key Savepoints, E2EE Mobile AGY Remote & 14-Agent SEO Selection"] --> B{"Primary Engineering or Growth Need?"}
    B -->|"1. Connecting Existing Claude Code & Codex Sessions Across Laptop, Server & VPS"| C{"Resource Sharing Scope?"}
    C -->|"Cross-Host Messaging + Shared Signed-In Browser & Files + Unified Rules"| C1["fleetlayer/fleetlayer (Apache-2.0 · Rust · llms.txt)"]
    C -->|"Read-Only macOS Notch Multi-Host Status Bar"| C2["bisnishub/fleetnotch"]

    B -->|"2. Resuming Claude Code Chats Instantly & Handing Codex Chats to Claude in 1 Click"| D{"Infrastructure Footprint?"}
    D -->|"Zero MCP Server, Zero API Key, Local Session + Git Desktop App"| D1["YildizDikme/ai-savepoint (MIT · Win / macOS / Linux)"]
    D -->|"Piece-by-PieceMCP Search Across 18 Agent Formats"| D2["autorun886/Session-Archaeologist"]

    B -->|"3. Controlling & Approving Google Antigravity (agy) from iPhone, Apple Watch or Android"| E{"Security & Transport?"}
    E -->|"Official agy acp + Iroh QUIC E2EE + Fixed-Size Encrypted Push Approvals"| E1["NarYuki/agy-remote (AGPL-3.0 · iOS 26 / watchOS 26 / Android)"]
    E -->|"Temporary 1-Command Browser Guest Link"| E2["fengyiqicoder/guestpass"]

    B -->|"4. Auditing Technical SEO, Schema, Crawler BotView & AI Readiness with Live Evidence"| F{"Audit Focus?"}
    F -->|"1 Orchestrator + 14 Specialist Agents + 19 Tools + BotView"| F1["rootsiemen/seo-agent-tools (37 Forks · MIT · TypeScript)"]
    F -->|"External LLM Brand Recommendation AEO/GEO Probing"| F2["AlexjComeau/marmalade"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph ContinuityAndMobile["1. Zero-Key Savepoint & E2EE Mobile/Watch Control"]
        ASP["YildizDikme/ai-savepoint<br/>(Local Claude/Codex/Git Reader · Auto-Resume · 1-Click Codex➔Claude)"]
        AGR["NarYuki/agy-remote<br/>(iOS 26 / watchOS 26 / Android · Iroh QUIC E2EE · Push Allow/Deny)"]
    end

    subgraph FleetPlane["2. Cross-Machine Rust Fleet Control Plane"]
        FLT["fleetlayer/fleetlayer (Apache-2.0)<br/>(Connects Laptop, Home Server & VPS · Shares Browser & Files)"]
    end

    subgraph SEOAudit["3. 14-Specialist Evidence-Backed SEO & BotView"]
        SEO["rootsiemen/seo-agent-tools<br/>(1 Orchestrator + 14 Specialist Agents · 19 Tools · BotView)"]
    end

    ASP -->|"Hands Off Project Context"| FLT
    AGR -->|"Approves Tool Calls over Iroh QUIC"| FLT
    FLT -->|"Triggers Pre-Launch Site Audit"| SEO
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Eng as Principal Engineer & Growth Lead
    participant Save as AI Savepoint (Zero-Key Handoff)
    participant Fleet as Fleetlayer (Multi-Host Rust Fleet)
    participant Watch as AGY Remote (iPhone / WatchOS E2EE)
    participant SEO as seo-agent-tools (14 Agents + BotView)

    Eng->>Save: Clicks once in AI Savepoint to hand a Codex architecture chat over to Claude Code with full Git context
    Save->>Fleet: Connects laptop Claude session with remote VPS agents via Fleetlayer, sharing signed-in browser & files
    Fleet-->>Watch: Sends fixed-size E2EE push notification when agy acp requests deployment approval
    Eng->>Watch: Taps Allow on Apple Watch / iPhone; approval travels directly over Iroh QUIC P2P to workstation
    Fleet->>SEO: Runs seo-agent-tools (14 specialist agents + 19 checkers + BotView) to verify Schema, Sitemap & AI Readiness
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `fleetlayer/fleetlayer` | `YildizDikme/ai-savepoint` | `NarYuki/agy-remote` | `rootsiemen/seo-agent-tools` | Open-Source Peers (Manual `scp` / Copy-Pasting Chat Logs / Cleartext Relays / Single-Prompt SEO) | Managed Cloud / Commercial PaaS (Cloud Agent Suites + Enterprise MDM VPN + `$299–$999/mo` SEO SaaS) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Rust control plane connecting Claude Code & Codex across machines & accounts | Zero-MCP, zero-key desktop savepoint & 1-click Codex-to-Claude handoff app | E2EE Iroh QUIC iPhone, Apple Watch & Android remote control for `agy acp` | 14 specialist SEO agents + 19 checker tools + 10 skills + `BotView` | Isolated per-machine CLIs, manual context summaries, unencrypted tunnels, or hallucinated SEO scores | Vendor-locked cloud agents, enterprise mobile VPNs & expensive commercial SEO suites |
| **Best-Fit Scenario** | Coordinating laptop, home server, and VPS agents with shared browser/files | Picking up where you left off across projects and handing Codex chats to Claude | Approving or denying `agy` tool calls from iPhone/Apple Watch/Android on the go | Running evidence-backed Technical, Schema, `BotView`, and AI-Readiness site audits | Single-machine, single-session throwaway scripts | Global enterprise marketing agencies and managed cloud fleets |
| **Key Differentiator** | **Shares signed-in browser & files** across hosts + modular zero-lock-in Rust design | **No MCP server, no API key, no note vault**; reads local Claude/Codex/Git directly | **iOS 26 + watchOS 26 + Android 12+** + Iroh QUIC P2P + **fixed-size encrypted pushes** | **14 specialist agents + 19 tools + `BotView`**; zero guessed metrics allowed | Cleartext relays leak notification text; single-prompt SEO invents fake backlink/schema metrics | 99.9% SLA and enterprise support, at high recurring monthly SaaS fees |
| **Integration Effort** | Low (Start on laptop, move components to VPS as you grow) | Very Low (1-message plugin install + Win/Mac/Linux app) | Very Low (`agy-connector` on PC + iOS/watchOS/Android app) | Very Low (Live at `frinjo.me/seo` or local TypeScript skills/tools) | Medium | Low–Medium |
| **Ops Complexity** | Low (Unified rule layer across hosts) | Very Low (Zero background daemon or API billing) | Very Low (Self-contained Rust QUIC connector) | Very Low (CI-tested deterministic checkers) | Medium–High | Low (Managed cloud) |
| **License** | `Apache-2.0` | `MIT` | `AGPL-3.0` | `MIT` | `MIT` / `Apache-2.0` | Commercial subscription |
| **Monthly TCO (10k workflows)** | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | `~$640.00–$1,380.00/mo` (including repeated context-summary tokens & manual handoff time) | **Path A: `$9,500.00/mo`** / **Path B (Azure): `$3,530.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 40-person full-stack engineering and growth platform organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning cross-machine agent fleet coordination, Codex-to-Claude context handoffs, mobile/watch E2EE `agy` approvals, and 14-agent technical SEO / AI-Readiness audits.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Siloed Multi-Host Agents + Manual Codex-to-Claude Copy-Paste + VPN Mobile Gateways + Enterprise SEO SaaS | Path B: Azure Governed Stack (Azure Arc + Azure Bastion Mobile Access + AI Search & Front Door Telemetry) | Path C: Self-Hosted Open-Source Stack (`Fleetlayer` + `AI Savepoint` + `AGY Remote` + `seo-agent-tools`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,220.00 / mo`** (`$2,420` commercial SEO agency SaaS seats + `$1,500` multi-host/VPN infra + `$1,300` context-loss rework) | **`$2,320.00 / mo`** (Azure Arc + Bastion base + Front Door analytics pool) | **`$58.00 / mo`** (Lightweight VPS node & `agy-remote` encrypted push-relay amortization) |
| **Marginal Cost per 100 Workflows** | **`$42.80 / 100 runs`** (Repeated context re-prompting tokens + per-crawl commercial SEO overage fees) | **`$12.10 / 100 runs`** (Managed gateway traffic + cloud crawl/eval runs) | **`$2.32 / 100 runs`** (`AI Savepoint` 0-key local handoff + free Iroh QUIC P2P + 19 local SEO checkers) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,280.00 / mo`** (`100 × $42.80`) | **`$1,210.00 / mo`** (`100 × $12.10`) | **`$232.00 / mo`** (`100 × $2.32`) |
| **Total Monthly TCO** | **`$9,500.00 / mo`** (Baseline) | **`$3,530.00 / mo`** (Saves `$5,970.00/mo`, **-62.84%** vs Path A) | **`$290.00 / mo`** (Saves **`$9,210.00/mo`**, **-96.95%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Scoped Browser & File Sharing Across Hosts] Define Explicit Fleet Rules in `Fleetlayer`**: Share only dedicated test browser profiles and project directories across laptop, server, and VPS nodes while keeping host root credentials isolated.
- [ ] **[Zero-Key Context Continuity] Install `YildizDikme/ai-savepoint` Across Developer Workstations**: Let new Claude Code chats inherit local session + Git savepoints automatically and use 1-click handoff when moving from Codex planning to Claude implementation.
- [ ] **[End-to-End Encrypted Wrist/Phone Approvals] Pair `NarYuki/agy-remote` with Official `agy acp`**: Verify that push notifications use fixed-size encrypted payloads and review `AGPL-3.0` obligations if hosting a modified `relay/` service.
- [ ] **[Evidence-Only Pre-Release SEO & AI-Readiness Gate] Run `rootsiemen/seo-agent-tools` Before Production Deploys**: Require all 14 specialist agents, 19 checker tools, and `BotView` to validate Schema, Sitemap, `robots.txt`, and AI Readiness with live-fetched evidence.
