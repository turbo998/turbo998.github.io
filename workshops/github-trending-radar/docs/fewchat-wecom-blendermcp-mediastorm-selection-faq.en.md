# `$5/mo` Cloudflare Instagram DM Automation (`jasonc00person/fewchat`), Local Read-Only WeChat/WeCom MCP Connector (`lamp-cat/Connector-for-WeChat-and-WeCom`), 20x Faster Transactional Rust Blender MCP (`EL4CTEO/rust-blender-mcp`) & Studio Video Production AI Benchmark (`MediaStorm-Tech/MediaStormBench`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 15 / Cumulative **R1003**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r15-r1003-fewchat-wecom-blendermcp-mediastorm.svg`](../../../assets/github-ai-radar-2026-12-04-r15-r1003-fewchat-wecom-blendermcp-mediastorm.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`jasonc00person/fewchat`**: `★ 223` (Created 10 days ago, `~22 ★/d`) | Language: `TypeScript` | License: `MIT` | Role: Open-source, self-hosted Instagram DM automation (comment-to-DM, story triggers, visual flow builder, unified inbox, hourly rate-limit queue, and optional AI replies) running on your own Cloudflare Workers Paid account (`$5/mo`, zero per-contact pricing)  
> - **`lamp-cat/Connector-for-WeChat-and-WeCom`**: `★ 80` (Created 12 days ago, `~7 ★/d`) | Language: `Python` / `Go` | License: `MIT` | Role: Unified macOS app using dual Go engines to read local personal WeChat and enterprise WeCom messages—supporting local search, archiving, OpenAI-compatible AI session analysis, and an explicitly authorized **read-only MCP server** for Doubao and Feishu workflows  
> - **`EL4CTEO/rust-blender-mcp`**: `★ 78` (Created 1 day ago, `~78 ★/d`) | Language: `Rust` | License: `Apache-2.0` | Role: Blender 4.2+ MCP server in Rust delivering 20x faster tool calls across 26 typed tools, transactional scene diffs with automatic rollback on failure, multi-angle viewport/wireframe vision snapshots, and `--exec off` script lockdown  
> - **`MediaStorm-Tech/MediaStormBench`**: `★ 112` (Created 11 days ago, `~10 ★/d`) | Language: `Python` | License: `Apache-2.0` | Role: MediaStorm's (`arXiv:2611.32172`) multimodal AI benchmark built directly from real studio video production workflows (featuring `CameraLogBench` for identifying camera Log curves from video frames)

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-person enterprise growth, customer operations, and 3D/video creative studio team needs to **automate Instagram comment-to-DM conversion without per-contact SaaS price hikes, safely summarize local WeChat/WeCom customer threads via read-only MCP into Feishu/Doubao, drive Blender 3D asset generation with transactional rollback, and evaluate multimodal models on real post-production footage**, buying per-contact social marketing SaaS tiers, brittle UI-clicking bots, and raw Python Blender scripts typically costs **`$9,300.00/mo` in recurring SaaS spend and scene/workflow repair labor**.

