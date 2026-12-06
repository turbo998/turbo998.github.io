# Shared-Action Agentic App Framework (`BuilderIO/agent-native`), Rust Containerized Software Factory (`agent-of-empires/agent-of-empires`), Heartbeat-Driven Self-Improving Workspace (`kirodotdev/KiroCrew`) & 5-Channel Chat AI Teammate Platform (`sandbox-quantum/switch`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 6 / Cumulative Round `R1026`)
> **Covered Repositories**: [`BuilderIO/agent-native`](https://github.com/BuilderIO/agent-native) (**`★ 7,850`**, `732 forks`, `MIT`, TypeScript: Builder.io's open-source TypeScript framework `@agent-native/core` for building agent-native applications built on **Shared Actions**, **Shared Data**, and **Shared Application State**—define each capability once so the agent calls it as a tool and the UI calls it from code with identical validation and permissions) · [`agent-of-empires/agent-of-empires`](https://github.com/agent-of-empires/agent-of-empires) (**`★ 5,281`**, `436 forks`, `MIT`, Rust: local-first AI coding agent software factory orchestrator `aoe` [`brew install aoe`] running persistent `tmux` sessions on isolated branches and containers across Claude Code, OpenCode, and local CLIs, steerable from terminal TUI or browser) · [`kirodotdev/KiroCrew`](https://github.com/kirodotdev/KiroCrew) (**`★ 5,249`**, `1,158 forks`, `Apache-2.0`, Python: persistent, self-learning, and self-evolving development workspace across desktop, web dashboard, CLI, Slack, and Discord supporting unattended multi-step tasks, scheduled recurring jobs, **system monitoring heartbeats**, and purpose-built **Kiro Crew Apps**) · [`sandbox-quantum/switch`](https://github.com/sandbox-quantum/switch) (**`★ 5,201`**, `423 forks`, `Apache-2.0 + Commons Clause`, Python: Product Hunt `#1 Product of the Day` open-source AI teammates platform **Agent Switch** bringing any agent and model into **Slack, Microsoft Teams, Discord, Telegram, and Mattermost** `Switch Rooms`)
> **Core Enterprise Scenarios**: Engineering and operations teams building interactive human+agent web applications and unattended 24/7 chat/DevOps teammates face four bottlenecks: **(1) duplicated code and diverging permissions when writing separate backend REST APIs for the UI and tool schemas for the agent; (2) fragile local terminal sessions that terminate on disconnect and lack branch/container isolation; (3) passive agents that cannot monitor system heartbeats or self-improve across unattended scheduled runs; and (4) custom webhook boilerplate required to bring multi-model AI teammates into Slack, Microsoft Teams, and Mattermost channels**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To build full-stack TypeScript applications where human UI controls and autonomous agent tools share the exact same action definitions, permissions, database, and live application state** ➔ Select **[`BuilderIO/agent-native`](https://github.com/BuilderIO/agent-native) (`★ 7,850`, `732 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Scaffolded via `npx --yes @agent-native/core@latest create my-agent`, `Agent-Native` eliminates the dual-codebase tax through **Shared Actions** (invoked both as agent tools and UI functions under identical validation/RBAC), **Shared Data**, and **Shared Application State**.
2. **To run a vendor-neutral local software factory (`aoe`) that keeps multiple coding agents alive in persistent `tmux` sessions, isolated Git branches, and containers steerable from terminal TUI or web browser** ➔ Select **[`agent-of-empires/agent-of-empires`](https://github.com/agent-of-empires/agent-of-empires) (`★ 5,281`, `436 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Installed via `brew install aoe`, this pure-Rust orchestrator wraps your existing agent CLIs inside persistent `tmux` + container sandboxes so agents keep building while you are away, with zero cloud account or subscription lock-in.
3. **To operate a self-evolving workspace that runs unattended multi-step tasks, scheduled jobs, and active system monitoring heartbeats across desktop, web, CLI, Slack, and Discord** ➔ Select **[`kirodotdev/KiroCrew`](https://github.com/kirodotdev/KiroCrew) (`★ 5,249`, `1,158 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Combines cross-session self-improvement with **Heartbeats** that watch infrastructure or repositories and wake agents only when action is needed, packaging domain workflows into reusable **Kiro Crew Apps**.
4. **To deploy multi-model AI teammates directly inside Slack, Microsoft Teams, Discord, Telegram, and Mattermost channels (`Switch Rooms`)** ➔ Select **[`sandbox-quantum/switch`](https://github.com/sandbox-quantum/switch) (`★ 5,201`, `423 forks`, `Apache-2.0 + Commons Clause`)**.
   - **Plain-English Mechanism**: A self-hostable multi-channel collaboration bridge (`switchagents.ai`) that lets engineering and business teams `@`-mention specialized AI teammates alongside human colleagues across five major enterprise chat platforms.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed Bot & App PaaS (Microsoft Copilot Studio + Azure Bot Service + Azure Functions, Path B), and dual-stack custom development + commercial bot SaaS (Path A)?

- **Four-Layer Open-Source Agent-Native UI, Chat Teammate & Unattended Factory Stack (Path C)**:
  1. **Shared-Action Web Application Layer ➔ `BuilderIO/agent-native`**: Unifies UI actions, agent tools, permissions, and live state in one TypeScript framework.
  2. **5-Channel Enterprise Chat Teammate Layer ➔ `sandbox-quantum/switch`**: Connects agents to Slack, Microsoft Teams, Discord, Telegram, and Mattermost `Switch Rooms`.
  3. **Self-Improving Heartbeat & Scheduler Layer ➔ `kirodotdev/KiroCrew`**: Runs recurring jobs, system monitoring heartbeats, and domain-specific Kiro Crew Apps.
  4. **Persistent Rust `tmux` + Container Software Factory Layer ➔ `agent-of-empires/agent-of-empires`**: Isolates long-running coding and automation workers in per-branch containers steerable via TUI or web.
- **When to choose Cloud Managed Bot & App PaaS (Path B)?**
  - Choose **Microsoft Copilot Studio + Azure Bot Service + Azure Functions** when your organization only needs low-code conversational bots inside Microsoft Teams backed by managed serverless connectors (`$2,350.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you are building **rich interactive agent+UI web apps (`Shared Actions`), operating across multiple chat platforms (Teams, Slack, Mattermost, Discord), and running unattended container-isolated coding factories on your own hardware**—reducing monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four components integrate end-to-end in production?

1. **Stage 1 — Unified Action & UI Definition (`BuilderIO/agent-native`)**:
   - Define domain operations as Shared Actions in `@agent-native/core` so both the web dashboard and autonomous agents invoke the same validated TypeScript handlers.
2. **Stage 2 — Multi-Channel Team Collaboration (`sandbox-quantum/switch`)**:
   - Expose the agents in Slack, Microsoft Teams, and Mattermost `Switch Rooms` so engineers and operators can collaborate with agents in existing team channels.
3. **Stage 3 — Heartbeat Monitoring & Containerized Factory Execution (`KiroCrew` + `agent-of-empires`)**:
   - `KiroCrew` monitors system health via Heartbeats and dispatches code/remediation jobs to `agent-of-empires` (`aoe`) running in isolated branch containers, streaming status back to the `Agent-Native` UI and `Switch` chat rooms.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Respect `Commons Clause` Restrictions on `sandbox-quantum/switch`**: While `BuilderIO/agent-native` (`MIT`), `agent-of-empires` (`MIT`), and `kirodotdev/KiroCrew` (`Apache-2.0`) carry permissive open-source licenses, `sandbox-quantum/switch` uses **`Apache-2.0 + Commons Clause`**—permitting free internal enterprise self-hosting across Slack/Teams/Mattermost, but prohibiting reselling `Switch` itself as a managed commercial cloud service.
  2. **Enforce On-Behalf-Of (OBO) RBAC Inside `Agent-Native` Shared Actions**: Because both UI clicks and agent tool calls execute the same Shared Action handler, always validate the caller's user/tenant identity inside the action middleware so prompt injection cannot escalate privileges.
  3. **Gate `KiroCrew` Heartbeats with Deterministic Pre-Checks**: Use lightweight deterministic health checks before waking LLM inference on recurring `KiroCrew` heartbeats to prevent idle token burn.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 6 (R1026) Agent-Native + Agent-of-Empires + KiroCrew + Switch Architecture](../../../assets/github-ai-radar-2026-12-06-r6-r1026-agentnative-aoe-kirocrew-switch.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Agent-Native Web UI, Rust Container Factory, Heartbeat Workspace & Multi-Channel Chat Selection"] --> B{"What is your primary application or operations requirement?"}
    B -- "Low-code Teams-only Q&A bot with zero self-hosted servers" --> C["Select Cloud Managed PaaS<br/>(Microsoft Copilot Studio + Azure Bot Service)"]
    B -- "Build interactive Web UIs where UI code & Agent tools share one Action definition" --> D["Select BuilderIO/agent-native<br/>(MIT · ★7,850 · Shared Actions / Shared Data / Shared State)"]
    B -- "Run persistent multi-agent coding sessions in Rust tmux + isolated containers" --> E["Select agent-of-empires/agent-of-empires<br/>(MIT · ★5,281 · brew install aoe · TUI & Browser Steering)"]
    B -- "Need unattended scheduled tasks, system Heartbeats & self-improving Kiro Crew Apps" --> F["Select kirodotdev/KiroCrew<br/>(Apache-2.0 · ★5,249 · 1,158 Forks · Heartbeats + Unattended Loops)"]
    B -- "Bring AI teammates into Slack, Teams, Discord, Telegram & Mattermost rooms" --> G["Select sandbox-quantum/switch<br/>(Apache-2.0+Commons · ★5,201 · 5-Channel Switch Rooms)"]
```

### 3.2 End-to-End Enterprise Agent-Native & Unattended Factory Architecture

```mermaid
flowchart LR
    subgraph AppUI["1. Shared-Action UI & 5-Channel Chat Layer"]
        AN["BuilderIO/agent-native (MIT · ★7.8k)<br/>Shared Actions / Data / State · Unified UI & Tool RBAC"]
        SW["sandbox-quantum/switch (★5.2k)<br/>Slack / Teams / Discord / Telegram / Mattermost Teammates"]
    end

    subgraph Crew["2. Heartbeat & Self-Improving Workspace Layer"]
        AN --> KC["kirodotdev/KiroCrew (Apache-2.0 · ★5.2k · 1.1k Forks)<br/>Cross-Session Learning · Scheduled Jobs · System Heartbeats"]
        SW --> KC
    end

    subgraph Factory["3. Rust Containerized Software Factory Layer"]
        KC --> AOE["agent-of-empires/agent-of-empires (MIT · ★5.2k)<br/>Rust + tmux Persistent Sessions · Per-Branch Containers"]
    end
```

### 3.3 Heartbeat Alert, Containerized Fix, Chat Collaboration & Shared-Action UI Approval Sequence

```mermaid
sequenceDiagram
    participant Ops as Engineer / Operator (Web UI / Teams / Slack)
    participant Switch as sandbox-quantum/switch (Switch Rooms)
    participant Kiro as kirodotdev/KiroCrew (Heartbeats & Scheduler)
    participant AoE as agent-of-empires (Rust tmux + Container Factory)
    participant Native as BuilderIO/agent-native (Shared Actions UI)

    Kiro->>Kiro: 1. Heartbeat monitor detects service anomaly or scheduled job trigger
    Kiro->>Switch: 2. Post incident context into Slack / MS Teams Switch Room
    Kiro->>AoE: 3. Spawn isolated branch + container coding session in aoe (tmux)
    AoE-->>Native: 4. Produce patch & invoke Shared Action to update shared DB/state
    Native-->>Ops: 5. Live state updates in Agent-Native UI; operator reviews & approves release
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `BuilderIO/agent-native` (`★ 7,850`) | `agent-of-empires` (`★ 5,281`) | `kirodotdev/KiroCrew` (`★ 5,249`) | `sandbox-quantum/switch` (`★ 5,201`) | Cloud Managed PaaS (`Copilot Studio + Azure Bot`) | Dual-Stack Custom Code + Bot SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Full-stack TypeScript framework with Shared Actions/Data/State | Rust + `tmux` + container orchestrator for coding agent factories | Self-improving workspace with unattended schedules & Heartbeats | Multi-channel AI teammates across Slack/Teams/Discord/Telegram/Mattermost | Managed low-code bot builder & cloud channel connectors | Separate REST UI + Tool schemas + per-seat chat bot SaaS |
| **Key Quantified Metric** | **Single Action definition shared by UI code & Agent tools (`MIT`)** | **`brew install aoe`; persistent `tmux` + branch/container isolation** | **`1,158 forks`; active Heartbeats + packaged Kiro Crew Apps** | **Product Hunt `#1`; 5 enterprise chat platforms in `Switch Rooms`** | Native M365 Teams publishing & managed cloud scaling | Duplicated UI/Tool maintenance, dropped sessions & per-seat fees |
| **Best-Fit Scenario** | Interactive human+agent web workbenches & operational consoles | Running 24/7 local/on-prem multi-branch coding factories | Unattended engineering jobs, proactive system monitoring & vertical apps | Multi-agent collaboration inside existing Slack/Teams/Mattermost channels | Standardized M365 employee self-service chatbots | Small single-channel webhook prototypes |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0 + Commons Clause` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,350.00/mo`** (`$1,580.00` cloud + `7.7h` ops) | **`$9,400.00/mo`** (`$5,150.00` SaaS + `42.5h` dual-stack rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `BuilderIO/agent-native` (`★ 7,850`, `732 forks`, `MIT`), `agent-of-empires/agent-of-empires` (`★ 5,281`, `436 forks`, `MIT`), `kirodotdev/KiroCrew` (`★ 5,249`, `1,158 forks`, `Apache-2.0`), and `sandbox-quantum/switch` (`★ 5,201`, `423 forks`, `Apache-2.0 + Commons Clause`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise full-stack AI application and DevOps automation team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Bot SaaS Subscriptions & Cloud Runners | Monthly Dual-Stack UI/Tool Maintenance, Dropped Session & Triage Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Separate UI/Tool Codebases + Commercial Bot SaaS + Manual Triage** | `$5,150.00` | `42.5h` | `$4,250.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Copilot Studio + Azure Bot Service`)** | `$1,580.00` | `7.7h` | `$770.00` | **`$2,350.00`** | `$28,200.00` | `-$7,050.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`agent-native` + `aoe` + `KiroCrew` + `switch`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Unified RBAC in `Agent-Native` Shared Actions]** Enforce caller identity and role checks inside every `BuilderIO/agent-native` Shared Action so agent tool invocations obey the exact same authorization boundaries as UI button clicks.
- [ ] **[Container Isolation in `agent-of-empires`]** Enable per-branch container sandboxing in `aoe` when running concurrent unattended coding sessions on shared servers.
- [ ] **[Deterministic Pre-Filter for `KiroCrew` Heartbeats]** Gate `kirodotdev/KiroCrew` Heartbeat monitors with lightweight deterministic checks so LLM tokens are consumed only on state transitions.
- [ ] **[`Commons Clause` Compliance for `Agent Switch`]** Deploy `sandbox-quantum/switch` strictly as an internal self-hosted collaboration platform across Slack/Teams/Mattermost rather than reselling it as a commercial hosted service.
- [ ] **[Human Approval Gate for Production Actions]** Require explicit operator confirmation via `Agent-Native` UI or interactive `Switch Room` cards before executing production deployments.
