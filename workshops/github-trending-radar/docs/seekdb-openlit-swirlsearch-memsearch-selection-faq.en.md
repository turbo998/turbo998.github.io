# 🏆 R1090 Milestone: OceanBase 1,523 QPS & COW `FORK/MERGE` Agent State Store (`oceanbase/seekdb`), OpenTelemetry AI ROI & GPU Observability (`openlit/openlit`), Zero-ETL Federated AI Search (`swirlai/swirl-search`) & Zilliz 8-Harness Procedural Skill Memory (`zilliztech/memsearch`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 26 / **🏆 Cumulative Round `R1090` Milestone!**)
> **Covered Repositories**: [`oceanbase/seekdb`](https://github.com/oceanbase/seekdb) (**`★ 3,270`**, `1,357 forks`, `Apache-2.0`, C++: OceanBase's AI-native state store for AI agents [**"Write. Search. Fork. The State Store for AI Agents"**]—MySQL-compatible with full ACID, running embedded [`pip install -U pyseekdb` / JS / Go] or as a server, unifying **vector + full-text + scalar in one SQL query**, providing **Copy-on-Write [COW] `FORK/MERGE` sandboxes**, and delivering **`1,523 QPS` streaming write+search at `21.7 ms` concurrent P99 [`10.7×` Milvus, `3.2×` Elasticsearch]** via an async Change Stream + two-level HNSW pipeline) · [`openlit/openlit`](https://github.com/openlit/openlit) (**`★ 3,140`**, `505 forks`, `Apache-2.0`, TypeScript: **"Same Agent, Smaller Bill!"**—OpenTelemetry-native intelligence layer for AI ROI across **70+ integrations** [`Claude Code`, `Codex`, `Cursor`, `OpenAI Agents SDK`, `LangGraph`, `CrewAI`, etc.] combining agent harness tracing, evaluations, guardrails, prompt management, and **cost + GPU monitoring**) · [`swirlai/swirl-search`](https://github.com/swirlai/swirl-search) (**`★ 3,045`**, `292 forks`, `Apache-2.0`, Python: **federated AI search and RAG without moving your data**—queries live enterprise apps using **the user's own source permissions**, re-ranks results across sources, and returns cited answers with zero vector DB ETL copy governance) · [`zilliztech/memsearch`](https://github.com/zilliztech/memsearch) (**`★ 3,015`**, `303 forks`, `MIT`, Python: Zilliz's cross-platform semantic and procedural memory across **8 coding agents** [`Claude Code`, `Codex`, `Antigravity`, `DeepSeek Harness`, `OpenClaw`, `OpenCode`, `Pi`, `WorkBuddy`]—auto-maintaining `PROJECT.md`/`USER.md`, distilling repeated workflows into installable **Skills from memory**, and supporting **optional `Jev` reranking** via the TypeSafe API)
> **Core Enterprise Scenarios**: Enterprise data, RAG, and AgentOps architects face four critical bottlenecks: **(1) AI agents continuously write state and query it milliseconds later, causing severe P99 latency spikes in traditional vector databases that block on index construction and lack database-level COW `FORK/MERGE` branching; (2) copying 100+ enterprise apps into a central vector database via ETL creates a massive duplicate security/governance liability and strips live per-user source ACLs; (3) developers switching between `Claude Code`, `Codex`, `DeepSeek Harness`, and `Pi` lose cross-agent memory and manually rewrite repeated workflows instead of auto-distilling them into skills; and (4) organizations lack an OpenTelemetry-native platform linking harness traces and guardrails to GPU and token ROI**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To power agent state with `1,523 QPS` streaming write+search at `21.7 ms` P99 (`10.7×` Milvus, `3.2×` Elasticsearch), single-SQL vector+full-text+scalar queries, and Copy-on-Write `FORK/MERGE` sandboxes** ➔ Select **[`oceanbase/seekdb`](https://github.com/oceanbase/seekdb) (`★ 3,270`, `1,357 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Runs embedded (`pyseekdb` / JS / Go) or as a MySQL-compatible ACID server; its async Change Stream pipeline decouples DML commits from two-level (delta + snapshot) HNSW indexing so newly written vectors are immediately searchable without P99 spikes, while `FORK/MERGE` lets agents branch database state safely.
2. **To run federated enterprise AI search and cited RAG across live applications using each user's native permissions without ETL pipelines or duplicate vector databases** ➔ Select **[`swirlai/swirl-search`](https://github.com/swirlai/swirl-search) (`★ 3,045`, `292 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Queries live systems in place with the caller's credentials, re-ranks cross-app results, and generates source-linked answers in a 2-minute Docker setup.
3. **To share semantic & procedural memory across 8 coding agents (`Claude Code`, `Codex`, `Antigravity`, `DeepSeek Harness`, `OpenClaw`, `OpenCode`, `Pi`, `WorkBuddy`) with `Jev` reranking and automatic skill distillation** ➔ Select **[`zilliztech/memsearch`](https://github.com/zilliztech/memsearch) (`★ 3,015`, `303 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Built by Zilliz, `memsearch` keeps `PROJECT.md` and `USER.md` current in the background, distills repeated workflows into reusable **Skills from memory**, and supports remote `Jev` reranking via TypeSafe API.
4. **To trace, evaluate, guard, and optimize AI agents and coding harnesses over OpenTelemetry with built-in cost and GPU monitoring** ➔ Select **[`openlit/openlit`](https://github.com/openlit/openlit) (`★ 3,140`, `505 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Connects to 70+ frameworks and coding harnesses to correlate LLM/tool traces, evals, and guardrails with real-time token and GPU spend.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Managed Cloud Vector DB + Managed Enterprise Search + Cloud Monitor, Path B), and Separate Vector/FTS/SQL Clusters + Heavy ETL RAG Sync + Commercial APM (Path A)?

- **Four-Layer Open-Source `seekdb` Agent State Store, Zero-ETL Federated RAG, Zilliz 8-Harness Memory & OpenLIT FinOps Observability Stack (Path C)**:
  1. **Cross-Harness Semantic & Procedural Memory Layer ➔ `zilliztech/memsearch`**: Unifies memory across 8 coding agents, auto-distills procedural skills, and reranks recalls via `Jev`.
  2. **Streaming Agent State & COW `FORK/MERGE` Database Layer ➔ `oceanbase/seekdb`**: Replaces separate MySQL, Milvus, and Elasticsearch clusters with one ACID engine (`1,523 QPS` @ `21.7ms` P99).
  3. **Zero-ETL Federated Enterprise Search Layer ➔ `swirlai/swirl-search`**: Queries live enterprise SaaS/on-prem apps with user-level permissions and zero data duplication.
  4. **OpenTelemetry AI ROI, Guardrail & GPU Monitoring Layer ➔ `openlit/openlit`**: Tracks spans, evaluations, prompt versions, token bills, and GPU utilization across all 70+ integrations.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Managed Cloud Vector DB + Managed Enterprise Search + Cloud Monitor** when your data already lives in a single cloud provider's storage and requires neither database-level `FORK/MERGE` nor zero-ETL federated search (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **`seekdb`'s `10.7×` streaming write+search QPS and COW `FORK` sandboxes, `SWIRL`'s zero-ETL permission-preserving RAG, `memsearch`'s 8-harness procedural skill distillation, and `OpenLIT`'s OTel FinOps observability**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise AI architecture?

1. **Stage 1 — Agent State & Safe Exploration (`oceanbase/seekdb`)**:
   - Store agent sessions, structured records, full-text logs, and vector embeddings in `seekdb`; before an autonomous agent executes speculative multi-step mutations, run `FORK` to create a Copy-on-Write sandbox branch and `MERGE` only after verification passes.
2. **Stage 2 — Zero-ETL Live Enterprise Knowledge Retrieval (`swirlai/swirl-search`)**:
   - Route user and agent knowledge queries across external enterprise apps through `SWIRL` so data remains in its source system and respects live user ACLs.
3. **Stage 3 — 8-Harness Developer Memory & OTel FinOps Governance (`memsearch` + `openlit`)**:
   - Equip developer harnesses (`Claude Code`, `Codex`, `DeepSeek Harness`, `Pi`, `OpenClaw`, `OpenCode`, `Antigravity`, `WorkBuddy`) with `zilliztech/memsearch` (`Jev` reranking + `Skills from memory`) and export all OTel telemetry to `openlit/openlit`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Pair `oceanbase/seekdb` (Agent-Owned State) with `swirlai/swirl-search` (External System-of-Record Knowledge)**: Use `seekdb` for high-velocity agent state, hybrid vector+FTS+SQL queries, and `FORK/MERGE` branching where the agent owns the lifecycle; use `SWIRL` for third-party systems of record where copying data into a secondary vector store violates data-governance policies.
  2. **Review Auto-Distilled Procedural Skills in `zilliztech/memsearch`'s Read-Only Memory Browser**: When enabling background maintenance and `Skills from memory` across `DeepSeek Harness`, `Claude Code`, and `Codex`, periodically inspect the generated skills and `PROJECT.md` / `USER.md` updates via `memsearch`'s read-only memory browser.
  3. **Use `openlit/openlit` Guardrails and Evals to Turn High-Cost Spans into Harness Fixes**: Rather than treating `OpenLIT` as a passive billing dashboard, wire its OTel trace evaluations directly into harness prompt/context optimization to achieve *"Same Agent, Smaller Bill!"*.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 26 (R1090 Milestone) OceanBase seekdb + OpenLIT + SWIRL Search + Zilliz memsearch Architecture](../../../assets/github-ai-radar-2026-12-07-r26-r1090-seekdb-openlit-swirlsearch-memsearch.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["🏆 R1090 Milestone: Enterprise Agent State DB, Zero-ETL Federated RAG, 8-Harness Memory & OTel FinOps Selection"] --> B{"What is your primary data, memory & observability requirement?"}
    B -- "Static single-cloud document buckets without streaming write+search or zero-ETL constraints" --> C["Select Cloud Managed PaaS<br/>(Managed Cloud Vector DB + Managed Enterprise Search + Cloud Monitor)"]
    B -- "1,523 QPS streaming write+search (10.7x Milvus), hybrid SQL & COW FORK/MERGE sandboxes" --> D["Select oceanbase/seekdb<br/>(Apache-2.0 · ★3,270 · OceanBase · Embedded/Server MySQL + 2-Level HNSW)"]
    B -- "OpenTelemetry-native tracing, evals, guardrails & GPU/token ROI across 70+ integrations" --> E["Select openlit/openlit<br/>(Apache-2.0 · ★3,140 · Same Agent, Smaller Bill! · OTel AI ROI Platform)"]
    B -- "Federated AI search & cited RAG across live enterprise apps without moving data" --> F["Select swirlai/swirl-search<br/>(Apache-2.0 · ★3,045 · Zero-ETL Federated RAG & User Permission Passthrough)"]
    B -- "Unified memory across 8 coding harnesses with Jev reranking & Skills from Memory" --> G["Select zilliztech/memsearch<br/>(MIT · ★3,015 · Zilliz · CC/Codex/DSH/Pi/OpenClaw + Procedural Skill Distillation)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph SharedMemory["1. Zilliz 8-Harness Memory"]
        MEMS["zilliztech/memsearch (MIT · ★3.0k)<br/>8 Coding Harnesses · Jev Reranking · Skills from Memory"]
    end

    subgraph StateStore["2. OceanBase Agent State Store"]
        MEMS --> SEEK["oceanbase/seekdb (Apache-2.0 · ★3.2k)<br/>1,523 QPS @ 21.7ms P99 · Vector+FTS+Scalar SQL · COW FORK/MERGE"]
    end

    subgraph FederatedRAG["3. Zero-ETL Federated Search"]
        MEMS --> SWIRL["swirlai/swirl-search (Apache-2.0 · ★3.0k)<br/>Live Source Queries · Native User Permissions · Cited Answers"]
    end

    subgraph Observability["4. OTel AI ROI &amp; GPU FinOps"]
        SEEK --> OLIT["openlit/openlit (Apache-2.0 · ★3.1k)<br/>70+ OTel Integrations · Evals &amp; Guardrails · Cost &amp; GPU Monitor"]
        SWIRL --> OLIT
    end
```

### 3.3 End-to-End `memsearch` Recall, `seekdb` COW `FORK/MERGE`, `SWIRL` Zero-ETL Federated Query & `OpenLIT` ROI Sequence

```mermaid
sequenceDiagram
    participant Agent as Architect / Agent (Claude Code / DeepSeek Harness / Codex)
    participant Mem as zilliztech/memsearch (8-Harness Memory & Jev)
    participant Seek as oceanbase/seekdb (1,523 QPS & COW FORK Sandbox)
    participant Swirl as swirlai/swirl-search (Zero-ETL Federated RAG)
    participant Olit as openlit/openlit (OTel AI ROI & Cost Guard)

    Agent->>Mem: 1. Recall cross-harness project memory & distilled procedural skills (reranked via Jev)
    Agent->>Seek: 2. FORK a Copy-on-Write database sandbox & run 1,523 QPS streaming write + hybrid SQL search
    Agent->>Swirl: 3. Execute live Zero-ETL federated search across external enterprise apps with user permissions
    Seek->>Seek: 4. Verify sandbox state & MERGE validated changes back into main branch
    Agent-->>Olit: 5. Stream OTel traces, guardrail checks, evals & GPU/token ROI metrics into OpenLIT
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `oceanbase/seekdb` (`★ 3,270`) | `openlit/openlit` (`★ 3,140`) | `swirlai/swirl-search` (`★ 3,045`) | `zilliztech/memsearch` (`★ 3,015`) | Cloud Managed PaaS (`Cloud Vector + Search + Monitor`) | Separate DB Clusters + Heavy ETL + APM SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | MySQL-compatible AI agent state store with hybrid SQL & COW `FORK` | OpenTelemetry-native AI ROI, evals, guardrails & GPU/cost platform | Zero-ETL federated enterprise AI search & RAG with native ACLs | Cross-platform semantic & procedural skill memory for 8 harnesses | Managed cloud vector DB, search index & cloud monitoring | Separate MySQL + Milvus + ES clusters, custom ETL sync & commercial APM |
| **Key Quantified Metric** | **`★ 3,270` (`1,357 forks`); `1,523 QPS` (`10.7×` Milvus, `21.7ms` P99)** | **`★ 3,140`; `70+` integrations + OTel-native cost & GPU tracking** | **`★ 3,045`; `0` ETL data copies + `2-min` Docker setup** | **`★ 3,015`; `8` coding harnesses + `Jev` rerank + `Skills from memory`** | 99.9% SLA, managed cloud storage | P99 index-build stalls, duplicate ETL ACL drift, 3x cluster ops burden |
| **Best-Fit Scenario** | High-concurrency agent write+search, hybrid SQL & `FORK/MERGE` sandboxes | Cutting agent & coding-harness bills with OTel tracing, evals & GPU stats | Enterprise RAG across live apps where data cannot be copied to a vector DB | Sharing memory & auto-distilling skills across Claude Code, Codex, DSH, Pi | Static cloud document repositories | Organizations maintaining fragile ETL pipelines and 3 separate DB engines |
| **License** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` self-hosted pods + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,500.00` clusters/APM + `43.0h` ETL ops) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`oceanbase/seekdb` `★ 3,270`, `openlit/openlit` `★ 3,140`, `swirlai/swirl-search` `★ 3,045`, and `zilliztech/memsearch` `★ 3,015`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `oceanbase/seekdb`'s `1,523 QPS` streaming write+search and `21.7 ms` concurrent P99 latency (`10.7×` Milvus and `3.2×` Elasticsearch on `oceanbase/vdb-streambench`) plus COW `FORK/MERGE` sandboxes, `openlit/openlit`'s 70+ OTel integrations, `swirlai/swirl-search`'s zero-ETL federated search, and `zilliztech/memsearch`'s 8-platform plugins, `Jev` TypeSafe API reranking, and `Skills from memory` are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise agent state database, federated RAG, and FinOps team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Multi-DB Clusters, ETL & APM SaaS Spend | Monthly ETL Permission Sync, P99 Index Stalls & Cross-Harness Context Loss Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Separate Vector/FTS/SQL Clusters + Heavy ETL + Commercial APM** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Managed Vector DB + Cloud Search + Monitor`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`seekdb` + `openlit` + `swirl-search` + `memsearch`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`oceanbase/seekdb` Unified Vector+FTS+Scalar SQL & COW `FORK/MERGE` Sandboxes]** Consolidate agent state into `oceanbase/seekdb` (`pyseekdb` or MySQL server) to leverage its async Change Stream + two-level HNSW (`1,523 QPS` @ `21.7ms` P99) and `FORK/MERGE` database sandboxes.
- [ ] **[`swirlai/swirl-search` Zero-ETL Federated RAG with Native User Permissions]** Use `swirlai/swirl-search` to query sensitive enterprise systems live with the caller's credentials rather than duplicating records into a secondary vector database.
- [ ] **[`zilliztech/memsearch` 8-Harness Memory Sync, `Jev` Reranking & Procedural Skills]** Install `zilliztech/memsearch` across `Claude Code`, `Codex`, `DeepSeek Harness`, `Pi`, `OpenClaw`, `OpenCode`, `Antigravity`, and `WorkBuddy` to share `PROJECT.md`/`USER.md` memory and auto-distill procedural skills.
- [ ] **[`openlit/openlit` OpenTelemetry Cost, GPU & Guardrail Governance]** Connect agent and coding-harness OTel exporters to `openlit/openlit` to monitor token spend, GPU utilization, evals, and runtime guardrails.
