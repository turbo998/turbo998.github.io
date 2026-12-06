# Parallel DAG Hermes Operating Layer (`rlaope/oh-my-hermes`), Self-Hosted Approval & Cost Runtime (`heymrun/heym`), Cross-Functional Deliverable AI Teammate (`okou-ai/okou`) & Native macOS CodeMap Context Engineer (`repoprompt/repoprompt-ce`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 16 / Cumulative Round `R1036`)
> **Covered Repositories**: [`rlaope/oh-my-hermes`](https://github.com/rlaope/oh-my-hermes) (**`★ 6,417`**, `527 forks`, `MIT`, Python, `npm/oh-my-hermes`: non-invasive parallel operating layer `dag-ulw` for NousResearch's `Hermes Agent` that assigns a dedicated AI coworker with its own skill and model category to each parallel lane—and **never reports planned work as done**) · [`heymrun/heym`](https://github.com/heymrun/heym) (**`★ 2,012`**, `140 forks`, `MIT + Commons Clause`, Python `3.11+` + FastAPI: self-hosted runtime and visual platform `./run.sh` for building, orchestrating, observing, evaluating, and controlling agentic workflows with **approval checkpoints, retries, and real-time model cost visibility**) · [`okou-ai/okou`](https://github.com/okou-ai/okou) (**`★ 1,166`**, `74 forks`, TypeScript: **"Give it a job, not a prompt"** AI teammate connecting across Slack, marketing, sales, and operations tools to pull context, execute workflows, and deliver finished research reports, slide decks, websites, and drafts) · [`repoprompt/repoprompt-ce`](https://github.com/repoprompt/repoprompt-ce) (**`★ 1,004`**, `141 forks`, `Apache-2.0`, Swift / macOS `26+`, `brew install --cask repoprompt-ce`: free, open-source Community Edition of **RepoPrompt**—a signed, notarized native macOS context-engineering app and agent orchestrator with a **bundled MCP server** that curates high-signal context from files, **CodeMaps**, repo structure, and Git diffs)
> **Core Enterprise Scenarios**: Enterprise engineering and business operations teams scaling autonomous agents hit four recurring bottlenecks: **(1) single-threaded agents running tasks sequentially and falsely reporting unexecuted plans as "completed"; (2) custom agent workflows lacking visual orchestration, human approval gates, and per-run cost attribution; (3) marketing, sales, and ops teams struggling with prompt engineering instead of delegating end-to-end deliverables in Slack; and (4) coding agents wasting context windows on irrelevant files without CodeMap and Git-diff curation**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To supercharge NousResearch's `Hermes Agent` with parallel multi-lane AI coworkers (`dag-ulw`), per-lane model routing, and a strict completion gate that never reports planned work as done** ➔ Select **[`rlaope/oh-my-hermes`](https://github.com/rlaope/oh-my-hermes) (`★ 6,417`, `527 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Installed via `omh setup` without patching or replacing Hermes; typing `dag-ulw` dispatches specialist coworkers across parallel lanes (tagging each lane with its optimal model tier) and verifies actual work completion before reporting success.
2. **To self-host a visual and AI-generated workflow runtime with built-in approval checkpoints, automatic retries, MCP integration, and per-execution model cost tracking** ➔ Select **[`heymrun/heym`](https://github.com/heymrun/heym) (`★ 2,012`, `140 forks`, `MIT + Commons Clause`)**.
   - **Plain-English Mechanism**: Launches locally or on-prem via `./run.sh` (Python `3.11+` + FastAPI), giving engineering and ops teams visual workflow composition, human-in-the-loop approval checkpoints, and granular cost observability.
3. **To give marketing, sales, and operations teams a Slack-integrated AI teammate ("Give it a job, not a prompt") that produces finished reports, decks, and websites from existing company tools** ➔ Select **[`okou-ai/okou`](https://github.com/okou-ai/okou) (`★ 1,166`, `74 forks`, TypeScript)**.
   - **Plain-English Mechanism**: Connects directly to the tools your team already uses, gathering cross-system data and executing end-to-end workflows to deliver finished business artifacts.
4. **To curate focused, reviewable repository context from CodeMaps, file trees, and Git diffs in a signed native macOS app with a bundled MCP server** ➔ Select **[`repoprompt/repoprompt-ce`](https://github.com/repoprompt/repoprompt-ce) (`★ 1,004`, `141 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Installed via `brew install --cask repoprompt-ce`, **RepoPrompt CE** assembles high-precision codebase context and exposes a bundled MCP server so CLI and IDE agents understand your architecture before touching code.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component DAG, runtime, ops & context stack (Path C), Cloud Managed Workflow PaaS (Azure AI Foundry Workflows + Microsoft Copilot Studio + Power Automate, Path B), and commercial automation SaaS + paid desktop context tools (Path A)?

- **Four-Layer Open-Source Context Engineering, Parallel DAG, Governed Runtime & Business Deliverable Stack (Path C)**:
  1. **Native macOS CodeMap Context & MCP Layer ➔ `repoprompt/repoprompt-ce`**: Curates exact files, CodeMaps, and Git diffs and serves them to coding agents over its bundled MCP server.
  2. **Multi-Lane Parallel DAG Execution Layer ➔ `rlaope/oh-my-hermes`**: Runs parallel AI coworker lanes (`dag-ulw`) over Hermes Agent with per-lane model selection and anti-hallucination completion checks.
  3. **Self-Hosted Visual Workflow, Approval & Cost Layer ➔ `heymrun/heym`**: Orchestrates deterministic and agentic workflows with human approval checkpoints, retries, and cost telemetry.
  4. **Cross-Functional Deliverable Teammate Layer ➔ `okou-ai/okou`**: Delivers finished research, reports, decks, and web assets in Slack from existing business tools.
- **When to choose Cloud Managed Workflow PaaS (Path B)?**
  - Choose **Microsoft Copilot Studio + Power Automate + Azure AI Foundry** when your enterprise is standardized on low-code M365 cloud connectors with zero self-hosted containers (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your team wants **free `Apache-2.0` native macOS CodeMap context engineering (`RepoPrompt CE`), parallel multi-lane Hermes execution (`oh-my-hermes`), and self-hosted approval/cost-tracked workflows (`Heym`)**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four components integrate end-to-end in production?

1. **Stage 1 — Precision Context Curation (`repoprompt/repoprompt-ce`)**:
   - Engineers curate relevant CodeMaps, repo trees, and Git diffs in `RepoPrompt CE` and expose them via its bundled MCP server.
2. **Stage 2 — Parallel Multi-Lane Engineering (`rlaope/oh-my-hermes`)**:
   - Invoke `dag-ulw` in Hermes so `oh-my-hermes` assigns parallel coworkers with lane-appropriate models and verifies that every lane completes real work rather than stopping at a plan.
3. **Stage 3 — Governed Workflow Execution & Business Handoff (`heymrun/heym` + `okou-ai/okou`)**:
   - Route cross-system deployment and business workflows through `Heym` (enforcing human approval checkpoints and cost tracking), and trigger `Okou` in Slack to compile release notes, customer decks, and operational reports.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Ensure `RepoPrompt CE` Is on `v1.0.2 (build 3)` or Later**: As documented upstream, if an early `1.0.0 (build 1)` installation fails during Sparkle auto-update, manually replace `/Applications/RepoPrompt CE.app` with the signed `v1.0.2 (build 3)` release DMG before resuming in-app updates.
  2. **Assign Tiered Models per Lane in `oh-my-hermes`**: Map high-reasoning frontier models only to complex architectural lanes in `omh setup` and assign fast, low-cost models to documentation and boilerplate lanes to optimize token spend.
  3. **Respect `MIT + Commons Clause` on `heymrun/heym`**: `rlaope/oh-my-hermes` (`MIT`) and `repoprompt/repoprompt-ce` (`Apache-2.0`) are fully permissive; `heymrun/heym` carries `MIT + Commons Clause` (free for internal self-hosting, prohibiting commercial resale of Heym as a hosted service).

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 16 (R1036) Oh-My-Hermes + Heym + Okou + RepoPrompt-CE Architecture](../../../assets/github-ai-radar-2026-12-06-r16-r1036-ohmyhermes-heym-okou-repopromptce.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Parallel Hermes DAG, Governed Workflow Runtime, Ops Teammate & macOS Context Engineering Selection"] --> B{"What is your primary engineering or business workflow bottleneck?"}
    B -- "Low-code M365 cloud automation with zero self-hosted containers" --> C["Select Cloud Managed PaaS<br/>(Copilot Studio + Power Automate + Azure AI Foundry)"]
    B -- "Single-lane Hermes is slow & reports plans as done; need parallel dag-ulw lanes" --> D["Select rlaope/oh-my-hermes<br/>(MIT · ★6,417 · 527 Forks · Parallel Coworker Lanes + Truth Gate)"]
    B -- "Need self-hosted visual workflows with approval checkpoints, retries & cost tracking" --> E["Select heymrun/heym<br/>(MIT+Commons · ★2,012 · FastAPI Visual Runtime + Approval Checkpoints)"]
    B -- "Marketing/sales/ops need a Slack teammate delivering finished reports, decks & sites" --> F["Select okou-ai/okou<br/>(★1,166 · Give it a job, not a prompt · Cross-Tool Deliverables)"]
    B -- "Need a signed native macOS app & bundled MCP server for CodeMap/Git-diff context" --> G["Select repoprompt/repoprompt-ce<br/>(Apache-2.0 · ★1,004 · Native macOS 26+ Context Engineer & MCP)"]
```

### 3.2 End-to-End Enterprise Context, Parallel DAG & Governed Workflow Architecture

```mermaid
flowchart LR
    subgraph Context["1. Native macOS CodeMap Context"]
        RP["repoprompt/repoprompt-ce (Apache-2.0 · ★1.0k)<br/>macOS 26+ App · CodeMaps + Git Diffs · Bundled MCP Server"]
    end

    subgraph DAG["2. Parallel Multi-Lane DAG Layer"]
        RP --> OMH["rlaope/oh-my-hermes (MIT · ★6.4k · 527 Forks)<br/>dag-ulw Parallel Coworkers · Per-Lane Model Routing · Truth Gate"]
    end

    subgraph Runtime["3. Approval & Cost Workflow Runtime"]
        OMH --> HM["heymrun/heym (★2.0k · Python FastAPI)<br/>Visual/AI Workflows · Approval Checkpoints · Cost Visibility"]
    end

    subgraph BizTeam["4. Cross-Tool Deliverable Teammate"]
        HM --> OK["okou-ai/okou (★1.1k · TypeScript)<br/>Slack & SaaS Integration · Reports, Decks & Websites"]
    end
```

### 3.3 CodeMap Curation, `dag-ulw` Parallel Execution, Heym Approval & Okou Delivery Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer / Ops Lead
    participant RP as repoprompt/repoprompt-ce (CodeMap MCP)
    participant OMH as rlaope/oh-my-hermes (dag-ulw Lanes)
    participant Heym as heymrun/heym (Governed Runtime)
    participant Okou as okou-ai/okou (Deliverable Teammate)

    Eng->>RP: 1. Curate focused CodeMaps, repo structure & Git diffs in native macOS app
    RP->>OMH: 2. Hand context via bundled MCP to Hermes & trigger dag-ulw parallel lanes
    OMH->>OMH: 3. Execute specialist coworkers in parallel & verify real completion (never plan-as-done)
    OMH->>Heym: 4. Trigger production workflow, pause at Approval Checkpoint & log model cost
    Eng->>Heym: 5. Approve checkpoint release
    Heym->>Okou: 6. Dispatch Okou in Slack to assemble finished release report, deck & docs
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `rlaope/oh-my-hermes` (`★ 6,417`) | `heymrun/heym` (`★ 2,012`) | `okou-ai/okou` (`★ 1,166`) | `repoprompt/repoprompt-ce` (`★ 1,004`) | Cloud Managed PaaS (`Copilot Studio + Power Automate`) | Commercial Workflow SaaS + Paid Apps (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Parallel multi-lane operating layer (`dag-ulw`) for Hermes Agent | Self-hosted visual workflow runtime with approvals & cost tracking | Cross-tool AI teammate delivering finished reports, decks & websites | Native macOS CodeMap context-engineering app & bundled MCP server | Cloud low-code workflow automation & conversational bots | Per-task commercial automation SaaS + proprietary desktop apps |
| **Key Quantified Metric** | **`527 forks`; parallel lane model routing + anti-fake-done gate** | **`./run.sh` self-hosted FastAPI; approval checkpoints + cost ledger** | **Slack + cross-SaaS execution delivering finished artifacts** | **`141 forks`; `Apache-2.0` signed macOS `26+` app + bundled MCP** | Managed M365 connectors & enterprise SLAs | Per-step SaaS billing, sequential bottlenecks & manual prompt packing |
| **Best-Fit Scenario** | Parallelizing complex multi-step engineering tasks on Hermes Agent | Self-hosting governed agent workflows with human approval gates | Automating end-to-end marketing, sales & ops deliverables in Slack | Curating high-signal CodeMap & diff context for CLI/IDE coding agents | Standardized M365 cloud approval flows | Small teams paying per-seat/per-task SaaS fees |
| **License** | `MIT` | `MIT + Commons Clause` (Free self-hosting) | `NOASSERTION` (Open source) | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,250.00` SaaS/apps + `42.5h` manual rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `rlaope/oh-my-hermes` (`★ 6,417`, `527 forks`, `MIT`), `heymrun/heym` (`★ 2,012`, `140 forks`, `MIT + Commons Clause`), `okou-ai/okou` (`★ 1,166`, `74 forks`), and `repoprompt/repoprompt-ce` (`★ 1,004`, `141 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise engineering, workflow governance, and business operations team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Workflow SaaS, Paid Context Apps & Uncurated Token Spend | Monthly False-Done Re-Verification, Manual Context Packing & Ops Handoff Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Workflow SaaS + Paid Desktop Context Apps + Sequential Runs** | `$5,250.00` | `42.5h` | `$4,250.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Copilot Studio + Power Automate`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`oh-my-hermes` + `heym` + `okou` + `repoprompt-ce`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Per-Lane Model Tiering & Truth Gate in `oh-my-hermes`]** Configure `omh setup` to route routine lanes to cost-efficient models while enforcing the strict completion gate so planned work is never reported as done.
- [ ] **[Mandatory Approval Checkpoints in `Heym`]** Place `heymrun/heym` approval checkpoints and cost ceilings on all workflows that trigger external writes or high-cost model loops.
- [ ] **[Signed `v1.0.2+` Baseline for `RepoPrompt CE`]** Install `repoprompt/repoprompt-ce` (`>= v1.0.2 build 3`) via `brew install --cask repoprompt-ce` and connect CLI/IDE agents to its bundled MCP server.
- [ ] **[Least-Privilege OAuth Scopes for `Okou`]** Scope `okou-ai/okou` Slack and SaaS connectors to authorized channels and project folders.
- [ ] **[License Governance]** Use `MIT / Apache-2.0`-licensed `oh-my-hermes` and `repoprompt-ce` for commercial redistribution, and run `heymrun/heym` (`MIT + Commons Clause`) as an internal self-hosted platform.
