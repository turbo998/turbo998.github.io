# 2-Tool Secret-Safe Code Integration Layer (`UsefulSoftwareCo/executor`), Self-Healing Agent Observability & Dispatch (`latitude-dev/latitude-llm`), Declarative YAML & OCI-Packaged Agent Runtime (`docker/docker-agent`) & JetBrains Kotlin/JVM Multiplatform Agent Framework (`JetBrains/koog`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 17 / Cumulative Round `R1081`)
> **Covered Repositories**: [`UsefulSoftwareCo/executor`](https://github.com/UsefulSoftwareCo/executor) (**`★ 4,809`**, `451 forks`, `MIT`, TypeScript: "Zapier or Retool, but fully drivable as code"—wraps OpenAPI specs, remote MCP servers, GraphQL APIs, and custom TypeScript apps behind **one MCP endpoint exposing just two tools [`skills` and `execute`]** so **the agent never sees a credential**, with risk-aware approval gates and versioned rollbacks) · [`latitude-dev/latitude-llm`](https://github.com/latitude-dev/latitude-llm) (**`★ 4,767`**, `407 forks`, `MIT`, TypeScript: open-source **self-healing AI agent observability platform** implementing **Observe [OpenTelemetry traces] ➔ Understand [auto-grouped failure `signals` & `flaggers`] ➔ Fix [`Agent Dispatch` sending full context & sample traces to Claude Code or Cursor to open a fix PR] ➔ Verify [replaying fixes against real failing traces in `regression datasets`]**) · [`docker/docker-agent`](https://github.com/docker/docker-agent) (**`★ 4,738`**, `597 forks`, `Apache-2.0`, Go: official Docker Engineering CLI plugin pre-installed in **Docker Desktop `4.63+`** [`docker agent run agent.yaml`] featuring declarative multi-agent orchestration, containerized MCP toolsets [`docker:duckduckgo`], pluggable BM25+vector hybrid RAG with reranking, local `Docker Model Runner` support, and **OCI registry push/pull packaging**) · [`JetBrains/koog`](https://github.com/JetBrains/koog) (**`★ 4,684`**, `524 forks`, `Apache-2.0`, Kotlin 2.2+: JetBrains' official **Kotlin Multiplatform [`JVM`, `JS`, `WasmJS`, `Android`, `iOS`] and Java** enterprise agent framework [`ai.koog:koog-agents` on Maven Central] with native **Spring Boot and Ktor** integration, checkpoint state persistence, intelligent history compression, **mid-conversation LLM switching with automatic history adaptation**, and native **MCP + ACP [Agent Client Protocol]** support)
> **Core Enterprise Scenarios**: Enterprise engineering teams integrating AI agents into JVM microservices, Docker pipelines, and multi-SaaS workflows face four recurring bottlenecks: **(1) connecting dozens of OpenAPI/MCP servers floods the LLM context with hundreds of tool definitions while risking OAuth/API key leakage; (2) standard observability dashboards record traces but still require humans to manually cluster failures, reproduce bugs, and write fix PRs; (3) agent configurations lack standardized container-registry (OCI) packaging across dev/staging/prod; and (4) enterprise Spring Boot / JVM backends are forced to maintain separate Python sidecars just to run stateful agent graphs**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To let agents orchestrate dozens of OpenAPI, GraphQL, and MCP services through a single MCP endpoint using only two tools (`skills` and `execute`) without ever exposing credentials to the LLM** ➔ Select **[`UsefulSoftwareCo/executor`](https://github.com/UsefulSoftwareCo/executor) (`★ 4,809`, `451 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Instead of loading 200 individual tool schemas and raw API keys into the agent, `Executor` gives the agent `skills` (to search available TypeScript app wrappers) and `execute` (to run a short program across multiple services while `Executor` injects credentials internally and prompts for approval on risky inputs).
2. **To make production AI agents self-healing by auto-grouping failing OpenTelemetry traces into `Signals`, dispatching `Claude Code` or `Cursor` to open a fix PR, and replaying real failing traces** ➔ Select **[`latitude-dev/latitude-llm`](https://github.com/latitude-dev/latitude-llm) (`★ 4,767`, `407 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Closes the observability loop (`Observe ➔ Understand ➔ Fix ➔ Verify`): **Agent Dispatch** hands failing trace samples and deep links directly to your coding agent via MCP/CLI/webhooks and verifies the resulting PR against `regression datasets`.
3. **To define multi-agent teams and hybrid RAG in declarative `agent.yaml` files and push/pull them through enterprise OCI registries (`Harbor`, `ACR`, `ECR`, `Docker Hub`)** ➔ Select **[`docker/docker-agent`](https://github.com/docker/docker-agent) (`★ 4,738`, `597 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Pre-installed in Docker Desktop `4.63+` (`docker agent`), combining containerized MCP servers, built-in `think`/`todo`/`memory` tools, hybrid BM25+vector RAG, local Docker Model Runner, and OCI artifact distribution.
4. **To build fault-tolerant, type-safe AI agents natively in Kotlin and Java (`Spring Boot` / `Ktor`) across JVM, JS, WasmJS, Android, and iOS with checkpoint persistence and mid-flight LLM switching** ➔ Select **[`JetBrains/koog`](https://github.com/JetBrains/koog) (`★ 4,684`, `524 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: JetBrains' official JVM & Kotlin Multiplatform agent framework (`ai.koog:koog-agents`) supporting graph workflows, history compression, seamless mid-conversation model switching, MCP + ACP protocols, and OpenTelemetry export.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Integration Connectors + Cloud Managed APM, Path B), and Commercial iPaaS Automation SaaS + Commercial APM + Manual Triage (Path A)?

- **Four-Layer Open-Source JVM/OCI Agent Runtime, 2-Tool Secret-Safe Integration & Self-Healing Observability Stack (Path C)**:
  1. **JVM Microservice & OCI Container Runtime Layer ➔ `JetBrains/koog` + `docker/docker-agent`**: Runs type-safe Kotlin/Java agents inside Spring Boot/Ktor services (`koog`) and packages declarative YAML multi-agent workflows as OCI artifacts (`docker-agent`).
  2. **2-Tool Secret-Safe Code Integration Layer ➔ `UsefulSoftwareCo/executor`**: Exposes all enterprise OpenAPI, GraphQL, and MCP integrations via `skills` and `execute` while keeping API keys and OAuth tokens inside `Executor`.
  3. **Self-Healing Observability & Regression Layer ➔ `latitude-dev/latitude-llm`**: Ingests OpenTelemetry traces, clusters failures into `Signals`, dispatches `Claude Code`/`Cursor` to open fix PRs, and replays real failing traces.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Integration Connectors + Cloud Managed APM** when your team only needs low-code cloud webhook triggers and basic telemetry dashboards (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **native Kotlin/Spring Boot agent execution, OCI registry packaging, 2-tool credential-isolated multi-API orchestration, and automated trace-to-PR self-healing**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise production environment?

1. **Stage 1 — Native JVM & OCI Agent Deployment (`JetBrains/koog` + `docker/docker-agent`)**:
   - Embed `ai.koog:koog-agents` inside Spring Boot/Ktor backends for core domain workflows, and package ops/support multi-agent teams with `docker agent` into your private OCI registry.
2. **Stage 2 — Credential-Isolated Multi-Service Execution (`UsefulSoftwareCo/executor`)**:
   - Connect both `koog` and `docker-agent` to `Executor`'s single MCP endpoint (`skills` + `execute`) so agents compose multi-API TypeScript programs without ever seeing raw credentials.
3. **Stage 3 — Closed-Loop Self-Healing (`latitude-dev/latitude-llm`)**:
   - Stream OpenTelemetry spans from `koog` and `docker-agent` into `Latitude`; when a new failure `Signal` emerges, trigger **Agent Dispatch** to `Claude Code` or `Cursor` and verify the fix against `Latitude`'s `regression datasets`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Enforce Risk-Based Approval Gates on State-Mutating `UsefulSoftwareCo/executor` Apps**: Because `Executor` lets agents execute short TypeScript programs across multiple connected accounts, configure mutating tools (`DELETE`, payment, prod deploy) with `ask first: always` or `only when the input looks risky`.
  2. **Require `regression datasets` Replay Verification Before Merging `latitude-llm` Dispatched PRs**: Never auto-merge a PR generated by `Latitude` Agent Dispatch until `Latitude`'s `Verify` step replays the exact historical failing traces with zero regressions.
  3. **Align JDK `17+` and Kotlin `2.3.10+` / `2.4+` Compiler Baselines for `JetBrains/koog`**: Ensure JVM builds use JDK `17+` with Kotlin `2.3.10+` and multiplatform JS/WasmJS/iOS targets use Kotlin `2.4+` as specified in `koog`'s `libs.versions.toml`.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 17 (R1081) Executor + Latitude + Docker Agent + JetBrains Koog Architecture](../../../assets/github-ai-radar-2026-12-07-r17-r1081-executor-latitude-dockeragent-koog.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Code-Driven Integration, Self-Healing Observability, OCI Agent Packaging & Kotlin/JVM Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Low-code cloud connectors & basic dashboards without automated fix PRs" --> C["Select Cloud Managed PaaS<br/>(Cloud Integration Connectors + Cloud Managed APM)"]
    B -- "Unify OpenAPI/MCP/GraphQL behind 2 tools (skills + execute) with zero credential exposure" --> D["Select UsefulSoftwareCo/executor<br/>(MIT · ★4,809 · Code-Drivable Integration & Approval Gates)"]
    B -- "Cluster failing OTel traces into Signals & dispatch Claude Code/Cursor to open fix PRs" --> E["Select latitude-dev/latitude-llm<br/>(MIT · ★4,767 · Observe ➔ Understand ➔ Fix ➔ Verify Loop)"]
    B -- "Declarative agent.yaml with hybrid RAG packaged & shared via OCI registries" --> F["Select docker/docker-agent<br/>(Apache-2.0 · ★4,738 · Docker Desktop 4.63+ Plugin & OCI Push/Pull)"]
    B -- "Idiomatic Kotlin/Java agents in Spring Boot/Ktor & Multiplatform with LLM switching" --> G["Select JetBrains/koog<br/>(Apache-2.0 · ★4,684 · Official JetBrains JVM/KMP Agent Framework)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Runtime["1. JVM &amp; OCI Agent Runtimes"]
        KOOG["JetBrains/koog (Apache-2.0 · ★4.6k)<br/>Kotlin/Java Spring Boot · Checkpoints · Mid-Flight LLM Switch"]
        DOCK["docker/docker-agent (Apache-2.0 · ★4.7k)<br/>Declarative agent.yaml · Hybrid RAG · OCI Registry Packaging"]
    end

    subgraph Integration["2. 2-Tool Secret-Safe Integration"]
        KOOG --> EXEC["UsefulSoftwareCo/executor (MIT · ★4.8k)<br/>skills + execute Only · Internal Credential Injection · Approvals"]
        DOCK --> EXEC
    end

    subgraph SelfHealing["3. Self-Healing Observability Loop"]
        KOOG --> LAT["latitude-dev/latitude-llm (MIT · ★4.7k)<br/>OTel Ingest ➔ Signals ➔ Agent Dispatch PR ➔ Regression Replay"]
        DOCK --> LAT
    end
```

### 3.3 End-to-End 2-Tool Secret-Safe Execution, Signal Clustering, Agent Dispatch Fix PR & Regression Replay Sequence

```mermaid
sequenceDiagram
    participant Agent as Enterprise Agent (JetBrains/koog or docker-agent)
    participant Exec as UsefulSoftwareCo/executor (skills + execute MCP)
    participant Lat as latitude-dev/latitude-llm (Self-Healing Observability)
    participant Coder as Coding Agent (Claude Code / Cursor via Agent Dispatch)

    Agent->>Exec: 1. Search capabilities via skills & run multi-app TS program via execute (zero credential exposure)
    Agent->>Lat: 2. Export multi-turn session & tool-call traces via OpenTelemetry
    Lat->>Lat: 3. Auto-group failing traces into tracked Signals with trend & severity
    Lat->>Coder: 4. Dispatch coding agent with full context & sample traces to open smallest fix PR
    Coder->>Lat: 5. Replay fix against real failing traces in regression datasets before OCI/Maven rollout
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `UsefulSoftwareCo/executor` (`★ 4,809`) | `latitude-dev/latitude-llm` (`★ 4,767`) | `docker/docker-agent` (`★ 4,738`) | `JetBrains/koog` (`★ 4,684`) | Cloud Managed PaaS (`Cloud Connectors + Cloud APM`) | Commercial iPaaS + Commercial APM + Manual Triage (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | 2-tool (`skills` + `execute`) credential-safe code integration hub | Self-healing agent observability (`Observe ➔ Signals ➔ Fix ➔ Verify`) | Declarative `agent.yaml`, hybrid RAG & OCI-packaged Docker CLI plugin | Official JetBrains Kotlin Multiplatform & Java agent framework | Managed cloud webhook connectors & telemetry dashboards | Per-task commercial iPaaS + metered APM SaaS + manual log triage |
| **Key Quantified Metric** | **`★ 4,809`; `2` MCP tools replace hundreds of schemas; `0` leaked keys** | **`★ 4,767`; automated `Agent Dispatch` PRs + trace replay** | **`★ 4,738` (`597 forks`); pre-installed in Docker `4.63+` + OCI** | **`★ 4,684` (`524 forks`); `5` KMP targets + MCP & ACP protocols** | 99.9% SLA, managed cloud connectors, elastic ingestion | Context bloat from 100+ tools, passive alerts without auto-fix |
| **Best-Fit Scenario** | Orchestrating OpenAPI/MCP/GraphQL with zero secret exposure | Auto-clustering production agent failures & dispatching coding agents | Packaging & distributing versioned YAML multi-agent teams via OCI | Building Spring Boot/Ktor & mobile/web agents in Kotlin/Java | Simple cloud workflow triggers & basic metric dashboards | Teams paying per-task iPaaS fees and debugging traces by hand |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` self-hosted pods + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS + `42.0h` manual triage) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`UsefulSoftwareCo/executor` `★ 4,809`, `latitude-dev/latitude-llm` `★ 4,767`, `docker/docker-agent` `★ 4,738`, and `JetBrains/koog` `★ 4,684`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `UsefulSoftwareCo/executor`'s two-tool (`skills` and `execute`) credential-safe execution model, `latitude-dev/latitude-llm`'s `Observe -> Understand -> Fix -> Verify` self-healing loop, `docker/docker-agent`'s Docker Desktop `4.63+` integration and OCI registry packaging, and `JetBrains/koog`'s Kotlin Multiplatform targets and MCP/ACP support are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise JVM/Docker engineering, SaaS integration, and AgentOps team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly iPaaS Automation & Commercial APM SaaS Spend | Monthly Manual Trace Triage, Schema Bloat & Cross-Stack Rewrite Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial iPaaS + Commercial APM SaaS + Manual Trace Triage** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Connectors + Managed App Insights`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`executor` + `latitude-llm` + `docker-agent` + `koog`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`executor` 2-Tool Credential Isolation & Risk Approval Gates]** Wrap enterprise OpenAPI, GraphQL, and MCP integrations inside `UsefulSoftwareCo/executor` so agents interact solely through `skills` and `execute` without seeing raw credentials, and enable approval prompts on risky inputs.
- [ ] **[`latitude-llm` Signal Clustering & Regression Replay Gate]** Connect agent OpenTelemetry exporters to `latitude-dev/latitude-llm` and require every `Agent Dispatch` fix PR to pass `regression datasets` replay before merging.
- [ ] **[`docker-agent` Declarative `agent.yaml` & Private OCI Registry Promotion]** Package reusable multi-agent and hybrid-RAG workflows with `docker/docker-agent` and promote immutable artifacts through your enterprise OCI registry.
- [ ] **[`JetBrains/koog` Checkpoint Persistence & History Compression in JVM Services]** Use `JetBrains/koog` in Spring Boot and Ktor applications with checkpoint state restoration, history compression, and MCP/ACP protocols enabled.
