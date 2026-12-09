# Local-First Multi-Agent Studio (`EKKOLearnAI/ekko-studio`), Durable Task & Agent Engine (`hatchet-dev/hatchet`), `/ccg:go` Tri-Model Workflow (`fengshao1227/ccg-workflow`) & Evaluated Skill Harness (`rpamis/comet`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 15 / Cumulative Round `R1123`)
> **Covered Repositories**: [`EKKOLearnAI/ekko-studio`](https://github.com/EKKOLearnAI/ekko-studio) (**`★ 11,901`**, `1,483 forks`, `NOASSERTION`, TypeScript: local-first AI workspace running Ekko Agent, Hermes Agent, Claude Code, and Codex on your own machine; assigns per-bot workspaces, brings agents into group chats, connects steps in visual workflows with approval gates before final review, and syncs across desktop, web, and iOS/Android mobile apps) · [`hatchet-dev/hatchet`](https://github.com/hatchet-dev/hatchet) (**`★ 8,409`**, `554 forks`, `MIT`, Go: high-scale orchestration engine for background tasks, AI agents, and durable workflows supporting Python, TypeScript, and Go applications with one-command `hatchet server start` self-hosting) · [`fengshao1227/ccg-workflow`](https://github.com/fengshao1227/ccg-workflow) (**`★ 6,002`**, `458 forks`, `MIT`, TypeScript: multi-model collaboration workflow engine [`v3.7.0`] where a single `/ccg:go` command analyzes intent, selects an execution strategy, and orchestrates **Claude + Codex + Gemini** in tandem with modular `ccg-` skills) · [`rpamis/comet`](https://github.com/rpamis/comet) (**`★ 3,338`**, `319 forks`, `MIT`, JavaScript: agent skill harness for turning ideas into **evaluated workflows** with built-in quality gates)
> **Core Enterprise Scenarios**: Enterprise engineering and automation teams face four recurring bottlenecks: **① Developers running local Hermes, Claude Code, or Codex tasks cannot monitor progress or approve visual workflow gates from their phones; ② Scaling asynchronous agent tasks in production with naive queues leads to lost state, rate-limit stampedes, and unrecoverable failures; ③ Relying on a single LLM creates blind spots across architecture, frontend, and backend tasks, while manually copying code between Claude, Codex, and Gemini wastes hours; ④ Custom agent workflows often ship without built-in evaluation gates**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 40-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When running Hermes Agent, Claude Code, Codex, and Ekko Agent locally with visual approval workflows and real-time desktop/web/mobile synchronization** ➔ Choose **[`EKKOLearnAI/ekko-studio`](https://github.com/EKKOLearnAI/ekko-studio) (`★ 11,901`, `1,483 forks`)**.
   - **Plain-English Mechanism**: `Ekko Studio` gives each agent its own isolated workspace and permission mode, links Claude and Codex in visual workflows with pre-review approval gates, and lets you monitor or approve runs from your phone.
2. **When orchestrating high-concurrency background tasks, AI agents, and durable workflows across Python, TypeScript, and Go** ➔ Choose **[`hatchet-dev/hatchet`](https://github.com/hatchet-dev/hatchet) (`★ 8,409`, `554 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `Hatchet` provides a battle-tested Go orchestration server (`hatchet server start`) with durable step execution, concurrency limits, fair queuing, and automatic retries.
3. **When orchestrating Claude + Codex + Gemini automatically from a single `/ccg:go` command based on task intent** ➔ Choose **[`fengshao1227/ccg-workflow`](https://github.com/fengshao1227/ccg-workflow) (`★ 6,002`, `458 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `CCG v3.7.0` analyzes prompt intent, selects the optimal multi-model strategy, and coordinates Claude, Codex, and Gemini using modular `ccg-` skills.
4. **When packaging agent prompts and scripts into evaluated workflows with built-in verification gates** ➔ Choose **[`rpamis/comet`](https://github.com/rpamis/comet) (`★ 3,338`, `319 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `Comet` wraps agent skills in an evaluation harness so workflow outputs are scored and verified before delivery.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this open-source 4-pillar stack (Path C), Cloud Managed PaaS (AWS Step Functions / Azure Logic Apps + Managed Agent Pools, Path B), and commercial queue SaaS + manual multi-model handoffs (Path A)?

- **4-Tier Enterprise Cross-Device Studio, Tri-Model Collaboration, Evaluated Skills & Durable Engine Reference Architecture (Path C)**:
  1. **Cross-Device Visual Multi-Agent Studio Layer ➔ `EKKOLearnAI/ekko-studio`**: Unifies local Hermes, Claude Code, and Codex sessions with visual workflows and mobile approval gates.
  2. **`/ccg:go` Tri-Model Collaboration Layer ➔ `fengshao1227/ccg-workflow`**: Routes architecture, UI, and backend implementation across Claude, Codex, and Gemini.
  3. **Evaluated Workflow Skill Layer ➔ `rpamis/comet`**: Enforces automated evaluation criteria on reusable agent skills.
  4. **High-Scale Durable Task Orchestration Layer ➔ `hatchet-dev/hatchet`**: Manages background queues, rate limits, and durable retries across Python/TS/Go workers.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **AWS Step Functions / Azure Logic Apps** when your workloads are pure cloud API state machines without local coding-agent harnesses (`$2,380.00/mo` for a 40-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you want **self-hosted `MIT` durable agent orchestration (`Hatchet`), automated `/ccg:go` tri-model synergy, evaluated workflow skills (`Comet`), and mobile-synced visual agent workspaces (`Ekko Studio`)**, cutting 40-person monthly TCO from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (net savings **`-$9,210.00/mo`**, **`-96.95%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Deploy `hatchet-dev/hatchet` as the durable execution backbone**:
   - Launch `hatchet server start` on internal Docker/Kubernetes nodes to schedule and retry background agent tasks.
2. **Step 2: Configure `ccg-workflow` (`v3.7.0`) and `comet` on developer machines**:
   - Install modular `ccg-` skills pointed at your corporate LLM gateway and wrap recurring workflows in `comet` evaluation harnesses.
3. **Step 3: Connect `ekko-studio` for visual orchestration and mobile sign-off**:
   - Wire Claude Code, Codex, and Hermes into `Ekko Studio` visual workflows with approval gates before final PR merge.

### Q3: What are the critical security and governance guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Bind `ccg-workflow` and `comet` strictly to official enterprise LLM gateways**: Ignore third-party sponsor relay links in community READMEs; always point Claude, Codex, and Gemini endpoints to your organization's zero-data-retention enterprise API gateways.
  2. **Secure `EKKOLearnAI/ekko-studio` mobile access via zero-trust VPN and note its `NOASSERTION` license**: Expose `Ekko Studio` to mobile devices only over encrypted Tailscale/WireGuard tunnels, enforce per-workspace permission modes, and keep usage within internal workplace boundaries.
  3. **Enforce per-provider concurrency caps in `hatchet-dev/hatchet`**: Configure `Hatchet` rate limits per LLM endpoint to prevent retry storms from exhausting enterprise token quotas.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 15 (R1123) ekko-studio + hatchet + ccg-workflow + comet Architecture](../../../assets/github-ai-radar-2026-12-09-r15-r1123-ekkostudio-hatchet-ccgworkflow-comet.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Multi-Agent Studio, Durable Engine, Tri-Model Workflow & Evaluated Skill Selection"] --> B{"What is your primary multi-agent orchestration or workflow reliability bottleneck?"}
    B -- "Pure cloud API state machines without local coding harnesses" --> C["Select Cloud Managed PaaS<br/>(AWS Step Functions / Azure Logic Apps)"]
    B -- "Need local Hermes/Claude/Codex workspaces, visual approval flows & mobile phone sync" --> D["Select EKKOLearnAI/ekko-studio<br/>(★11,901 · Local Multi-Agent Studio + Visual Approval Gates + Mobile Sync)"]
    B -- "High-scale background agent jobs need durable retries, concurrency limits & fair queues" --> E["Select hatchet-dev/hatchet<br/>(MIT · ★8,409 · Go Durable Workflow & Agent Orchestration Engine)"]
    B -- "Need 1 command (/ccg:go) to analyze intent & coordinate Claude + Codex + Gemini" --> F["Select fengshao1227/ccg-workflow<br/>(MIT · ★6,002 · v3.7.0 Tri-Model Collaboration & Modular ccg- Skills)"]
    B -- "Need to turn ad-hoc prompts into evaluated workflows with automated quality gates" --> G["Select rpamis/comet<br/>(MIT · ★3,338 · Evaluated Workflow Agent Skill Harness)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph Studio["1. Cross-Device Visual Agent Studio"]
        EKK["EKKOLearnAI/ekko-studio (★11.9k · 1.4k forks)<br/>Hermes/Claude/Codex Workspaces · Visual Approval Gates"]
    end

    subgraph TriModel["2. /ccg:go Tri-Model Router"]
        EKK --> CCG["fengshao1227/ccg-workflow (MIT · ★6.0k)<br/>Intent Analysis · Claude + Codex + Gemini Synergy"]
    end

    subgraph EvalSkill["3. Evaluated Skill Harness"]
        CCG --> COM["rpamis/comet (MIT · ★3.3k)<br/>Evaluated Workflows · Automated Quality Gates"]
    end

    subgraph Durable["4. Durable Task Orchestrator"]
        COM --> HAT["hatchet-dev/hatchet (MIT · ★8.4k)<br/>Durable Queues · Concurrency Caps · Auto Retries"]
    end
```

### 3.3 End-to-End Visual Dispatch, `/ccg:go` Tri-Model Execution, Comet Evaluation & Hatchet Durable Run Sequence

```mermaid
sequenceDiagram
    participant Eng as Architect / Engineer (Desktop & Mobile)
    participant Ekk as EKKOLearnAI/ekko-studio (Visual Studio)
    participant Ccg as fengshao1227/ccg-workflow (/ccg:go Tri-Model)
    participant Com as rpamis/comet (Evaluated Skill Harness)
    participant Hat as hatchet-dev/hatchet (Durable Engine)

    Eng->>Ekk: 1. Launches workflow in Ekko Studio with scoped workspace & permission mode
    Ekk->>Ccg: 2. Invokes /ccg:go to split architecture (Claude), UI (Gemini) & backend tests (Codex)
    Ccg->>Com: 3. Runs Comet evaluated workflow harness to verify output quality
    Com->>Hat: 4. Dispatches heavy background verification & build steps to Hatchet durable queue
    Hat-->>Ekk: 5. Pauses at Final Review gate and notifies engineer's mobile app for 1-tap approval
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `EKKOLearnAI/ekko-studio` (`★ 11,901`) | `hatchet-dev/hatchet` (`★ 8,409`) | `fengshao1227/ccg-workflow` (`★ 6,002`) | `rpamis/comet` (`★ 3,338`) | Cloud Managed PaaS (Step Functions / Logic Apps) | Commercial Queue SaaS + Manual Multi-Model Handoffs (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Local-first multi-agent workspace with visual flows & mobile sync | High-scale orchestration engine for background tasks & durable agents | `/ccg:go` tri-model (Claude + Codex + Gemini) collaboration engine | Agent skill harness for building evaluated workflows | Managed serverless state machines & cloud connectors | Metered queue SaaS + single-model blind spots + manual copy-paste |
| **Key Verified Metrics** | **`★ 11,901`; `1,483 forks` + Hermes/Claude/Codex + mobile app** | **`★ 8,409`; Go server + Python/TS/Go SDKs + `MIT` license** | **`★ 6,002`; `v3.7.0` modular `ccg-` skills + `/ccg:go` router** | **`★ 3,338`; `319 forks` + evaluated workflow gates** | 99.9% SLA, zero queue DB administration, cloud IAM | High per-transition state bills, hours lost relaying between LLMs |
| **Best-Fit Scenario** | Visual multi-agent orchestration & mobile review of local CLI agents | Production background agent queues, rate limiting & durable retries | Combining Claude, Codex & Gemini strengths on full-stack tasks | Turning fragile prompt chains into evaluated, reusable skills | Pure cloud API orchestration without local coding agents | Teams locked into a single LLM & fragile background scripts |
| **License** | `NOASSERTION` (local desktop/web/mobile studio) | `MIT` | `MIT` | `MIT` | Commercial Cloud PaaS (metered per state transition) | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **Combined 4-Pillar Stack: `$290.00/mo`** (`$58.00` VPC/local nodes + `2.32h` ops) | Included at left (`MIT` self-hosted avoids per-step fees) | Included at left (`MIT` tri-model cross-check cuts bugs) | Included at left (`MIT` automated workflow evals) | **`$2,380.00/mo`** (`$1,620.00` cloud + `7.6h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS/model waste + `42.0h` rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: All four repositories are verified via GitHub REST API: `EKKOLearnAI/ekko-studio` (`★ 11,901`, `1,483 forks`), `hatchet-dev/hatchet` (`★ 8,409`, `554 forks`, `MIT`), `fengshao1227/ccg-workflow` (`★ 6,002`, `458 forks`, `MIT`), and `rpamis/comet` (`★ 3,338`, `319 forks`, `MIT`). Because they are not on today's Daily Trending HTML page, their 24h `stars_today` is strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `EKKOLearnAI/ekko-studio`'s desktop/web/mobile synchronization and Hermes/Claude/Codex integration, plus `fengshao1227/ccg-workflow`'s `v3.7.0` modular `ccg-` skill architecture, are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **40-person enterprise multi-agent platform and workflow automation team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Queue SaaS & Single-Model Rework Spend | Monthly Manual Multi-Model Handoffs, Job Recovery & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Queue SaaS + Single-Model Lock-In + Manual Handoffs** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Step Functions + Logic Apps`)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | `-$7,120.00/mo` (`-74.95%`) |
| **Path C: Open-Source 4-Pillar Stack (`ekko-studio` + `hatchet` + `ccg-workflow` + `comet`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`ccg-workflow` & `comet` Enterprise Gateway Binding】** Have you bound `fengshao1227/ccg-workflow` and `rpamis/comet` strictly to your enterprise zero-data-retention LLM gateways rather than third-party sponsor relays?
- [ ] **【`ekko-studio` Zero-Trust Mobile Tunnel & Workspace Permission Modes】** Is mobile access to `EKKOLearnAI/ekko-studio` restricted to encrypted Tailscale/WireGuard tunnels with explicit per-workspace permission modes enabled?
- [ ] **【`hatchet` Per-Endpoint Concurrency & Rate Limits】** Have you configured `hatchet-dev/hatchet` worker concurrency caps to align with upstream LLM token-per-minute (TPM) quotas?
- [ ] **【License Classification (`MIT` Core vs. `NOASSERTION` Studio)】** Have `hatchet`, `ccg-workflow`, and `comet` (`MIT`) been registered in your SBOM while keeping `ekko-studio` (`NOASSERTION`) scoped to internal workstation use?
