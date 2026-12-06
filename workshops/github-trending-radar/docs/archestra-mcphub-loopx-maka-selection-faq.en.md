# Lethal-Trifecta Secure AI Gateway (`archestra-ai/archestra`), Smart-Routing & Code-Mode MCP Control Plane (`samanhappy/mcphub`), 24/7 Verifiable Agent Control Plane (`loopx-project/loopx`) & Apache Incubating Auditable Rust Agent Workspace (`apache/maka`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 4 / Cumulative Round `R1024`)
> **Covered Repositories**: [`archestra-ai/archestra`](https://github.com/archestra-ai/archestra) (**`★ 4,475`**, `1,233 forks`, `AGPL-3.0 / Enterprise`, TypeScript: enterprise Secure AI Platform and LLM/MCP proxy built on SSO/RBAC, sandboxed code execution, **Lethal-Trifecta security guardrails**, OpenTelemetry traces, Prometheus metrics, per-provider cost limits across Anthropic/OpenAI/Azure/Bedrock/DeepSeek, and Slack/MS Teams/Email assistant front-ends) · [`samanhappy/mcphub`](https://github.com/samanhappy/mcphub) (**`★ 2,823`**, `406 forks`, `Apache-2.0`, TypeScript: self-hosted MCP gateway and control plane `@samanhappy/mcphub` featuring vector-based **Smart Routing** and sandboxed JavaScript **Code Mode** that chains multiple tool calls inside a sandbox and returns only the final result to slash round trips and token bloat) · [`loopx-project/loopx`](https://github.com/loopx-project/loopx) (**`★ 6,815`**, `650 forks`, `Apache-2.0`, Python/TypeScript: **LoopX 2.0** harness-neutral control plane for 24/7 always-on agents across Codex, Claude Code, and DeepSeek Harness, persisting long-horizon goals, decisions, and verifiable results in local-first SQLite state) · [`apache/maka`](https://github.com/apache/maka) (**`★ 6,027`**, `589 forks`, `Apache-2.0`, Rust: **Apache Maka (Incubating `v0.2.2`)** local-first terminal and desktop agent workspace powered by a background **Rust Runtime Host** `~/.maka/application/host` that owns model execution, sandboxing, permissions, native Computer Use, and SQLite audit receipts for every run and approval)
> **Core Enterprise Scenarios**: Enterprise platform and security architects scaling MCP-enabled agents into 24/7 production face four governance challenges: **(1) prompt-injection exfiltration via the "Lethal Trifecta" (simultaneous access to private data, untrusted external inputs, and outbound network/tool channels); (2) context-window exhaustion and multi-turn latency when connecting dozens of MCP servers directly to IDE/chat clients; (3) goal drift and lost state across long-running 24/7 autonomous tasks; and (4) regulatory compliance mandates requiring an immutable local audit trail of every tool receipt and human approval**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-layer reference architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To deploy a single enterprise AI gateway URL with SSO/RBAC, OpenTelemetry/Prometheus observability, per-team cost caps, and Lethal-Trifecta exfiltration guardrails across Slack/Teams and developer IDEs** ➔ Select **[`archestra-ai/archestra`](https://github.com/archestra-ai/archestra) (`★ 4,475`, `1,233 forks`, `AGPL-3.0 / Enterprise`)**.
   - **Plain-English Mechanism**: Gives non-technical users Slack/Teams/Email AI assistants and gives developers a single proxy token for Claude Code, Codex, and Cursor across Anthropic, OpenAI, Azure, Bedrock, and DeepSeek—while enforcing Lethal-Trifecta guardrails and full OpenTelemetry tracing.
2. **To aggregate dozens of local and remote MCP servers behind a single control plane with vector Smart Routing and sandboxed JS Code Mode that eliminates multi-turn tool bloat** ➔ Select **[`samanhappy/mcphub`](https://github.com/samanhappy/mcphub) (`★ 2,823`, `406 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Instead of dumping hundreds of tool schemas into every prompt, `MCPHub` uses vector semantic search (**Smart Routing**) to discover relevant tools and **Code Mode** to let the model execute a short JavaScript snippet in a sandbox that chains multiple MCP calls and returns only the final distilled output.
3. **To keep 24/7 always-on agents aligned on long-horizon goals with verifiable results across Codex, Claude Code, and DeepSeek Harness sessions** ➔ Select **[`loopx-project/loopx`](https://github.com/loopx-project/loopx) (`★ 6,815`, `650 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: **LoopX 2.0** decouples long-horizon goal tracking from individual agent harnesses, persisting goals, progress, architectural decisions, and verification evidence in a local-first SQLite control plane.
4. **To standardize on an Apache Software Foundation-incubated Rust agent workspace that records an auditable SQLite receipt for every run, permission check, and tool invocation** ➔ Select **[`apache/maka`](https://github.com/apache/maka) (`★ 6,027`, `589 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: **Apache Maka (Incubating)** runs a dedicated background **Rust Runtime Host** (`~/.maka/application/host`) that mediates all model calls, sandboxing, native Computer Use, and human approvals, writing tamper-evident tool receipts to SQLite.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component governance stack (Path C), Cloud Managed AI Gateway (Azure API Management AI Gateway + Azure AI Foundry + Entra ID, Path B), and commercial AI gateway/observability SaaS (Path A)?

- **Four-Layer Open-Source AI Gateway, MCP Control Plane & Auditable Workspace Stack (Path C)**:
  1. **Enterprise SSO, Cost Cap & Lethal-Trifecta Gateway Layer ➔ `archestra-ai/archestra`**: Terminates user and agent traffic with SSO/RBAC, enforces provider budgets, exports OTel traces/Prometheus metrics, and blocks Lethal-Trifecta exfiltration paths.
  2. **Semantic MCP Routing & Code-Mode Execution Layer ➔ `samanhappy/mcphub`**: Centralizes MCP server credentials, applies per-user tool visibility, and collapses multi-step MCP calls via Smart Routing + Code Mode.
  3. **24/7 Long-Horizon Goal & Verification Layer ➔ `loopx-project/loopx`**: Tracks multi-session objectives and verifiable milestones across heterogeneous coding and ops harnesses.
  4. **Auditable Rust Runtime Host & Tool Receipt Layer ➔ `apache/maka`**: Executes terminal/desktop tasks under the Apache Maka Rust Host with complete SQLite approval and tool receipts.
- **When to choose Cloud Managed AI Gateway (Path B)?**
  - Choose **Azure API Management (APIM) AI Gateway + Azure AI Foundry + Microsoft Entra ID** when your enterprise already governs all corporate REST/GraphQL APIs in Azure APIM and wants managed token rate-limiting and semantic caching (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Governance Stack (Path C)?**
  - Choose **Path C** when you need **vector Smart Routing + Code Mode across dozens of MCP servers, Lethal-Trifecta prompt-injection guardrails, 24/7 harness-neutral goal persistence, and local-first Apache Rust audit receipts**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise production architecture?

1. **Stage 1 — Unified Gateway & MCP Control Plane (`Archestra` + `MCPHub`)**:
   - Point Claude Code, Codex, Cursor, and Slack/Teams bots at `Archestra`'s LLM/MCP proxy with SSO and cost limits enabled; register internal MCP servers in `MCPHub` with Smart Routing and Code Mode active.
2. **Stage 2 — 24/7 Goal Checkpointing (`LoopX 2.0`)**:
   - Define long-running engineering or operations goals in `LoopX 2.0` so multi-session workers persist progress checkpoints and verification artifacts in SQLite.
3. **Stage 3 — Auditable Local Execution (`Apache Maka`)**:
   - Run terminal and Computer Use tasks inside `Apache Maka (Incubating)`, where the background Rust Runtime Host enforces sandbox permissions and records every approval and tool receipt in `~/.maka/application/host`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **License Boundary Separation (`AGPL-3.0` vs. `Apache-2.0`)**: `samanhappy/mcphub`, `loopx-project/loopx`, and `apache/maka` are licensed under **`Apache-2.0`**; `archestra-ai/archestra`'s community edition is **`AGPL-3.0`** (with commercial Enterprise licensing available). Deploy `Archestra` as an internal network gateway or obtain an Enterprise license if offering a hosted commercial SaaS derivative.
  2. **Bound `MCPHub` Code Mode Sandbox Execution**: When enabling `MCPHub` Code Mode, enforce strict JavaScript sandbox execution timeouts (`<= 10s`) and per-snippet tool-call ceilings so generated scripts cannot trigger unbounded downstream API loops.
  3. **Stream Replicate SQLite Audit Stores**: Use Litestream or scheduled volume snapshots to replicate `Apache Maka` (`~/.maka/application/host`) and `LoopX 2.0` SQLite databases to immutable object storage for compliance retention.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 4 (R1024) Archestra + MCPHub + LoopX + Apache Maka Architecture](../../../assets/github-ai-radar-2026-12-06-r4-r1024-archestra-mcphub-loopx-maka.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise AI Gateway, MCP Control Plane, 24/7 Orchestration & Auditable Workspace Selection"] --> B{"What is your primary enterprise governance requirement?"}
    B -- "Already standardized on Azure APIM for cloud REST/OpenAI token throttling" --> C["Select Cloud Managed Gateway<br/>(Azure APIM AI Gateway + Azure AI Foundry + Entra ID)"]
    B -- "Need SSO/RBAC, cost caps, OTel traces & Lethal-Trifecta guardrails" --> D["Select archestra-ai/archestra<br/>(AGPL-3.0/Ent · ★4,475 · Unified LLM/MCP Proxy + Slack/Teams)"]
    B -- "Dozens of MCP servers bloat prompts; need vector routing & JS Code Mode" --> E["Select samanhappy/mcphub<br/>(Apache-2.0 · ★2,823 · Vector Smart Routing + Sandbox Code Mode)"]
    B -- "24/7 long-horizon agent tasks lose state across Codex/Claude/DSH sessions" --> F["Select loopx-project/loopx<br/>(Apache-2.0 · ★6,815 · LoopX 2.0 Verifiable SQLite Control Plane)"]
    B -- "Regulated workflows require a Rust Runtime Host recording every tool receipt" --> G["Select apache/maka<br/>(Apache-2.0 · ★6,027 · Apache Maka Incubating · Rust Host Audit Trail)"]
```

### 3.2 End-to-End Enterprise Governance & Execution Architecture

```mermaid
flowchart LR
    subgraph Gateway["1. Secure AI & Guardrail Gateway"]
        AR["archestra-ai/archestra (★4.4k)<br/>SSO/RBAC · Lethal-Trifecta Guard · OTel/Prometheus · Cost Caps"]
    end

    subgraph MCPPlane["2. MCP Smart Routing & Code Mode"]
        AR --> MH["samanhappy/mcphub (Apache-2.0 · ★2.8k)<br/>Vector Smart Routing · JS Sandbox Code Mode · Scoped Auth"]
    end

    subgraph Control247["3. 24/7 Verifiable Goal Control Plane"]
        MH --> LX["loopx-project/loopx (Apache-2.0 · ★6.8k)<br/>LoopX 2.0 · Harness-Neutral SQLite Goal & Evidence State"]
    end

    subgraph Host["4. Apache Auditable Rust Runtime Host"]
        LX --> MK["apache/maka (Apache-2.0 · ★6.0k)<br/>Rust Runtime Host · Permission Sandbox · SQLite Tool Receipts"]
    end
```

### 3.3 Lethal-Trifecta Inspection, MCPHub Code Mode Execution & Maka Receipt Logging Sequence

```mermaid
sequenceDiagram
    participant Op as Operator / 24/7 Scheduled Job
    participant Maka as apache/maka (Rust Runtime Host)
    participant LoopX as loopx-project/loopx (LoopX 2.0)
    participant Arch as archestra-ai/archestra (Secure Gateway)
    participant Hub as samanhappy/mcphub (Smart Routing + Code Mode)

    Op->>LoopX: 1. Register long-horizon verifiable goal in LoopX SQLite state
    LoopX->>Maka: 2. Dispatch stage execution to Apache Maka Rust Runtime Host
    Maka->>Arch: 3. Send authenticated LLM/MCP request with unified developer token
    Arch->>Arch: 4. Enforce SSO/RBAC, budget ceiling & Lethal-Trifecta guardrail check
    Arch->>Hub: 5. Discover tools via Vector Smart Routing & execute JS Code Mode snippet
    Hub-->>Arch: 6. Chain multiple MCP calls in sandbox & return distilled result
    Arch-->>Maka: 7. Emit OTel trace & return response; Maka persists signed Tool Receipt
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `archestra-ai/archestra` (`★ 4,475`) | `samanhappy/mcphub` (`★ 2,823`) | `loopx-project/loopx` (`★ 6,815`) | `apache/maka` (`★ 6,027`) | Cloud Managed Gateway (`Azure APIM + Foundry`) | Commercial Gateway SaaS + Direct MCP (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Enterprise AI platform, LLM/MCP proxy & Lethal-Trifecta guardrail | Self-hosted MCP gateway with vector Smart Routing & Code Mode | Harness-neutral control plane for 24/7 verifiable agent workflows | ASF-incubating Rust agent workspace with immutable tool receipts | Managed cloud API/LLM gateway, token throttling & identity | Per-seat/per-request gateway SaaS + unrouted client MCP connections |
| **Key Quantified Metric** | **SSO/RBAC + Lethal-Trifecta guard + OTel/Prometheus + cost caps** | **Vector Smart Routing + JS sandbox Code Mode cutting round trips** | **Local-first SQLite state across Codex, Claude Code & DSH** | **Apache Release `0.2.2` Rust Host logging every approval & receipt** | 99.95% SLA, native Azure APIM policies & Entra ID RBAC | Full MCP schema token bloat, multi-turn latency & fragmented logs |
| **Best-Fit Scenario** | Centralizing employee chat assistants & developer IDE proxy tokens | Operating 20+ internal MCP servers with scoped per-user credentials | Continuous 24/7 autonomous engineering & operations pipelines | Compliance-critical terminal & Computer Use agent workspaces | Enterprises standardized on Azure APIM & Azure AI Foundry | Small teams with <3 MCP servers and no compliance audit mandate |
| **License** | `AGPL-3.0` (Enterprise license available) | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` (ASF Incubating) | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` infra + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,500.00/mo`** (`$5,250.00` SaaS/token bloat + `42.5h` audit ops) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `archestra-ai/archestra` (`★ 4,475`, `1,233 forks`), `samanhappy/mcphub` (`★ 2,823`, `406 forks`, `Apache-2.0`), `loopx-project/loopx` (`★ 6,815`, `650 forks`, `Apache-2.0`), and `apache/maka` (`★ 6,027`, `589 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise AI platform, MCP governance, and compliance engineering team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Gateway SaaS, Log Ingestion & Full-Schema MCP Token Bloat | Monthly Credential Rotation, Stalled Job Recovery & Audit Prep Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Gateway SaaS + Unrouted Direct MCP + Manual Audit Prep** | `$5,250.00` | `42.5h` | `$4,250.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed Gateway (`Azure APIM AI Gateway + Foundry`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`archestra` + `mcphub` + `loopx` + `apache/maka`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Lethal-Trifecta Guardrail Enforcement]** Enable Lethal-Trifecta policies in `archestra-ai/archestra` to block outbound tool invocations whenever untrusted external content and private data coexist in the active session context.
- [ ] **[`MCPHub` Smart Routing & Code Mode Quotas]** Enable vector Smart Routing and Code Mode in `samanhappy/mcphub`, and enforce strict execution timeouts (`<= 10s`) on the JavaScript tool-chaining sandbox.
- [ ] **[Deterministic Checkpoints in `LoopX 2.0`]** Require script-verified acceptance checks for each stage in `loopx-project/loopx` 24/7 workflows before advancing the SQLite goal state.
- [ ] **[Immutable Replication for `Apache Maka` Receipts]** Continuously replicate `~/.maka/application/host` SQLite approval and tool-receipt logs to WORM/object storage for compliance audits.
- [ ] **[License Governance (`AGPL-3.0` vs. `Apache-2.0`)]** Keep `archestra-ai/archestra` (`AGPL-3.0`) as an internal network service (or obtain an Enterprise license), while embedding `Apache-2.0`-licensed `mcphub`, `loopx`, and `apache/maka` in commercial distributions.
