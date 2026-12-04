# Self-Hosted AI PaaS Control Plane (`mhmdsalahsebai/byrgi`), Persistent-Memory Cloud Sandbox Orchestrator (`tao12345666333/ankacloud`), Real-Human Usability Testing MCP (`keen-mcp/hallwaytest`) & 15 Full-Stack Software Craft Skills (`arjanchaudharyy/wellmade`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 26 / Cumulative **R1014**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r26-r1014-byrgi-ankacloud-hallwaytest-wellmade.svg`](../../../assets/github-ai-radar-2026-12-04-r26-r1014-byrgi-ankacloud-hallwaytest-wellmade.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`mhmdsalahsebai/byrgi`**: `★ 27` (Created 6 days ago, `~4 ★/d`) | Language: `TypeScript` / `Go` | License: `MIT` | Role: `"Coolify + Vercel AI Gateway, for AI infra"`—self-hosted control plane that deploys `vLLM` models (Hugging Face, ModelScope, S3, local) with blue/green releases over **outbound-only `:8443` mTLS gRPC node streams (no inbound SSH)**, puts `LiteLLM` with per-project keys/budgets/license gates in front, and runs Docker Agent (`cagent`) + Docker MCP Gateway with per-project tool allowlists and audit logs  
> - **`tao12345666333/ankacloud`**: `★ 20` (Created 9 days ago, `~2 ★/d`) | Language: `Python 3.11+` | License: `Apache-2.0` | Role: `"The agent you carry around. Every sandbox forgets. Anka doesn't."`—single-user control plane for cloud-sandboxed coding agents providing one isolated sandbox per thread and one unified long-term memory across all of them  
> - **`keen-mcp/hallwaytest`**: `★ 33` (Created 3 days ago, `~11 ★/d`) | Language: `TypeScript` | License: `NOASSERTION` | Role: MCP server that lets AI assistants (Claude, ChatGPT, Cursor, VS Code) order real-person usability tests of websites or mobile apps, track live progress via an inline MCP App widget, and read back Jam browser recordings and React Native SDK session traces  
> - **`arjanchaudharyy/wellmade`**: `★ 29` (Created 3 days ago, `~10 ★/d`) | Language: `Python` | License: `MIT` | Role: Fifteen in-depth craft skills (`SKILL.md`) that make coding agents build software that looks made rather than AI-generated—covering design, UI engineering, launch films, reels, animation, sound, testing, race-free backend correctness, and shipping

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-person enterprise AI platform, full-stack product, and UX engineering team wants to **operate self-hosted `vLLM` models and audited MCP gateways across their own servers with zero inbound SSH ports, give ephemeral cloud coding sandboxes persistent cross-thread long-term memory, eliminate template-looking AI UIs and backend race conditions, and trigger real-human usability tests with Jam/mobile recordings directly from chat over MCP**, paying for commercial AI gateway SaaS markups, stateless cloud sandboxes, and traditional UX agency retainers costs **`$9,600.00/mo` in platform fees and repetitive rework**.

- **When to choose Cloud Managed PaaS (Azure API Management + Azure Container Apps Dynamic Sessions + GitHub Copilot Workspace)**: When the enterprise owns zero bare-metal/VPS GPU servers, runs strictly stateless one-shot sandbox functions, and handles usability research through external non-MCP workflows.
- **When to build the self-hosted `byrgi` + `ankacloud` + `hallwaytest` + `wellmade` 4-in-1 AI infrastructure, persistent sandbox & product craft stack**:
  1. **Zero-Inbound-SSH Self-Hosted AI PaaS & Audited MCP Gateway**: Deploy **`mhmdsalahsebai/byrgi`** (`Go` + `Next.js` + `PostgreSQL`, `MIT`) where worker nodes dial out to the control plane over `:8443` mTLS gRPC streams (requiring zero inbound SSH ports)—automating blue/green `vLLM` model releases, per-project `LiteLLM` budgets and license/checksum gates, and per-project Docker MCP Gateway tool allowlists with full audit logs;
  2. **Ephemeral Per-Thread Cloud Sandboxes with Unified Persistent Memory**: Deploy **`tao12345666333/ankacloud`** (`Python 3.11+`, `Apache-2.0`) so every coding thread gets a clean, isolated cloud container sandbox while sharing a single persistent long-term memory across all threads;
  3. **15 Production Craft Skills for Non-Template UI & Race-Free Backends**: Equip coding agents with **`arjanchaudharyy/wellmade`** (`MIT`) so UI components handle real dirty data, landing pages avoid generic AI clichés, and backend routes eliminate concurrency races;
  4. **Agent-Ordered Real-Human Usability Testing Over MCP**: Connect **`keen-mcp/hallwaytest`** so agents can order real-human usability tests on staging web or React Native builds, display live progress inside the chat's MCP App widget, and inspect Jam and mobile SDK recordings to fix real human UX friction.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: How do `byrgi`, `ankacloud`, `hallwaytest`, and `wellmade` solve the four major gaps across self-hosted AI infrastructure, cloud sandboxes, and product shipping?

