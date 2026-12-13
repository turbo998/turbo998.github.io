# Shared Coding-Agent Memory & Guardrails (`gethrbr/harbor`), Multi-Machine Agent Fleet & Commit Provenance (`onejs/team-machine`), RFC 2119 Plain-Text Workflow Contract (`hooosberg/SOP.md`) & Open Medical Agent Ecosystem (`uni-medical/Sage-Med-Harness`) — Enterprise Scenarios, Integration Architecture & Peer Selection FAQ

> **Audience**: Enterprise AI Solution Architects, Regulated Industry (Healthcare/FinTech) DevSecOps Directors, and Platform Engineering Architects.  
> **Shift Round**: 2026-12-13 Night Round 43 (Cumulative Round `R1168`)  
> **Provenance & Data Integrity**: Live GitHub API metrics are labeled `provenance: measured` (because these repositories come from the 14-day high-velocity GitHub Search cohort rather than the HTML daily trending page, `stars_today` is explicitly recorded as `not_measured`); the 40-person regulated healthcare AI and multi-agent platform engineering FinOps TCO model is labeled `provenance: synthetic` (`independently_reproduced=false`).

![2026-12-13 Night Round 43 R1168 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r43-r1168-harbor-teammachine-sopmd-sagemedharness.svg)

---

## ① 📌 Executive Summary (One-Line Selection Verdict)

> **One-Line Verdict**: When engineering and regulated healthcare AI teams struggle with **repeating the same project corrections across Claude Code and Codex because each agent maintains isolated memory, losing track of which agent session produced a specific Git commit across multiple developer machines, multi-step operational workflows failing due to missing `human_signoff` gates or blind rate-limit retries polluting static docs, and building medical AI agents without standardized capability discovery and feedback loops**, adopting **`gethrbr/harbor` (`MIT`, unified desktop app giving all local coding agents one shared memory and guardrail set) + `onejs/team-machine` (`MIT`, Rust daemon orchestrating a fleet of coding agents across machines with mobile iOS question routing and `tm git why commit <sha>` provenance lookup) + `hooosberg/SOP.md` (`MIT`, RFC 2119 plain-text workflow contract and bounded time-decaying routing spec with a zero-dependency validator CLI) + `uni-medical/Sage-Med-Harness` (`CC0-1.0`/`MIT`, open component catalog and workbench for medical AI agents backed by `arXiv:2612.02356`)** (Path C) reduces a 40-person team's monthly TCO from **`$9,600.00/mo`** (Path A commercial fleet SaaS + rule-drift rework + blind retry token waste) to **`$290.00/mo`**—saving **`$9,310.00/mo`** (**`-96.98%`**, or **`$111,720.00/yr`**).

