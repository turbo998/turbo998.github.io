# AWS 7-Harness AI-DLC Workflows (`awslabs/aidlc-workflows`), Self-Hosted Voice AI Platform (`dograh-hq/dograh`), Git Session Trails CLI (`entireio/cli`) & Vercel Zero-Idle Durable Workflow SDK (`vercel/workflow`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 13 / Cumulative Round `R1121`)
> **Covered Repositories**: [`awslabs/aidlc-workflows`](https://github.com/awslabs/aidlc-workflows) (**`★ 6,480`**, `1,170 forks`, `MIT-0`, TypeScript: official AWS Labs **AI-Driven Development Life Cycle [`AI-DLC v2.11.5`]** adaptive workflow steering rules with a single harness-neutral core running natively across **Claude Code, Kiro CLI, Kiro IDE, Codex CLI, Cursor, opencode, and GitHub Copilot**) · [`dograh-hq/dograh`](https://github.com/dograh-hq/dograh) (**`★ 6,362`**, `1,662 forks`, `BSD-2-Clause`, Python: 100% open-source, self-hostable alternative to Vapi and Retell featuring a visual voice workflow builder, automated voice agent testing harness, and flexible BYO LLM/TTS/STT integration) · [`entireio/cli`](https://github.com/entireio/cli) (**`★ 5,398`**, `515 forks`, `MIT`, Go: Git workflow CLI for agent-human collaboration that captures every coding agent session [Claude Code, Codex, Cursor, Copilot CLI, OpenCode, Antigravity, Factory AI Droid, Pi] as a commit-linked checkpoint [`entire-brain`] and renders a scored **`Trails` heads-up display [HUD]** instead of raw diffs) · [`vercel/workflow`](https://github.com/vercel/workflow) (**`★ 2,560`**, `419 forks`, `Apache-2.0`, TypeScript: official Vercel durable workflow SDK [`npm install workflow`] that persists step progress, retries failed steps, provides built-in observability, and **suspends workflows without consuming compute while waiting**)
> **Core Enterprise Scenarios**: Enterprise engineering and customer-experience teams face four recurring bottlenecks: **① Developers using different harnesses (Claude Code, Copilot, Cursor, Kiro, Codex) follow inconsistent SDLC rules; ② Once an AI-generated PR is committed to Git, the agent's reasoning transcript and evaluation context vanish, leaving reviewers to decipher massive raw diffs; ③ Commercial voice AI platforms (Vapi/Retell) charge steep per-minute platform markups on top of model costs and cannot be self-hosted in private VPCs; ④ Long-running TypeScript agent workflows waiting on human approvals or webhooks burn idle compute hours**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 40-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When enforcing a single, verifiable AI-Driven Development Life Cycle (`AI-DLC`) across Claude Code, GitHub Copilot, Cursor, Codex CLI, opencode, and Kiro** ➔ Choose **[`awslabs/aidlc-workflows`](https://github.com/awslabs/aidlc-workflows) (`★ 6,480`, `1,170 forks`, `MIT-0`)**.
   - **Plain-English Mechanism**: `AI-DLC v2.11.5` provides one harness-neutral rule core under the zero-attribution `MIT-0` license so every coding assistant in your org follows identical planning, implementation, and verification gates.
2. **When linking every Git commit to the exact coding-agent session that produced it (`entire-brain`) and reviewing changes via a scored `Trails` HUD** ➔ Choose **[`entireio/cli`](https://github.com/entireio/cli) (`★ 5,398`, `515 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `Entire CLI` hooks into Git across 8+ coding agents, saving session checkpoints alongside commits and presenting reviewers with a `Trails` heads-up display and automated push evals.
3. **When replacing per-minute commercial voice SaaS platforms (Vapi / Retell) with a 100% open-source, self-hosted visual voice workflow builder and test harness** ➔ Choose **[`dograh-hq/dograh`](https://github.com/dograh-hq/dograh) (`★ 6,362`, `1,662 forks`, `BSD-2-Clause`)**.
   - **Plain-English Mechanism**: `Dograh` lets you design voice agents visually, test them automatically in simulated calls, and plug in your own STT, LLM, and TTS providers on your own servers with zero per-minute platform markup.
4. **When making TypeScript/Next.js agent functions durable with automatic step retries and zero-compute suspension during waits** ➔ Choose **[`vercel/workflow`](https://github.com/vercel/workflow) (`★ 2,560`, `419 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Adding `withWorkflow({})` turns standard TypeScript functions into durable state machines that hibernate at `$0` compute cost while waiting for external callbacks or human approvals.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this all-permissive open-source 4-pillar stack (Path C), Cloud Managed PaaS (Azure Communication Services + Durable Functions + GitHub Enterprise, Path B), and per-minute Voice SaaS + raw diff reviews + idle compute (Path A)?

- **4-Tier Enterprise 7-Harness AI-DLC, Commit Trails, Zero-Idle TS Workflows & Self-Hosted Voice AI Reference Architecture (Path C)**:
  1. **7-Harness AI-DLC Steering Layer ➔ `awslabs/aidlc-workflows`**: Standardizes adaptive delivery workflows across Claude Code, Copilot, Cursor, Codex, and Kiro.
  2. **Commit-Linked Session Memory & Trails HUD Layer ➔ `entireio/cli`**: Captures agent sessions on every commit into `entire-brain` and scores changes on `Trails`.
  3. **Zero-Idle Durable TypeScript Orchestration Layer ➔ `vercel/workflow`**: Persists multi-step agent backend flows and suspends without compute during waits.
  4. **Self-Hosted Visual Voice AI Layer ➔ `dograh-hq/dograh`**: Runs production inbound/outbound voice workflows with built-in testing and BYO STT/LLM/TTS.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure Communication Services + Azure Durable Functions** when global carrier PSTN numbering and managed .NET stateful functions are required (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you want **100% permissive (`MIT-0 / BSD-2-Clause / MIT / Apache-2.0`) self-hosted voice AI, unified 7-harness SDLC steering, commit-linked session trails, and zero-idle TypeScript workflows**, cutting 40-person monthly TCO from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (net savings **`-$9,310.00/mo`**, **`-96.98%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Roll out `aidlc-workflows` and `entireio/cli` across developer repositories**:
   - Install `AI-DLC v2.11.5` so all 7 coding harnesses follow unified verification gates, and enable `Entire CLI` hooks to record session checkpoints and `Trails` HUD scores on every push.
2. **Step 2: Connect `dograh-hq/dograh` voice agents to `vercel/workflow` durable backends**:
   - Build and test voice flows in `Dograh`, triggering `vercel/workflow` functions that suspend cleanly at zero compute cost while awaiting downstream fulfillment or human approval.

### Q3: What are the critical security and engineering guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Sanitize secrets before capturing coding-agent sessions in `entireio/cli`**: Ensure terminal environment dumps and API keys are scrubbed before session checkpoints are indexed into `entire-brain`.
  2. **Enforce idempotency keys on mutating steps in `vercel/workflow`**: Because `Workflow SDK` automatically retries failed steps, pass deterministic idempotency keys whenever a workflow step charges a card or mutates external records.
  3. **Gate `dograh-hq/dograh` voice workflow deployments on automated simulation tests**: Run `Dograh`'s built-in voice testing loop in CI to verify barge-in handling and latency before switching production SIP/WebRTC routes.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 13 (R1121) aidlc-workflows + dograh + entireio/cli + vercel/workflow Architecture](../../../assets/github-ai-radar-2026-12-09-r13-r1121-aidlc-dograh-entirecli-vercelworkflow.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 7-Harness AI-DLC, Self-Hosted Voice AI, Commit Trails & Durable TS Workflow Selection"] --> B{"What is your primary SDLC governance, voice AI, or workflow orchestration bottleneck?"}
    B -- "Global carrier PSTN telephony & managed .NET cloud functions" --> C["Select Cloud Managed PaaS<br/>(Azure Communication Services + Durable Functions)"]
    B -- "Engineers use 7 different coding harnesses; need one adaptive, verifiable SDLC core" --> D["Select awslabs/aidlc-workflows<br/>(MIT-0 · ★6,480 · Official AWS AI-DLC v2.11.5 across 7 Harnesses)"]
    B -- "Vapi/Retell per-minute markups are too high; need self-hosted visual voice builder & test loop" --> E["Select dograh-hq/dograh<br/>(BSD-2-Clause · ★6,362 · Open-Source Vapi/Retell Alt + BYO STT/LLM/TTS)"]
    B -- "Agent reasoning vanishes after git commit; need commit-linked checkpoints & Trails HUD" --> F["Select entireio/cli<br/>(MIT · ★5,398 · 8+ Agent Session Capture + Trails HUD + entire-brain)"]
    B -- "TypeScript agent workflows burn compute waiting on callbacks; need zero-idle durable SDK" --> G["Select vercel/workflow<br/>(Apache-2.0 · ★2,560 · Official Vercel Workflow SDK · Zero-Compute Suspend)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph AIDLC["1. 7-Harness AI-DLC Core"]
        DLC["awslabs/aidlc-workflows (MIT-0 · ★6.4k)<br/>Claude/Copilot/Cursor/Kiro/Codex Unified SDLC"]
    end

    subgraph GitTrails["2. Commit Session Trails & Memory"]
        DLC --> ENT["entireio/cli (MIT · ★5.3k)<br/>Commit-Linked Checkpoints · Trails HUD · entire-brain"]
    end

    subgraph DurableTS["3. Zero-Idle Durable TS Workflows"]
        ENT --> VWF["vercel/workflow (Apache-2.0 · ★2.5k)<br/>withWorkflow({}) · Zero-Compute Suspend · Step Retries"]
    end

    subgraph VoiceAI["4. Self-Hosted Visual Voice AI"]
        VWF --> DOG["dograh-hq/dograh (BSD-2-Clause · ★6.3k)<br/>Visual Voice Builder · Automated Testing · BYO Models"]
    end
```

### 3.3 End-to-End AI-DLC Development, Entire Trails Review, Dograh Voice Call & Vercel Durable Suspend Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer / Customer
    participant Dlc as awslabs/aidlc-workflows (AI-DLC Core)
    participant Ent as entireio/cli (Trails & Memory)
    participant Dog as dograh-hq/dograh (Self-Hosted Voice AI)
    participant Vwf as vercel/workflow (Durable TS SDK)

    Eng->>Dlc: 1. Develops voice-workflow feature under AWS AI-DLC rules in Claude Code / Copilot
    Dlc->>Ent: 2. git push records agent session checkpoint in entire-brain & scores change on Trails HUD
    Eng->>Dog: 3. Customer calls self-hosted Dograh voice agent (zero per-minute platform markup)
    Dog->>Vwf: 4. Triggers Vercel Workflow SDK function; suspends at $0 compute while awaiting approval
    Vwf-->>Dog: 5. Resumes immediately on approval callback and triggers Dograh outbound voice confirmation
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `awslabs/aidlc-workflows` (`★ 6,480`) | `dograh-hq/dograh` (`★ 6,362`) | `entireio/cli` (`★ 5,398`) | `vercel/workflow` (`★ 2,560`) | Cloud Managed PaaS (ACS + Durable Functions + GHE) | Metered Voice SaaS + Raw Diffs + Idle Compute (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Official AWS adaptive AI-DLC workflow core across 7 harnesses | 100% open-source, self-hosted alternative to Vapi & Retell | Git CLI linking 8+ coding agent sessions to commits & Trails HUD | Official Vercel durable TypeScript SDK with zero-compute suspend | Managed cloud telephony, stateful functions & Git hosting | High per-minute voice SaaS + lost session context + idle containers |
| **Key Verified Metrics** | **`★ 6,480`; `v2.11.5` native across 7 IDE/CLI harnesses** | **`★ 6,362`; `1,662 forks` + visual builder + voice test harness** | **`★ 5,398`; 8+ agent harnesses + `Trails` HUD + `entire-brain`** | **`★ 2,560`; 1-line `withWorkflow` + zero-compute wait suspend** | 99.9% SLA, carrier PSTN trunks, enterprise IAM | High per-minute platform fees, slow manual diff reviews |
| **Best-Fit Scenario** | Standardizing AI-driven software delivery across mixed IDEs/CLIs | Self-hosting high-volume customer service & outbound voice agents | Preserving agent reasoning lineage and eval scores on every commit | Long-running Next.js / TypeScript agent workflows with human waits | Global PSTN telephony & .NET enterprise backends | Low-volume prototypes paying retail Vapi/Retell per-minute rates |
| **License** | `MIT-0` | `BSD-2-Clause` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS (per-minute / state-transition billing) | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **Combined 4-Pillar Stack: `$290.00/mo`** (`$58.00` VPC/local nodes + `2.32h` ops) | Included at left (`BSD-2-Clause` eliminates platform markups) | Included at left (`MIT` accelerates PR reviews via Trails) | Included at left (`Apache-2.0` `$0` compute while suspended) | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` voice/idle fees + `42.5h` rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: All four permissive open-source repositories are verified via GitHub REST API: `awslabs/aidlc-workflows` (`★ 6,480`, `1,170 forks`, `MIT-0`), `dograh-hq/dograh` (`★ 6,362`, `1,662 forks`, `BSD-2-Clause`), `entireio/cli` (`★ 5,398`, `515 forks`, `MIT`), and `vercel/workflow` (`★ 2,560`, `419 forks`, `Apache-2.0`). Because they are not on today's Daily Trending HTML page, their 24h `stars_today` is strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `awslabs/aidlc-workflows`'s `v2.11.5` 7-harness support, `entireio/cli`'s 8+ agent session capture and `Trails` HUD, and `vercel/workflow`'s zero-compute suspension are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **40-person enterprise Voice AI, SDLC governance, and serverless engineering team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Per-Minute Voice SaaS & Idle Wait Compute Spend | Monthly Multi-Harness Rule Sync, Raw Diff Review & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Voice SaaS (Vapi/Retell) + Lost Session Context + Idle Compute** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`ACS + Durable Functions + GHE`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source 4-Pillar Stack (`aidlc` + `dograh` + `entireio/cli` + `vercel/workflow`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`aidlc-workflows` Version Pinning Across All 7 Coding Harnesses】** Have you pinned `awslabs/aidlc-workflows` (`v2.11.5`) in repository onboarding scripts so Claude Code, Copilot, Cursor, Codex, and Kiro enforce identical delivery gates?
- [ ] **【`entireio/cli` Session Redaction Before Commit Checkpointing】** Are secret-redaction rules active in `entireio/cli` before coding-agent transcripts are attached to commits and indexed in `entire-brain`?
- [ ] **【`dograh` Automated Voice Simulation Gate in CI】** Have you wired `dograh-hq/dograh`'s built-in voice testing harness into CI to validate turn-taking and barge-in latency before deploying voice workflow changes?
- [ ] **【`vercel/workflow` Step Idempotency Keys】** Do all external side-effect steps in `vercel/workflow` include deterministic idempotency keys to guarantee safe automatic retries?
