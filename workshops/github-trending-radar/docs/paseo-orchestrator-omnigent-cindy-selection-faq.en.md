# Cross-Device Multi-Agent IDE (`getpaseo/paseo`), Kanban Coding Agent Fleet Supervisor (`OrchestratorInc/agent-orchestrator`), 16+ Harness Meta-Orchestrator (`omnigent-ai/omnigent`) & Mid-Task Harness Handoff Agent (`makecindy/cindy`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 3 / Cumulative Round `R1023`)
> **Covered Repositories**: [`getpaseo/paseo`](https://github.com/getpaseo/paseo) (**`★ 27,261`**, `3,355 forks`, TypeScript: open-source agentic development environment for desktop, native iOS/Android mobile, web, and CLI uniting Claude Code, Codex, Copilot, OpenCode, Pi, Antigravity, and Muse Code in split panes with per-agent Git worktrees and cross-provider subagent spawning) · [`OrchestratorInc/agent-orchestrator`](https://github.com/OrchestratorInc/agent-orchestrator) (**`★ 15,522`**, `2,127 forks`, `Apache-2.0`, TypeScript: Kanban-driven coding agent fleet supervisor `Orchestrator.inc` managing branch isolation, automated code reviews, and CI failure remediation from task intake to merged Pull Request across macOS, Windows, and Linux) · [`omnigent-ai/omnigent`](https://github.com/omnigent-ai/omnigent) (**`★ 11,694`**, `1,982 forks`, `Apache-2.0`, Python: open-source **Meta-Harness** `pypi/omnigent` orchestrating **16+ agent harnesses**—Claude Code, Codex, Cursor, OpenCode, Goose, Antigravity, GitHub Copilot, Devin, Kiro, Qwen Code, Kimi Code, Grok Build, Jcode, Hermes, Pi, and OpenAI Agents—plus custom YAML agents with unified policy enforcement, sandboxing, and cross-device session sync) · [`makecindy/cindy`](https://github.com/makecindy/cindy) (**`★ 11,030`**, `1,463 forks`, `Apache-2.0`, TypeScript: turn-key desktop and mobile AI agent featuring **mid-task harness switching** [hand off an active task from Claude Code to Codex or Pi without losing state], **built-in remote desktop** from iOS/Android, cross-device provider sharing, and multi-worktree team coordination)
> **Core Enterprise Scenarios**: As engineering organizations scale from single-session AI pair programming to supervising fleets of 5–10 concurrent coding agents per developer, four operational bottlenecks emerge: **(1) harness fragmentation across Claude Code, Codex, Copilot, and Antigravity terminals; (2) branch collisions and unmonitored CI failures when multiple agents edit the same repository simultaneously; (3) total context loss when a model hits rate limits or stalls mid-task and must hand off to a different agent harness; and (4) inability to inspect local worktree diffs or take over desktop sessions from mobile devices**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end fleet architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To unify editor, terminals, diffs, PRs, browser preview, and 7 major coding agents inside a split-pane desktop and native iOS/Android IDE where agents can spawn cross-provider subagents in isolated worktrees** ➔ Select **[`getpaseo/paseo`](https://github.com/getpaseo/paseo) (`★ 27,261`, `3,355 forks`)**.
   - **Plain-English Mechanism**: Acts as a multi-agent workbench across desktop, web, CLI, and native mobile apps. Each agent operates in its own Git worktree, and parent agents can programmatically create worktrees and launch child agents across different model providers.
2. **To supervise a fleet of parallel coding agents through a live Kanban control plane focused on preventing branch collisions, remediating CI failures, and shipping merged PRs** ➔ Select **[`OrchestratorInc/agent-orchestrator`](https://github.com/OrchestratorInc/agent-orchestrator) (`★ 15,522`, `2,127 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Replaces manual terminal babysitting with a live status Kanban board that tracks every worker session from task splitting and worktree isolation through automated review and CI green-lighting to PR merge.
3. **To orchestrate 16+ heterogeneous coding harnesses (Claude Code, Codex, Cursor, Copilot, Devin, Kiro, Qwen/Kimi Code) and custom YAML agents under a single Python meta-harness with unified policy and sandboxing** ➔ Select **[`omnigent-ai/omnigent`](https://github.com/omnigent-ai/omnigent) (`★ 11,694`, `1,982 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Provides a common orchestration layer (`pip install omnigent`) that lets you combine different harnesses in the same session—for example, assigning implementation to Claude Code and adversarial review to Codex—while keeping messages, subagents, and terminals synchronized across terminal, browser, desktop, and phone.
4. **To switch agent harnesses mid-task (e.g., from Claude Code to Codex or Pi when quota expires) and control your workstation from iOS/Android with built-in remote desktop** ➔ Select **[`makecindy/cindy`](https://github.com/makecindy/cindy) (`★ 11,030`, `1,463 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Packages work-in-progress state into a structured handoff so a second harness picks up exactly where the first left off, shares configured model providers across all your machines, and provides built-in remote desktop on mobile with zero cloud server rental.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component fleet stack (Path C), Cloud Managed Coding Fleet (GitHub Copilot Coding Agent + Azure DevBox + Azure Pipelines, Path B), and fragmented commercial multi-seat cloud IDEs (Path A)?

- **Four-Layer Open-Source Multi-Agent Fleet & Cross-Harness Architecture (Path C)**:
  1. **Cross-Device Split-Pane IDE & Remote Takeover Layer ➔ `getpaseo/paseo` + `makecindy/cindy`**: Delivers split-pane multi-worktree editing, native iOS/Android supervision, built-in remote desktop, and mid-task harness handoffs.
  2. **16+ Harness Meta-Orchestration & Policy Layer ➔ `omnigent-ai/omnigent`**: Standardizes policy enforcement, sandboxing, and cross-family peer review across 16+ coding harnesses via declarative YAML.
  3. **Kanban Branch Isolation & CI Auto-Remediation Layer ➔ `OrchestratorInc/agent-orchestrator`**: Tracks parallel worker sessions on a live status board, preventing branch collisions and routing CI failures back to workers until PRs are merge-ready.
- **When to choose Cloud Managed Coding Fleet (Path B)?**
  - Choose **GitHub Copilot Coding Agent + Azure DevBox + Azure Pipelines** when your enterprise wants zero local workstation management and cloud-hosted asynchronous issue-to-PR execution (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Fleet Stack (Path C)?**
  - Choose **Path C** when your engineering team wants to **leverage existing developer workstations (zero cloud VM rental), combine existing subscriptions/BYOK across 16+ harnesses with mid-task handoff, and supervise parallel worktrees from desktop and mobile**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four tools integrate into an enterprise multi-agent software delivery workflow?

1. **Stage 1 — Multi-Harness Role Definition (`omnigent-ai/omnigent`)**:
   - Define YAML agent roles in `omnigent` pairing primary implementation harnesses (e.g., Claude Code / Qwen Code) with independent reviewer harnesses (e.g., Codex / GitHub Copilot) under shared sandbox policies.
2. **Stage 2 — Parallel Worktree Execution & Mid-Task Handoff (`getpaseo/paseo` + `makecindy/cindy`)**:
   - Launch parallel tasks in isolated Git worktrees via `Paseo`; if an agent encounters model rate limits or stalls on a subsystem, trigger `Cindy`'s mid-task handoff to transfer context seamlessly to an alternate harness, with full mobile diff inspection and remote desktop access.
3. **Stage 3 — Kanban Supervision & CI Self-Healing to Merged PR (`OrchestratorInc/agent-orchestrator`)**:
   - Supervise all active worker branches in `Orchestrator.inc`'s Kanban board, automatically feeding CI test failures back to the responsible worktree agent until checks pass and the PR is merged.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **License Verification (`Apache-2.0` vs. `NOASSERTION`)**: `OrchestratorInc/agent-orchestrator`, `omnigent-ai/omnigent`, and `makecindy/cindy` are licensed under **`Apache-2.0`**, permitting commercial enterprise integration and distribution; verify `getpaseo/paseo`'s repository license terms (`NOASSERTION` in GitHub metadata) before embedding its packages into proprietary commercial redistributions.
  2. **Deduplicate Package Stores Across Parallel Git Worktrees**: Running 8–12 concurrent Git worktrees per developer workstation can exhaust NVMe storage if each worktree installs independent `node_modules` or build caches; enforce hard-linked package stores (`pnpm` content-addressable store) and shared compiler caches (`sccache`).
  3. **Zero-Trust Tunneling for Mobile & Remote Desktop Access**: When enabling mobile session sync and built-in remote desktop in `Cindy`, `Paseo`, or `Omnigent`, route traffic over enterprise WireGuard / Tailscale meshes with SSO device posture checks rather than exposing ports directly to the public internet.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 3 (R1023) Paseo + Agent-Orchestrator + Omnigent + Cindy Architecture](../../../assets/github-ai-radar-2026-12-06-r3-r1023-paseo-orchestrator-omnigent-cindy.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Multi-Agent Fleet Supervision, Meta-Harness & Mobile IDE Selection"] --> B{"What is your primary multi-agent engineering bottleneck?"}
    B -- "Cloud-only async issue-to-PR execution with zero local workstation ops" --> C["Select Cloud Managed Fleet<br/>(GitHub Copilot Coding Agent + Azure DevBox)"]
    B -- "Need split-pane Desktop + Native iOS/Android IDE for 7 harnesses & worktrees" --> D["Select getpaseo/paseo<br/>(★27,261 · 3,355 Forks · Multi-Worktree Split-Pane IDE + Subagent Spawning)"]
    B -- "Parallel agents collide on branches & fail CI without Kanban supervision" --> E["Select OrchestratorInc/agent-orchestrator<br/>(Apache-2.0 · ★15,522 · Live Status Kanban + Branch Isolation + CI Auto-Heal)"]
    B -- "Need a Python Meta-Harness uniting 16+ coding harnesses with YAML policies" --> F["Select omnigent-ai/omnigent<br/>(Apache-2.0 · ★11,694 · 16+ Harness Meta-Orchestrator & Cross-Model Review)"]
    B -- "Need mid-task harness switching (Claude -> Codex/Pi) & mobile remote desktop" --> G["Select makecindy/cindy<br/>(Apache-2.0 · ★11,030 · Mid-Task Harness Handoff + Built-In Remote Desktop)"]
```

### 3.2 End-to-End Enterprise Multi-Agent Fleet Reference Architecture

```mermaid
flowchart LR
    subgraph Surface["1. Cross-Device IDE & Remote Takeover"]
        PA["getpaseo/paseo (★27.2k)<br/>Desktop / iOS / Android Split-Pane IDE + Diff/Browser"]
        CD["makecindy/cindy (Apache-2.0 · ★11.0k)<br/>Mid-Task Harness Handoff + Mobile Remote Desktop"]
    end

    subgraph Meta["2. 16+ Harness Meta-Orchestration Layer"]
        PA --> OM["omnigent-ai/omnigent (Apache-2.0 · ★11.6k)<br/>Python Meta-Harness · Claude/Codex/Copilot/Devin Peer Review"]
        CD --> OM
    end

    subgraph Fleet["3. Kanban Fleet & CI Supervision Layer"]
        OM --> AO["OrchestratorInc/agent-orchestrator (Apache-2.0 · ★15.5k)<br/>Live Kanban · Worktree Isolation · Automated CI Remediation to PR"]
    end
```

### 3.3 Parallel Worktree Dispatch, Mid-Task Handoff & CI Self-Healing Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer (Desktop / iOS / Android)
    participant Paseo as getpaseo/paseo & makecindy/cindy
    participant Omni as omnigent-ai/omnigent (Meta-Harness)
    participant Orch as OrchestratorInc/agent-orchestrator (Kanban)
    participant CI as GitHub PR & CI Pipeline

    Eng->>Paseo: 1. Dispatch parallel feature tasks into isolated Git worktrees
    Paseo->>Omni: 2. Assign primary implementation to Claude Code under YAML policy
    Paseo->>Omni: 3. On quota cap or stall, trigger Cindy Mid-Task Handoff to Codex/Pi
    Omni->>Omni: 4. Run cross-harness peer review (Codex audits Claude Code diff)
    Omni->>Orch: 5. Register branch on Orchestrator.inc Kanban & open Pull Request
    Orch->>CI: 6. Monitor CI; automatically route failing test logs back to worktree agent
    CI-->>Eng: 7. CI passes with zero branch conflict; engineer merges PR from Desktop/Mobile
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `getpaseo/paseo` (`★ 27,261`) | `OrchestratorInc/agent-orchestrator` (`★ 15,522`) | `omnigent-ai/omnigent` (`★ 11,694`) | `makecindy/cindy` (`★ 11,030`) | Cloud Managed Fleet (`Copilot Coding Agent + DevBox`) | Commercial Multi-Seat Cloud IDEs (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Split-pane desktop, native mobile, web & CLI multi-agent IDE | Kanban fleet supervisor from task splitting to merged PR | Python Meta-Harness orchestrating 16+ coding harnesses & YAML agents | Desktop/mobile agent with mid-task harness handoff & remote desktop | Cloud-hosted async coding agent & managed cloud workstations | Multiple per-seat cloud Agent IDEs + manual branch management |
| **Key Differentiator** | **Native iOS/Android full IDE + cross-provider subagent spawning** | **Live status Kanban + branch collision prevention + CI auto-heal** | **Unites 16+ harnesses (Claude/Codex/Cursor/Devin/Kiro) in one session** | **Mid-task harness switching + built-in mobile remote desktop** | Zero local compute overhead, native GitHub enterprise governance | Context silos across tools, frequent Git conflicts, high cloud VM cost |
| **Best-Fit Scenario** | Developers running parallel worktrees across desktop and mobile | Tech leads supervising 10+ concurrent feature branches & PR pipelines | Platform teams enforcing unified policies & cross-model review over 16+ CLIs | Seamless desktop-to-phone continuation & multi-subscription failover | Enterprises standardized on cloud-hosted GitHub/Azure workflows | Uncoordinated teams paying overlapping per-seat IDE subscriptions |
| **License** | `NOASSERTION` (Open source; verify sub-packages for redistribution) | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud Service | Proprietary SaaS |
| **Monthly TCO (45-Eng Team)** | **`$300.00/mo` combined stack** (`$60.00` relay/storage + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,450.00` SaaS/VMs + `43.5h` conflict rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `getpaseo/paseo` (`★ 27,261`, `3,355 forks`), `OrchestratorInc/agent-orchestrator` (`★ 15,522`, `2,127 forks`, `Apache-2.0`), `omnigent-ai/omnigent` (`★ 11,694`, `1,982 forks`, `Apache-2.0`), and `makecindy/cindy` (`★ 11,030`, `1,463 forks`, `Apache-2.0`) metadata and capabilities are verified via GitHub REST API; because these repositories are drawn from the GitHub Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise multi-agent engineering team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Multi-Seat Cloud IDEs & Remote VMs | Monthly Branch Conflict Resolution, Context Re-Entry & CI Babysitting | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Overlapping Commercial Agent IDEs + Cloud Dev VMs + Manual Babysitting** | `$5,450.00` | `43.5h` | `$4,350.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed Fleet (`GitHub Copilot Coding Agent + DevBox`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Fleet Stack (`paseo` + `agent-orchestrator` + `omnigent` + `cindy`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[License Governance]** Prioritize `Apache-2.0`-licensed `OrchestratorInc/agent-orchestrator`, `omnigent-ai/omnigent`, and `makecindy/cindy` for embedded enterprise platform distribution, and review `getpaseo/paseo` package license headers prior to commercial redistribution.
- [ ] **[Cross-Family Peer Review Policy]** Configure `omnigent-ai/omnigent` YAML workflows so code authored by one model family (e.g., Claude Code) is always reviewed by an independent model family (e.g., Codex) before PR creation.
- [ ] **[Shared Package & Build Caches Across Worktrees]** Configure shared content-addressable package stores (`pnpm store`) and build caches (`sccache`) across `Paseo` and `agent-orchestrator` worktrees to prevent disk bloat.
- [ ] **[Mid-Task Handoff Verification]** Require automated test execution in `makecindy/cindy` handoff summaries so the receiving harness starts from a verified working tree state.
- [ ] **[Zero-Trust Mobile & Remote Desktop Networking]** Route all mobile app and remote desktop connections (`Paseo`, `Omnigent`, `Cindy`) through enterprise WireGuard / Tailscale tunnels with device authentication.