| Evaluation Dimension | Path A: Commercial Cloud Agent Fleet SaaS + Manual Multi-File Rule Sync | Path B: Managed Cloud Workflow Engines (Step Functions) + Custom Git Hooks | Path C (Recommended): Open-Source Shared Memory, Fleet Provenance, SOP Contracts & Medical Harness (`harbor` + `team-machine` + `SOP.md` + `Sage-Med-Harness`) |
| :--- | :--- | :--- | :--- |
| **Cross-Agent Memory & Guardrail Sync** | Correcting Claude Code leaves Codex unaware; engineers maintain duplicate config files | Static Markdown files cannot auto-propagate live conversational corrections | **`gethrbr/harbor` (`MIT`, one app & one shared memory; correct Claude Code once and Codex follows it next turn)** |
| **Multi-Machine Agent Fleet & Commit Audit** | `git blame` shows only a username with zero link to the agent prompt or tool trace | Intrusive custom CI scripts stuffing URLs into commit messages | **`onejs/team-machine` (`MIT`, Rust fleet daemon + iOS question inbox + `tm git why commit <sha>` session lookup)** |
| **Multi-Step SOP Contracts & Rate-Limit Routing** | Stateless agents hammer rate-limited endpoints or corrupt static procedure files | Heavyweight Airflow/Temporal clusters overkill for repo-native agent ops | **`hooosberg/SOP.md` (`MIT`, RFC 2119 3-artifact contract + `human_signoff` + bounded time-decaying routing + 0-dep CLI)** |
| **Medical AI Agent Component Ecosystem** | Ad-hoc clinical prompts lacking structured capability discovery or feedback loops | Expensive proprietary medical LLM appliances | **`uni-medical/Sage-Med-Harness` (`CC0-1.0`/`MIT`, `sagemed-cli` capability catalog + task-feedback workbench)** |
| **40-Person Team Monthly TCO** | **`$9,600.00/mo`** (`$5,350.00` SaaS/tokens + `42.5h [$4,250.00]` labor) | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h [$760.00]` ops) | **`$290.00/mo`** (`$58.00` infra + `2.32h [$232.00]` ops, **`-96.98%` net savings**) |

---

## ② 🎯 Architect & Customer Deep-Dive Q&A

### Q1: When enterprises already use `MCP`, `SKILL.md`, and `AGENTS.md`, what critical gaps do `harbor`, `team-machine`, `SOP.md`, and `Sage-Med-Harness` fill?
- **Plain-English Breakdown**:
  1. **`gethrbr/harbor` ("Correct Claude Code Once, and Codex Follows the Same Rule in Its Next Chat")**: Developers frequently start a feature in Codex (e.g., adding rate limiting to a checkout API) and switch to Claude Code to write tests. Without shared memory, telling one agent `"Use vitest, never jest"` does nothing to stop the other agent from installing `jest` five minutes later. `Harbor Code` runs your local coding agents inside one unified app backed by a single shared memory and guardrail store.
  2. **`onejs/team-machine` (Run a Multi-Machine Fleet of Coding Agents & Ask `tm git why commit <sha>`)**: Wrapping existing agents like Claude Code and Codex via a lightweight Rust daemon on Mac or Linux, `team-machine` provides rolling session summaries, full-text search across all agent actions, an iOS app inbox to answer agent questions from your phone, load-aware worktree placement across machines, and **`tm git why commit <sha>`**—instantly retrieving the exact agent session behind any Git commit.
  3. **`hooosberg/SOP.md` (RFC 2119 Plain-Text Workflow Contracts & Bounded Time-Decaying Routing)**: While `MCP` standardizes tools, `SKILL.md` defines stateless capabilities, and `AGENTS.md` sets repo rules, multi-day cross-session operations (release governance, compliance audits, financial reconciliation) fail between those layers. Published with a Zenodo DOI (`10.5281/zenodo.24857581`) and a zero-dependency Python 3.9+ standard-library CLI (`sop-md`), `SOP.md` separates static procedure contracts, explicit **`human_signoff`** gates, and **bounded time-decaying routing state** so agents gracefully back off from rate-limited or banned endpoints without polluting static documentation.
  4. **`uni-medical/Sage-Med-Harness` (Open Component Ecosystem for Medical AI Agents, `arXiv:2612.02356`)**: Provides a `CC0-1.0` public-domain CLI and capability catalog (`sagemed-cli`) alongside an `MIT`-licensed workbench (`sagemed-harness`) enabling healthcare AI teams to discover clinical capabilities, compose medical agents, and iteratively improve performance through structured task feedback.
- **Selection Boundary**:
  - **Choose Managed Cloud State Machines (Path B: AWS Step Functions / Azure Durable Functions)** when orchestrating high-throughput backend microservices without interactive CLI coding agents or Git worktree lifecycles.
  - **Choose the Self-Hosted Open-Source Stack (Path C)** when you want unified cross-agent memory across Claude Code and Codex, multi-machine agent fleet management with `tm git why commit <sha>` provenance, Git-native RFC 2119 SOP contracts with `human_signoff`, and an open medical agent component harness (`-96.98%` TCO reduction).

### Q2: How do we integrate these four repositories into a 5-layer enterprise architecture for regulated engineering teams?
- **5-Layer Enterprise Integration Architecture**:
  1. **L1 Engineering & Clinical Workbench Plane**: `gethrbr/harbor` desktop app, `onejs/team-machine` web/native/iOS clients, and the `Sage-Med-Harness` workbench.
  2. **L2 SOP Contract & Signoff Gate**: `hooosberg/SOP.md` validates multi-step contracts in CI (`sop-md-validator-sanitizer`), enforces `human_signoff` before irreversible actions, and applies bounded time-decaying cooldowns on external endpoints.
  3. **L3 Shared Memory & Fleet Orchestration Plane**: `harbor` synchronizes learned repo rules across Claude Code and Codex; `team-machine` schedules isolated Git worktrees across developer workstations and servers.
  4. **L4 Domain Catalog & Commit Provenance Plane**: `sagemed-cli` supplies modular clinical capabilities; `tm setup git` links every commit SHA to its originating agent transcript (`tm git why commit <sha>`).
  5. **L5 Telemetry & Evolution Plane**: Feeds task evaluation metrics back into `Sage-Med-Harness` and tracks rate-limit retry savings.

### Q3: What are the key trade-offs and operational guardrails?
- **Strengths**:
  - **End-to-End Auditability from SOP to Commit SHA**: Auditors can verify both the macro workflow contract (`SOP.md` + `human_signoff`) and the micro code change (`tm git why commit <sha>`).
  - **Permissive `MIT` & `CC0-1.0` Licensing**: Zero proprietary lock-in across all four repositories.
- **Limitations & Guardrails**:
  - **Network Isolation for `team-machine` Daemons**: Because `team-machine` is evolving rapidly, pin daemon versions and run multi-machine fleet communication over an encrypted tailnet (Tailscale / WireGuard).
  - **Clinical PHI & Physician Signoff Guardrails (`Sage-Med-Harness`)**: Always pair `Sage-Med-Harness` clinical workflows with `SOP.md` `human_signoff` checkpoints reviewed by licensed clinicians, and scrub PHI from task-feedback logs.

---

## ③ 🧭 Visual Diagrams (Decision Tree + 5-Layer Architecture + Provenance & SOP Sequence)

### 3.1 Cross-Agent Memory, Fleet Provenance, SOP Contracts & Medical Harness Decision Tree

```mermaid
flowchart TD
    A["Enterprise Multi-Agent Governance & Regulated AI Requirement"] --> B{"Primary Architectural Bottleneck?"}
    B -- "Claude Code & Codex Repeat Mistakes Due to Isolated Memories" --> C["Deploy gethrbr/harbor (MIT)<br/>One App + One Shared Memory & Guardrail Store Across Agents"]
    B -- "Managing Agents Across Machines & Tracing Commit Provenance" --> D["Deploy onejs/team-machine (MIT)<br/>Rust Fleet Daemon + iOS Question Inbox + tm git why commit <sha>"]
    B -- "Multi-Step Workflows Need human_signoff & Rate-Limit Cooldowns" --> E["Deploy hooosberg/SOP.md (MIT)<br/>RFC 2119 Plain-Text Contract + Time-Decaying Routing + CI Validator"]
    B -- "Building & Evolving Medical AI Agents from Open Components" --> F["Deploy uni-medical/Sage-Med-Harness (CC0-1.0 / MIT)<br/>sagemed-cli Capability Catalog + Task-Feedback Workbench"]
    B -- "High-Throughput Stateless Microservice Orchestration" --> G["Choose Managed Cloud State Machines (AWS Step Functions / Azure)"]
