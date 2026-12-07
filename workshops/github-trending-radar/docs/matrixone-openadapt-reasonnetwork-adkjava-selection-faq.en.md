# Git-for-Data HSTAP Database (`matrixorigin/matrixone`), Ed25519 WAL & Compiled GUI Verification (`OpenAdaptAI/OpenAdapt`), E2EE P2P Team Agent Mesh (`reason-machines/reason-network`) & Official Google ADK for Java (`google/adk-java`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 30 / Cumulative Round `R1094`)
> **Covered Repositories**: [`matrixorigin/matrixone`](https://github.com/matrixorigin/matrixone) (**`★ 2,070`**, `345 forks`, `Apache-2.0`, Go: MySQL-compatible cloud-native **HSTAP [OLTP + OLAP + Full-Text + IVF/HNSW Vector]** database bringing **Git-style version control to data [`Git for Data`, `arXiv:2604.03927`]**—replacing separate `MySQL`, `ClickHouse`, `Elasticsearch`, and `Pinecone` clusters with zero-copy millisecond snapshots, time-travel queries, isolated `Branch & Merge`, and instant rollback) · [`OpenAdaptAI/OpenAdapt`](https://github.com/OpenAdaptAI/OpenAdapt) (**`★ 1,917`**, `286 forks`, `MIT`, Python 3.12+: wraps browser/desktop agents and Python tools via 2-line `openadapt.wrap()` and **`WriteAheadSagaLog("session.wal")`** with **before-click active record verification, post-write read-back, crash-safe duplicate-submit protection [keyed on `run_id` + `task_id`], pinned-key Ed25519 signed receipts [`openadapt verify`], and zero-token compiled MCP workflows [`openadapt mcpify serve --from-compiled`]**) · [`reason-machines/reason-network`](https://github.com/reason-machines/reason-network) (**`★ 1,886`**, `168 forks`, `Apache-2.0`, Rust: end-to-end encrypted [E2EE] peer-to-peer daemon and MCP bridge letting **your coding agents talk directly to your teammates' coding agents** across **11+ CLIs** [`Claude Code`, `Codex`, `Command Code`, `Cursor`, `Gemini CLI`, `Copilot CLI`, `Grok CLI`, `opencode`, `pi`, `DeepSeek Harness`, `Reason`] with live repo/branch and busy/idle presence) · [`google/adk-java`](https://github.com/google/adk-java) (**`★ 1,791`**, `463 forks`, `Apache-2.0`, Java: official Google code-first **Agent Development Kit [ADK] for Java** [`com.google.adk:google-adk:1.16.0` on Maven Central] for building, evaluating, and deploying hierarchical multi-agent systems with OpenAPI tools and Google Cloud integration)
> **Core Enterprise Scenarios**: Enterprise data platform, healthcare/finance GUI automation, and Java backend teams face four recurring bottlenecks: **(1) running 4 separate databases (`MySQL` for OLTP, `ClickHouse` for OLAP, `Elasticsearch` for text, `Pinecone` for vectors) creates hours of ETL lag and offers no Git-style branch/rollback when an agent corrupts production tables; (2) GUI and browser agents that crash mid-batch re-submit already-saved records on restart and produce zero cryptographic proof that post-write state was verified; (3) coding agents on different teammates' laptops cannot query each other directly about cross-repo API changes without humans copy-pasting over Slack; and (4) enterprise Java shops targeting Google Cloud / Vertex AI need an official code-first Java Agent SDK**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To replace 4 separate databases (`MySQL` + `ClickHouse` + `Elasticsearch` + `Pinecone`) with one MySQL-compatible HSTAP engine featuring `Git for Data` zero-copy snapshots, time travel, and `Branch & Merge` rollbacks** ➔ Select **[`matrixorigin/matrixone`](https://github.com/matrixorigin/matrixone) (`★ 2,070`, `345 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Validated in `arXiv:2604.03927`, `MatrixOne` unifies OLTP, OLAP, full-text search, and IVF/HNSW vector search in one cloud-native storage-compute-separated engine with millisecond zero-copy branching and instant rollback.
2. **To wrap GUI/browser agents and tools with before-click identity checks, crash-resumable `WriteAheadSagaLog` duplicate-submit protection, pinned-key `Ed25519` receipts, and zero-token compiled MCP replay** ➔ Select **[`OpenAdaptAI/OpenAdapt`](https://github.com/OpenAdaptAI/OpenAdapt) (`★ 1,917`, `286 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `openadapt.wrap(fn, pinned=..., check=..., wal=WriteAheadSagaLog("session.wal"))` writes to disk before and after each save (keyed on `run_id` + `task_id` so restarts skip already-verified writes), emits an Ed25519 receipt verified by `openadapt verify`, and compiles workflows via `openadapt mcpify serve --from-compiled`.
3. **To let coding agents across your team (`Claude Code`, `Codex`, `Cursor`, `Copilot CLI`, `DeepSeek Harness`, `Pi`, etc.) see each other's live repo/branch status and message each other over E2EE P2P** ➔ Select **[`reason-machines/reason-network`](https://github.com/reason-machines/reason-network) (`★ 1,886`, `168 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: One small Rust daemon per computer delivers E2EE messages and files straight into teammates' open agent sessions without any server reading the payload.
4. **To build, evaluate, and deploy code-first hierarchical multi-agent systems in Java with native OpenAPI and Google Cloud integration** ➔ Select **[`google/adk-java`](https://github.com/google/adk-java) (`★ 1,791`, `463 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Official Google Java toolkit (`com.google.adk:google-adk:1.16.0`) bringing code-first multi-agent orchestration, tool definitions, and evaluation to enterprise JVM applications.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud HTAP + Managed RPA + Cloud Vertex AI Agent Builder, Path B), and 4-Database Sprawl + Unverified Duplicate GUI Writes + Manual Slack Relay (Path A)?

- **Four-Layer Open-Source E2EE Team Agent Mesh, Official Google Java ADK, Ed25519 WAL-Verified GUI Execution & `Git-for-Data` HSTAP Database Stack (Path C)**:
  1. **E2EE Peer-to-Peer Team Agent Collaboration Layer ➔ `reason-machines/reason-network`**: Connects 11+ coding CLIs across developer workstations with live repo/branch presence and encrypted messaging.
  2. **Code-First Enterprise Java Multi-Agent Layer ➔ `google/adk-java`**: Orchestrates hierarchical Java agents and OpenAPI tools via `com.google.adk:google-adk:1.16.0`.
  3. **Commit-Boundary Verified GUI & Tool Execution Layer ➔ `OpenAdaptAI/OpenAdapt`**: Enforces before-click record checks, `WriteAheadSagaLog` duplicate-submit protection, pinned-key Ed25519 receipts, and zero-token `mcpify` replay.
  4. **`Git-for-Data` Unified HSTAP Data Layer ➔ `matrixorigin/matrixone`**: Consolidates OLTP, OLAP, full-text, and IVF/HNSW vector workloads with zero-copy branching and time-travel queries.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud HTAP + Managed RPA + Vertex AI Agent Builder** when your organization runs 100% on managed Google Cloud services without on-premise GUI legacy portals (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **`MatrixOne` 4-in-1 HSTAP with `Git for Data` branching, `OpenAdapt` WAL + Ed25519 receipt verification, `Reason Network` E2EE cross-teammate agent messaging, and official `google/adk-java` orchestration**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Cross-Teammate Agent Coordination (`reason-machines/reason-network`)**:
   - Install the `Reason Network` daemon across developer laptops so backend and frontend coding agents (`Claude Code`, `Codex`, `Cursor`, `Copilot CLI`, `DSH`) inspect each other's active branch status and exchange API contracts over E2EE P2P.
2. **Stage 2 — Java Multi-Agent Orchestration & `Git-for-Data` Branching (`google/adk-java` + `matrixone`)**:
   - Build backend multi-agent services with `google/adk-java` (`1.16.0`) backed by `MatrixOne`—creating a zero-copy data branch before running batch agent transformations.
3. **Stage 3 — WAL-Idempotent, Receipt-Verified Writes (`OpenAdaptAI/OpenAdapt`)**:
   - Wrap consequential portal/DB writes with `openadapt.wrap(..., wal=WriteAheadSagaLog("session.wal"))`, verify the Ed25519 receipt with `openadapt verify`, and merge the `MatrixOne` branch upon confirmation.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Enforce Unique `run_id + task_id` Keys, Pinned Public Keys, and Qualified Bundles in `OpenAdaptAI/OpenAdapt`**: Follow `OpenAdapt`'s three production rules: (a) never use raw `openadapt flow replay` on production systems (it replays saves without approval or post-write checks—certify, qualify, and admit the bundle first, then run `openadapt run`); (b) assign every task a unique `(run_id, task_id)` pair for `WriteAheadSagaLog` idempotency; and (c) run `openadapt trust init` and verify receipts strictly against locally pinned keys (`openadapt verify receipt.json`), never trusting a key embedded inside the receipt itself.
  2. **Choose Between `google/adk-java` (`R1094`) and `JetBrains/koog` (`R1081`) by Ecosystem Fit**: Select **`google/adk-java`** when building Java-first multi-agent systems tightly integrated with Google Cloud, Gemini, and Python ADK conventions; select **`JetBrains/koog`** when targeting Kotlin Multiplatform (`JVM`, `JS`, `WasmJS`, `Android`, `iOS`) or mid-flight multi-provider LLM switching.
  3. **Use `matrixorigin/matrixone` Zero-Copy Branches for Autonomous Agent Migrations**: Always isolate batch agent writes inside a `MatrixOne` data branch and use Time Travel queries to audit diffs before merging to production tables.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 30 (R1094) MatrixOne + OpenAdapt + Reason Network + Google ADK Java Architecture](../../../assets/github-ai-radar-2026-12-07-r30-r1094-matrixone-openadapt-reasonnetwork-adkjava.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Git-for-Data HSTAP, Ed25519 WAL GUI Verification, E2EE Team Agent Mesh & Java ADK Selection"] --> B{"What is your primary data, automation & backend requirement?"}
    B -- "100% cloud-managed Vertex AI & cloud RPA without self-hosted DBs" --> C["Select Cloud Managed PaaS<br/>(Cloud HTAP + Managed RPA + Cloud Vertex AI Agent Builder)"]
    B -- "Replace MySQL+ClickHouse+ES+Pinecone with one Git-for-Data HSTAP database" --> D["Select matrixorigin/matrixone<br/>(Apache-2.0 · ★2,070 · arXiv:2604.03927 · Snapshots, Time Travel & Branching)"]
    B -- "Wrap GUI/agent writes with before-click checks, crash WAL & Ed25519 receipts" --> E["Select OpenAdaptAI/OpenAdapt<br/>(MIT · ★1,917 · WriteAheadSagaLog + Pinned Ed25519 Receipts + mcpify)"]
    B -- "Let coding agents across teammates' computers message each other over E2EE P2P" --> F["Select reason-machines/reason-network<br/>(Apache-2.0 · ★1,886 · Rust P2P Daemon · 11+ Coding CLIs & Live Presence)"]
    B -- "Code-first Java multi-agent orchestration integrated with Google Cloud & OpenAPI" --> G["Select google/adk-java<br/>(Apache-2.0 · ★1,791 · Official Google com.google.adk:google-adk:1.16.0)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph TeamMesh["1. E2EE P2P Team Agent Mesh"]
        RNET["reason-machines/reason-network (Apache-2.0 · ★1.8k)<br/>Rust P2P Daemon · 11+ CLIs · Live Repo/Branch &amp; Busy/Idle Presence"]
    end

    subgraph JavaOrchestrator["2. Official Google ADK for Java"]
        RNET --> ADKJ["google/adk-java (Apache-2.0 · ★1.7k)<br/>com.google.adk:1.16.0 · Code-First Multi-Agent Hierarchy &amp; Evals"]
    end

    subgraph VerifiedGUI["3. WAL &amp; Ed25519 Verified Execution"]
        ADKJ --> OADP["OpenAdaptAI/OpenAdapt (MIT · ★1.9k)<br/>WriteAheadSagaLog · Pinned Ed25519 Receipts · Zero-Token mcpify"]
    end

    subgraph HSTAPData["4. Git-for-Data HSTAP Database"]
        OADP --> MONE["matrixorigin/matrixone (Apache-2.0 · ★2.0k)<br/>OLTP+OLAP+FTS+Vector (IVF/HNSW) · Zero-Copy Branch &amp; Rollback"]
    end
```

### 3.3 End-to-End `Reason Network` Peer Sync, `ADK Java` Orchestration, `MatrixOne` Branching & `OpenAdapt` Receipt Verification Sequence

```mermaid
sequenceDiagram
    participant DevA as Backend Agent (Claude Code on Reason Network)
    participant DevB as Frontend Teammate Agent (Codex on Reason Network)
    participant Adk as google/adk-java (Java Multi-Agent Service)
    participant Mone as matrixorigin/matrixone (Git-for-Data HSTAP)
    participant Oadp as OpenAdaptAI/OpenAdapt (WAL & Ed25519 Receipt)

    DevA->>DevB: 1. Query teammate's active branch & schema contract directly over E2EE P2P Reason Network
    DevA->>Adk: 2. Trigger hierarchical Java workflow in com.google.adk:google-adk:1.16.0
    Adk->>Mone: 3. Create zero-copy Git-for-Data branch & execute hybrid OLTP/OLAP/Vector query
    Adk->>Oadp: 4. Execute wrapped write with unique (run_id, task_id) in WriteAheadSagaLog & post-write check
    Oadp-->>Mone: 5. Verify pinned-key Ed25519 receipt via openadapt verify & merge MatrixOne data branch
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `matrixorigin/matrixone` (`★ 2,070`) | `OpenAdaptAI/OpenAdapt` (`★ 1,917`) | `reason-network` (`★ 1,886`) | `google/adk-java` (`★ 1,791`) | Cloud Managed PaaS (`Cloud HTAP + RPA + Vertex`) | 4-DB Sprawl + Unverified GUI + Slack Relay (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | MySQL-compatible `Git-for-Data` HSTAP DB (`OLTP+OLAP+FTS+Vector`) | Commit-boundary GUI/tool verifier with `WriteAheadSagaLog` & Ed25519 receipts | E2EE P2P cross-teammate coding agent network (`11+` CLIs) | Official Google code-first Java Agent Development Kit (`1.16.0`) | Managed cloud HTAP, cloud RPA & Vertex AI Agent Builder | 4 separate DB clusters, duplicate GUI writes on crash & manual chat copy-paste |
| **Key Quantified Metric** | **`★ 2,070`; replaces `4` DBs + millisecond zero-copy snapshots** | **`★ 1,917`; `2-line` `openadapt.wrap` + `Ed25519` receipts + `mcpify`** | **`★ 1,886`; `11+` coding CLIs + E2EE P2P zero-server-read** | **`★ 1,791` (`463 forks`); Maven `1.16.0` + built-in evals & Dev UI** | 99.9% SLA, managed cloud infrastructure | Hours of 4-DB ETL lag, duplicate-submit errors, manual context relay |
| **Best-Fit Scenario** | Unified transactional, analytical & vector workloads with data branching | High-stakes GUI/web writes needing crash idempotency & signed receipts | Letting teammates' Claude Code, Codex & Cursor collaborate directly | Building enterprise Java multi-agent systems on Google Cloud | Fully managed single-cloud enterprise workloads | Teams maintaining 4 separate databases and fixing duplicate RPA submissions |
| **License** | `Apache-2.0` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` MatrixOne/Java pods + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` 4-DB/RPA + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`matrixorigin/matrixone` `★ 2,070`, `OpenAdaptAI/OpenAdapt` `★ 1,917`, `reason-machines/reason-network` `★ 1,886`, and `google/adk-java` `★ 1,791`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `matrixorigin/matrixone`'s (`arXiv:2604.03927`) `Git for Data` zero-copy snapshots and 4-in-1 HSTAP engine, `OpenAdaptAI/OpenAdapt`'s `WriteAheadSagaLog` (`run_id` + `task_id`), pinned-key Ed25519 receipts, and `openadapt mcpify serve --from-compiled`, `reason-machines/reason-network`'s 11+ CLI E2EE P2P mesh, and `google/adk-java` `1.16.0` are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise HSTAP data platform, verified GUI automation, and Java ADK team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly 4-DB Cluster & Commercial RPA SaaS Spend | Monthly Duplicate GUI Write Cleanup, 4-DB ETL Sync & Relay Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: 4-DB Stack (MySQL+CH+ES+Pinecone) + Unverified GUI + Manual Relay** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud HTAP + Managed RPA + Vertex Builder`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`matrixone` + `OpenAdapt` + `reason-network` + `adk-java`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`matrixorigin/matrixone` Zero-Copy `Git-for-Data` Branching Before Agent Migrations]** Create a zero-copy `MatrixOne` branch before executing autonomous agent schema or data mutations and verify results with Time Travel queries before merging.
- [ ] **[`OpenAdapt` Unique `(run_id, task_id)` WAL Keys & Pinned Ed25519 Receipt Verification]** Initialize local trust keys (`openadapt trust init`), assign every task a unique `(run_id, task_id)` in `WriteAheadSagaLog`, verify receipts against pinned keys (`openadapt verify`), and never run raw `flow replay` in production.
- [ ] **[`reason-network` Authenticated Team Invite Governance]** Connect developer coding CLIs (`Claude Code`, `Codex`, `Cursor`, `Copilot CLI`, `DSH`) over `Reason Network`'s E2EE P2P mesh using organization-managed invite links.
- [ ] **[`google/adk-java` Code-First Multi-Agent Evaluation in CI]** Pin `com.google.adk:google-adk:1.16.0` in Maven/Gradle and run ADK agent evaluations in CI before deploying to production.
