# 8-Engine Chat-Map Browser Workspace (`cfal/garcon`), Maildir Agent Message Queue (`avivsinai/agent-message-queue`), Pure-Dart Cross-Platform Agent Harness (`IstiN/flutter_agent_harness`) & 1,500-App Open-Source AI Operating System (`AutomatosAI/automatos-ai`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 33 / Cumulative Round `R1053`)
> **Covered Repositories**: [`cfal/garcon`](https://github.com/cfal/garcon) (**`★ 111`**, `17 forks`, Rust + TypeScript: self-hosted visual browser workspace shipping as a native Rust binary that runs **Claude Code, Codex, Cursor Agent, Google Antigravity, OpenCode, Amp, Factory Droid, and Pi** side by side with a **Chat Map** lineage view across dozens of delegated sessions, files, terminals, and Git PRs) · [`avivsinai/agent-message-queue`](https://github.com/avivsinai/agent-message-queue) (**`★ 94`**, `13 forks`, `MIT`, Go: **AMQ**—a serverless, Maildir-style file-based message queue [`.agent-mail/`] enabling **Claude Code and Codex CLI** to exchange threaded review requests, attachments, and queued/drained receipts via `amq send` and `amq drain` with optional wake notifications) · [`IstiN/flutter_agent_harness`](https://github.com/IstiN/flutter_agent_harness) (**`★ 92`**, `9 forks`, `MIT`, Dart, `pub.dev/packages/flutter_agent_harness`, `fa1.dev`: cross-platform AI agent harness [`fa`] ported from `pi-mono` with a **pure-Dart core** [no `dart:io` or Flutter imports in `lib/`, compiling for VM, desktop, iOS/Android, and Web], **Errors-as-events** resilience, JSONL session persistence, context compaction, **`>= 93%` test coverage**, and **CRAP max `12.0`**) · [`AutomatosAI/automatos-ai`](https://github.com/AutomatosAI/automatos-ai) (**`★ 84`**, `30 forks`, `Apache-2.0`, Python: end-to-end `Apache-2.0` open-source **AI Operating System** [`make up` ➔ `http://localhost:3000`] where assistant **Auto** coordinates specialized agents with a **Knowledge Graph**, **1,500+ app integrations via Composio**, and any model—including **your own Claude Code subscription as agents**—to produce real **Deliverables**)
> **Core Enterprise Scenarios**: Multi-agent engineering, mobile/web Flutter application teams, and business-automation architects face four recurring bottlenecks: **(1) losing track of delegation lineage when 8+ coding agents spawn dozens of sub-sessions across terminals; (2) acting as a manual "human clipboard" relaying code review requests between Claude Code and Codex CLI; (3) unhandled network/429 exceptions crashing streaming agent loops in cross-platform Flutter mobile/web apps; and (4) proprietary agent SaaS platforms charging per-action fees for app connectors while forbidding reuse of existing Claude Code subscriptions**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run Claude Code, Codex, Cursor Agent, Google Antigravity, OpenCode, Amp, Factory Droid, and Pi side by side in a resizable self-hosted browser workspace with a visual Chat Map of delegated session lineage** ➔ Select **[`cfal/garcon`](https://github.com/cfal/garcon) (`★ 111`, `17 forks`)**.
   - **Plain-English Mechanism**: Runs as a native Rust executable (no runtime Bun dependency) using your existing CLI logins and `gh`, keeping delegated results, Chat Map lineage across 30+ chats, files, terminals, and Git diffs visible in one browser tab.
2. **To let local coding agents (such as Claude Code and Codex CLI) send threaded messages, request code reviews, and verify delivery receipts through a shared directory without running a database or message broker** ➔ Select **[`avivsinai/agent-message-queue`](https://github.com/avivsinai/agent-message-queue) (`★ 94`, `13 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Stores messages as plain files inside `.agent-mail/` (`amq init`, `amq send`, `amq drain`), tracking queued vs. drained receipts and firing optional wake notifications so Lead and Worker agents collaborate autonomously.
3. **To embed a battle-tested (`>= 93%` coverage, CRAP max `12.0`), pure-Dart AI agent harness across Flutter iOS, Android, macOS, Windows, Web, and Go-backed servers where network/429 errors arrive as stream events instead of crashing the loop** ➔ Select **[`IstiN/flutter_agent_harness`](https://github.com/IstiN/flutter_agent_harness) (`★ 92`, `9 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Ports the `pi-mono` agent architecture to pure Dart (`Stream<AgentEvent>` partial-first streaming, native tool calling, JSONL persistence, and context compaction) so the exact same agent core runs in a browser tab, mobile app, or terminal (`fa`).
4. **To self-host an `Apache-2.0` AI Operating System (`make up` ➔ `localhost:3000`) where assistant Auto orchestrates a Knowledge Graph, 1,500+ Composio app integrations, and your own Claude Code subscription to produce finished Deliverables** ➔ Select **[`AutomatosAI/automatos-ai`](https://github.com/AutomatosAI/automatos-ai) (`★ 84`, `30 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Launches locally in two commands with no Automatos account required, turning high-level goals into structured reports, code, and content across specialized agents.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component `Garcon` Chat-Map workspace, `AMQ` Maildir queue, `flutter_agent_harness` pure-Dart SDK & `Automatos AI` OS stack (Path C), Cloud Managed Messaging & Bot PaaS (Azure Service Bus + Microsoft Copilot Studio + GitHub Codespaces, Path B), and commercial workflow SaaS + manual relaying (Path A)?

- **Four-Layer Open-Source AI Operating System, 8-Engine Chat-Map Workspace, Maildir Inter-Agent Queue & Cross-Platform Flutter Harness Stack (Path C)**:
  1. **1,500-App & Knowledge-Graph AI Operating System Layer ➔ `AutomatosAI/automatos-ai`**: Coordinates specialized agents (including your Claude Code subscription) via assistant Auto to produce business Deliverables.
  2. **8-Engine Browser Workspace & Chat-Map Lineage Layer ➔ `cfal/garcon`**: Visualizes parallel Claude Code, Codex, Cursor, Antigravity, OpenCode, Amp, Factory Droid, and Pi sessions with live Git diffs.
  3. **Serverless Maildir Inter-Agent Message Queue Layer ➔ `avivsinai/agent-message-queue`**: Connects local coding agents via `.agent-mail/` threaded mailboxes, receipts, and wake notifications.
  4. **Pure-Dart Cross-Platform Client & Terminal Harness Layer ➔ `IstiN/flutter_agent_harness`**: Runs `Stream<AgentEvent>` Errors-as-events agent loops across Flutter mobile, desktop, web, and backend tiers.
- **When to choose Cloud Managed Messaging & Bot PaaS (Path B)?**
  - Choose **Azure Service Bus + Microsoft Copilot Studio + GitHub Codespaces** when your architecture requires geo-replicated cloud message queues and M365 low-code bots (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams want **brokerless local Claude-to-Codex message passing (`AMQ`), 8-engine browser Chat-Map supervision (`Garcon`), `>= 93%`-tested pure-Dart cross-platform agent loops (`flutter_agent_harness`), and a self-hosted `Apache-2.0` AI OS with 1,500+ app connectors (`automatos-ai`)**—reducing monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four tools work together in an enterprise engineering and product workflow?

1. **Stage 1 — Business Deliverable Orchestration (`Automatos AI`)**:
   - Start `Automatos AI` (`make up` at `localhost:3000`) to coordinate cross-app research and specification Deliverables using your existing model keys, Claude Code subscription, and Composio connectors.
2. **Stage 2 — 8-Engine Visual Supervision & Maildir Peer Review (`Garcon` + `AMQ`)**:
   - Supervise parallel implementation sessions in `Garcon`'s Chat Map browser workspace while `Claude Code` and `Codex CLI` exchange automated code-review requests and drain receipts through `AMQ` (`.agent-mail/`).
3. **Stage 3 — Cross-Platform Client & Backend Deployment (`flutter_agent_harness`)**:
   - Ship the resulting agent-powered application across iOS, Android, macOS, Windows, and Web using `flutter_agent_harness` (`fa1.dev`), relying on its Errors-as-events contract to survive mobile network drops gracefully.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Exclude `.agent-mail/` Transient Queues from Production Git Commits & Use WSL on Windows for Full `AMQ` Features**: Add `.agent-mail/` to `.gitignore` (or archive drained threads separately), and run `avivsinai/agent-message-queue` under macOS, Linux, or WSL when using full fleet wake notifications.
  2. **Gate Remote Browser Access to `Garcon`**: Because `cfal/garcon` executes host terminals, files, and `gh` PR commands under your user account, bind it to localhost or protect remote access behind mutual TLS / VPN authentication.
  3. **Scope Composio App Keys in `Automatos AI`**: Provision least-privilege Composio tool scopes per specialist agent in `AutomatosAI/automatos-ai` rather than granting every agent write access to all 1,500+ connected apps.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 33 (R1053) Garcon + Agent-Message-Queue + flutter_agent_harness + Automatos-AI Architecture](../../../assets/github-ai-radar-2026-12-06-r33-r1053-garcon-amq-flutterharness-automatos.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 8-Engine Chat-Map Workspace, Maildir Agent Queue, Pure-Dart Harness & 1,500-App AI OS Selection"] --> B{"What is your primary multi-agent coordination, cross-platform SDK or AI OS bottleneck?"}
    B -- "Geo-replicated cloud message bus & M365 low-code bots" --> C["Select Cloud Managed PaaS<br/>(Azure Service Bus + Microsoft Copilot Studio)"]
    B -- "Need a self-hosted browser workspace running 8 coding CLIs side by side with a visual Chat Map" --> D["Select cfal/garcon<br/>(★111 · Native Rust Server · Claude/Codex/Cursor/AGY/Amp/Pi + Chat Map Lineage)"]
    B -- "Need local coding agents (Claude Code + Codex) to exchange threaded messages & receipts without a DB/broker" --> E["Select avivsinai/agent-message-queue<br/>(MIT · ★94 · Go · .agent-mail Plain-File Queue + Receipts + Wake Notifications)"]
    B -- "Need a pure-Dart agent harness (>=93% coverage, CRAP<=12.0, Errors-as-Events) for iOS/Android/Desktop/Web" --> F["Select IstiN/flutter_agent_harness<br/>(MIT · ★92 · pub.dev/fa1.dev · pi-mono Port + JSONL Persistence + Compaction)"]
    B -- "Need an Apache-2.0 AI OS (make up -> :3000) with Knowledge Graph, 1,500+ Composio apps & Claude Code agents" --> G["Select AutomatosAI/automatos-ai<br/>(Apache-2.0 · ★84 · 30 Forks · Assistant Auto + Deliverables Engine)"]
```

### 3.2 End-to-End Enterprise AI OS, 8-Engine Browser Workspace, Maildir Queue & Pure-Dart Harness Architecture

```mermaid
flowchart LR
    subgraph AIOS["1. 1,500-App & Knowledge-Graph AI OS Layer"]
        AUT["AutomatosAI/automatos-ai (Apache-2.0 · ★84 · :3000)<br/>Assistant Auto · Knowledge Graph · 1,500+ Composio Apps · Deliverables"]
    end

    subgraph BrowserMesh["2. 8-Engine Chat-Map & Maildir Queue Layer"]
        AUT --> GAR["cfal/garcon (★111 · Native Rust Binary)<br/>Claude/Codex/Cursor/AGY/OpenCode/Amp/Droid/Pi · Chat Map Lineage"]
        GAR <--> AMQ["avivsinai/agent-message-queue (MIT · ★94 · Go)<br/>.agent-mail File Mailboxes · amq send / amq drain · Thread Receipts"]
    end

    subgraph CrossPlatformApp["3. Pure-Dart Cross-Platform Harness Layer"]
        GAR --> FAH["IstiN/flutter_agent_harness (MIT · ★92 · Dart)<br/>Pure-Dart Core · Errors-as-Events · >=93% Coverage · iOS/Android/Web/VM"]
    end
```

### 3.3 `Automatos` Deliverable Dispatch, `Garcon` Chat-Map Tracking, `AMQ` Peer Review & `Flutter` Cross-Platform Build Sequence

```mermaid
sequenceDiagram
    participant Team as Architect / Mobile & Platform Team
    participant Auto as Automatos AI (Assistant Auto + 1,500+ Apps)
    participant Garcon as cfal/garcon (8-Engine Chat-Map Workspace)
    participant AMQ as agent-message-queue (.agent-mail Queue)
    participant Flutter as flutter_agent_harness (Pure-Dart Harness)

    Team->>Auto: 1. Brief Auto at localhost:3000 to produce cross-app specification & code Deliverable
    Auto->>Garcon: 2. Spawn parallel Claude Code & Codex sessions tracked in Garcon's visual Chat Map
    Garcon->>AMQ: 3. Claude Code runs amq send --to codex for parser review; Codex drains & replies in thread
    AMQ->>Flutter: 4. Ship verified Dart/Flutter agent features with Errors-as-Events resilience across mobile/web
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `cfal/garcon` (`★ 111`) | `agent-message-queue` (`★ 94`) | `flutter_agent_harness` (`★ 92`) | `AutomatosAI/automatos-ai` (`★ 84`) | Cloud Managed PaaS (`Service Bus + Copilot Studio`) | Commercial Workflow SaaS + Manual Relaying (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Self-hosted 8-engine browser workspace with visual Chat Map lineage | Serverless, file-based Maildir message queue for local coding agents | Pure-Dart cross-platform AI agent harness (`fa`) for VM/mobile/web | `Apache-2.0` self-hosted AI OS with Knowledge Graph & 1,500+ apps | Cloud enterprise message bus & low-code bot studio | Per-action workflow SaaS + heavy message brokers + human clipboard |
| **Key Quantified Metric** | **Native Rust server; coordinates 8 CLIs & 33+ chat lineage maps** | **`MIT`; 0 DB/server needed; threaded replies + queued/drained receipts** | **`MIT`; `>= 93%` coverage; CRAP max `12.0`; Errors-as-events streaming** | **`30 forks`; `Apache-2.0`; `make up` 2-cmd start; 1,500+ Composio apps** | Managed cloud SLAs & geo-replication | Hours lost relaying prompts by hand, mobile stream crashes & SaaS markups |
| **Best-Fit Scenario** | Steering parallel coding agents & reviewing diffs/PRs in one browser tab | Connecting Claude Code & Codex CLI in a lead/worker review loop locally | Building resilient Dart/Flutter AI apps across iOS, Android, Desktop & Web | Running a local multi-agent workforce producing finished Deliverables | Global cloud enterprise messaging | Manual single-window terminal switching |
| **License** | Source-available (`NOASSERTION`; self-hosted) | `MIT` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` Docker/workstation host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,400.00/mo`** (`$5,250.00` SaaS/brokers + `41.5h` manual relaying) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `cfal/garcon` (`★ 111`, `17 forks`), `avivsinai/agent-message-queue` (`★ 94`, `13 forks`, `MIT`), `IstiN/flutter_agent_harness` (`★ 92`, `9 forks`, `MIT`), and `AutomatosAI/automatos-ai` (`★ 84`, `30 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Upstream Reported Benchmark (`anonymized_reported`, `independently_reproduced=false`)**: The `>= 93%` test coverage and `CRAP max 12.0` complexity metrics for `IstiN/flutter_agent_harness` are cited from the upstream repository badges and have not been independently re-executed in this worktree.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise multi-agent engineering, cross-platform Flutter, and business-automation team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Workflow SaaS, Message Broker Clusters & Cloud IDE Seats | Monthly Manual Claude/Codex Relaying, Mobile Stream Crash Debugging & Lineage Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Workflow SaaS + Heavy Brokers + Manual Prompt Relaying** | `$5,250.00` | `41.5h` | `$4,150.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure Service Bus + Copilot Studio + Codespaces`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/mo` (`-74.47%`) |
| **Path C: Open-Source Stack (`garcon` + `AMQ` + `flutter_agent_harness` + `automatos-ai`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Localhost/VPN Guard for `Garcon` Executor Host]** Restrict `cfal/garcon`'s web interface to authenticated localhost or VPN connections since it drives host terminals and `gh` PR workflows.
- [ ] **[`.gitignore` Hygiene & Receipt Verification in `AMQ`]** Ignore `.agent-mail/` in version control and verify `drained` receipts when coordinating Claude Code and Codex via `avivsinai/agent-message-queue`.
- [ ] **[`ExecutionEnv` Sandboxing & CRAP Complexity Gate in `flutter_agent_harness`]** Scope `ExecutionEnv` capabilities per target platform in `IstiN/flutter_agent_harness` and enforce its `CRAP <= 12.0` quality threshold in CI.
- [ ] **[Least-Privilege Composio Tool Scopes in `Automatos AI`]** Assign only task-relevant Composio app integrations to each specialist agent in `AutomatosAI/automatos-ai`.