```

### 3.2 Enterprise 5-Layer Integration Reference Architecture

```mermaid
flowchart TB
    subgraph L1["L1: Engineering, Ops & Clinical Workbench Plane"]
        HARBOR["gethrbr/harbor Desktop (MIT)<br/>Unified Codex ⇄ Claude Code Chat & Rules"]
        TMAPP["onejs/team-machine Clients (MIT)<br/>Terminal / Web / Mac / Linux / iOS Inbox"]
        SAGEUI["Sage-Med-Harness Workbench (MIT)<br/>Medical Agent Builder & Feedback Eval"]
    end

    subgraph L2["L2: SOP Contract & Signoff Gate"]
        SOP["hooosberg/SOP.md Engine (MIT)<br/>RFC 2119 Contract + human_signoff + Time-Decaying Routing"]
        CIGATE["GitHub Actions sop-md Validator & Sanitizer"]
    end

    subgraph L3["L3: Shared Memory & Fleet Orchestration Plane"]
        MEM["Harbor Shared Memory Store<br/>Correct Once (e.g. vitest only) ➔ Enforced Everywhere"]
        DAEMON["Team Machine Rust Daemon<br/>Load-Aware Multi-Host Placement + Auto Worktrees"]
    end

    subgraph L4["L4: Domain Catalog & Commit Provenance Plane"]
        GITWHY["tm git why commit <sha><br/>Instant Commit-to-Session Transcript Provenance"]
        MEDCAT["sagemed-cli Medical Catalog (CC0-1.0)"]
    end

    subgraph L5["L5: Observability & Evolution Plane"]
        OBS["Cooldown Retry Savings + 100% Commit Provenance + Clinical Task Feedback"]
    end

    HARBOR & TMAPP & SAGEUI --> SOP --> CIGATE
    CIGATE --> MEM & DAEMON
    DAEMON --> GITWHY --> OBS
    MEM & MEDCAT --> OBS
