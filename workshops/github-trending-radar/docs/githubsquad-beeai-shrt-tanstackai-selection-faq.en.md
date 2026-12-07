# Official GitHub 7-Client Agent Teams (`github/squad`), Linux Foundation Python/TS Multi-Agent Framework (`i-am-bee/beeai-framework`), Connect/gRPC Baseline Regression Harness (`N4darae/shrt`) & Modular Type-Safe TypeScript AI SDK (`TanStack/ai`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 24 / Cumulative Round `R1088`)
> **Covered Repositories**: [`github/squad`](https://github.com/github/squad) (**`★ 3,479`**, `533 forks`, `MIT`, TypeScript: official GitHub **human-led AI agent teams for any project** [`@bradygaster/squad-cli`], initializing a shared `.squad/team.md` inside your repository that carries specialist context across sessions for **7 coding clients**—**`GitHub Copilot` [CLI `copilot --agent squad` & VS Code], `Kiro`, `OpenCode`, `Cursor`, `OpenAI Codex`, `Google Antigravity`, and `Claude Code`**) · [`i-am-bee/beeai-framework`](https://github.com/i-am-bee/beeai-framework) (**`★ 3,461`**, `570 forks`, `Apache-2.0`, Python & TypeScript, Linux Foundation LF AI & Data project: production-ready multi-agent framework offering symmetric **Python and TypeScript** libraries and native **A2A [Agent2Agent, into which ACP merged under the Linux Foundation]** protocol support) · [`N4darae/shrt`](https://github.com/N4darae/shrt) (**`★ 3,433`**, `235 forks`, `MIT`, Go 1.26.2+: contract-driven **Connect-protocol [`connect-go`] / gRPC API regression harness** for coding agents [`shrt init` installs `.shrt/` and a Claude Code skill]—compiles `.proto` files with `buf build`, runs multi-step YAML RPC chains, locks **human-approved passing baselines**, and pinpoints **the exact step, mutated field, and suspected write RPC** when a later release regresses) · [`TanStack/ai`](https://github.com/TanStack/ai) (**`★ 3,414`**, `435 forks`, `MIT`, TypeScript, **Winner of the 2026 JavaScript Open Source Award for AI Project of the Year**: type-safe, provider-agnostic TypeScript SDK [`@tanstack/ai`] built from composable activities and provider adapters for streaming chat, tool-calling agents, structured outputs, realtime voice, media generation, **Code Mode**, and **Devtools**, complete with user-level **Agent Skills [`skills/`]**)
> **Core Enterprise Scenarios**: Enterprise full-stack, microservice, and multi-agent engineering teams face four recurring bottlenecks: **(1) developers using different coding clients (`Copilot`, `Claude Code`, `Cursor`, `Codex`, `Kiro`) lack a repository-resident specialist team (`.squad/team.md`) that preserves shared architectural context across sessions under human approval; (2) Python data-science agents and TypeScript web/backend agents run on incompatible frameworks without standardized Linux Foundation A2A interoperability; (3) coding agents refactoring Go backend services pass unit tests while introducing multi-step stateful RPC regressions (e.g., stale cache reads after `AddStock`) that unit tests miss; and (4) frontend teams suffer from monolithic, provider-locked AI SDK bundles that coding agents misconfigure**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To maintain a single repository-resident, human-led team of AI specialists (`.squad/team.md`) shared across `GitHub Copilot`, `Kiro`, `OpenCode`, `Cursor`, `Codex`, `Antigravity`, and `Claude Code`** ➔ Select **[`github/squad`](https://github.com/github/squad) (`★ 3,479`, `533 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Run `squad init --client all` (or `copilot,cursor,codex,claude`) to generate a shared `.squad/` team in your Git repo; launch via `copilot --agent squad` or VS Code Copilot Chat while keeping humans in control of priorities, approvals, and final commits.
2. **To build production multi-agent systems across both Python and TypeScript under neutral Linux Foundation (LF AI & Data) governance with native A2A protocol support** ➔ Select **[`i-am-bee/beeai-framework`](https://github.com/i-am-bee/beeai-framework) (`★ 3,461`, `570 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Delivers symmetric Python and TypeScript agent/workflow/memory/observability primitives and native support for the unified Linux Foundation **A2A** standard (incorporating ACP).
3. **To catch stateful multi-step API regressions in `connect-go` / gRPC backends by replaying YAML RPC chains against human-approved baselines and naming the suspected write RPC** ➔ Select **[`N4darae/shrt`](https://github.com/N4darae/shrt) (`★ 3,433`, `235 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Compiles `.proto` schemas with `buf build`, records a human-approved passing baseline across chained RPCs (`Login -> CreateItem -> AddStock -> GetItem`), and automatically identifies the step, field, and suspected write RPC when a release introduces stale cache or state bugs.
4. **To build type-safe, tree-shakable TypeScript AI apps (streaming chat, tools, realtime voice, media, Code Mode, Devtools) with built-in `skills/` that teach coding agents the exact API** ➔ Select **[`TanStack/ai`](https://github.com/TanStack/ai) (`★ 3,414`, `435 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Winner of the 2026 JS Open Source Award for AI Project of the Year, `@tanstack/ai` lets you import only the activities and provider adapters your app needs and ships user-level `skills/` so coding agents wire packages accurately on the first try.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Hosted Repo Agents + Managed API Contract Testing, Path B), and Siloed Single-Client Prompts + Manual Protobuf Regression Triage + Vendor-Locked Frontend SDKs (Path A)?

- **Four-Layer Open-Source 7-Client Repo Squad, Python/TS Dual-Stack A2A Framework, Connect/gRPC Baseline Regression Harness & Modular TypeScript AI SDK Stack (Path C)**:
  1. **7-Client Shared Repository Specialist Team Layer ➔ `github/squad`**: Synchronizes specialist agent roles and project memory in `.squad/team.md` across `Copilot`, `Claude Code`, `Codex`, `Cursor`, `Kiro`, `OpenCode`, and `Antigravity`.
  2. **Modular Frontend & Full-Stack AI Activity Layer ➔ `TanStack/ai`**: Powers streaming chat, tool calling, realtime voice, Code Mode, and Devtools in TypeScript with user-level agent `skills/`.
  3. **Dual-Language Python & TypeScript Multi-Agent Layer ➔ `i-am-bee/beeai-framework`**: Runs backend multi-agent workflows across Python and TypeScript with Linux Foundation A2A interoperability.
  4. **Contract-Driven Connect/gRPC Regression Layer ➔ `N4darae/shrt`**: Replays multi-step YAML RPC chains against human-approved baselines and pinpoints suspected write regressions.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Hosted Repo Agents + Managed API Testing** when your team uses a single cloud IDE and builds stateless REST endpoints without `.proto` schemas (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **shared `.squad/` agent teams across 7 coding clients, symmetric Python/TypeScript multi-agent orchestration (`BeeAI`), composable `@tanstack/ai` apps, and automated `shrt` Connect/gRPC regression pinpointing**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise full-stack workflow?

1. **Stage 1 — Multi-Client Squad & Skill Initialization (`github/squad` + `TanStack/ai`)**:
   - Run `squad init --client all` to create `.squad/team.md` in your repository and install `TanStack/ai`'s user-level `skills/` so every coding client (`Copilot`, `Claude Code`, `Codex`, `Cursor`, `Kiro`) shares the same specialist team and `@tanstack/ai` knowledge.
2. **Stage 2 — Full-Stack Agent Implementation (`TanStack/ai` + `beeai-framework`)**:
   - Build the frontend and edge layers with `@tanstack/ai` (chat, voice, Code Mode, Devtools) connected to backend Python and TypeScript multi-agent services built on `i-am-bee/beeai-framework` (A2A).
3. **Stage 3 — Automated Connect/gRPC Baseline Verification (`N4darae/shrt`)**:
   - Initialize `shrt init` in your `connect-go` backend services, approve the golden baseline run with a human reviewer, and let coding agents replay `shrt` on every PR to catch stateful RPC regressions before merge.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Use `connect-go` (Connect + gRPC) Rather Than Binary-Only `grpc-go` When Testing with `N4darae/shrt`**: Because `shrt` speaks the Connect protocol (JSON over HTTP POST) and compiles `.proto` files via `buf build`, ensure `buf` is installed on `PATH` and expose your Go RPC handlers via `connect-go` (which serves Connect and standard gRPC side by side).
  2. **Commit `.squad/` to Git and Preserve Human-Approved Baseline Gates in Both `github/squad` and `shrt`**: Keep `.squad/team.md` and `.shrt/` configs versioned in Git so all 7 coding clients share the same context while humans retain final sign-off over `shrt` baselines and production merges.
  3. **Standardize Cross-Service Agent Messaging on Linux Foundation A2A in `beeai-framework`**: Because ACP has merged into A2A under the Linux Foundation, use A2A endpoints when bridging Python and TypeScript `BeeAI` agent services.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 24 (R1088) GitHub Squad + LF BeeAI Framework + shrt + TanStack AI Architecture](../../../assets/github-ai-radar-2026-12-07-r24-r1088-githubsquad-beeai-shrt-tanstackai.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 7-Client Repo Squad, Py/TS Multi-Agent Framework, Connect/gRPC Regression & TS AI SDK Selection"] --> B{"What is your primary collaboration & engineering requirement?"}
    B -- "Single cloud IDE & stateless REST APIs without .proto contracts" --> C["Select Cloud Managed PaaS<br/>(Cloud Hosted Repo Agents + Managed API Testing Service)"]
    B -- "Human-led specialist team (.squad/team.md) shared across 7 coding clients" --> D["Select github/squad<br/>(MIT · ★3,479 · Official GitHub · Copilot/CC/Codex/Cursor/Kiro/OpenCode/Antigravity)"]
    B -- "Production multi-agent workflows in both Python & TypeScript with LF A2A" --> E["Select i-am-bee/beeai-framework<br/>(Apache-2.0 · ★3,461 · Linux Foundation LF AI & Data · Py/TS + A2A)"]
    B -- "Replay multi-step Connect/gRPC chains vs human baselines & name suspect writes" --> F["Select N4darae/shrt<br/>(MIT · ★3,433 · Go 1.26.2+ · buf build .proto + Connect/gRPC Regression)"]
    B -- "Composable, type-safe TypeScript AI SDK (chat/voice/media/Code Mode) + skills/" --> G["Select TanStack/ai<br/>(MIT · ★3,414 · 2026 JS Open Source AI Winner · @tanstack/ai + skills/)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph SquadTeam["1. 7-Client Shared Repo Squad"]
        SQUAD["github/squad (MIT · ★3.4k)<br/>.squad/team.md · Copilot/Claude/Codex/Cursor/Kiro/OpenCode/Antigravity"]
    end

    subgraph FrontendSDK["2. Modular TypeScript AI SDK"]
        SQUAD --> TANS["TanStack/ai (MIT · ★3.4k)<br/>@tanstack/ai · Chat/Voice/Media/Code Mode/Devtools · skills/"]
    end

    subgraph BackendAgent["3. LF AI Python &amp; TS Multi-Agent"]
        TANS --> BEE["i-am-bee/beeai-framework (Apache-2.0 · ★3.4k)<br/>Symmetric Python &amp; TypeScript SDKs · Linux Foundation A2A"]
    end

    subgraph ContractQA["4. Connect/gRPC Regression Harness"]
        BEE --> SHRT["N4darae/shrt (MIT · ★3.4k)<br/>buf build .proto · Human-Approved Baselines · Suspect Write Pinpoint"]
    end
```

### 3.3 End-to-End `github/squad` Coordination, `TanStack/ai` + `BeeAI` Implementation & `shrt` Baseline Regression Sequence

```mermaid
sequenceDiagram
    participant Lead as Tech Lead / Human Approver
    participant Sqd as github/squad (.squad/team.md across 7 Clients)
    participant Tan as TanStack/ai (@tanstack/ai & skills/)
    participant Bee as i-am-bee/beeai-framework (Python/TS & A2A)
    participant Shrt as N4darae/shrt (Connect/gRPC Baseline Harness)

    Lead->>Sqd: 1. Initialize squad init --client all & coordinate specialists via copilot --agent squad / Claude Code
    Sqd->>Tan: 2. Build type-safe streaming chat, voice & Code Mode UI using @tanstack/ai skills/
    Sqd->>Bee: 3. Implement Python & TypeScript multi-agent workflows over Linux Foundation A2A
    Bee->>Shrt: 4. Replay YAML RPC chains (Login->CreateItem->AddStock->GetItem) against human-approved baseline
    Shrt-->>Lead: 5. Flag exact step, mutated field & suspected write RPC on regression before merge approval
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `github/squad` (`★ 3,479`) | `i-am-bee/beeai-framework` (`★ 3,461`) | `N4darae/shrt` (`★ 3,433`) | `TanStack/ai` (`★ 3,414`) | Cloud Managed PaaS (`Cloud Repo Agent + API Test`) | Siloed Prompts + Manual RPC QA + Locked SDK (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Official GitHub 7-client repository-resident specialist team (`.squad/`) | Linux Foundation Python & TypeScript multi-agent & A2A framework | Contract-driven `connect-go`/gRPC regression harness with human baselines | Award-winning modular, type-safe TypeScript AI SDK & Agent Skills | Single-vendor cloud repo agent & generic HTTP testing | Unshared IDE prompts, separate Py/TS stacks & manual RPC debugging |
| **Key Quantified Metric** | **`★ 3,479`; `7` supported AI coding clients sharing `.squad/team.md`** | **`★ 3,461` (`570 forks`); `2` symmetric languages (`Py`/`TS`) + LF A2A** | **`★ 3,433`; pinpoints `step + field + suspected write RPC`** | **`★ 3,414`; 2026 JS Open Source AI Winner + user-level `skills/`** | 99.9% SLA, managed cloud runners | Context loss across IDEs, undetected stale-cache RPC bugs, SDK lock-in |
| **Best-Fit Scenario** | Human-led multi-specialist coding across Copilot, Claude, Codex, Cursor | Enterprises bridging Python AI pipelines and TypeScript backends | Catching stateful multi-step RPC regressions in `connect-go` services | Building modular TypeScript chat, voice, media & Code Mode apps | Single-IDE stateless web apps | Teams manually debugging multi-step gRPC regressions after deploy |
| **License** | `MIT` | `Apache-2.0` | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` CI runner pods + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS + `42.0h` manual rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`github/squad` `★ 3,479`, `i-am-bee/beeai-framework` `★ 3,461`, `N4darae/shrt` `★ 3,433`, and `TanStack/ai` `★ 3,414`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `github/squad`'s 7-client `.squad/team.md` sharing (`copilot`, `kiro`, `opencode`, `cursor`, `codex`, `antigravity`, `claude`), `i-am-bee/beeai-framework`'s Python/TypeScript symmetry and ACP-into-A2A Linux Foundation integration, `N4darae/shrt`'s `buf build` + Connect-protocol baseline regression pinpointing, and `TanStack/ai`'s 2026 JS Open Source Award and `skills/` are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise multi-client repo, Python/TS multi-agent, and API contract QA team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial API QA & Locked SDK SaaS Spend | Monthly Cross-Client Drift, Protobuf Regression Triage & Dual-Stack Rewrite Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Siloed Prompts + Manual RPC Regression Triage + Locked SDK** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Repo Agents + Managed API Testing`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`github/squad` + `beeai` + `shrt` + `TanStack/ai`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`github/squad` Multi-Client `.squad/team.md` Initialization]** Run `squad init --client all` in project repositories so developers using GitHub Copilot (`copilot --agent squad`), Claude Code, Codex, Cursor, Kiro, OpenCode, and Antigravity share one human-led specialist team.
- [ ] **[`beeai-framework` Dual-Stack Python/TypeScript & Linux Foundation A2A]** Standardize cross-language multi-agent workflows on `i-am-bee/beeai-framework` and use Linux Foundation A2A for inter-agent communication.
- [ ] **[`N4darae/shrt` `connect-go` Dual-Protocol Exposure & Human Baseline Approval]** Serve Go RPC backends with `connect-go` (Connect + gRPC), install `buf` on CI runners, and require human-approved `shrt` baselines for multi-step RPC chains.
- [ ] **[`TanStack/ai` User-Level `skills/` Installation & Tree-Shakable Imports]** Install `TanStack/ai`'s `skills/` directory for your coding agents and import only the required `@tanstack/ai` activity and adapter packages.