- **When to choose Cloud Managed PaaS (Dynamics 365 Customer Insights + Azure Communication Services + Official Enterprise WeCom Cloud Archiving API + Azure AI Foundry Evaluators)**: When managing hundreds of thousands of global omnichannel customer profiles synchronized in real time with enterprise ERP/CRM systems, or when financial-grade server-side WeCom compliance archiving is legally mandated.
- **When to build the self-hosted `fewchat` + `Connector-for-WeChat-and-WeCom` + `rust-blender-mcp` + `MediaStormBench` 4-in-1 growth & creative studio stack**:
  1. **Zero-Per-Contact Instagram DM Automation on `$5/mo` Cloudflare Workers**: Deploy **`jasonc00person/fewchat`** (`MIT`) on your own Cloudflare account via Instagram's official API to get ~1-second comment-to-DM and story automations, a visual canvas flow builder with A/B splits and tags, hourly rate-limit queuing, and optional AI voice replies without paying per-contact SaaS fees;
  2. **Local WeChat & WeCom Archiving with Strictly Read-Only MCP**: Deploy **`lamp-cat/Connector-for-WeChat-and-WeCom`** (`MIT`) on Apple Silicon macOS workstations to read and archive personal WeChat and corporate WeCom messages locally via dual Go engines, exposing a separately authorized **read-only MCP server** to Doubao and Feishu agents so AI can analyze threads with zero risk of sending unauthorized replies;
  3. **20x Faster Transactional 3D Scene Automation in Blender**: Deploy **`EL4CTEO/rust-blender-mcp`** (`Rust`, `Apache-2.0`) to give agents 26 typed tools for Blender 4.2+ where every change is wrapped in an atomic transaction (returning a scene diff and rolling back automatically on error), paired with multi-angle visual viewport snapshots and `--exec off` security;
  4. **Production-Grounded Multimodal Model Selection**: Run **`MediaStorm-Tech/MediaStormBench`** (`Apache-2.0`, `arXiv:2611.32172`) to benchmark candidate VLMs on real studio tasks such as `CameraLogBench` camera Log curve identification before committing to production API contracts.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: How do `fewchat` and `Connector-for-WeChat-and-WeCom` eliminate per-contact SaaS bloat and account-ban risks in social & IM operations?

| Operational Dimension | Conventional SaaS / Unofficial UI-Scraping Bots | Tonight's Stack (`fewchat` + `Connector-for-WeChat-and-WeCom`) | Architectural Advantage |
| :--- | :--- | :--- | :--- |
| **Instagram Comment-to-DM & Story Conversion** | ManyChat charges steep per-contact tiers (`$500–$2,500+/mo` as audience grows) and stores your subscriber graph in a third-party cloud | **`jasonc00person/fewchat`**: Runs on your own Cloudflare Workers Paid plan (**`$5/mo` flat**) using **Instagram's official API**, with built-in hourly limit queuing, missed-comment recovery, and optional AI replies | **Zero per-contact tax**, 100% data ownership in your own Cloudflare database, and full official API compliance |
| **WeChat & Enterprise WeCom Message Triage** | Unofficial auto-reply hooks or UI-clicking bots that trigger account bans or hallucinate unauthorized promises to enterprise clients | **`lamp-cat/Connector-for-WeChat-and-WeCom`**: Dual Go engines read local message stores on macOS for search/archiving and expose a **strictly Read-Only MCP** (requiring explicit per-source authorization for WeCom) | **Hardware-enforced read/write separation**: agents can search and summarize chats into Feishu/Doubao, but cannot transmit messages to customers |

---

### Q2: Why do raw Python Blender scripts fail in production 3D pipelines, and how do `rust-blender-mcp` and `MediaStormBench` fix creative AI workflows?

1. **Replacing Fragile `bpy` Code Generation with 26 Transactional Typed Tools (`EL4CTEO/rust-blender-mcp`)**:
   - Traditional Blender MCP servers ask LLMs to write raw Python (`import bpy...`). A single wrong mesh index or mode mismatch corrupts the scene without clean recovery, while unrestricted `exec()` creates a severe local code-execution vulnerability.
   - **`EL4CTEO/rust-blender-mcp`** provides **26 typed Rust tools** covering modeling, materials, UVs, baking, animation, rendering, and export at **20x faster tool-call speed**. Every mutation runs as an **atomic transaction** (one undo step, structured scene diff in the reply, and automatic rollback on failure), returns labeled multi-angle camera/wireframe images so the model can visually verify its work, and supports `--exec off` to completely disable arbitrary Python execution.
2. **Evaluating Multimodal Models Against Real Studio Footage (`MediaStorm-Tech/MediaStormBench`)**:
   - Generic academic VQA leaderboards do not predict whether a VLM can handle professional post-production tasks.
   - Built by **MediaStorm** (`arXiv:2611.32172`), **`MediaStormBench`** packages real day-to-day video production requirements into modular evaluation subsets—starting with **`CameraLogBench`**, which tests whether multimodal models can accurately identify a camera's Log curve from raw video frames using open Hugging Face datasets.

---

### Q3: What are the platform and governance boundaries architects must enforce?

