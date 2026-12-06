# 🏆 R1030 Milestone: Kubernetes Agent Swarm Orchestrator (`jonwiggins/optio`), 18+ Coding Agent Shared Memory (`AVIDS2/memorix`), Deterministic AI Method Compiler (`Pipelex/pipelex`) & Incus Full-OS Container Sandbox (`coipond/coi`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 10 / 🏆 **Cumulative Round `R1030` Milestone**)
> **Covered Repositories**: [`jonwiggins/optio`](https://github.com/jonwiggins/optio) (**`★ 1,142`**, `145 forks`, `MIT`, TypeScript: self-hosted orchestration hub for coding agents, automated workflows, and interactive sessions across Kubernetes clusters, local machines, and mobile devices, uniting **Claude Code, OpenAI Codex, GitHub Copilot, Google Gemini, Cursor, OpenCode, Pi, and OpenClaw** into one **Work** feed with a **Needs-You Queue** and provider quota tracking) · [`AVIDS2/memorix`](https://github.com/AVIDS2/memorix) (**`★ 967`**, `86 forks`, `Apache-2.0`, TypeScript, official MCP Registry `io.github.AVIDS2/memorix`: local-first shared Project Memory, Git Memory, and Reasoning Memory layer across **18+ AI coding agents** including Claude Code, Codex, Cursor, Windsurf, Copilot, Gemini CLI, OpenCode, Grok Build, OpenClaw, Hermes, Pi, Kiro, Antigravity, Trae, DeepSeek Harness, and WorkBuddy) · [`Pipelex/pipelex`](https://github.com/Pipelex/pipelex) (**`★ 951`**, `79 forks`, `Elastic-2.0`, Python, `pypi/pipelex`: compiles plain-English domain procedures into deterministic multi-step **AI Methods** chaining LLMs, OCR, and image generation—ready to run as a team webapp, customer SaaS, chatbot MCP server, or REST/Python API) · [`coipond/coi`](https://github.com/coipond/coi) (**`★ 808`**, `69 forks`, `MIT`, Go: **Code on Incus `coi`**—"Give the agent a machine. Just not yours"—running coding agents inside isolated **Incus full-OS Linux system containers** with root access, `systemd`, and nested Docker while keeping host SSH keys and credentials completely isolated and automatically pausing/killing the container on dangerous behavior)
> **Core Enterprise Scenarios**: Platform engineering teams scaling cloud-native and local coding agents face four recurring architectural bottlenecks: **(1) Kubernetes-hosted and local agent jobs lacking a unified mobile/desktop "Needs-You" approval queue and multi-provider quota monitor; (2) severe context fragmentation when engineers switch between 18+ IDEs and CLIs (Cursor, Windsurf, Trae, Claude Code, Codex); (3) ad-hoc prompt chains for OCR, document processing, and multimodal tasks that cannot be compiled into deterministic, reusable MCP tools or webapps; and (4) standard Docker containers breaking when coding agents need full `systemd`, nested Docker, and clean host UID/GID file ownership without exposing host SSH keys**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To orchestrate issue-to-PR tasks, scheduled workflows, and interactive sessions across 8 major agent runtimes on your own Kubernetes cluster, workstations, and phone from one Work feed** ➔ Select **[`jonwiggins/optio`](https://github.com/jonwiggins/optio) (`★ 1,142`, `145 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Centralizes Claude Code, Codex, Copilot, Gemini, Cursor, OpenCode, Pi, and OpenClaw into a single self-hosted control plane featuring a **Needs-You Queue** for human-in-the-loop blockers and live provider quota tracking.
2. **To share Project Memory, Git Memory, and Reasoning Memory seamlessly across 18+ coding IDEs and CLIs (Claude Code, Codex, Cursor, Windsurf, Trae, Copilot, Kiro, Antigravity)** ➔ Select **[`AVIDS2/memorix`](https://github.com/AVIDS2/memorix) (`★ 967`, `86 forks`, `Apache-2.0`, Official MCP Registry)**.
   - **Plain-English Mechanism**: Installed via `npm i memorix` (`io.github.AVIDS2/memorix`), providing a local-first MCP memory substrate so architectural decisions, Git lineage, and debugging reasoning persist when switching between any of 18+ supported coding agents.
3. **To let coding agents compile plain-English domain expertise into deterministic multi-step AI Methods (chaining LLMs, OCR, and image generation) deployable as a Webapp, MCP server, or API** ➔ Select **[`Pipelex/pipelex`](https://github.com/Pipelex/pipelex) (`★ 951`, `79 forks`, `Elastic-2.0`)**.
   - **Plain-English Mechanism**: Equips coding agents with skills to turn natural-language workflows into repeatable, schema-checked **Pipelex Methods** (`pypi/pipelex`) that can immediately serve chatbots via MCP or business users via web UI.
4. **To isolate each coding agent inside a full-OS Linux Incus system container with root, `systemd`, and nested Docker—zero `chown` permission mismatches, zero host SSH/token exposure, and automatic container pause/kill on dangerous actions** ➔ Select **[`coipond/coi`](https://github.com/coipond/coi) (`★ 808`, `69 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Built on Linux **Incus** (`coi build && coi shell`), giving the agent a real Linux machine environment with `/workspace` cleanly mapped to host UIDs while stripping host SSH keys/env vars and actively monitoring container behavior.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component milestone stack (Path C), Cloud Managed Kubernetes & Workflow PaaS (AKS + Azure Logic Apps + Azure AI Foundry, Path B), and dedicated cloud VMs + siloed IDE subscriptions (Path A)?

- **Four-Layer Open-Source Cloud-Native Orchestration, 18-Agent Memory, Method Compiler & Incus Sandbox Stack (Path C)**:
  1. **Kubernetes & Mobile Work-Feed Orchestration Layer ➔ `jonwiggins/optio`**: Dispatches issue-to-PR and scheduled jobs across 8 agent runtimes with a unified Needs-You Queue and quota monitor.
  2. **18+ Agent Shared Project/Git/Reasoning Memory Layer ➔ `AVIDS2/memorix`**: Synchronizes project conventions, Git context, and reasoning traces across Cursor, Windsurf, Claude Code, Codex, and 14+ other agents via MCP.
  3. **Deterministic Multi-Step AI Method Layer ➔ `Pipelex/pipelex`**: Compiles domain procedures chaining LLMs, OCR, and image tools into reusable MCP endpoints and webapps.
  4. **Incus Full-OS System Container Layer ➔ `coipond/coi`**: Runs each agent inside an isolated Incus Linux system container with full `systemd`/Docker support, zero host credential leakage, and automated security pause/kill.
- **When to choose Cloud Managed Kubernetes & Workflow PaaS (Path B)?**
  - Choose **Azure Kubernetes Service (AKS) + Azure Logic Apps + Azure AI Foundry** when your enterprise relies exclusively on managed cloud connectors and cloud-hosted enterprise SLAs (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your organization **operates heterogeneous coding IDEs (`18+` tools), needs full-OS `systemd` + nested Docker sandboxes without renting dedicated cloud VMs per agent, and wants to compile domain workflows into reusable AI Methods**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four systems integrate end-to-end in production?

1. **Stage 1 — Cross-IDE Memory Unification (`AVIDS2/memorix`)**:
   - Register `memorix` (`io.github.AVIDS2/memorix`) across developer IDEs (Cursor, Windsurf, Trae) and CLI runners (Claude Code, Codex) so Project Memory, Git Memory, and Reasoning Memory stay synchronized.
2. **Stage 2 — Orchestrated Incus Full-OS Sandbox Execution (`Optio` + `coi`)**:
   - `Optio` schedules an issue-to-PR job on a Linux worker node inside a `coi` (Incus) system container; the agent runs full-stack integration tests with `systemd` and Docker inside the container without access to host SSH keys or secrets, surfacing human decisions in `Optio`'s Needs-You Queue.
3. **Stage 3 — Compiling Repeatable Workflows into AI Methods (`Pipelex`)**:
   - High-frequency engineering and document/OCR procedures are compiled via the `Pipelex` plugin into deterministic AI Methods and exposed back to the team as MCP tools and webapps.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Enable Active Security Monitoring in `coi` (Code on Incus)**: Always turn on `coi`'s built-in security monitor on Linux Incus hosts so containers are automatically paused or killed if an agent attempts unauthorized network scanning or privilege abuse, and only pass explicit allowlisted environment variables into `coi shell`.
  2. **Respect `Elastic License 2.0 (ELv2)` on `Pipelex`**: `jonwiggins/optio` (`MIT`), `coipond/coi` (`MIT`), and `AVIDS2/memorix` (`Apache-2.0`) are permissive; `Pipelex/pipelex` (`Elastic-2.0`) allows free internal production use and customer-facing SaaS applications built *with* Pipelex, provided you do not resell Pipelex itself as a managed cloud service.
  3. **Branch-Scope `Memorix` Git Memory Writes**: Ensure `AVIDS2/memorix` tags experimental reasoning memories with the active Git branch so unmerged feature experiments do not pollute `main`-branch architectural conventions.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 10 (R1030 Milestone) Optio + Memorix + Pipelex + Coi Architecture](../../../assets/github-ai-radar-2026-12-06-r10-r1030-optio-memorix-pipelex-coi.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Kubernetes Agent Orchestration, 18+ Agent Memory, AI Method Compiler & Incus Sandbox Selection"] --> B{"What is your primary platform architecture bottleneck?"}
    B -- "Managed cloud AKS & enterprise low-code connectors" --> C["Select Cloud Managed PaaS<br/>(AKS + Azure Logic Apps + Azure AI Foundry)"]
    B -- "Need one Work feed & Needs-You queue across K8s, local machines & phone for 8 runtimes" --> D["Select jonwiggins/optio<br/>(MIT · ★1,142 · Self-Hosted K8s/Local/Mobile Agent Orchestrator)"]
    B -- "Engineers use 18+ different IDEs/CLIs that lose project, Git & reasoning memory" --> E["Select AVIDS2/memorix<br/>(Apache-2.0 · ★967 · Official MCP Registry Shared Memory for 18+ Agents)"]
    B -- "Need to compile plain-English expertise into deterministic LLM+OCR+Image AI Methods" --> F["Select Pipelex/pipelex<br/>(Elastic-2.0 · ★951 · Deterministic AI Method Compiler -> App/MCP/API)"]
    B -- "Agents need root, systemd & nested Docker without touching host SSH keys or breaking chown" --> G["Select coipond/coi<br/>(MIT · ★808 · Code on Incus Full-OS Linux Container + Auto Pause/Kill)"]
```

### 3.2 End-to-End Enterprise Cloud-Native & Incus-Isolated Agent Architecture

```mermaid
flowchart LR
    subgraph Control["1. K8s & Mobile Work-Feed Control Plane"]
        OP["jonwiggins/optio (MIT · ★1.1k)<br/>Work Feed · Needs-You Queue · 8 Runtimes & Quota Monitor"]
    end

    subgraph MemMethod["2. 18-Agent Memory & Deterministic Methods"]
        OP --> MX["AVIDS2/memorix (Apache-2.0 · ★967)<br/>Project / Git / Reasoning Memory Across 18+ Coding Agents"]
        OP --> PX["Pipelex/pipelex (Elastic-2.0 · ★951)<br/>Compile Plain English -> Deterministic AI Method (App/MCP/API)"]
    end

    subgraph Isolation["3. Incus Full-OS System Container Layer"]
        MX --> COI["coipond/coi (MIT · ★808 · Code on Incus)<br/>Full root/systemd/Docker · Zero Host Secrets · Auto Pause/Kill"]
        PX --> COI
    end
```

### 3.3 Optio Dispatch, Memorix Context Sync, Coi Incus Verification & Pipelex Method Publishing Sequence

```mermaid
sequenceDiagram
    participant Dev as Architect / Developer (Desktop / Mobile)
    participant Optio as jonwiggins/optio (K8s & Work Feed)
    participant Mem as AVIDS2/memorix (18-Agent Shared MCP)
    participant Coi as coipond/coi (Incus Full-OS Container)
    participant Pipe as Pipelex/pipelex (AI Method Compiler)

    Dev->>Optio: 1. Dispatch issue-to-PR task from Work feed (select Claude Code / Codex)
    Optio->>Mem: 2. Load shared Project, Git & Reasoning Memory via MCP
    Optio->>Coi: 3. Boot isolated Incus full-OS container (mount /workspace, strip host SSH/env)
    Coi->>Coi: 4. Run systemd services & nested Docker integration tests with security monitor
    Coi-->>Optio: 5. Surface human approval checkpoint in mobile Needs-You Queue
    Dev->>Pipe: 6. Compile validated multi-step procedure into a reusable Pipelex AI Method & MCP
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `jonwiggins/optio` (`★ 1,142`) | `AVIDS2/memorix` (`★ 967`) | `Pipelex/pipelex` (`★ 951`) | `coipond/coi` (`★ 808`) | Cloud Managed PaaS (`AKS + Logic Apps + Foundry`) | Dedicated Cloud VMs + Siloed IDEs (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Self-hosted K8s, local & mobile orchestrator for 8 agent runtimes | Local-first shared Project, Git & Reasoning memory across 18+ agents | Compiler turning plain English into deterministic multi-step AI Methods | Incus full-OS Linux system container sandbox for coding agents | Managed cloud Kubernetes, low-code workflows & agent PaaS | Dedicated cloud VMs per agent + siloed per-IDE memory plugins |
| **Key Quantified Metric** | **Unites 8 runtimes + Needs-You Queue + provider quota monitor (`MIT`)** | **Official MCP Registry; supports `18+` IDEs/CLIs (`Apache-2.0`)** | **Chains LLMs, OCR & image gen into reusable App / MCP / API methods** | **Full `root + systemd + Docker`, clean UIDs, auto security pause/kill** | Managed cloud SLAs & enterprise Azure connectors | High per-VM cloud cost, Docker-in-Docker failures & memory silos |
| **Best-Fit Scenario** | Running async issue-to-PR, scheduled reports & mobile approvals on K8s | Engineering teams mixing Cursor, Windsurf, Trae, Claude Code & Codex | Packaging domain SOPs and multimodal pipelines as internal MCPs/webapps | Giving coding agents full Linux server capabilities without host risk | Enterprises standardized on managed Azure PaaS | Ad-hoc manual cloud VM provisioning |
| **License** | `MIT` | `Apache-2.0` | `Elastic-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` K8s/Incus host + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,450.00` VMs/SaaS + `43.5h` env/memory rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `jonwiggins/optio` (`★ 1,142`, `145 forks`, `MIT`), `AVIDS2/memorix` (`★ 967`, `86 forks`, `Apache-2.0`), `Pipelex/pipelex` (`★ 951`, `79 forks`, `Elastic-2.0`), and `coipond/coi` (`★ 808`, `69 forks`, `MIT`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise cloud-native orchestration, cross-IDE engineering, and container security team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Dedicated Cloud VMs & Multi-IDE SaaS | Monthly Docker-in-Docker Debug, Cross-IDE Memory Re-Entry & Pipeline Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Dedicated Cloud VMs per Agent + Siloed IDE Memories + Manual Pipelines** | `$5,450.00` | `43.5h` | `$4,350.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`AKS + Logic Apps + Azure AI Foundry`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`optio` + `memorix` + `pipelex` + `coi`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Zero Host Secret Passthrough & Security Monitor in `coi`]** Verify that `coipond/coi` runs with host SSH keys and environment variables excluded by default, and enable automatic container pause/kill security monitoring on Linux Incus hosts.
- [ ] **[18-Agent Unified MCP Registration for `Memorix`]** Register `AVIDS2/memorix` (`io.github.AVIDS2/memorix`) across all approved IDEs and CLIs (Cursor, Windsurf, Claude Code, Codex) with branch-scoped Git Memory enabled.
- [ ] **[Quota Alerts & Needs-You Routing in `Optio`]** Configure provider usage thresholds and mobile Needs-You notifications in `jonwiggins/optio` across Kubernetes and local workers.
- [ ] **[Schema & Regression Testing for `Pipelex` AI Methods]** Validate multi-step `Pipelex` methods against deterministic test cases before publishing them as internal MCP tools or webapps.
- [ ] **[`Elastic-2.0` License Compliance]** Use `Pipelex/pipelex` for internal workflows or value-added business applications without reselling Pipelex itself as a managed cloud service.
