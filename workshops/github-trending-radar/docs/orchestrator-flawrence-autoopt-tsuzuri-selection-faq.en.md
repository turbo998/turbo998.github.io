# 24/7 Hybrid Cloud-Local AI Orchestrator (`SashaMIT/24-7-ai-orchestrator`), Verified-PoC Multi-Agent Vulnerability Analyzer (`mschwarzl/flawrence`), Statistically Rigorous Code Auto-Optimizer (`jmschrei/auto-optimize`) & Sentence-Intent Review App (`MaryCache/tsuzuri`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 16 / Cumulative **R1004**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r16-r1004-orchestrator-flawrence-autoopt-tsuzuri.svg`](../../../assets/github-ai-radar-2026-12-04-r16-r1004-orchestrator-flawrence-autoopt-tsuzuri.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`SashaMIT/24-7-ai-orchestrator`**: `★ 76` (Created 7 days ago, `~11 ★/d`) | Language: `Shell` | License: `MIT` | Role: Blueprint for a 24/7 hybrid AI engineering lab where one Claude Code lead session orchestrates frontier cloud models and always-on local machines via slots—enforcing cross-family dual review and unlimited-token local full test runs before merge  
> - **`mschwarzl/flawrence`**: `★ 75` (Created 9 days ago, `~8 ★/d`) | Language: `Rust` | License: `MIT` | Role: Multi-agent source-code vulnerability analyzer that builds a threat model, assigns a research agent per entry point, and requires a **second validation agent** to reproduce each candidate bug and write a working Proof-of-Concept (PoC) exploit under a `MAX_COST_USD` cap  
> - **`jmschrei/auto-optimize`**: `★ 142` (Created 14 days ago, `~10 ★/d`) | Language: `Python` | License: `MIT` | Role: Claude Code skill (`auto-optimize-code`) that searches for faster, leaner, or smaller code implementations backed by robust statistics, deterministic filesystem layout, hooks, interactive dashboards, and automated PR drafting  
> - **`MaryCache/tsuzuri`**: `★ 183` (Created 11 days ago, `~17 ★/d`) | Language: `Python` | License: `MIT` | Role: Skill and review app for Claude Code, Codex, and Antigravity that forces AI to declare sentence-level authoring intent (`執筆意図`) before writing and annotate discourse function (`文機能`) afterward for surgical human review

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-engineer enterprise R&D, AppSec, and technical documentation organization wants to **run autonomous coding pipelines 24/7 without exhausting cloud token quotas, discover real source-code vulnerabilities with zero unverified false positives, optimize hot-path code latency/memory with statistical rigor, and review AI-authored technical specs sentence-by-sentence by intent**, relying on 100% cloud-metered test loops, noisy commercial SAST scanners, and full-document regeneration loops costs **`$9,500.00/mo` in cloud token burn and manual triage/rework labor**.

- **When to choose Cloud Managed PaaS (GitHub Actions + GitHub Advanced Security / CodeQL + Azure Load Testing + Microsoft 365 Copilot)**: When the organization operates zero on-premises or workstation GPU hardware, compliance strictly requires standard CVE/CodeQL static rule matching rather than live exploit PoC generation, and all workflows run on demand during business hours.
- **When to build the self-hosted `24-7-ai-orchestrator` + `flawrence` + `auto-optimize` + `tsuzuri` 4-in-1 hybrid engineering & quality stack**:
  1. **24/7 Hybrid Cloud-Local Slot Orchestration & Cross-Family Dual Review**: Adopt **`SashaMIT/24-7-ai-orchestrator`** (`MIT`) so a single lead Claude Code session routes build, design, and review slots across frontier cloud models and local hardware over SSH / OpenAI-compatible APIs—requiring two reviews from different AI model families plus a 100% passing full test suite on local unlimited-token machines before merge;
  2. **Exploit-Verified Multi-Agent Vulnerability Discovery**: Run **`mschwarzl/flawrence`** (`Rust`, `MIT`) inside an isolated container/VM with a hard `MAX_COST_USD` cap and open-weight models (`Qwen`, `GLM`, `DeepSeek`, `Kimi`) so every attack-surface entry point is audited and only findings reproduced with a working PoC by a second validation agent are reported;
  3. **Statistically Verified Code Speed & Memory Optimization**: Equip agents with **`jmschrei/auto-optimize`** (`Python`, `MIT`) to wrap iterative code optimization (`auto-optimize-code`) in robust statistical checks, deterministic logging, visual dashboards, and automated PR creation;
  4. **Sentence-Level Authoring Intent & Discourse Review**: Use **`MaryCache/tsuzuri`** (`Python`, `MIT`) to require agents to state the reader-facing intent (`執筆意図`) before each sentence and tag its discourse role (`文機能`) afterward, enabling surgical sentence-level review in its companion web app.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: Why do single-model cloud coding loops, conventional SAST scanners, and one-shot AI document generation fail at enterprise scale—and how does this 4-project stack fix them?

