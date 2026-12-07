# 11-CLI Zero-DB ADE & Worktree Orchestrator (`open-mercato/cezar`), DeepSeek Harness Layered Memory & Skill Backtester (`omdsh-dev/dsh-mnemon`), IBM Sovereign Policy-Controlled Agent Harness (`cuga-project/cuga-agent`) & Volcengine AI Search & Tuning CLI (`volcengine/SearchCLI`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 35 / Cumulative Round `R1099`)
> **Covered Repositories**: [`open-mercato/cezar`](https://github.com/open-mercato/cezar) (**`★ 1,226`**, `213 forks`, `MIT`, TypeScript: zero-database [`.ai/cezar/` plain files] 24/7 coding agent orchestrator and ADE reusing your existing **`claude`, `codex`, `copilot`, `cursor`, `agy`, `gemini`, `junie`, `kimi`, `omp`, `opencode`, and `pi` logins** with zero API keys, isolated per-task Git worktrees, **`×2` or `×3` parallel run diff comparison**, child worktree delegation, and native GitHub Issues, Jira, and Linear triggers) · [`omdsh-dev/dsh-mnemon`](https://github.com/omdsh-dev/dsh-mnemon) (**`★ 1,214`**, `90 forks`, `MIT`, TypeScript: composable view-based context and self-evolving skill plugin for **DeepSeek Harness [DSH]** combining **Runtime memory [`USER.md`/`MEMORY.md`], Project Documents, and Memory Spaces [`记忆空间`]** across Mnemon Native + 8 third-party providers, with a per-turn memory read/write bar, one-click brain-mark fact distillation, and **backtested `SKILL.md` drafts [e.g., `Current 40 -> Draft 93 (+53)`]**) · [`cuga-project/cuga-agent`](https://github.com/cuga-project/cuga-agent) (**`★ 1,211`**, `222 forks`, `Apache-2.0`, Python `3.11.5–3.14`: **Configurable Generalist Agent [CUGA]** built with **IBM SiL** for sovereign, policy-controlled enterprise automation across web, APIs, OpenAPI, and MCP—featuring private cloud/air-gapped Kubernetes deployment, disallowed intent blocking, tool-level approval gates, dynamic tool shortlisting, tool-call budgets, and per-run token receipts [`uv run cuga start manager --crm`]) · [`volcengine/SearchCLI`](https://github.com/volcengine/SearchCLI) (**`★ 1,201`**, `40 forks`, `Apache-2.0`, TypeScript: official ByteDance Volcengine open CLI [`vs`] and installable **`Viking skills`** for integrating production AI search, recommendation, and conversational retrieval into agent and business systems with `vs dataset / app / data`, `vs search / recommend / chat run`, and `vs search tune query-generate | plan | run | report` backed by dry-runs, confirmation gates, and read-after-write verification)
> **Core Enterprise Scenarios**: Enterprise engineering, DeepSeek Harness, regulated automation, and AI search teams face four recurring bottlenecks: **(1) developers already pay for Claude, Copilot, Cursor, Codex, and Kimi subscriptions but orchestrators force them to buy separate metered API keys and lack side-by-side `×2 / ×3` worktree diff comparison connected to Jira/Linear; (2) flat memory stores either flood every turn or miss critical facts, while auto-generated `SKILL.md` updates overwrite working skills without quantitative backtesting; (3) regulated enterprises require air-gapped sovereignty, strict tool-call budgets, and intent/approval gates before agents touch CRM or OpenAPI endpoints; and (4) tuning enterprise search and recommendation strategies relies on manual guesswork instead of a reviewable CLI with dry-runs, read-after-write verification, and automated query-generation/tuning loops**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To orchestrate 11 coding CLIs locally or 24/7 on a VPS using existing CLI logins (zero API keys), isolated Git worktrees, `×2 / ×3` diff comparison, and Jira/Linear/GitHub triggers** ➔ Select **[`open-mercato/cezar`](https://github.com/open-mercato/cezar) (`★ 1,226`, `213 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Stores all state as plain files in `.ai/cezar/` (no database), gives every parent or delegated child task its own Git worktree, and lets you review diffs from your phone before merging.
2. **To equip DeepSeek Harness (DSH) with transparent 3-tier memory (`Runtime memory`, `Project Documents`, `Memory Spaces`), per-turn read/write bars, and backtested `SKILL.md` evolution** ➔ Select **[`omdsh-dev/dsh-mnemon`](https://github.com/omdsh-dev/dsh-mnemon) (`★ 1,214`, `90 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Keeps compact `USER.md`/`MEMORY.md` resident while recalling documents and Memory Spaces on demand, and backtests drafted skill improvements (`Current 40 -> Draft 93 [+53]`) before adoption.
3. **To run sovereign, air-gapped-ready enterprise automation across CRM, web, OpenAPI, and MCP with intent blocking, tool shortlisting, approval gates, and per-run budgets** ➔ Select **[`cuga-project/cuga-agent`](https://github.com/cuga-project/cuga-agent) (`★ 1,211`, `222 forks`, `Apache-2.0`, built with IBM SiL)**.
   - **Plain-English Mechanism**: Enterprise generalist harness (`uv run cuga start manager --crm`) that enforces fine-grained execution policies, tool-call budgets, and auditable token receipts on infrastructure you control.
4. **To integrate and auto-tune production AI search, recommendation, and conversational retrieval via a reviewable CLI (`vs`) and installable `Viking skills`** ➔ Select **[`volcengine/SearchCLI`](https://github.com/volcengine/SearchCLI) (`★ 1,201`, `40 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Provides `vs dataset / app / data`, `vs search / recommend / chat run`, and `vs search tune query-generate | plan | run | report` with dry-runs, confirmation gates, and read-after-write verification.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Coding Fleet + Managed Enterprise Automation + Cloud Search Studio, Path B), and Duplicate API Key Spend + Unbacktested Skills + Manual Search Tuning (Path A)?

- **Four-Layer Open-Source 11-CLI Worktree ADE, DSH 3-Tier Memory & Skill Backtester, IBM CUGA Sovereign Policy Harness & Volcengine SearchCLI Stack (Path C)**:
  1. **11-CLI Subscription-Reusing ADE & Worktree Orchestration Layer ➔ `open-mercato/cezar`**: Dispatches Jira/Linear/GitHub tasks across `claude`, `codex`, `copilot`, `cursor`, `gemini`, `kimi`, `opencode`, and `pi` in isolated worktrees with `×2 / ×3` diff comparison.
  2. **DSH Layered Memory & Backtested Skill Evolution Layer ➔ `omdsh-dev/dsh-mnemon`**: Manages Runtime memory, Project Documents, and Memory Spaces while backtesting `SKILL.md` drafts before promotion.
  3. **Sovereign Policy-Controlled Enterprise Action Layer ➔ `cuga-project/cuga-agent`**: Enforces intent blocking, tool-level approvals, tool shortlisting, and call budgets across OpenAPI/MCP/CRM workflows.
  4. **Reviewable AI Search & Recommendation Tuning Layer ➔ `volcengine/SearchCLI`**: Automates dataset onboarding, runtime verification, and bad-case tuning (`vs search tune`) with read-after-write checks.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Coding Fleet + Managed Enterprise Automation + Cloud Search Studio** when your organization uses a single cloud vendor's hosted agents and console-only search management (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **zero-API-key 11-CLI worktree orchestration (`Cezar`), transparent 3-tier DSH memory with backtested skills (`dsh-mnemon`), air-gapped-ready IBM policy governance (`CUGA`), and CLI-driven search/recommendation tuning (`SearchCLI`)**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise engineering and business automation workflow?

1. **Stage 1 — Issue-Driven Parallel Worktree Execution (`open-mercato/cezar`)**:
   - Pull issues from Jira, Linear, or GitHub into `Cezar`, running `×2` candidate implementations across existing `claude` and `codex` CLI logins in separate Git worktrees.
2. **Stage 2 — Layered Memory Recall & Backtested Skill Distillation (`omdsh-dev/dsh-mnemon`)**:
   - Inside DeepSeek Harness sessions, inspect the turn memory bar, click the brain mark to distil new facts into named Memory Spaces, and adopt drafted `SKILL.md` updates only after a positive backtest delta.
3. **Stage 3 — Policy-Gated Enterprise Execution & Search Tuning (`cuga-project/cuga-agent` + `volcengine/SearchCLI`)**:
   - Execute governed CRM/API actions via `CUGA` (with tool-call budgets and approval gates) and run `vs search tune query-generate | plan | run | report` via `SearchCLI`'s `Viking skills` to continuously improve retrieval and recommendation quality.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Hydrate Full Comment Bodies from Detail Endpoints in `open-mercato/cezar`**: Per `Cezar`'s compatibility note, GitHub list rows may omit `body` in upcoming minor releases—always hydrate full text from `/api/v1/github/comments/:kind/:number` (`detail.body`) and keep human merge sign-off mandatory.
  2. **Require Positive Backtest Deltas Before Promoting `SKILL.md` Drafts in `omdsh-dev/dsh-mnemon`**: Never auto-promote a conversation-drafted skill without running `dsh-mnemon`'s backtest evaluation to verify score improvements over the current baseline.
  3. **Enforce Tool Shortlisting, Call Budgets, and Read-After-Write Verification in `cuga-project/cuga-agent` and `volcengine/SearchCLI`**: Bound every `CUGA` run with explicit tool-call budgets and approval gates, and keep `SearchCLI` dry-runs and confirmation gates enabled for production search/recommendation changes.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 35 (R1099) Cezar + dsh-mnemon + CUGA Agent + Volcengine SearchCLI Architecture](../../../assets/github-ai-radar-2026-12-07-r35-r1099-cezar-dshmnemon-cugaagent-searchcli.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 11-CLI ADE, DSH Layered Memory & Skill Backtest, IBM Sovereign CUGA & Volcengine SearchCLI Selection"] --> B{"What is your primary architectural priority?"}
    B -- "Single-cloud console automation without CLI login reuse or air-gapped sovereignty" --> C["Select Cloud Managed PaaS<br/>(Cloud Coding Fleet + Managed Automation + Cloud Search Studio)"]
    B -- "Reuse 11 coding CLI logins in isolated worktrees with x2/x3 diff comparison & Jira/Linear" --> D["Select open-mercato/cezar<br/>(MIT · ★1,226 · Zero-DB .ai/cezar/ · Mobile UI & Child Worktree Delegation)"]
    B -- "Equip DeepSeek Harness with 3-tier visible memory & backtested SKILL.md evolution" --> E["Select omdsh-dev/dsh-mnemon<br/>(MIT · ★1,214 · Runtime/Docs/Memory Spaces + Backtest Evaluation)"]
    B -- "Deploy sovereign/air-gapped enterprise automation with intent blocking & tool budgets" --> F["Select cuga-project/cuga-agent<br/>(Apache-2.0 · ★1,211 · Built with IBM SiL · OpenAPI/MCP Policy Gates)"]
    B -- "Integrate & auto-tune production AI search, recommendation & chat retrieval via CLI" --> G["Select volcengine/SearchCLI<br/>(Apache-2.0 · ★1,201 · vs search tune · Dry-Runs & Viking Skills)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph ADE["1. Cezar 11-CLI Worktree ADE"]
        CEZ["open-mercato/cezar (MIT · ★1.2k)<br/>11 CLI Logins · ×2/×3 Worktree Diffs · Jira/Linear/GitHub"]
    end

    subgraph Memory["2. dsh-mnemon Layered Memory &amp; Skills"]
        CEZ --> MNEM["omdsh-dev/dsh-mnemon (MIT · ★1.2k)<br/>Runtime + Docs + Memory Spaces · Backtested SKILL.md"]
    end

    subgraph Sovereign["3. IBM CUGA Sovereign Policy Harness"]
        MNEM --> CUGA["cuga-project/cuga-agent (Apache-2.0 · ★1.2k)<br/>Intent Blocking · Tool Shortlisting &amp; Budgets · Receipts"]
    end

    subgraph SearchTune["4. Volcengine SearchCLI &amp; Viking Skills"]
        CUGA --> SCLI["volcengine/SearchCLI (Apache-2.0 · ★1.2k)<br/>vs dataset/app/search/recommend · vs search tune Loop"]
    end
```

### 3.3 End-to-End Issue `×2` Worktree Run, `dsh-mnemon` Skill Backtest, `CUGA` Policy Check & `SearchCLI` Tuning Sequence

```mermaid
sequenceDiagram
    participant Lead as Engineering Lead (Desktop / Mobile)
    participant Cez as open-mercato/cezar (11-CLI Worktree Cockpit)
    participant Mnem as omdsh-dev/dsh-mnemon (3-Tier Memory & Skill Backtest)
    participant Cuga as cuga-project/cuga-agent (IBM SiL Policy Harness)
    participant Vs as volcengine/SearchCLI (AI Search & Viking Skills)

    Lead->>Cez: 1. Launch Jira/GitHub task ×2 in isolated Git worktrees using existing CLI logins
    Cez->>Mnem: 2. Recall Layered Memory; backtest drafted SKILL.md (Current 40 -> Draft 93 +53) before adoption
    Mnem->>Cuga: 3. Execute CRM/OpenAPI workflow under CUGA intent guards, tool shortlists & call budgets
    Cuga->>Vs: 4. Run vs search tune (query-generate -> plan -> run -> report) with read-after-write verification
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `open-mercato/cezar` (`★ 1,226`) | `omdsh-dev/dsh-mnemon` (`★ 1,214`) | `cuga-project/cuga-agent` (`★ 1,211`) | `volcengine/SearchCLI` (`★ 1,201`) | Cloud Managed PaaS (`Cloud Fleet + Search Studio`) | Duplicate Keys + Unbacktested Skills + Manual Tuning (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Zero-DB 11-CLI orchestrator & ADE with per-task Git worktrees | Composable 3-tier memory & backtested skill system for DeepSeek Harness | Sovereign, policy-controlled enterprise generalist agent harness (IBM SiL) | Open CLI & `Viking skills` for AI search, recommendation & chat retrieval | Vendor-hosted cloud agent fleet & web search console | Paying twice for CLI subscriptions + API keys, blind skill edits & manual tuning |
| **Key Quantified Metric** | **`★ 1,226`; `11` CLI logins + `×2/×3` diff compare + `0` DB** | **`★ 1,214`; `3` memory tiers + `8+1` providers + skill backtest** | **`★ 1,211`; Python `3.11.5–3.14` + air-gapped K8s + run receipts** | **`★ 1,201`; `4`-step `vs search tune` + read-after-write verify** | 99.9% SLA, managed cloud UI | Double API billing, skill regressions & slow manual search bad-case triage |
| **Best-Fit Scenario** | Running 11 coding CLIs 24/7 on a VPS/laptop connected to Jira/Linear/GitHub | Transparent per-turn memory inspection & verified skill evolution in DSH | Regulated/sovereign enterprise CRM, web, OpenAPI & MCP automation | Automating data onboarding, search/recommendation verification & tuning | Single-cloud console-first teams | Teams burning extra API keys and manually tuning search parameters |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS + Manual Ops |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` self-hosted pods + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` keys/SaaS + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`open-mercato/cezar` `★ 1,226`, `omdsh-dev/dsh-mnemon` `★ 1,214`, `cuga-project/cuga-agent` `★ 1,211`, and `volcengine/SearchCLI` `★ 1,201`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `open-mercato/cezar`'s 11-CLI login reuse, `.ai/cezar/` file storage, and `×2/×3` worktree diff comparison, `omdsh-dev/dsh-mnemon`'s 3-tier memory (`Runtime memory`, `Project Documents`, `Memory Spaces`) and skill backtesting (`Current 40 -> Draft 93 [+53]`), `cuga-project/cuga-agent`'s (IBM SiL) sovereign/air-gapped deployment, intent blocking, tool shortlisting, and per-run receipts, and `volcengine/SearchCLI`'s `vs` commands and `Viking skills` are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise 11-CLI ADE, DSH memory, sovereign policy agent, and AI search tuning team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Duplicate API Keys, Memory Cloud & Search SaaS Spend | Monthly Worktree Setup, Skill Regressions & Search Bad-Case Tuning Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Duplicate API Keys + Unbacktested Skills + Manual Search Tuning** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Coding Fleet + Automation + Search Studio`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`cezar` + `dsh-mnemon` + `cuga-agent` + `SearchCLI`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`open-mercato/cezar` 11-CLI Subscription Reuse & `×2/×3` Worktree Diff Comparison]** Connect `Cezar` to Jira/Linear/GitHub Issues using existing CLI logins, hydrate full comment bodies from `/api/v1/github/comments/:kind/:number`, and run high-stakes tasks `×2` across separate Git worktrees.
- [ ] **[`omdsh-dev/dsh-mnemon` 3-Tier Layered Memory & Mandatory `SKILL.md` Backtest]** Enable `Layered strategy` in DeepSeek Harness and require positive backtest score improvements before adopting drafted `SKILL.md` updates.
- [ ] **[`cuga-project/cuga-agent` Sovereign Policy Gates, Tool Shortlists & Call Budgets]** Configure intent blocking, tool-level approval gates, and per-run tool-call budgets in `CUGA` (`/manage`) before connecting enterprise CRM or OpenAPI tools.
- [ ] **[`volcengine/SearchCLI` Dry-Runs, Read-After-Write Checks & `vs search tune`]** Use `SearchCLI` (`vs`) and `Viking skills` with confirmation gates, read-after-write verification, and `vs search tune query-generate | plan | run | report`.
