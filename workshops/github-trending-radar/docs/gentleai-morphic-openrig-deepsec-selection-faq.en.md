# 18-Agent Deterministic Engineering Environment (`Gentleman-Programming/gentle-ai`), Bundled-SearXNG Generative UI Search Engine (`miurla/morphic`), YAML Multi-Harness Agent Rigs (`mvschwarz/openrig`) & Checkpoint-Resumable Agentic Vulnerability Scanner (`vercel-labs/deepsec`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 10 / Cumulative Round `R1074`)
> **Covered Repositories**: [`Gentleman-Programming/gentle-ai`](https://github.com/Gentleman-Programming/gentle-ai) (**`★ 9,820`**, `918 forks`, `MIT`, Go: deterministic engineering environment written in Go that configures **18 AI coding agents** [`Claude Code`, `Cursor`, `OpenCode`, `Codex`, `Pi`, etc.] across macOS, Linux, and Windows with persistent project memory, structured workflows, and verifiable commit evidence) · [`miurla/morphic`](https://github.com/miurla/morphic) (**`★ 9,401`**, `2,384 forks`, `Apache-2.0`, TypeScript: AI-powered search engine with **Generative UI** rendering rich inline components from a streamed JSON spec, **Quick vs. Adaptive** search modes, and a turnkey `docker compose up -d` stack bundling **SearXNG + PostgreSQL + Redis** so zero external search API key is required, alongside OpenAI, Anthropic, Google, Ollama, and Vercel AI Gateway support) · [`mvschwarz/openrig`](https://github.com/mvschwarz/openrig) (**`★ 9,052`**, `793 forks`, `Apache-2.0`, TypeScript: *"A harness wraps a model. A rig wraps your harnesses."* [`@openrig/cli` `v0.7.30`], defining persistent multi-agent teams ["seats" with runtime, model, context, and state] in YAML over `tmux` so `Claude Code`, `Codex`, and `Oh My Pi [OMP]` operate as one system with stable context addresses) · [`vercel-labs/deepsec`](https://github.com/vercel-labs/deepsec) (**`★ 8,692`**, `532 forks`, `Apache-2.0`, TypeScript: Vercel Labs' self-hosted agent-powered vulnerability scanner `npx deepsec init` storing checkpointed state in `.deepsec/` with hard spend/time caps [`--max-cost-usd 100 --max-duration 2h`] and a four-stage pipeline: free **`pnpm deepsec scan`**, AI **`process` / `process --diff`**, false-positive-cutting **`revalidate`**, and **`export --format md-dir`**)
> **Core Enterprise Scenarios**: Enterprise platform, security, and application engineering teams face four recurring bottlenecks: **(1) developers using 18 different coding CLIs and IDEs produce inconsistent commits without shared project memory or verification evidence; (2) commercial AI search subscriptions and search APIs charge high per-seat and per-query fees; (3) coordinating multiple terminal sessions of Claude Code and Codex manually leads to lost context and role confusion; and (4) running high-thinking-level LLMs across large codebases to find deep security bugs can easily burn thousands of dollars or lose progress on network interruption without deterministic cost caps and diff-scoped gates**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To standardize project memory, structured workflows, and commit verification evidence across 18 coding agents (`Claude Code`, `Cursor`, `OpenCode`, `Codex`, `Pi`)** ➔ Select **[`Gentleman-Programming/gentle-ai`](https://github.com/Gentleman-Programming/gentle-ai) (`★ 9,820`, `918 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Instead of forcing developers to abandon their preferred coding CLI, `Gentle-AI` configures all 18 supported agents with a deterministic Go-backed engineering environment that enforces persistent memory and proof of work on every commit.
2. **To self-host a Perplexity-class AI search engine with streamed JSON Generative UI and bundled SearXNG + PostgreSQL + Redis at zero search-API cost** ➔ Select **[`miurla/morphic`](https://github.com/miurla/morphic) (`★ 9,401`, `2,384 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `docker compose up -d` launches `Morphic` alongside `SearXNG`, `PostgreSQL`, and `Redis` out of the box—supporting Quick and Adaptive search modes, Better Auth / Supabase Auth, shareable result URLs, and live Generative UI rendering over local Ollama or cloud LLM providers.
3. **To wrap heterogeneous coding harnesses (`Claude Code`, `Codex`, `Oh My Pi`) into a persistent YAML-defined team ("Rig") with fixed seats and a Lead operator** ➔ Select **[`mvschwarz/openrig`](https://github.com/mvschwarz/openrig) (`★ 9,052`, `793 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Defines agent teams in YAML where each **seat** binds a specific harness runtime, model, role, and persistent context address over `tmux`, observable through a live graph and seat-table TUI.
4. **To uncover deep codebase vulnerabilities using maximum `--thinking-level` models with checkpoint resume, `--max-cost-usd` hard caps, `process --diff` CI gating, and `revalidate` false-positive reduction** ➔ Select **[`vercel-labs/deepsec`](https://github.com/vercel-labs/deepsec) (`★ 8,692`, `532 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Persists scan state inside `.deepsec/` so interrupted multi-worker runs resume without re-analyzing completed files, pairs free pattern matching (`pnpm deepsec scan`) with targeted AI review (`pnpm deepsec process` / `process --diff`) and `revalidate`, and exports coding-agent fix prompts.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (GitHub Advanced Security + Azure AI Search, Path B), and Commercial SAST SaaS + Uncapped Full-Repo LLM Scans (Path A)?

- **Four-Layer Open-Source Engineering Discipline, YAML Rig Orchestration, Gen-UI Search & Budget-Capped AppSec Stack (Path C)**:
  1. **18-Agent Engineering Discipline & Evidence Layer ➔ `Gentleman-Programming/gentle-ai`**: Standardizes memory, workflow rules, and commit evidence across all developer coding agents.
  2. **YAML Multi-Harness Persistent Rig Layer ➔ `mvschwarz/openrig`**: Organizes `Claude Code`, `Codex`, and `OMP` into persistent seats led by an operator agent.
  3. **Bundled-SearXNG Generative UI Search Layer ➔ `miurla/morphic`**: Serves grounded Quick/Adaptive research and CVE lookups with zero external search API fees.
  4. **Checkpoint-Resumable & Cost-Capped AppSec Layer ➔ `vercel-labs/deepsec`**: Runs staged vulnerability discovery (`scan -> process -> revalidate -> export`) and feeds exported fix prompts directly to `OpenRig` seats.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **GitHub Advanced Security + Azure AI Search** when your organization prioritizes turnkey cloud CodeQL/secret scanning and managed vector search (`$2,450.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **deep agentic vulnerability discovery with hard USD spend caps, persistent multi-harness YAML rigs, zero-API-fee SearXNG Generative UI search, and unified 18-agent engineering discipline**—reducing monthly TCO for a 40-person team from `$9,700.00/mo` (Path A) to **`$290.00/mo`** (**`-97.01%`**, saving **`$9,410.00/mo`** or **`$112,920.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — 18-Agent Standardization & Rig Bootstrapping (`gentle-ai` + `openrig`)**:
   - Configure developer machines with `gentle-ai` and install `@openrig/cli` (`v0.7.30` `rigs` skill) on Node.js 22/24 + `tmux` to boot persistent Builder (`Codex`) and Reviewer (`Claude Code`) seats.
2. **Stage 2 — Self-Hosted Grounded Research (`miurla/morphic`)**:
   - Deploy `ghcr.io/miurla/morphic:latest` via Docker Compose (with bundled `SearXNG`, `PostgreSQL`, and `Redis`) so engineers and agents query grounded technical sources without per-query search API charges.
3. **Stage 3 — Cost-Capped Security Scanning & Automated Remediation (`vercel-labs/deepsec`)**:
   - Run `npx deepsec init --max-cost-usd 100 --max-duration 2h` for baseline audits and `pnpm deepsec scan` + `process --diff` + `revalidate` on PRs, exporting verified findings via `pnpm deepsec export --format md-dir --out ./findings` for `OpenRig` seats to patch.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Always Enforce `--max-cost-usd`, `--max-duration`, and `process --diff` in `vercel-labs/deepsec`**: As explicitly documented in `deepsec`'s README, full-repository scans at maximum `--thinking-level` can cost thousands or tens of thousands of dollars on massive codebases. Always set `--max-cost-usd` and `--max-duration` on initial runs, run free `pnpm deepsec scan` first, and use `process --diff` + `revalidate` in routine CI pipelines.
  2. **Account for Skill Reloading and OMP Provider Requirements in `mvschwarz/openrig`**: Adding the `rigs` skill inside an already-running Claude Code session requires either typing `/reload-skills` or reading the newly written `~/project/.claude/skills/rigs/SKILL.md` directly; furthermore, Oh My Pi (`OMP`) is not a standalone kernel provider and requires `Claude Code` or `Codex` to remain signed in.
  3. **Use Node.js 22 (`>= 22.14.0`) on Apple Silicon for `openrig`**: Follow `openrig`'s platform matrix by running Node.js 22 on Apple Silicon Macs and WSL2 + `tmux` on Windows hosts.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 10 (R1074) Gentle-AI + Morphic + OpenRig + Vercel deepsec Architecture](../../../assets/github-ai-radar-2026-12-07-r10-r1074-gentleai-morphic-openrig-deepsec.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 18-Agent Config, Gen-UI Search, YAML Multi-Harness Rigs & Agentic AppSec Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Turnkey cloud CodeQL static analysis & managed Azure search" --> C["Select Cloud Managed PaaS<br/>(GitHub Advanced Security + Azure AI Search)"]
    B -- "Configure 18 coding agents with persistent memory, workflows & commit evidence" --> D["Select Gentleman-Programming/gentle-ai<br/>(MIT · ★9,820 · Go Deterministic Env Across 18 Agents)"]
    B -- "Self-hosted Generative UI search engine with bundled free SearXNG" --> E["Select miurla/morphic<br/>(Apache-2.0 · ★9,401 · Docker Compose SearXNG+PG+Redis + Quick/Adaptive)"]
    B -- "Wrap Claude Code, Codex & OMP into persistent YAML-defined seats over tmux" --> F["Select mvschwarz/openrig<br/>(Apache-2.0 · ★9,052 · v0.7.30 · YAML Rigs + Seat Table TUI)"]
    B -- "Resumable, cost-capped high-thinking vulnerability scanner with revalidate gate" --> G["Select vercel-labs/deepsec<br/>(Apache-2.0 · ★8,692 · .deepsec/ Resume + --max-cost-usd + process --diff)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Env["1. 18-Agent Deterministic Environment"]
        GAI["Gentleman-Programming/gentle-ai (MIT · ★9.8k)<br/>Memory, Workflow &amp; Commit Evidence Across 18 Agents"]
    end

    subgraph Rig["2. YAML Multi-Harness Rig Layer"]
        GAI --> ORIG["mvschwarz/openrig (Apache-2.0 · ★9.0k)<br/>Claude Code + Codex + OMP Persistent Seats · Lead Operator"]
    end

    subgraph Search["3. Bundled-SearXNG Gen-UI Search"]
        ORIG --> MOR["miurla/morphic (Apache-2.0 · ★9.4k)<br/>SearXNG + Postgres + Redis · Streamed JSON Gen-UI"]
    end

    subgraph AppSec["4. Cost-Capped Agentic AppSec Layer"]
        ORIG --> DSEC["vercel-labs/deepsec (Apache-2.0 · ★8.6k)<br/>scan (Free) ➔ process (--diff) ➔ revalidate ➔ export"]
        MOR --> DSEC
    end
```

### 3.3 End-to-End Cost-Capped Vulnerability Scan, Revalidation & OpenRig Remediation Sequence

```mermaid
sequenceDiagram
    participant Sec as AppSec Architect / Tech Lead
    participant Dsec as vercel-labs/deepsec (.deepsec/ Harness)
    participant Mor as miurla/morphic (SearXNG + Gen-UI Search)
    participant Rig as mvschwarz/openrig (YAML Multi-Harness Rig)
    participant Gai as Gentle-AI (Evidence & Memory Gate)

    Sec->>Dsec: 1. Run free pnpm deepsec scan + process --diff (--max-cost-usd 100 --max-duration 2h)
    Dsec->>Dsec: 2. Execute pnpm deepsec revalidate to filter false positives & export ./findings
    Dsec-->>Rig: 3. Route verified vulnerability findings to OpenRig Lead & Codex Builder Seat
    Rig->>Mor: 4. Query self-hosted Morphic (SearXNG Adaptive mode) for CVE & remediation guidance
    Rig->>Gai: 5. Verify fix in Claude Code Reviewer Seat & commit with Gentle-AI evidence trail
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `Gentleman-Programming/gentle-ai` (`★ 9,820`) | `miurla/morphic` (`★ 9,401`) | `mvschwarz/openrig` (`★ 9,052`) | `vercel-labs/deepsec` (`★ 8,692`) | Cloud Managed PaaS (`GHAS + Azure AI Search`) | Commercial SAST SaaS + Uncapped LLM Scans (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Go deterministic environment configuring 18 coding agents | Generative UI AI search engine with bundled SearXNG | YAML multi-harness orchestrator wrapping Claude/Codex/OMP | Checkpoint-resumable agentic security scanner with cost caps | Managed cloud static analysis, secret scanning & search | Per-seat commercial SAST + unbounded full-repo LLM scans |
| **Key Quantified Metric** | **`★ 9,820`; `18` supported agents across Mac/Linux/Win** | **`★ 9,401` (`2,384 forks`); bundled SearXNG + JSON Gen-UI** | **`★ 9,052`; YAML seats + stable context addresses over `tmux`** | **`★ 8,692`; `--max-cost-usd` cap + `scan/process/revalidate`** | 99.9% SLA, native GitHub PR checks, zero host ops | Multi-thousand-dollar uncapped scans, high SAST false positives |
| **Best-Fit Scenario** | Enforcing uniform memory, workflows & commit evidence across tools | Private enterprise AI search portal with zero search-API bills | Long-lived multi-agent coding teams with dedicated role seats | Deep logic vulnerability hunting & diff-scoped CI security gates | Enterprises standardized on GitHub Enterprise & Azure | Ad-hoc teams running unguarded full-repo LLM scans |
| **License** | `MIT` | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$290.00/mo` combined stack** (`$58.00` Docker/infra + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` SAST/scans + `42.5h` triage) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`Gentleman-Programming/gentle-ai` `★ 9,820`, `miurla/morphic` `★ 9,401`, `mvschwarz/openrig` `★ 9,052`, and `vercel-labs/deepsec` `★ 8,692`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Architectural Specifications (`anonymized_reported`, `independently_reproduced=false`)**: `gentle-ai`'s 18-agent support, `miurla/morphic`'s bundled SearXNG + PostgreSQL + Redis Docker Compose stack, `mvschwarz/openrig` (`v0.7.30`)'s YAML seat architecture and Node 22/24 requirements, and `vercel-labs/deepsec`'s `.deepsec/` checkpointing, `--max-cost-usd` / `--max-duration` caps, and `scan -> process -> revalidate -> export` workflow are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise AppSec, AI search, and platform engineering team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly SAST/Search SaaS & Uncapped Scan Spend | Monthly False-Positive Triage, Scan Rerun & Config Drift Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial AppSec SAST + Search SaaS + Uncapped LLM Scans** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`GitHub Advanced Security + AI Search`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`Gentle-AI` + `Morphic` + `OpenRig` + `deepsec`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,410.00/mo` (`-97.01%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`deepsec` Hard Cost/Duration Caps & Diff Gating]** Always pass `--max-cost-usd` and `--max-duration` on initial `npx deepsec init` scans, and enforce `pnpm deepsec scan` + `process --diff` + `revalidate` in routine CI pipelines.
- [ ] **[`OpenRig` Node 22 on Apple Silicon & Skill Reload]** Standardize on Node.js 22 (`>= 22.14.0`) for Apple Silicon Macs running `mvschwarz/openrig`, and read `SKILL.md` directly or run `/reload-skills` when installing `rigs` mid-session.
- [ ] **[`Morphic` Bundled SearXNG & Outbound Privacy Audit]** Deploy `miurla/morphic` with its bundled SearXNG container and verify outbound privacy settings per `docs/PRIVACY.md`.
- [ ] **[`Gentle-AI` 18-Agent Evidence Alignment]** Apply `Gentleman-Programming/gentle-ai` across developer workstations so all 18 supported coding agents follow uniform memory and commit-evidence conventions.