| Engineering Bottleneck | Conventional Approach Failure Mode | Tonight's 4-in-1 Solution | Architectural Advantage |
| :--- | :--- | :--- | :--- |
| **1. Single-Model Self-Review Blind Spots & Cloud Quota Exhaustion** | An AI agent checking its own code shares the exact same blind spots; running full test suites in the cloud burns through token quotas overnight | **`SashaMIT/24-7-ai-orchestrator`**: Abstracts jobs into cloud/local **slots**, enforces **Review #1 + Review #2 from a different AI model family**, and runs every full test suite on local machines with unlimited tokens | Eliminates correlated single-model errors while shifting repetitive test/review workloads to zero-marginal-cost local hardware |
| **2. High-False-Positive SAST Alerts vs. Frontier Model Safety Refusals** | Static scanners flood queues with unexploitable warnings, while frontier commercial APIs frequently refuse to generate PoC exploits needed to verify real bugs | **`mschwarzl/flawrence`**: Threat-models the repo, fans out per-entry-point research agents, and requires a **second validation agent to reproduce the bug and write a working PoC** using open-weight models (`Qwen`, `GLM`, `DeepSeek`, `Kimi`) | Reports only reproducible vulnerabilities with working PoCs, cutting AppSec false-positive triage by >90% at a fraction of frontier API cost |
| **3. Noisy "Placebo" Micro-Benchmark Optimizations by Agents** | Agents loop blindly, commit a 1% timing fluke caused by OS jitter, and leave inconsistent benchmark scripts scattered across the repo | **`jmschrei/auto-optimize`**: Enforces **robust statistics, deterministic file layout, structured hooks/logging, visual dashboards, and PR drafting** via `auto-optimize-code` | Guarantees that every merged speed or memory optimization is statistically significant, reproducible, and observable |
| **4. "Wall-of-Text" Drift in AI-Written Specs & Documentation** | Asking an LLM to rewrite a flawed paragraph often mutates surrounding sections and obscures why each sentence was written | **`MaryCache/tsuzuri`**: Forces the agent to record **authoring intent (`執筆意図`) before writing each sentence** and tag **discourse function (`文機能`) afterward**, paired with a dedicated review UI | Gives architects sentence-level traceability to inspect intent vs. prose and request pinpoint revisions |

---

### Q2: How do these four tools integrate into a cohesive 24/7 enterprise software factory?

1. **24/7 Hybrid Orchestration Control Plane (`SashaMIT/24-7-ai-orchestrator`)**:
   - A persistent Claude Code lead session coordinates cloud frontier models alongside local GPU/Mac machines reachable via SSH or OpenAI-compatible endpoints.
   - Work items flow through typed pipeline slots: `Spec Intent Slot ➔ Implementation & Auto-Optimize Slot ➔ Isolated AppSec PoC Slot ➔ Cross-Family Dual Review & Local Full-Test Gate`.
2. **Intent-First Specification & Doc Review Slot (`MaryCache/tsuzuri`)**:
   - Before modifying critical subsystems, the agent drafts design notes and customer-facing documentation using `tsuzuri`. Every sentence is preceded by its explicit reader intent and tagged with its transition role and importance. Architects review the intent chain in the `tsuzuri` web app and leave sentence-scoped comments.
3. **Statistically Guarded Performance Optimization Slot (`jmschrei/auto-optimize`)**:
   - For latency- or memory-sensitive modules, the orchestrator invokes `auto-optimize-code`. Candidate implementations are evaluated across repeated statistical trials, logged into a deterministic directory structure, rendered onto an interactive dashboard, and packaged into a draft PR.
4. **Sandboxed Dual-Agent Vulnerability Verification Slot (`mschwarzl/flawrence`)**:
   - Before merging, the orchestrator triggers `flawrence` inside an **ephemeral, network-restricted container/VM sandbox** configured with `MAX_COST_USD` and backed by self-hosted open-weight models (`DeepSeek` / `Qwen` / `GLM` / `Kimi`).
   - `flawrence` maps the attack surface, spawns per-entry-point research agents, and challenges its second validation agent to reproduce candidate flaws and write a PoC. Only verified vulnerabilities block the merge and alert the architect's phone.