```

### 3.3 Cross-Agent Handoff, SOP Signoff & Commit Provenance Audit Sequence

```mermaid
sequenceDiagram
    autonumber
    participant Lead as Healthcare AI Architect (Mac + iOS)
    participant Harbor as gethrbr/harbor (Shared Memory)
    participant TM as onejs/team-machine (Rust Fleet Daemon)
    participant SOP as hooosberg/SOP.md (Contract & Routing)
    participant Sage as uni-medical/Sage-Med-Harness

    Lead->>Harbor: Build clinical verifier API in Codex; tell Claude Code "Use vitest, never jest"
    Harbor-->>Harbor: Persist rule to shared memory; both Codex and Claude enforce vitest automatically
    Lead->>TM: Dispatch multi-step validation across Linux fleet governed by SOP.md contract
    TM->>Sage: Discover & wire clinical verification components via sagemed-cli
    SOP-->>TM: External literature API returns HTTP 429; apply bounded time-decaying cooldown route
    SOP->>Lead: Pause at release human_signoff checkpoint and push question to Team Machine iOS inbox
    Lead-->>TM: Approve on iPhone; commit merges with linked session metadata
    Note over Lead,TM: Compliance Audit: Run `tm git why commit <sha>` to inspect full session & signoff trail
```

---

## ④ 📊 Peer Open-Source vs. Commercial SaaS & Cloud PaaS Decision Matrix

| Dimension | `gethrbr/harbor` | `onejs/team-machine` | `hooosberg/SOP.md` | `uni-medical/Sage-Med-Harness` | Commercial Cloud Fleet SaaS (Devin Fleet / LangGraph Cloud) | Managed Cloud Orchestration (Step Functions / Logic Apps) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / Velocity** | `★ 86` (`7★/d`, `stars_today: not_measured`) | `★ 86` (`12★/d`, `stars_today: not_measured`) | `★ 84` (`9★/d`, `stars_today: not_measured`) | `★ 82` (`7★/d`, `stars_today: not_measured`) | Proprietary per-seat / per-node | Metered per state transition |
| **License** | **`MIT`** | **`MIT`** | **`MIT`** | **`CC0-1.0` (CLI) + `MIT` (Workbench)** | Proprietary commercial contract | Cloud service terms |
| **Core Stack** | TypeScript + Shared Agent Memory | Rust Daemon + Web/Mac/Linux/iOS | Python 3.9+ Stdlib (0 deps) + RFC 2119 | Node.js 24.9+ (`sagemed-cli`) | Hosted Cloud VMs & Dashboards | Cloud JSON/YAML State Machines |
| **Primary Use Case** | Shared memory & guardrails across local coding agents | Multi-machine agent fleet, iOS inbox & `tm git why commit` | Plain-text multi-step SOP contracts, `human_signoff` & cooldown routing | Medical AI capability discovery, assembly & task-feedback evolution | Hosted cloud coding & graph runners | Backend microservice orchestration |
| **Auditability & Openness** | **Very High (Local unified memory)** | **Very High (Commit SHA -> session lookup)** | **Very High (Git-native text + Zenodo DOI)** | **Very High (`CC0-1.0` public domain catalog)** | Low (Vendor cloud lock-in) | Medium (Cloud-specific DSL) |
| **Ops Complexity** | Very Low (Desktop app) | Low (Single `tm` daemon binary) | Very Low (Zero-dependency CLI + Action) | Low (`npm i sagemed-cli`) | Managed (High recurring cost) | Medium (Cloud IAM & triggers) |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO Comparison & 7-Card Report Mapping

### 5.1 40-Person Regulated Healthcare AI & Multi-Agent Platform Engineering Team FinOps TCO Model (`provenance: synthetic`, `independently_reproduced=false`)
- **Team Baseline**: 40-person regulated healthcare AI, compliance DevSecOps, and platform engineering team at **`$100.00/h`**.
- **Path A (Commercial Agent Fleet SaaS + Cross-Agent Rule Drift Rework + Blind Rate-Limit Retry Waste)**:
  - Commercial cloud agent fleet seats, wasted retry tokens on rate-limited endpoints, and proprietary component licenses: **`$5,350.00/mo`**
  - Fixing test/lint regressions from unsynced agent rules, manually reconstructing commit intent for compliance audits, and maintaining ad-hoc medical agent glue: `42.5h/mo × $100.00/h =` **`$4,250.00/mo`**
  - **Path A Monthly Total**: `$5,350.00 + $4,250.00 =` **`$9,600.00/mo`** (**`$115,200.00/yr`**)
- **Path B (Managed Cloud Workflow PaaS + Custom Git Audit Database)**:
  - Managed cloud workflow transitions and audit database instances: **`$1,640.00/mo`**
  - Custom Git hook and state-machine maintenance labor: `7.6h/mo × $100.00/h =` **`$760.00/mo`**
  - **Path B Monthly Total**: `$1,640.00 + $760.00 =` **`$2,400.00/mo`** (**`$28,800.00/yr`**, saving **`$7,200.00/mo`** or **`-75.00%`** vs. Path A)
- **Path C (Self-Hosted `harbor` + `team-machine` + `SOP.md` + `Sage-Med-Harness` Stack)**:
  - Internal fleet relay & CI validation storage: **`$58.00/mo`**
  - Monthly SOP contract updates & medical catalog sync labor: `2.32h/mo × $100.00/h =` **`$232.00/mo`**
  - **Path C Monthly Total**: `$58.00 + $232.00 =` **`$290.00/mo`** (**`$3,480.00/yr`**)
  - **Net Savings vs. Path A**: `$9,600.00 - $290.00 =` **`$9,310.00/mo`** (**`-96.98%`**, or **`$111,720.00/yr`**)

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Commercial Fleet SaaS + Rule Drift", "CostCategory": "SaaS & Retry Token Spend", "MonthlyUSD": 5350 },
      { "Architecture": "Path A: Commercial Fleet SaaS + Rule Drift", "CostCategory": "Engineering & Audit Labor ($100/h)", "MonthlyUSD": 4250 },
      { "Architecture": "Path B: Managed Workflow PaaS + Custom DB", "CostCategory": "SaaS & Retry Token Spend", "MonthlyUSD": 1640 },
      { "Architecture": "Path B: Managed Workflow PaaS + Custom DB", "CostCategory": "Engineering & Audit Labor ($100/h)", "MonthlyUSD": 760 },
      { "Architecture": "Path C: Harbor + TeamMachine + SOP.md + SageMed", "CostCategory": "SaaS & Retry Token Spend", "MonthlyUSD": 58 },
      { "Architecture": "Path C: Harbor + TeamMachine + SOP.md + SageMed", "CostCategory": "Engineering & Audit Labor ($100/h)", "MonthlyUSD": 232 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 40-Person Regulated AI & Multi-Agent Fleet TCO by 96.98% ($9,600 to $290/mo)",
    "subtitle": "Monthly cost breakdown in USD (synthetic model, independently_reproduced=false)",
    "encodings": {
      "x": "Architecture",
      "y": "MonthlyUSD",
      "color": "CostCategory"
    }
  }
}
```