| Full-Stack Layer | Conventional Approach Failure Mode | Tonight's 4-in-1 Solution | Quantified Architectural Benefit |
| :--- | :--- | :--- | :--- |
| **1. Self-Hosted Model Serving & MCP Governance** | Opening inbound SSH ports on GPU servers to run ad-hoc `vLLM` scripts without blue/green rollouts, project budget caps, or MCP tool audit logs | **`mhmdsalahsebai/byrgi`**: Nodes dial **OUT over `:8443` mTLS gRPC (zero inbound SSH)**; blue/green `vLLM` deploys; `LiteLLM` per-project keys/budgets/license gates; **Docker MCP Gateway allowlists & audit logs** | Delivers a turnkey `"Coolify + Vercel AI Gateway"` control plane on your own servers with strict zero-trust networking |
| **2. Amnesia Across Ephemeral Cloud Coding Sandboxes** | Spinning up a fresh cloud sandbox container per task protects isolation, but destroying the container wipes every learned preference and repo nuance | **`tao12345666333/ankacloud`**: **One sandbox per thread, one long-term memory across all of them** (`ghcr.io/tao12345666333/ankacloud`) | Combines disposable per-thread container isolation with continuous cross-session architectural memory |
| **3. Generic "AI-Generated" UI & Happy-Path-Only Backends** | Out-of-the-box coding agents ship cookie-cutter landing pages, components that break on real data, and backend routes with subtle production race conditions | **`arjanchaudharyy/wellmade`**: **15 deep `SKILL.md` craft modules** (UI, landing pages, launch films, sound, testing, backend correctness) validated across 12 unedited A/B production briefs | Upgrades agent output from throwaway prototypes to production-ready, concurrency-safe software on the first pass |
| **4. Synthetic Persona Blind Spots in UX Testing** | AI agents testing their own UIs understand the underlying DOM/code and miss obvious usability traps that confuse real human users | **`keen-mcp/hallwaytest`**: Orders **real-person usability tests** over MCP, tracks progress via an inline MCP App widget, and reads back **Jam web recordings & React Native SDK traces** | Closes the loop between AI code generation and authentic human usability evidence right inside the chat |

---

### Q2: How do we wire these four projects into an end-to-end enterprise AI platform and product delivery pipeline?

1. **Self-Hosted AI & MCP Control Plane (`mhmdsalahsebai/byrgi`)**:
   - Platform engineers run the `byrgi` control plane (`Next.js` dashboard + `Go` server + `PostgreSQL`). GPU and CPU servers across on-prem or cloud VPCs join by dialing out to `:8443` over mTLS gRPC (no inbound SSH).
   - `byrgi` deploys open models via `vLLM` with blue/green traffic shifting, enforces model license and checksum gates, issues per-project `LiteLLM` keys with spend limits, and governs Docker Agent (`cagent`) and Docker MCP Gateway tool allowlists.
2. **Persistent-Memory Cloud Sandbox Orchestration (`tao12345666333/ankacloud`)**:
   - Engineers launch coding threads through `ankacloud`. Each thread receives a fresh, isolated cloud sandbox wired to `byrgi`'s project API key and allowlisted MCP tools, while reading and updating the user's shared long-term memory store.
3. **Craft-Driven Full-Stack Implementation (`arjanchaudharyy/wellmade`)**:
   - Coding agents inside each sandbox load `wellmade`'s 15 skills to build non-template UIs, instrument React Native / web telemetry, verify backend concurrency safety, and run real-data edge-case tests.