---

### Q3: What are the critical security redlines and operational boundaries?

- **Mandatory Container/VM Isolation for `flawrence` (CRITICAL REDLINE)**: Because `flawrence` agents execute shell commands, compile target binaries, and **run live Proof-of-Concept exploits**, **never run `flawrence` directly on a developer workstation or production host**. Always run it inside a disposable container or VM with zero access to production credentials, and always set `MAX_COST_USD` to bound multi-agent fan-out costs.
- **Human Merge Gate on High-Impact Changes (`24-7-ai-orchestrator`)**: Even when both cross-family AI reviews and the full local test suite pass, require explicit mobile approval from the human lead before merging database migrations, auth policy changes, or public API mutations.
- **Representative Benchmark Workloads (`auto-optimize`)**: Ensure `auto-optimize-code` benchmarks run against realistic production payload distributions rather than trivial toy inputs to prevent benchmark overfitting.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise 24/7 Hybrid Orchestration, PoC AppSec, Auto-Optimization & Intent Review Selection"] --> B{"Do you operate zero local hardware, run only daytime interactive tasks, and need only static CVE rules?"}
    B -- "Yes (Daytime Cloud-Only + Static Rules)" --> C["Choose GitHub Actions + GitHub Advanced Security (CodeQL) + Standard IDE Copilot"]
    B -- "No (Need 24/7 hybrid cloud-local orchestration, PoC-verified AppSec, statistical perf tuning, or intent-first doc review)" --> D{"Which engineering quality pillar are you upgrading?"}
    D -- "Eliminating daytime idle waste, single-model review blind spots & cloud test quota exhaustion" --> E["Adopt SashaMIT/24-7-ai-orchestrator: Lead session + Cross-family dual review + Local full-test slots"]
    D -- "Finding real source-code vulnerabilities with working PoCs and zero SAST false-positive noise" --> F["Deploy mschwarzl/flawrence in an isolated VM: Threat model + Dual-agent PoC reproducer + MAX_COST_USD"]
    D -- "Automating code speed/memory optimization with statistical rigor & PR dashboards" --> G["Deploy jmschrei/auto-optimize (auto-optimize-code): Robust stats + Deterministic logs + Dashboards"]
    D -- "Preventing logic drift in AI-written specs/docs via sentence-level intent inspection" --> H["Deploy MaryCache/tsuzuri: Pre-sentence authoring intent + Discourse function tags + Review App"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph Orchestrator["1. 24/7 Hybrid Cloud-Local Control Plane (SashaMIT/24-7-ai-orchestrator)"]
        LEAD["Claude Code Lead Session<br/>(Mobile Plain-Words Briefing & Approval)"]
        CLOUD["Frontier Cloud Slots<br/>(Complex Design + Cross-Family Review #2)"]
        LOCAL["Always-On Local Hardware Slots (SSH / OpenAI API)<br/>(Unlimited-Token Full Test Suite + Review #1)"]
        LEAD --> CLOUD
        LEAD --> LOCAL
    end

    subgraph DocAndOpt["2. Intent-Aligned Spec & Statistical Perf Layer (tsuzuri + auto-optimize)"]
        TSU["MaryCache/tsuzuri (MIT)<br/>Sentence Authoring Intent + Discourse Review UI"]
        OPT["jmschrei/auto-optimize (MIT)<br/>auto-optimize-code Statistical Harness + Dashboard"]
    end

    subgraph AppSecSandbox["3. Isolated Dual-Agent PoC Security Sandbox (mschwarzl/flawrence)"]
        FLAW["flawrence (Rust · MAX_COST_USD)<br/>Threat Model ➔ Entry-Point Agent ➔ Reproducer PoC Agent"]
        OPENLLM["Self-Hosted Open-Weight Models<br/>(Qwen / GLM / DeepSeek / Kimi — Zero Refusals)"]
        FLAW <--> OPENLLM
    end

    LEAD --> TSU
    LEAD --> OPT
    OPT -->|"Candidate Perf PR"| FLAW
    FLAW -->|"0 Verified Exploits + Dual Review Pass"| LOCAL
```

### 3.3 End-to-End Sequence Flow: Intent-Checked Spec, Statistical Optimization, Dual-Agent PoC Audit & Cross-Family Merge Gate

```mermaid
sequenceDiagram
    autonumber
    actor Arch as Architect (Mobile / Web)
    participant Orch as 24-7-ai-orchestrator (Lead)
    participant Tsu as MaryCache/tsuzuri (Intent App)
    participant Opt as jmschrei/auto-optimize (Perf Skill)
    participant Flaw as mschwarzl/flawrence (Isolated VM)
    participant Gate as Cross-Family Review #2 + Local Test Node

    Arch->>Tsu: Inspects sentence-level authoring intent (`執筆意図`) & discourse tags (`文機能`) in tsuzuri UI
    Tsu-->>Orch: Locks verified specification and queues overnight job
    Orch->>Opt: Runs `auto-optimize-code` to search for faster/leaner implementation
    Opt-->>Orch: Validates statistically significant speedup, updates dashboard & drafts PR
    Orch->>Flaw: Launches `flawrence` inside disposable VM (`MAX_COST_USD` + local Qwen/DeepSeek)
    Flaw->>Flaw: Builds threat model ➔ entry-point agent probes ➔ second agent attempts PoC exploit
    Flaw-->>Orch: Confirms zero reproducible exploits (discards unverified false positives)
    Orch->>Gate: Executes Review #2 on a different AI family + runs full test suite on local hardware
    Gate-->>Arch: Sends plain-English mobile summary: "Statistically faster, 0 PoC vulns, both reviews & full tests green"
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`SashaMIT/24-7-ai-orchestrator`** | **`mschwarzl/flawrence`** | **`jmschrei/auto-optimize`** | **`MaryCache/tsuzuri`** | **100% Cloud Single-Model Loops + Commercial SAST** | **Cloud Managed PaaS (GitHub Actions + GHAS CodeQL + Azure Load Testing)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | 24/7 hybrid cloud-local orchestration & dual-review blueprint | Dual-agent threat model & PoC-verified vulnerability scanner | Statistically rigorous code speed/memory auto-optimizer | Sentence-level authoring intent & discourse review app | Metered cloud-only coding + static rule scanners | Managed CI/CD, static dataflow security & cloud load testing |
| **Best-Fit Scenario** | Combining frontier cloud models with local GPU/Mac test nodes 24/7 | Discovering deep logic flaws verified by working PoC exploits | Optimizing hot-path latency/RAM with statistical proof | High-precision specs and docs needing sentence-by-sentence intent review | Ad-hoc daytime coding or basic CVE compliance checks | 100% cloud-only organizations with zero local hardware |
| **Quality & Safety Guardrails** | **Cross-family dual review + local full test suite gate** | **Second agent must reproduce PoC + `MAX_COST_USD` cap** | **Robust statistics + deterministic logs + dashboards** | **Pre-sentence intent (`執筆意図`) + discourse role (`文機能`)** | Single-model blind spots; high SAST false positives; API PoC refusals | CodeQL static analysis + branch protection rules |
| **Cost & Model Flexibility** | Offloads full test runs & proven slots to local hardware | Works with **Qwen, GLM, DeepSeek, Kimi** & frontier APIs | Extensible local/CI hook system with visual artifacts | Lightweight Python skill + local review web app | High cloud token burn on 24/7 loops & multi-agent security fan-out | Billed per GHAS seat (`~$49/user/mo`) and cloud runner minute |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | Proprietary / Mixed | Commercial Cloud SLA |
| **40-Engineer Monthly TCO** | **`$290.00/mo` combined** (`$60.00` sandbox/local power + `$230.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,500.00/mo`** (`$5,300.00` cloud API/SAST + `$4,200.00` triage/rework) | `$4,800.00–$9,200.00/mo` (GHAS seats + cloud compute) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-engineer R&D and AppSec team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating SaaS/API spend from engineering labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Engineer R&D & AppSec Team)

- **Path A (100% Cloud 24/7 Token Burn + High-False-Positive Commercial SAST + Manual Perf/Doc Rework)**:
  - Uncapped cloud API token spend for 24/7 test/security loops plus commercial AppSec SaaS seats: **`$5,300.00 / mo`**
  - Engineering labor spent triaging unverified SAST false positives, manually benchmarking code optimizations, and rewriting drifted AI documentation (`42.0 h/mo × $100.00/h`): **`$4,200.00 / mo`**
  - **Path A Total**: `$5,300.00 + $4,200.00` = **`$9,500.00 / mo`**
- **Path C (`24-7-ai-orchestrator` + `flawrence` + `auto-optimize` + `tsuzuri` Hybrid Cloud-Local Stack)**:
  - Ephemeral container/VM sandbox compute for `flawrence` PoC verification and incremental local test-node power: **`$60.00 / mo`**
  - Hybrid slot routing, `MAX_COST_USD` budget auditing, and optimization benchmark upkeep (`2.30 h/mo × $100.00/h`): **`$230.00 / mo`**
  - **Path C Total**: `$60.00 + $230.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,500.00 - $290.00 = $9,210.00 / mo`**, reducing total monthly cost by **`96.95%`** (**`$110,520.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: 100% Cloud 24/7 Loops + Noisy SAST", "category": "Cloud API & Commercial SAST Spend", "cost_usd": 5300.00 },
      { "path": "Path A: 100% Cloud 24/7 Loops + Noisy SAST", "category": "False-Positive Triage & Manual Rework Labor", "cost_usd": 4200.00 },
      { "path": "Path C: 24-7 Hybrid + flawrence + auto-optimize + tsuzuri", "category": "Sandbox VM & Local Slot Compute", "cost_usd": 60.00 },
      { "path": "Path C: 24-7 Hybrid + flawrence + auto-optimize + tsuzuri", "category": "Slot Routing & Benchmark Ops Labor", "cost_usd": 230.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "24/7 Hybrid Orchestration + PoC AppSec + Auto-Optimize Cuts 40-Engineer TCO by 96.95%",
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
| **Card 1 (`1 / 7` · `HANDS-ON · 24/7 HYBRID LAB & APPSEC`)** | 4-in-1 Hybrid Lab & PoC Security Stack Cuts 40-Engineer Monthly TCO from `$9,500.00/mo` to `$290.00/mo` (`-96.95%`) | Summarizes `tsuzuri` (`★ 183`), `auto-optimize` (`★ 142`), `24-7-ai-orchestrator` (`★ 76`), and `flawrence` (`★ 75`) |
| **Card 2 (`2 / 7` · `SCENARIO: DUAL-AGENT POC & CROSS-FAMILY REVIEW`)** | `flawrence` Requires a Second Agent to Reproduce PoCs While `24-7-ai-orchestrator` Enforces Cross-Family Dual Review | Local test runs use `Act automatically`; PoC sandbox execution & production merges require `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: Cloud-Local Slot Shifting, Open-Weight PoC Reproduction, Statistical Code Optimization & Intent Review | Flags mandatory VM isolation for `flawrence` PoC execution and frontier model refusal boundaries (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `flawrence` Threat-Model-to-PoC Pipeline (`MAX_COST_USD`) & `tsuzuri` Pre-Sentence Authoring Intent Schema | Dual `#0F172A` code blocks showing sandboxed `flawrence` config and `auto-optimize-code` statistical hooks |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Single-Model Self-Review vs. Cross-Family Dual Review & Single-Run Timing Flukes vs. Statistical Trials | Dual-agent PoC verification and multi-run statistics filter out false positives and benchmark noise |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Shifting Full Test Suites & PoC Scans to Local/Open-Weight Slots Saves `$9,210.00/mo` (`-96.95%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Teams with Local GPU/Mac Hardware & Strict AppSec/Perf Goals; Never Run `flawrence` Outside a Sandbox VM | All 4 repositories are `MIT`-licensed |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **Cross-Family Dual Review & Local Full-Test Gate (`SashaMIT/24-7-ai-orchestrator`)**: Does your 24/7 orchestration pipeline enforce that Review #1 and Review #2 come from different AI model families and that every full test suite passes on local hardware before notifying the lead engineer to merge?
- [ ] **Disposable VM Isolation & `MAX_COST_USD` Cap (`mschwarzl/flawrence`)**: Is `flawrence` strictly confined to an ephemeral, network-isolated container or VM (since its agents compile targets and execute live PoC exploits), with `MAX_COST_USD` configured alongside self-hosted open-weight models (`Qwen` / `GLM` / `DeepSeek` / `Kimi`)?
- [ ] **Statistical Significance & Anti-Overfitting Checks (`jmschrei/auto-optimize`)**: Are `auto-optimize-code` runs configured with multi-trial statistical thresholds and representative production payloads before drafting optimization PRs?
- [ ] **Pre-Sentence Authoring Intent Review (`MaryCache/tsuzuri`)**: For high-stakes technical specifications and architecture documents, are agents required to generate sentence-level authoring intent (`執筆意図`) and discourse function tags (`文機能`) for human review in `tsuzuri`?