### 5.2 7-Card 4:5 Visual Report Mapping (`workshops/github-trending-radar/cards.en.html`)
- **Card 1 (Overview & Workbench)**: Shows how `R1168` unites shared cross-agent memory, multi-machine commit provenance, RFC 2119 SOP contracts, and medical agent components.
- **Card 2 (Single-Case Deep Dive)**: Traces a feature started in Codex and tested in Claude Code under `gethrbr/harbor` (`Use vitest, never jest`), audited via `tm git why commit <sha>`.
- **Card 3 (Evaluation Matrix)**: Summarizes cross-agent rule retention, commit provenance coverage, `SOP.md` rate-limit backoff accuracy, and clinical task-feedback gains.
- **Card 4 (Under the Hood)**: Contrasts `SOP.md`'s 3-artifact plain-text separation with `team-machine` Git commit attribution hooks.
- **Card 5 (Robustness Check)**: Tests bounded time-decaying routing under sustained HTTP 429/503 faults without polluting static SOP files.
- **Card 6 (Latency)**: Compares manual compliance archaeology (`45 min`) vs. `tm git why commit <sha>` (`< 0.5 s`).
- **Card 7 (My Take)**: Lists `✅ Good fit` vs. `⛔ Not for`, backed by `MIT` and `CC0-1.0` licenses.

---

## ⑥ 🛠️ Enterprise Architecture Review Checklist

- [ ] **Unified Cross-Agent Guardrail Store (`harbor`)**: Are repository-wide testing, linting, and security rules centralized in `gethrbr/harbor` so corrections made in Claude Code automatically apply to Codex and vice versa?
- [ ] **Mandatory Commit-to-Session Attribution (`team-machine`)**: Is `tm setup git` enabled across regulated repositories so compliance reviewers can run `tm git why commit <sha>` on any AI-assisted commit?
- [ ] **CI Enforcement of `SOP.md` & `human_signoff`**: Have you wired `sop-md-validator-sanitizer` into GitHub Actions to validate RFC 2119 step contracts and enforce `human_signoff` checkpoints before production mutations?
- [ ] **Separated Transient Routing State (`SOP.md`)**: Are endpoint cooldowns and rate-limit decays written to `SOP.md`'s transient routing layer rather than mutating static procedure Markdown files?
- [ ] **PHI De-Identification & Clinician Signoff (`Sage-Med-Harness`)**: Are task-feedback logs in `uni-medical/Sage-Med-Harness` scrubbed of PHI and gated by licensed clinician `human_signoff` before clinical deployment?