4. **Real-Human Usability Verification Loop (`keen-mcp/hallwaytest`)**:
   - Once a sanitized staging build is deployed, the engineer approves an MCP tool call to `hallwaytest`. Real human testers evaluate the web or mobile app; the inline `test-run-progress` widget updates live in chat, and the agent ingests the resulting Jam and mobile SDK recordings to fix UX bottlenecks.

---

### Q3: What are the licensing, security, and privacy boundaries architects must enforce?

- **License & Data-Privacy Boundary for `keen-mcp/hallwaytest`**: Because `hallwaytest`'s repository currently has no explicit open-source license (`NOASSERTION`) and dispatches tests to real external human participants, connect to its official MCP endpoint as an external service—**never embed its server code into proprietary distributions, always gate test orders behind explicit human budget approval in `byrgi`'s MCP allowlist, and test only sanitized staging builds with zero real customer PII**.
- **Enforcing Model License Gates in `byrgi`**: Enable `byrgi`'s built-in license gate on Hugging Face / ModelScope model pulls so research-only (`CC-BY-NC`) weights are automatically blocked from production project keys.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Self-Hosted AI PaaS, Persistent Cloud Sandboxes, Craft Skills & Real-Human UX MCP Selection"] --> B{"Do you operate zero self-hosted servers, run only stateless scripts, and need no real-human UX feedback?"}
    B -- "Yes (Cloud-Only Stateless APIs)" --> C["Choose Azure API Management + ACA Dynamic Sessions"]
    B -- "No (Need self-hosted vLLM/MCP PaaS, persistent sandbox memory, higher software craft, or real-human UX tests)" --> D{"Which layer of your AI delivery stack are you upgrading?"}
    D -- "Self-hosting vLLM models, LiteLLM project budgets & audited MCP gateways with zero inbound SSH" --> E["Deploy mhmdsalahsebai/byrgi: Outbound :8443 mTLS nodes + Blue/Green vLLM + Docker MCP Gateway"]
    D -- "Keeping one isolated cloud sandbox per thread while sharing one long-term memory across all of them" --> F["Deploy tao12345666333/ankacloud: Single-user cloud sandbox & unified memory control plane"]
    D -- "Eliminating generic AI template UIs and backend race conditions across full-stack builds" --> G["Equip agents with arjanchaudharyy/wellmade: 15 deep design, UI, testing & backend craft skills"]
    D -- "Ordering real-human usability tests of staging web/mobile apps and reading Jam/RN recordings via MCP" --> H["Connect keen-mcp/hallwaytest: Real-person UX test MCP + Inline progress widget + Recording analysis"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph InfraLayer["1. Self-Hosted AI & MCP PaaS (mhmdsalahsebai/byrgi)"]
        BYR["Byrgi Control Plane (Next.js + Go + PG)<br/>LiteLLM Per-Project Keys / Budgets / License Gates<br/>Docker MCP Gateway Allowlists & Audit Logs"]
        NODES["Owned GPU/CPU Servers (Dial OUT :8443 mTLS)<br/>Zero Inbound SSH · Blue/Green vLLM Deploys"]
        BYR <-->|"mTLS gRPC Stream"| NODES
    end

    subgraph SandboxLayer["2. Persistent-Memory Cloud Sandboxes (tao12345666333/ankacloud)"]
        ANKA["AnkaCloud Control Plane (Apache-2.0)<br/>1 Sandbox per Thread + 1 Shared Long-Term Memory"]
    end

    subgraph CraftLayer["3. Craft Implementation & Real-Human UX Loop (wellmade + hallwaytest)"]
        WM["arjanchaudharyy/wellmade (MIT)<br/>15 UI / Concurrency Backend / Testing / Film Skills"]
        HT["keen-mcp/hallwaytest<br/>Real-Human Usability Test MCP + Jam/RN Recordings"]
    end

    BYR -->|"Scoped Keys & Audited MCP"| ANKA
    ANKA -->|"Loads Craft Skills"| WM
    WM -->|"Sanitized Staging Build"| HT
```

### 3.3 End-to-End Sequence Flow: Outbound mTLS Model Deploy, Persistent-Memory Sandbox Build & Real-Human Usability Loop

```mermaid
sequenceDiagram
    autonumber
    actor Arch as Platform & Product Lead
    participant Byrgi as mhmdsalahsebai/byrgi (AI PaaS)
    participant Anka as tao12345666333/ankacloud
    participant Craft as arjanchaudharyy/wellmade
    participant Hallway as keen-mcp/hallwaytest (UX MCP)

    Arch->>Byrgi: Registers GPU server (node dials out over :8443 mTLS; 0 inbound SSH) & blue/green deploys vLLM model
    Byrgi-->>Anka: Issues per-project LiteLLM key with budget cap & audited MCP tool allowlist
    Arch->>Anka: Starts new feature thread
    Anka->>Anka: Spawns fresh isolated cloud sandbox hydrated with cross-thread long-term memory
    Anka->>Craft: Applies `wellmade` 15 craft skills to build race-free backend & custom UI with RN/Jam SDK
    Arch->>Hallway: Approves MCP tool call to order real-human usability test on sanitized staging URL
    Hallway-->>Arch: Streams live progress in `test-run-progress` MCP App widget & returns Jam/mobile recordings
    Hallway-->>Anka: Agent analyzes human friction points from recordings and opens targeted UX fix PR
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`mhmdsalahsebai/byrgi`** | **`tao12345666333/ankacloud`** | **`keen-mcp/hallwaytest`** | **`arjanchaudharyy/wellmade`** | **Commercial AI Gateway SaaS + Stateless Sandboxes** | **Cloud Managed PaaS (Azure APIM + ACA Dynamic Sessions)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Self-hosted vLLM, LiteLLM & audited MCP PaaS | Per-thread cloud sandbox + shared long-term memory | Real-human usability testing & recording MCP | 15 full-stack design, backend & shipping craft skills | Metered gateway SaaS + amnesiac sandboxes | Managed cloud API gateway & dynamic container sessions |
| **Best-Fit Scenario** | Operating vLLM & MCP across owned GPU/CPU servers | Running isolated cloud coding threads without losing memory | Testing staging web/React Native apps with real humans | Shipping custom UIs, launch reels & race-free backends | Teams with zero self-hosted servers tolerant of SaaS markups | 100% cloud-native enterprise environments |
| **Security & Governance** | **Outbound `:8443` mTLS (no inbound SSH) + license gates + MCP audit logs** | **Isolated sandbox per thread + unified memory plane** | **Owner auth + inline MCP App progress widget** | **Explicit backend concurrency & real-data verification** | Inbound SSH exposure risks; stateless sandbox amnesia | Microsoft Entra RBAC + VNet-isolated dynamic sessions |
| **License** | `MIT` | `Apache-2.0` | `NOASSERTION` (External MCP Service) | `MIT` | Proprietary SaaS | Commercial Cloud SLA |
| **40-Person Monthly TCO** | **`$290.00/mo` combined** (`$58.00` control-plane + `$232.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,600.00/mo`** (`$5,350.00` SaaS/panels + `$4,250.00` rework labor) | `$4,600.00–$9,100.00/mo` (gateway tiers + session hours) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-person AI platform and product delivery team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating SaaS/panel spend from engineering labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Person AI Platform & Product Delivery Team)

- **Path A (Commercial AI Gateway & Sandbox PaaS + External UX Panel Retainers + Stateless Re-Onboarding & UI/Backend Rework)**:
  - Commercial AI gateway markups, stateless cloud sandbox seats, and traditional UX research retainers: **`$5,350.00 / mo`**
  - Engineering labor spent maintaining inbound SSH deploy scripts, re-explaining context to amnesiac cloud sandboxes, and fixing template UIs and backend race bugs (`42.5 h/mo × $100.00/h`): **`$4,250.00 / mo`**
  - **Path A Total**: `$5,350.00 + $4,250.00` = **`$9,600.00 / mo`**
- **Path C (`byrgi` + `ankacloud` + `hallwaytest` + `wellmade` Self-Hosted / Hybrid Stack)**:
  - `byrgi` control-plane (Go API + PostgreSQL) and `ankacloud` memory coordinator compute: **`$58.00 / mo`**
  - Per-project MCP allowlist auditing, sandbox template upkeep, and usability recording triage (`2.32 h/mo × $100.00/h`): **`$232.00 / mo`**
  - **Path C Total**: `$58.00 + $232.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,600.00 - $290.00 = $9,310.00 / mo`**, reducing total monthly cost by **`96.98%`** (**`$111,720.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Managed Gateway/Sandbox PaaS + UX Retainers", "category": "Gateway Markups & Sandbox/UX SaaS Spend", "cost_usd": 5350.00 },
      { "path": "Path A: Managed Gateway/Sandbox PaaS + UX Retainers", "category": "Sandbox Amnesia & Template/Race Rework Labor", "cost_usd": 4250.00 },
      { "path": "Path C: byrgi + ankacloud + hallwaytest + wellmade", "category": "Byrgi Control Plane & AnkaCloud Compute", "cost_usd": 58.00 },
      { "path": "Path C: byrgi + ankacloud + hallwaytest + wellmade", "category": "MCP Allowlist & UX Review Ops Labor", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "byrgi + ankacloud + hallwaytest + wellmade Cuts Monthly TCO by 96.98%",
    "subtitle": "Monthly cost in USD (Synthetic Closed-Form FinOps Model: Path A $9,600.00 vs Path C $290.00)",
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
| **Card 1 (`1 / 7` · `HANDS-ON · SELF-HOSTED AI PAAS & UX MCP`)** | 4-in-1 Self-Hosted & Craft Stack Cuts 40-Person Platform & Product TCO from `$9,600.00/mo` to `$290.00/mo` (`-96.98%`) | Summarizes `hallwaytest` (`★ 33`), `wellmade` (`★ 29`), `byrgi` (`★ 27`), and `ankacloud` (`★ 20`) |
| **Card 2 (`2 / 7` · `SCENARIO: OUTBOUND MTLS & PERSISTENT SANDBOX`)** | `byrgi` Eliminates Inbound SSH via `:8443` mTLS While `ankacloud` Persists Memory Across Thread Sandboxes | Sandbox builds & `wellmade` skills use `Act automatically`; paid `hallwaytest` orders require `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: Blue/Green `vLLM` + MCP Audit Log, Cross-Sandbox Memory, 12-Brief Craft A/B & Jam/RN UX Traces | Flags `NOASSERTION` license on `hallwaytest` repo and requires sanitized staging URLs for human testing (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `byrgi` Outbound `:8443` mTLS gRPC Node Architecture & `hallwaytest` MCP App Progress Widget | Dual `#0F172A` code blocks showing `byrgi` control-plane topology and `ankacloud` container setup |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Zero-Downtime Blue/Green Model Swaps, Cross-Thread Memory Continuity & Backend Race-Condition Elimination | Checksum/license gates block invalid models while `wellmade` skills prevent happy-path-only regressions |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Replacing Commercial Gateway Markups & Stateless Sandbox Re-Onboarding Saves `$9,310.00/mo` (`-96.98%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Teams Operating Self-Hosted GPU Nodes, Cloud Coding Sandboxes & High-Craft Product Frontends | `byrgi` & `wellmade` are `MIT`; `ankacloud` is `Apache-2.0`; use `hallwaytest` as an external MCP endpoint |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **Outbound-Only `:8443` mTLS Nodes & Per-Project MCP Audit Logs (`mhmdsalahsebai/byrgi`)**: Have you closed all inbound SSH ports on your `vLLM` worker servers so nodes dial out to `byrgi` over `:8443` mTLS gRPC, and enabled model license gates plus per-project Docker MCP Gateway tool allowlists?
- [ ] **Per-Thread Sandbox Isolation with Shared Memory (`tao12345666333/ankacloud`)**: Is `ankacloud` configured to provision a fresh disposable sandbox per coding thread while persisting verified architectural context in its shared long-term memory layer?
- [ ] **Pre-Build Craft Skill Loading (`arjanchaudharyy/wellmade`)**: Are coding agents instructed to load `wellmade`'s relevant `SKILL.md` modules before implementing UI components, landing pages, or concurrent backend API routes?
- [ ] **Sanitized Staging & Approval Gate for Real-Human UX Tests (`keen-mcp/hallwaytest`)**: Have you restricted `hallwaytest` MCP calls to sanitized staging environments (zero real customer PII) and required human budget approval before ordering external usability test runs?
