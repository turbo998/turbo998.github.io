# Agent Artifact Exhaust Cleaner (`sidharthrajaram/walle`), 12-Engine Side-by-Side Terminal ADE (`Sma1lboy/rove`), Agent-Driven Visual Web Scraper (`gee-fox/geefox`) & 4-Agent AWS Strands/MCP Motor Claims Adjudication Stack (`anandapurva55/agentic-claims-adjudication-aws`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 27 / Cumulative Round `R1047`)
> **Covered Repositories**: [`sidharthrajaram/walle`](https://github.com/sidharthrajaram/walle) (**`★ 283`**, `21 forks`, `MIT`, Swift, `macOS 13+`: Agent Skill, CLI, and menu-bar daemon that cleans up the tens of GB/week of **artifact exhaust**—undo snapshots, half-written git packs, `/tmp` scratch clones, old task worktrees—left behind by Claude Code and Codex while verifying nothing in-use or unpushed is deleted) · [`Sma1lboy/rove`](https://github.com/Sma1lboy/rove) (**`★ 194`**, `14 forks`, `MIT`, TypeScript, `@sma1lboy/rove`, `rove.run`: Agentic Development Environment [ADE] for the terminal where **Claude Code, Codex, Copilot, Gemini CLI, OpenCode, Cursor, Pi, and 12+ engines** work side by side in isolated git worktrees with **automatic session switch to Codex when Claude hits usage limits**, writer+reviewer pairing, and remote/sandbox persistence) · [`gee-fox/geefox`](https://github.com/gee-fox/geefox) (**`★ 207`**, `42 forks`, Dual License [Non-Commercial + Commercial], Python, `geefox.org`: cross-platform [`Windows/Linux/macOS`, `x64/ARM64`] visual web-scraping workbench combining a **visual workflow canvas**, **conversational GeeFox Agent** [auto-recon, node assembly, live browser trial run, sample validation, and schedule card], **anti-detect browser engine**, **incremental dedup cache**, and **reusable `.gfn` custom nodes**) · [`anandapurva55/agentic-claims-adjudication-aws`](https://github.com/anandapurva55/agentic-claims-adjudication-aws) (**`★ 159`**, `23 forks`, `MIT`, Python + React + FastAPI + AWS CDK: full-stack production reference architecture orchestrating **4 specialized Strands Agents** on **Amazon Bedrock [Claude & Amazon Nova]** with **MCP record/policy lookups, policy-clause RAG, Bedrock AgentCore Memory, Guardrails, QLoRA fine-tuning, and Human-in-the-Loop adjuster sign-off**)
> **Core Enterprise Scenarios**: Software engineering, data-engineering, and BFSI (insurance/financial services) teams face four operational bottlenecks: **(1) developer SSDs filling up every week with tens of GB of orphaned agent worktrees, undo snapshots, and `/tmp` clones; (2) single-engine terminal workflows grinding to a halt whenever Claude Code hits a usage limit mid-task; (3) brittle custom scraping scripts that require constant manual XPath debugging whenever target pages change; and (4) slow, error-prone manual insurance claims adjudication across claim forms, repair estimates, damage photos, and policy exclusions**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run Claude Code, Codex, Copilot, Gemini CLI, and 12+ coding agents side by side in isolated git worktrees—with automatic mid-session handoff to Codex when Claude hits a usage limit and side-by-side writer/reviewer pairing** ➔ Select **[`Sma1lboy/rove`](https://github.com/Sma1lboy/rove) (`★ 194`, `14 forks`, `MIT`)**.
   - **Plain-English Mechanism**: An Agentic Development Environment (`@sma1lboy/rove`) in your terminal where a lead agent splits a job across Claude Code and Codex, merges their reports, keeps sessions alive across disconnects or remote sandboxes, and switches engines seamlessly upon quota exhaustion.
2. **To automatically reclaim tens of GB per week of coding-agent artifact exhaust (undo snapshots, scratch `/tmp` clones, stale worktrees, half-written git packs) without ever deleting unpushed or in-use work** ➔ Select **[`sidharthrajaram/walle`](https://github.com/sidharthrajaram/walle) (`★ 283`, `21 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Sits in the macOS menu bar checking every 10 minutes, uses your own local Claude Code or Codex (zero third-party data transfer) to inspect stale artifacts, remembers your `keep`/`skip` preferences across runs (`walle review`), and verifies git push status before deleting.
3. **To generate, trial-run, debug, and schedule anti-detect browser scraping workflows from a single natural-language prompt on a visual node canvas** ➔ Select **[`gee-fox/geefox`](https://github.com/gee-fox/geefox) (`★ 207`, `42 forks`)**.
   - **Plain-English Mechanism**: `GeeFox Agent` scouts the target site, assembles visual extraction/pagination/branch nodes, performs a live browser trial run with per-node JSON and screenshot replay, validates sample quality, and packages reusable `.gfn` components.
4. **To deploy an enterprise-grade, Human-in-the-Loop multi-agent insurance claims adjudication system using 4 Strands Agents, MCP policy/record tools, RAG, AgentCore Memory, Guardrails, and QLoRA** ➔ Select **[`anandapurva55/agentic-claims-adjudication-aws`](https://github.com/anandapurva55/agentic-claims-adjudication-aws) (`★ 159`, `23 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Four role-scoped Strands Agents inspect claim forms, repair estimates, damage photos, and policy clauses via MCP and RAG, recall prior adjudication lessons via Bedrock AgentCore Memory, and present an approve/deny/refer recommendation with exact payout math to a human adjuster in a React/FastAPI console.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component multi-engine ADE, agent exhaust cleaner, visual AI scraper & 4-agent claims adjudication stack (Path C), Cloud Managed Workflows & Dev PaaS (AWS Bedrock Managed Flows + Azure Document Intelligence + GitHub Codespaces, Path B), and commercial scraping/BPO SaaS (Path A)?

- **Four-Layer Open-Source Multi-Engine ADE, Disk Hygiene, Visual Web Scraping & Multi-Agent Claims Adjudication Stack (Path C)**:
  1. **12+ Engine Worktree ADE & Quota Failover Layer ➔ `Sma1lboy/rove`**: Runs Claude Code, Codex, Copilot, and Gemini side by side in isolated git worktrees with automatic quota handoff and writer/reviewer pairing.
  2. **Automated Agent Artifact Exhaust Hygiene Layer ➔ `sidharthrajaram/walle`**: Polls every 10 minutes to safely reclaim tens of GB of orphaned worktrees, `/tmp` clones, and undo snapshots.
  3. **Prompt-to-Canvas Visual Web Scraping Layer ➔ `gee-fox/geefox`**: Generates and replays resilient browser extraction workflows with incremental dedup caching and proxy pools.
  4. **4-Agent BFSI Claims Adjudication Layer (Strands + MCP + RAG + AgentCore + HITL) ➔ `anandapurva55/agentic-claims-adjudication-aws`**:Evaluates claims against policy clauses and external repair benchmarks with mandatory human adjuster sign-off.
- **When to choose Cloud Managed Workflows & Dev PaaS (Path B)?**
  - Choose **AWS Bedrock Managed Flows + Azure Document Intelligence + GitHub Codespaces** when your team operates exclusively in browser-hosted cloud IDEs and processes simple document extraction without custom multi-agent Strands/QLoRA customization (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your organization needs **uninterrupted multi-engine terminal coding (`rove`), automated disk-exhaust cleanup (`walle`), visual self-healing web data pipelines (`geefox`), and a customizable `MIT`-licensed 4-agent claims adjudication architecture (`agentic-claims-adjudication-aws`)**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four tools work together in an enterprise engineering and BFSI claims workflow?

1. **Stage 1 — Multi-Engine Development & Disk Hygiene (`Rove` + `walle`)**:
   - Engineers build and review features side by side in `Rove` across Claude Code and Codex (automatically failing over when one hits usage limits), while `walle` runs in the menu bar to clean up completed worktrees and `/tmp` artifacts every 10 minutes.
2. **Stage 2 — External Parts & Repair-Rate Data Ingestion (`GeeFox`)**:
   - Use `GeeFox Desktop` to visually orchestrate and schedule daily collection of authorized automotive replacement-part prices and repair-shop benchmarks with incremental deduplication.
3. **Stage 3 — 4-Agent Claims Adjudication with Adjuster Sign-Off (`agentic-claims-adjudication-aws`)**:
   - Feed incoming claims, photos, and repair estimates into the 4 Strands Agents, which query policy records via MCP, retrieve policy clauses via RAG, consult AgentCore Memory, and present a grounded payout recommendation to the human claims adjuster.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Keep Human Adjusters in the Loop for All Final Claims Decisions**: In `anandapurva55/agentic-claims-adjudication-aws`, AI agents recommend `approve`, `deny`, or `refer` with supporting policy citations, but regulated insurance compliance requires a licensed human adjuster to make the final binding decision.
  2. **Respect `GeeFox`'s Dual License (`Non-Commercial + Commercial`) & Target-Site Terms**: `gee-fox/geefox` is dual-licensed; obtain a commercial license for commercial production scraping and respect target websites' terms of service and rate limits.
  3. **Run Interactive `walle review` First to Seed Keep/Skip Rules**: Before relying on unattended cleanup, run `walle review` once so `sidharthrajaram/walle` records your project-specific keep/skip preferences alongside its built-in unpushed-git-commit safety check.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 27 (R1047) walle + Rove + GeeFox + Agentic-Claims-AWS Architecture](../../../assets/github-ai-radar-2026-12-06-r27-r1047-walle-rove-geefox-agenticclaims.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agent Disk Cleaner, Multi-Engine Terminal ADE, Visual AI Scraper & 4-Agent Claims Stack Selection"] --> B{"What is your primary dev-workflow, data-collection or BFSI claims bottleneck?"}
    B -- "Cloud-only dev containers & basic OCR flows" --> C["Select Cloud Managed PaaS<br/>(AWS Bedrock Managed Flows + GitHub Codespaces)"]
    B -- "Claude Code & Codex leave tens of GB/week of snapshots & stale worktrees on disk" --> D["Select sidharthrajaram/walle<br/>(MIT · ★283 · macOS 13+ Menu-Bar Cleaner + Unpushed-Code Safety Check)"]
    B -- "Need 12+ coding engines side by side in worktrees with automatic Claude-to-Codex quota failover" --> E["Select Sma1lboy/rove<br/>(MIT · ★194 · @sma1lboy/rove · Terminal ADE + Writer/Reviewer Pairing)"]
    B -- "Need 1-prompt visual web scraping with live trial runs, per-node screenshot replay & .gfn nodes" --> F["Select gee-fox/geefox<br/>(★207 · 42 Forks · GeeFox Agent Visual Canvas + Anti-Detect Browser)"]
    B -- "Need a full-stack 4-agent insurance claims adjudication reference (Strands + MCP + RAG + AgentCore + HITL)" --> G["Select anandapurva55/agentic-claims-adjudication-aws<br/>(MIT · ★159 · 4 Strands Agents + Bedrock Claude/Nova + QLoRA + React/FastAPI/CDK)"]
```

### 3.2 End-to-End Enterprise Multi-Engine Dev, Disk Hygiene, Visual Scraping & Claims Adjudication Architecture

```mermaid
flowchart LR
    subgraph DevADE["1. Multi-Engine ADE & Disk Hygiene Layer"]
        ROVE["Sma1lboy/rove (MIT · ★194)<br/>12+ Engines in Git Worktrees · Quota Failover · Writer + Reviewer"]
        WALLE["sidharthrajaram/walle (MIT · ★283)<br/>10-Min Menu-Bar Check · Cleans Snapshots/Worktrees/tmp Safely"]
        ROVE --> WALLE
    end

    subgraph DataScraper["2. Visual AI Web Scraping Layer"]
        WALLE --> GFOX["gee-fox/geefox (★207 · 42 Forks)<br/>Prompt-to-Canvas · Live Trial Replay · Dedup Cache · .gfn Nodes"]
    end

    subgraph ClaimsAI["3. 4-Agent BFSI Claims Adjudication Layer"]
        GFOX --> CLM["anandapurva55/agentic-claims-adjudication-aws (MIT · ★159)<br/>4 Strands Agents · MCP Lookup + Policy RAG + AgentCore Memory + HITL"]
    end
```

### 3.3 `Rove` Quota Failover, `walle` Artifact Cleanup, `GeeFox` Benchmark Scraping & 4-Agent Claims Adjudication Sequence

```mermaid
sequenceDiagram
    participant Team as Engineer / Data Lead / Claims Adjuster
    participant Rove as Sma1lboy/rove (12-Engine Terminal ADE)
    participant Walle as sidharthrajaram/walle (Artifact Exhaust Cleaner)
    participant GeeFox as gee-fox/geefox (Visual AI Scraper)
    participant Claims as agentic-claims-adjudication-aws (4 Strands Agents)

    Team->>Rove: 1. Run parallel coding & review agents in Rove worktrees; auto-switch to Codex on Claude limit
    Rove->>Walle: 2. Reclaim tens of GB of merged worktrees, /tmp clones & undo snapshots safely via walle
    Team->>GeeFox: 3. Generate & trial-run visual repair-rate scraping workflow with per-node JSON/screenshot replay
    GeeFox->>Claims: 4. Adjudicate claims via 4 Strands Agents (MCP + Policy RAG + AgentCore Memory) & present to human adjuster
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `sidharthrajaram/walle` (`★ 283`) | `Sma1lboy/rove` (`★ 194`) | `gee-fox/geefox` (`★ 207`) | `agentic-claims-adjudication-aws` (`★ 159`) | Cloud Managed PaaS (`Bedrock Flows + Codespaces`) | Commercial Scraping/Claims SaaS + Full Disks (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Agent Skill & macOS menu-bar utility cleaning coding-agent disk exhaust | Multi-engine terminal ADE with worktrees & automatic quota handoff | AI-assisted visual web scraper with anti-detect browser & replay | Full-stack 4-agent motor claims adjudication on AWS Strands/MCP/RAG | Cloud workflow builder & cloud dev VMs | High-cost scraping credits + legacy claims BPO + disk/quota outages |
| **Key Quantified Metric** | **`MIT`; checks every 10 min; reclaims 10s of GB/wk; 0 third-party cloud** | **`MIT`; 12+ engines side by side; auto-switches on rate limits** | **`42 forks`; 1-prompt recon & trial run; per-node JSON/screenshot replay** | **`MIT`; 4 Strands Agents + Bedrock Claude/Nova + AgentCore + QLoRA + CDK** | Managed cloud SLAs & elastic storage | Frequent disk-full stalls, lost quota sessions & brittle XPath scripts |
| **Best-Fit Scenario** | Keeping developer macOS SSDs clean during heavy Claude/Codex usage | Orchestrating multi-engine writer/reviewer pairs & surviving quota caps | Visual, maintainable web data extraction with proxy & dedup management | Building auditable, Human-in-the-Loop insurance & financial adjudication | Cloud-only low-code prototypes | Manual claims review & ad-hoc scraper scripts |
| **License** | `MIT` | `MIT` | Dual License (`Non-Commercial + Commercial`) | `MIT` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` proxy/storage infra + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS/storage + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `sidharthrajaram/walle` (`★ 283`, `21 forks`, `MIT`), `Sma1lboy/rove` (`★ 194`, `14 forks`, `MIT`), `gee-fox/geefox` (`★ 207`, `42 forks`), and `anandapurva55/agentic-claims-adjudication-aws` (`★ 159`, `23 forks`, `MIT`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise software engineering, data collection, and BFSI claims automation team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Scraping SaaS, Claims BPO Software & Extra Workstation Storage | Monthly Manual Disk Cleanup, Quota Context Rebuild, Scraper Fix & Policy Lookup Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Scraping SaaS + Legacy Claims Software + Disk/Quota Rework** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`AWS Bedrock Flows + Doc Intel + Codespaces`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`walle` + `rove` + `geefox` + `agentic-claims-aws`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Interactive `walle review` Calibration on macOS Workstations]** Run `walle review` once on developer Macs so `sidharthrajaram/walle` learns project-specific retention preferences while enforcing unpushed-commit safety checks.
- [ ] **[Worktree Isolation & Writer/Reviewer Pairing in `Rove`]** Configure `Sma1lboy/rove` (`@sma1lboy/rove`) to isolate each agent task in its own git branch/worktree and enable automatic fallback to secondary engines on usage-limit errors.
- [ ] **[Dual-License & Target-Site Compliance in `GeeFox`]** Confirm commercial licensing for commercial production deployments of `gee-fox/geefox` and enforce polite crawl intervals.
- [ ] **[Mandatory Adjuster Sign-Off & Bedrock Guardrails in `agentic-claims-adjudication-aws`]** Keep Human-in-the-Loop adjuster approval mandatory for all claims payouts and denials.
