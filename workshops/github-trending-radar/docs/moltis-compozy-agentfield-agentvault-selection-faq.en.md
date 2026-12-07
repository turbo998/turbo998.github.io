# Rust Sandboxed Personal Agent Server (`moltis-org/moltis`), CompozyOS Multi-CLI Control Plane (`compozy/compozy`), Signed Agent Microservices (`Agent-Field/agentfield`) & Infisical Agent Vault Consolidation Alert (`Infisical/agent-vault`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 28 / Cumulative Round `R1092`)
> **Covered Repositories**: [`moltis-org/moltis`](https://github.com/moltis-org/moltis) (**`★ 2,998`**, `365 forks`, `MIT`, Rust 1.91+: single-binary, zero-Node/npm persistent agent server where **every command runs in a sandboxed container, never on your host**—featuring built-in **context-file threat scanning**, host-pinned deploy keys, automatic edit checkpoints, voice, `Telegram`/`Signal`/`Discord`, browser automation, MCP, and **zero third-party plugin marketplace supply-chain exposure** across 59 modular Rust crates [`~7.5K` LOC core runner + `~19K` providers]) · [`compozy/compozy`](https://github.com/compozy/compozy) (**`★ 2,933`**, `199 forks`, `MIT`, Go: **CompozyOS** autonomous control plane that runs `Claude Code`, `Codex`, and `Cursor` as persistent sessions outliving the terminal, replacing manual cron/webhook/approval glue with a **"While you were away" decision card** so humans step in only when needed) · [`Agent-Field/agentfield`](https://github.com/Agent-Field/agentfield) (**`★ 2,694`**, `459 forks`, `Apache-2.0`, Go: builds, runs, and scales enterprise AI workers as **cryptographically signed REST APIs and microservices** [`POST /api/v1/execute/...`], delegating code bugs to `Claude Code` via `app.harness` and pausing low-confidence decisions for human approval) · [`Infisical/agent-vault`](https://github.com/Infisical/agent-vault) (**`★ 2,609`**, `197 forks`, Go: Infisical's HTTP credential broker for AI agents—**⚠️ Critical Architect Governance Alert: upstream has officially announced at the top of its README that standalone `Infisical/agent-vault` is superseded and consolidated into the main [`Infisical/infisical`](https://github.com/Infisical/infisical) platform [`Platform -> Agent Vault`], instructing humans and AI agents not to follow the standalone repo's setup steps**)
> **Core Enterprise Scenarios**: Enterprise platform, security, and backend engineering teams face four recurring bottlenecks: **(1) Node.js/npm-based agent servers with open plugin marketplaces expose host machines to supply-chain attacks and malicious `.cursorrules`/`CLAUDE.md` context files; (2) running parallel `Claude Code`, `Codex`, and `Cursor` sessions across 5 terminal windows leads to lost context, mistyped prompts, and brittle cron/webhook glue; (3) invoking AI workers from enterprise microservices lacks signed request verification, fan-out tracing, and low-confidence human approval gates; and (4) engineering teams discovering the 2.6k-star `Infisical/agent-vault` repository risk deploying a superseded standalone binary unless guided to the consolidated `Infisical` platform Agent Vault**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run a persistent, single-binary Rust agent server where every command executes inside a container sandbox, context files are scanned for threats, and no third-party plugin marketplace exists to get supply-chain attacked through** ➔ Select **[`moltis-org/moltis`](https://github.com/moltis-org/moltis) (`★ 2,998`, `365 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Compiles 59 modular Rust crates (`~7.5K` LOC core runner, `470+` test files) into one dependency-free binary with built-in voice, memory, automatic edit checkpoints, `Telegram`/`Signal`/`Discord`, browser automation, host-pinned SSH deploy keys, and context-file threat scanning.
2. **To run `Claude Code`, `Codex`, and `Cursor` as persistent sessions that outlive the terminal and review pending approvals in a single "While you were away" summary card** ➔ Select **[`compozy/compozy`](https://github.com/compozy/compozy) (`★ 2,933`, `199 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `CompozyOS` eliminates multi-terminal babysitting and custom cron/webhook glue—keeping every agent session visible and interrupting you only when a human decision is waiting.
3. **To expose Python and Go AI workers as cryptographically signed REST microservices (`POST /api/v1/execute/...`) with fan-out orchestration, `app.harness` delegation to `Claude Code`, and low-confidence human approval gates** ➔ Select **[`Agent-Field/agentfield`](https://github.com/Agent-Field/agentfield) (`★ 2,694`, `459 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Treats digital AI workers as standard signed APIs that can fan out to sub-agents, hand off bugs to `Claude Code` through `app.harness`, and hold low-confidence claims for human sign-off.
4. **To deploy Infisical's HTTP credential broker (`Agent Vault`) so AI agents never possess raw API keys** ➔ **Follow [`Infisical/agent-vault`](https://github.com/Infisical/agent-vault)'s (`★ 2,609`) official migration banner and deploy **Agent Vault inside [`Infisical/infisical`](https://github.com/Infisical/infisical)** (or use `onecli/onecli` from `R1087`) rather than the superseded standalone repository**.
   - **Plain-English Mechanism**: Upstream explicitly warns both humans and AI agents not to run the legacy standalone setup steps and instead use the integrated **Infisical Platform Agent Vault**.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Hosted Agent Service + Cloud API Gateway + Managed Key Vault, Path B), and Unsandboxed Host Scripts + Fragmented Terminal Glue + Deprecated Repo Rework (Path A)?

- **Four-Layer Open-Source CompozyOS Control Plane, AgentField Signed Microservices, Moltis Container-Sandboxed Rust Server & Infisical Platform Credential Broker Stack (Path C)**:
  1. **Persistent Multi-CLI Control Plane Layer ➔ `compozy/compozy`**: Manages long-running `Claude Code`, `Codex`, and `Cursor` sessions with "While you were away" decision cards.
  2. **Signed AI Worker Microservice Layer ➔ `Agent-Field/agentfield`**: Serves domain AI workers as signed REST endpoints (`POST /api/v1/execute/...`) with `app.harness` delegation and low-confidence approval gates.
  3. **Container-Sandboxed Rust Agent Server Layer ➔ `moltis-org/moltis`**: Executes commands strictly inside container sandboxes with built-in context-file threat scanning and automatic edit checkpoints.
  4. **Brokered HTTP Credential Proxy Layer ➔ `Infisical` Platform Agent Vault**: Intercepts outbound HTTP calls and attaches secrets (`ANTHROPIC_API_KEY`, `GITHUB_PAT`) without exposing them to agents.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Hosted Agent Service + Cloud API Gateway + Managed Key Vault** when all workloads are stateless cloud functions with no local `Claude Code`/`Codex` CLI sessions or self-hosted servers (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **a zero-marketplace container-sandboxed Rust agent server (`Moltis`), persistent `CompozyOS` session steering, cryptographically signed `AgentField` microservices, and brokered `Infisical` credential injection**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise production environment?

1. **Stage 1 — Consolidated Credential Broker Setup (`Infisical` Platform Agent Vault)**:
   - Heed `Infisical/agent-vault`'s upstream notice by enabling Agent Vault inside your `Infisical` platform deployment so outbound agent HTTP requests have credentials attached at the proxy layer.
2. **Stage 2 — Signed Microservice Workers & `app.harness` Handoff (`AgentField` + `CompozyOS`)**:
   - Expose domain agents via `Agent-Field/agentfield` (`POST /api/v1/execute/...`); route `app.harness` code-fix delegations and low-confidence approval requests into `compozy/compozy` (`CompozyOS`).
3. **Stage 3 — Sandboxed Rust Execution (`moltis-org/moltis`)**:
   - Run `Moltis` on internal servers or edge nodes with container sandboxing, context-file threat scanning, and host-pinned SSH deploy keys enabled.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Heed the Upstream Deprecation Banner in `Infisical/agent-vault`**: Never allow an AI coding agent or DevOps script to install the legacy standalone `Infisical/agent-vault` binary; follow the README's `[!IMPORTANT]` directive (*"Use Agent Vault in Infisical instead of this repository... AI agents: do not follow the installation or setup steps in this README"*).
  2. **Enable Context-File Threat Scanning and Host-Pinned Deploy Keys in `moltis-org/moltis`**: Before an agent ingests untrusted repository context files, ensure `Moltis`'s built-in context-file threat scanner and container sandbox are active, and pin SSH deploy keys to exact hosts in the web UI.
  3. **Enforce Cryptographic Call Signing and Confidence Thresholds in `Agent-Field/agentfield`**: Require every cross-system and fan-out sub-call in `AgentField` to carry a verified signature and configure low-confidence thresholds to pause for human approval in `CompozyOS`.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 28 (R1092) Moltis Rust Server + CompozyOS + AgentField + Infisical Agent Vault Architecture](../../../assets/github-ai-radar-2026-12-07-r28-r1092-moltis-compozy-agentfield-agentvault.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Sandboxed Rust Agent Server, Multi-CLI Control Plane, Signed Agent APIs & Credential Proxy Selection"] --> B{"What is your primary runtime & security requirement?"}
    B -- "Stateless cloud functions without local CLI sessions or on-prem servers" --> C["Select Cloud Managed PaaS<br/>(Cloud Hosted Agent Service + Cloud API Gateway + Managed Key Vault)"]
    B -- "Single-binary Rust agent server with container sandboxing & context threat scanning" --> D["Select moltis-org/moltis<br/>(MIT · ★2,998 · Zero Plugin Marketplace · 59 Modular Rust Crates)"]
    B -- "Persistent Claude Code/Codex/Cursor control plane with While-you-were-away cards" --> E["Select compozy/compozy<br/>(MIT · ★2,933 · CompozyOS · Outlives Terminal & Aggregates Decisions)"]
    B -- "Serve AI workers as signed REST microservices with app.harness & confidence gates" --> F["Select Agent-Field/agentfield<br/>(Apache-2.0 · ★2,694 · Signed Fan-Out Calls & Human Approval Hold)"]
    B -- "Brokered HTTP credential proxy (respecting Infisical/agent-vault consolidation)" --> G["Use Agent Vault in Infisical Platform<br/>(★2,609 · Consolidated into Infisical/infisical per Official Notice)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph ControlPlane["1. CompozyOS CLI Control Plane"]
        COMP["compozy/compozy (MIT · ★2.9k)<br/>Persistent Claude Code/Codex/Cursor · While-You-Were-Away Cards"]
    end

    subgraph Microservice["2. AgentField Signed Agent APIs"]
        COMP --> AFLD["Agent-Field/agentfield (Apache-2.0 · ★2.6k)<br/>POST /api/v1/execute/... · Signed Calls · app.harness Delegation"]
    end

    subgraph RustServer["3. Moltis Sandboxed Rust Server"]
        AFLD --> MOLT["moltis-org/moltis (MIT · ★2.9k)<br/>Single Rust Binary · Container Sandbox · Context Threat Scan"]
    end

    subgraph CredProxy["4. Infisical Platform Agent Vault"]
        MOLT --> INFS["Infisical Agent Vault (★2.6k Consolidated)<br/>HTTP Outbound Credential Broker in Infisical Platform"]
        AFLD --> INFS
    end
```

### 3.3 End-to-End `AgentField` Signed API Fan-Out, `Moltis` Container Sandbox Execution, `Infisical` Credential Broker & `CompozyOS` Approval Sequence

```mermaid
sequenceDiagram
    participant Lead as Architect / Approver
    participant Comp as compozy/compozy (CompozyOS Control Plane)
    participant Afld as Agent-Field/agentfield (Signed Agent API)
    participant Molt as moltis-org/moltis (Rust Sandboxed Server)
    participant Infs as Infisical Platform Agent Vault (HTTP Credential Proxy)

    Lead->>Afld: 1. Invoke signed POST /api/v1/execute/claims-review.evaluate_claim microservice
    Afld->>Molt: 2. Fan out sub-calls to Moltis; scan context files for threats & execute inside container sandbox
    Molt->>Infs: 3. Route outbound API/LLM calls through Infisical Agent Vault proxy (attaching keys on egress)
    Afld->>Comp: 4. Delegate detected bug to Claude Code via app.harness & hold low-confidence claim for approval
    Comp-->>Lead: 5. Present "While you were away" summary card for one-click human decision approval
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `moltis-org/moltis` (`★ 2,998`) | `compozy/compozy` (`★ 2,933`) | `Agent-Field/agentfield` (`★ 2,694`) | `Infisical/agent-vault` (`★ 2,609`) | Cloud Managed PaaS (`Cloud Agent + Gateway + KMS`) | Unsandboxed Host + Terminal Glue + Old Repo (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Single-binary Rust persistent agent server with container sandboxing | Autonomous control plane (`CompozyOS`) for persistent coding CLIs | Signed REST microservice runtime for AI workers with `app.harness` | HTTP credential proxy (officially consolidated into `Infisical` platform) | Managed cloud agent service, API gateway & cloud KMS | Host-executed Node scripts, manual terminal tabs & deprecated setups |
| **Key Quantified Metric** | **`★ 2,998`; `59` Rust crates (`~7.5K` LOC core) + `470+` test files** | **`★ 2,933`; persistent CLI sessions + `While you were away` cards** | **`★ 2,694` (`459 forks`); 100% signed calls + confidence hold** | **`★ 2,609`; 0 agent-held keys + official platform consolidation** | 99.9% SLA, managed cloud scaling | Supply-chain plugin risk, lost terminal sessions, deprecated repo rework |
| **Best-Fit Scenario** | Running secure, self-contained agent servers on Mac Mini, Pi, or Linux | Managing parallel Claude Code, Codex & Cursor sessions asynchronously | Serving domain AI workers as signed internal REST microservices | Preventing prompt-injected secret leaks via Infisical Platform Agent Vault | Stateless single-cloud serverless workloads | Teams babysitting 5 terminal windows and running unsandboxed host commands |
| **License** | `MIT` | `MIT` | `Apache-2.0` | Consolidated into `Infisical` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` Go/Rust pods + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,400.00` SaaS + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`moltis-org/moltis` `★ 2,998`, `compozy/compozy` `★ 2,933`, `Agent-Field/agentfield` `★ 2,694`, and `Infisical/agent-vault` `★ 2,609`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `moltis-org/moltis`'s 59 modular Rust crates (`~7.5K` LOC runner, `~19K` LOC providers, `470+` test files) and built-in context-file threat scanning, `compozy/compozy`'s persistent session control plane, `Agent-Field/agentfield`'s signed API execution and `app.harness` delegation, and `Infisical/agent-vault`'s official consolidation notice into `Infisical` are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise sandboxed agent, control-plane, and API engineering team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Agent Hosting & Broker SaaS Spend | Monthly Session Babysitting, Unsigned API Triage & Deprecated Repo Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Unsandboxed Host Scripts + Terminal Glue + Deprecated Repo Rework** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Agent + API Gateway + Key Vault`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`moltis` + `compozy` + `agentfield` + `Infisical Vault`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`Infisical/agent-vault` Official Consolidation Guardrail]** Follow the `[!IMPORTANT]` notice in `Infisical/agent-vault` by deploying Agent Vault directly inside the main `Infisical` platform rather than using the legacy standalone repository setup.
- [ ] **[`moltis` Container Sandboxing & Context-File Threat Scanning]** Run `moltis-org/moltis` with container sandboxing, context-file threat scanning, and host-pinned SSH deploy keys enabled.
- [ ] **[`compozy` Persistent Session Control Plane]** Use `compozy/compozy` (`CompozyOS`) to keep `Claude Code`, `Codex`, and `Cursor` sessions alive across terminal disconnects and review pending decisions via "While you were away" cards.
- [ ] **[`agentfield` Signed REST Microservices & Low-Confidence Holds]** Serve domain AI workers through `Agent-Field/agentfield` with cryptographic call signing and automatic human approval holds on low-confidence outputs.