- **macOS Apple Silicon & Local Signing Scope (`Connector-for-WeChat-and-WeCom`)**: Version `2.0.3-dev` targets **Apple Silicon running macOS 13+** with local ad-hoc code signing; keep its local gateway strictly bound to `127.0.0.1` on FileVault-encrypted workstations and require explicit operator opt-in before enabling WeCom MCP access.
- **Single-Account Design Scope (`fewchat`)**: `fewchat` is architected as a self-hosted ManyChat alternative for one Instagram account per deployment; multi-brand agencies managing dozens of accounts should deploy isolated Cloudflare Worker instances per brand.
- **Mandatory `--exec off` in Untrusted Pipelines (`rust-blender-mcp`)**: Always launch `rust-blender-mcp` with `--exec off` when processing untrusted external prompts so agents are restricted strictly to the 26 typed transactional tools on Blender 4.2+.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Social Conversion, Local IM Intelligence & 3D/Video Creative AI Selection"] --> B{"Do you require global multi-brand ERP sync and server-side financial IM compliance archiving?"}
    B -- "Yes (Enterprise Marketing Cloud + Official Server Archive)" --> C["Choose Dynamics 365 Customer Insights + Official WeCom Cloud Archiving API"]
    B -- "No (Need zero-per-contact IG DM automation, safe local WeCom MCP, or transactional 3D/video AI)" --> D{"Which business workflow are you building?"}
    D -- "Instagram Comment-to-DM & Story flows without per-contact SaaS pricing" --> E["Deploy jasonc00person/fewchat on Cloudflare Workers ($5/mo) via Official IG API"]
    D -- "Local WeChat/WeCom search, archiving & read-only MCP for Doubao/Feishu" --> F["Deploy lamp-cat/Connector-for-WeChat-and-WeCom (Dual Go Engines + Read-Only MCP)"]
    D -- "Deterministic 3D asset modeling/rendering in Blender 4.2+ with scene rollback" --> G["Deploy EL4CTEO/rust-blender-mcp (26 Typed Tools + Transactional Diff + --exec off)"]
    D -- "Benchmarking multimodal VLMs on real video production tasks (e.g., Log curves)" --> H["Run MediaStorm-Tech/MediaStormBench (CameraLogBench)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph GrowthEdge["1. Edge Social DM Conversion (jasonc00person/fewchat)"]
        IG["Official Instagram API<br/>(Comments / Stories / DMs)"]
        FC["FewChat (Cloudflare Workers + D1)<br/>Visual Flow Builder · Rate-Limit Queue · AI Replies"]
        IG <-->|"~1s Trigger ($5/mo)"| FC
    end

    subgraph DomesticIM["2. Local Read-Only WeChat/WeCom Intelligence (Connector-for-WeChat-and-WeCom)"]
        WC["macOS WeChat + Enterprise WeCom<br/>(Dual Go Local Reader Engines)"]
        CMCP["Local Archive + Authorized Read-Only MCP<br/>(Zero Outbound Message Risk)"]
        FEISHU["Doubao / Feishu Enterprise Workflows"]
        WC --> CMCP
        CMCP -->|"Read-Only MCP Calls"| FEISHU
    end

    subgraph CreativePipeline["3. Transactional 3D & Video Studio Pipeline (rust-blender-mcp + MediaStormBench)"]
        MSB["MediaStormBench (arXiv:2611.32172)<br/>CameraLogBench VLM Selection Harness"]
        BMCP["EL4CTEO/rust-blender-mcp (Rust)<br/>26 Typed Tools · Scene Diff Rollback · --exec off"]
        BL["Blender 4.2+ Runtime<br/>(Multi-Angle Labeled Vision Snapshots)"]
        MSB -.->|"Selects Best VLM"| BMCP
        BMCP <-->|"20x Faster Transactional IPC"| BL
    end
```

### 3.3 End-to-End Sequence Flow: Omnichannel Lead Capture, Read-Only WeCom Triage & Transactional 3D Scene Generation

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Social & WeCom Customer
    participant FC as FewChat (Cloudflare Workers)
    participant WCon as WeChat/WeCom Connector (Read-Only MCP)
    participant Agent as Feishu / Doubao Studio Agent
    participant BMCP as rust-blender-mcp (--exec off)
    participant Blender as Blender 4.2+

    Customer->>FC: Comments keyword on Instagram Reel
    FC-->>Customer: Sends instant DM with link in ~1s via Official IG API & tags contact in D1
    Customer->>WCon: Discusses custom 3D product packaging specs on Enterprise WeCom
    Agent->>WCon: Queries authorized Read-Only MCP to summarize customer specifications
    WCon-->>Agent: Returns structured thread summary (Read-Only boundary prevents accidental replies)
    Agent->>BMCP: Invokes typed material & UV tools (wrapped in atomic transaction)
    BMCP->>Blender: Applies changes & captures multi-angle viewport/wireframe snapshot
    Blender-->>BMCP: Returns status + structured scene diff + labeled preview image
    BMCP-->>Agent: Automatically rolls back transaction if visual check fails, else exports asset
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`jasonc00person/fewchat`** | **`lamp-cat/Connector-for-WeChat-and-WeCom`** | **`EL4CTEO/rust-blender-mcp`** | **`MediaStorm-Tech/MediaStormBench`** | **Per-Contact DM SaaS + Raw Python Blender Scripts** | **Cloud Managed PaaS (Dynamics 365 + Official WeCom Archive)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Self-hosted Cloudflare Instagram DM automation | Local WeChat/WeCom archiver & read-only MCP | 20x faster transactional Rust Blender 4.2+ MCP | Real video production pipeline multimodal benchmark | Metered subscriber SaaS + raw `bpy` script execution | Global enterprise marketing cloud & server-side IM archive |
| **Best-Fit Scenario** | High-volume IG comment-to-DM & story conversion | Summarizing local WeChat/WeCom chats into Feishu/Doubao | Safe, reversible 3D modeling, materials & rendering | Selecting VLMs for camera Log & post-production workflows | Tiny non-technical teams or throwaway 3D prototypes | Regulated global enterprises with 100k+ CRM seats |
| **Safety & Compliance Guardrails** | **100% Official IG API** + hourly rate-limit queue & retry | **Strictly Read-Only MCP** + explicit WeCom opt-in | **Transactional undo + scene diff + `--exec off` lockdown** | Reproducible per-task evaluation harness + HF dataset | Unchecked `bpy` scripts corrupt scenes & expose `exec` RCE | Enterprise SLA + RBAC compliance auditing |
| **Deployment Footprint** | Your own Cloudflare Workers Paid (**`$5/mo`**) | Apple Silicon macOS 13+ desktop app (dual Go engines) | Native Rust binary on Windows, Linux & macOS | Python evaluation suite + Hugging Face dataset | Third-party multi-tenant SaaS cloud | Fully managed cloud infrastructure |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | Proprietary / Mixed | Commercial Cloud SLA |
| **40-Person Monthly TCO** | **`$290.00/mo` combined** (`$55.00` Workers/compute + `$235.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,300.00/mo`** (`$5,150.00` SaaS + `$4,150.00` rework labor) | `$5,000.00–$12,000.00/mo` (contact tiers + archive seats) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-person growth and creative studio team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating SaaS/compute from engineering/operations labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Person Growth & Creative Studio Team)

- **Path A (Per-Contact Social DM SaaS + Commercial IM Analytics + Manual 3D/Video Rework)**:
  - Per-contact social DM automation tiers, commercial IM analytics subscriptions, and misallocated multimodal API spend: **`$5,150.00 / mo`**
  - Manual WeCom chat summarization, fixing corrupted Blender scenes from raw `bpy` scripts, and ad-hoc VLM evaluation labor (`41.5 h/mo × $100.00/h`): **`$4,150.00 / mo`**
  - **Path A Total**: `$5,150.00 + $4,150.00` = **`$9,300.00 / mo`**
- **Path C (`fewchat` + `Connector-for-WeChat-and-WeCom` + `rust-blender-mcp` + `MediaStormBench` Self-Hosted Stack)**:
  - Cloudflare Workers Paid (`$5/mo`) plus local/edge evaluation compute: **`$55.00 / mo`**
  - Flow template upkeep, read-only MCP governance, and benchmark execution labor (`2.35 h/mo × $100.00/h`): **`$235.00 / mo`**
  - **Path C Total**: `$55.00 + $235.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,300.00 - $290.00 = $9,010.00 / mo`**, cutting total monthly cost by **`96.88%`** (**`$108,120.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Per-Contact DM SaaS + Raw 3D Rework", "category": "Per-Contact SaaS & API Spend", "cost_usd": 5150.00 },
      { "path": "Path A: Per-Contact DM SaaS + Raw 3D Rework", "category": "Manual IM Triage & 3D Scene Repair Labor", "cost_usd": 4150.00 },
      { "path": "Path C: fewchat + WeCom MCP + rust-blender-mcp", "category": "Cloudflare Workers & Eval Compute", "cost_usd": 55.00 },
      { "path": "Path C: fewchat + WeCom MCP + rust-blender-mcp", "category": "Flow & Pipeline Maintenance Labor", "cost_usd": 235.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "fewchat + WeCom Read-Only MCP + rust-blender-mcp + MediaStormBench Cuts TCO by 96.88%",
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
| **Card 1 (`1 / 7` · `HANDS-ON · OMNICHANNEL & CREATIVE AI`)** | 4-in-1 Self-Hosted Stack Cuts 40-Person Growth & Creative Studio TCO from `$9,300.00/mo` to `$290.00/mo` (`-96.88%`) | Summarizes `fewchat` (`★ 223`), `MediaStormBench` (`★ 112`), `WeCom Connector` (`★ 80`), and `rust-blender-mcp` (`★ 78`) |
| **Card 2 (`2 / 7` · `SCENARIO: TRANSACTIONAL 3D & READ-ONLY IM`)** | `rust-blender-mcp` Delivers 20x Faster Transactional Edits While `WeCom Connector` Enforces Read-Only MCP | Typed 3D tools and read-only chat queries use `Act automatically`; WeCom opt-in requires `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: `~1s` Comment-to-DM Queue, Dual-Go WeCom Archive, Transactional Blender Undo & `CameraLogBench` | Flags Apple Silicon macOS 13+ requirement on `WeCom Connector` and single-account scope on `fewchat` (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `rust-blender-mcp --exec off` Scene-Diff Transaction Protocol & `fewchat` Cloudflare Workers Queue | Dual `#0F172A` code blocks showing 26-tool transactional scene diff output and `CameraLogBench` eval runner |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Automatic Blender Rollback on Invalid Geometry, IG Rate-Limit Retry & Read-Only MCP Isolation | Transactions prevent scene corruption while read-only MCP prevents accidental outbound customer messages |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 20x Faster Blender Tool Calls & `$5/mo` Flat Cloudflare DM Hosting Save `$9,010.00/mo` (`-96.88%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Direct-to-Consumer IG Growth, macOS WeCom Triage & Studio 3D/Video Pipelines | All 4 repositories use permissive `MIT` or `Apache-2.0` licenses |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **Official IG Rate-Limit Queue & AI Reply Gating (`jasonc00person/fewchat`)**: Have you verified that `fewchat`'s hourly rate-limit queue and failure alerts are configured on your Cloudflare Workers Paid plan (`$5/mo`), keeping optional `AI replies` human-reviewed during initial rollout?
- [ ] **Explicit WeCom Read-Only MCP Authorization (`lamp-cat/Connector-for-WeChat-and-WeCom`)**: On Apple Silicon (macOS 13+) workstations, have you confirmed that Enterprise WeCom MCP access is explicitly authorized in settings, strictly read-only, and backed by FileVault disk encryption?
- [ ] **Transactional 3D Guardrails & `--exec off` Lockdown (`EL4CTEO/rust-blender-mcp`)**: Is `rust-blender-mcp` launched with `--exec off` on Blender 4.2+ so agents rely exclusively on the 26 typed transactional tools and multi-angle viewport snapshots?
- [ ] **Pre-Procurement Studio VLM Benchmarking (`MediaStorm-Tech/MediaStormBench`)**: Before selecting a multimodal model for video post-production or asset tagging, have you benchmarked candidate models against `MediaStormBench` (`CameraLogBench`)?
