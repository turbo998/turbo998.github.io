# 50-Agent Privacy-Gateway Pentester (`ASCIT31/Dark-Moon`), NVIDIA Agent Eval & RL Environment Library (`NVIDIA-NeMo/Gym`), AI-Native Data Pipeline & GraphRAG ChatBI (`datavane/tis`) & Enterprise MCP Governance Platform (`obot-platform/obot`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 11 / Cumulative Round `R1119`)
> **Covered Repositories**: [`ASCIT31/Dark-Moon`](https://github.com/ASCIT31/Dark-Moon) (**`★ 1,477`**, `285 forks`, `AGPL-3.0`, Python: open-source autonomous AI penetration testing platform coordinating **50 specialist agents** across web, API, and cloud targets; features a local **Privacy Gateway** that tokenizes real internal IPs, hostnames, and credentials into placeholders before LLM reasoning, ships every finding with exact commands and raw outputs, and builds a verifiable **`Possible Attack Path`** graph) · [`NVIDIA-NeMo/Gym`](https://github.com/NVIDIA-NeMo/Gym) (**`★ 1,403`**, `518 forks`, `Apache-2.0`, Python: official NVIDIA library for evaluating, optimizing, and post-training AI agents; shares the same agents, tools, and deterministic **verifiers** across benchmark evaluation, prompt/tool optimization, offline SFT rollouts, and online RL, compatible with Harbor, Verifiers, and OpenEnv, and proven in production on NVIDIA Nemotron, Siemens EDA's `Fuse AI Agent`, and Salesforce's `Koa` CRM model) · [`datavane/tis`](https://github.com/datavane/tis) (**`★ 1,455`**, `308 forks`, `Apache-2.0`, Java: AI-native batch/streaming data integration platform [`v5.1.0`] combining production **DataX / Flink-CDC** engines with a **Pipeline AI Agent** [natural-language pipeline creation] and **Ontology + Neo4j 4-way parallel GraphRAG ChatBI**) · [`obot-platform/obot`](https://github.com/obot-platform/obot) (**`★ 1,263`**, `265 forks`, `MIT`, Go: enterprise AI and MCP governance platform pairing endpoint **`Obot Sentry`** scanners with central **`Obot Server`** gateways, isolated hosted MCP / Claude Environments execution, Git-backed MCP/Skills catalogs, and correlated audit logs without forcing a single AI client)
> **Core Enterprise Scenarios**: Enterprise security, data engineering, model post-training, and platform governance teams face four critical bottlenecks: **① Running cloud LLM pentest agents against internal infrastructure risks leaking sensitive IPs, hostnames, and credentials to external model providers; ② Agent prompt/tool tuning and RL post-training use disconnected scripts without shared deterministic verifiers; ③ Data engineers spend days configuring DataX/Flink-CDC sync jobs while business users wait for manual SQL reports; ④ Employees connect diverse desktop agents (Claude Code, Cursor, custom CLIs) to unvetted Shadow MCP servers without centralized credential isolation or correlated audit logs**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When governing multi-client desktop agents across an organization with centralized MCP/LLM gateways, isolated hosted MCP sessions, Git-backed skill catalogs, and endpoint `Obot Sentry` audit logs** ➔ Choose **[`obot-platform/obot`](https://github.com/obot-platform/obot) (`★ 1,263`, `265 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `Obot` lets developers keep their favorite desktop agents while routing all MCP server and LLM traffic through `Obot Server` and `Obot Sentry`, enforcing identity, secret injection, and correlated audit logging from a Git-curated catalog.
2. **When automating batch/streaming data pipelines (`DataX / Flink-CDC`) from plain English and serving zero-SQL analytics via Ontology + Neo4j 4-way GraphRAG ChatBI** ➔ Choose **[`datavane/tis`](https://github.com/datavane/tis) (`★ 1,455`, `308 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `TIS v5.1.0` pairs its battle-tested DataX/Flink-CDC core with a Pipeline AI Agent that selects connectors and generates configs automatically, plus an Ontology/Neo4j GraphRAG layer that resolves metric ambiguities for natural-language BI.
3. **When sharing one set of task environments and deterministic verifiers across agent benchmark evaluation, prompt/tool optimization, and SFT/RL post-training** ➔ Choose **[`NVIDIA-NeMo/Gym`](https://github.com/NVIDIA-NeMo/Gym) (`★ 1,403`, `518 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Proven on NVIDIA Nemotron, Siemens EDA (`Fuse AI Agent`), and Salesforce (`Koa`), `NeMo Gym` packages datasets, tools, and verifiers (compatible with Harbor, Verifiers, and OpenEnv) so every prompt edit is quantitatively scored and high-scoring rollouts feed directly into SFT/RL training.
4. **When running 50-agent autonomous penetration tests on authorized internal infrastructure while tokenizing real IPs, hosts, and credentials locally via a Privacy Gateway** ➔ Choose **[`ASCIT31/Dark-Moon`](https://github.com/ASCIT31/Dark-Moon) (`★ 1,477`, `285 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: `DarkMoon`'s local Privacy Gateway replaces sensitive IPs, hostnames, and secrets with placeholders before sending prompts to an LLM, records exact commands and raw outputs for every finding, and constructs a verifiable `Possible Attack Path` graph.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this open-source 4-pillar stack (Path C), Cloud Managed PaaS (Azure Data Factory + Microsoft Purview + Azure AI Foundry Evals, Path B), and external pentest retainers + commercial ETL/BI SaaS + unmanaged Shadow MCP (Path A)?

- **4-Tier Enterprise MCP Governance, AI-Native Data Integration, Verifier-Driven RL & Privacy-Preserving Pentest Reference Architecture (Path C)**:
  1. **Cross-Client MCP & AI Governance Layer ➔ `obot-platform/obot`**: Enforces centralized MCP/LLM gateway policies, Git-backed catalogs, and `Obot Sentry` endpoint auditing.
  2. **AI-Native Batch/Streaming ETL & GraphRAG ChatBI Layer ➔ `datavane/tis`**: Automates DataX/Flink-CDC pipeline creation and serves disambiguated Ontology + Neo4j ChatBI.
  3. **Unified Agent Evaluation & SFT/RL Post-Training Layer ➔ `NVIDIA-NeMo/Gym`**: Scores prompt/tool changes and collects verified SFT/RL rollouts using shared deterministic verifiers.
  4. **Privacy-Tokenized 50-Agent Penetration Testing Layer ➔ `ASCIT31/Dark-Moon`**: Audits pre-production deployments from CI/CD (`GitHub / GitLab / Jenkins`) with local IP/credential tokenization.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure Data Factory + Microsoft Purview + Azure AI Foundry** when serverless cloud ETL and managed compliance dashboards are mandated (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you need **client-agnostic MCP governance (`Obot`), Flink-CDC/DataX + Neo4j GraphRAG ChatBI (`TIS`), verifier-unified agent eval/RL (`NeMo Gym`), and IP-tokenized autonomous pentesting (`DarkMoon`)**, cutting 45-person monthly TCO from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (net savings **`-$9,400.00/mo`**, **`-96.91%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Deploy `obot-platform/obot` as the central MCP & LLM control plane**:
   - Stand up `Obot Server`, curate approved MCP servers in a Git-backed catalog, and roll out `Obot Sentry` to developer endpoints.
2. **Step 2: Build real-time data pipelines and GraphRAG ChatBI in `datavane/tis`, evaluated via `NVIDIA-NeMo/Gym`**:
   - Use `TIS` Pipeline AI Agent to provision Flink-CDC sync jobs and Ontology definitions; benchmark and fine-tune your domain agents in `NeMo Gym` using shared verifiers.
3. **Step 3: Gate releases with `ASCIT31/Dark-Moon` behind its local Privacy Gateway**:
   - Trigger `DarkMoon` CLI assessments in staging CI/CD with the Privacy Gateway enabled and export verified attack paths to Grafana or Splunk.

### Q3: What are the critical licensing and verification guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Note `ASCIT31/Dark-Moon`'s `AGPL-3.0` transition (post-`edfe9cb`) and agent-asserted exploitation scope**: As documented in the `DarkMoon` README, commits after `edfe9cb` (`2026-10-27`) are licensed under `AGPL-3.0`, and exploitation in the community CLI is **agent-asserted** (require human SecOps review of the attached raw command outputs and `Possible Attack Path` graph before filing P0 tickets).
  2. **Lock down Ontology glossary definitions in `datavane/tis` before exposing ChatBI**: Ensure data stewards define canonical metric formulas and entity roles in the `TIS` Ontology layer so GraphRAG queries return consistent numbers.
  3. **Run sensitive MCP servers inside `obot-platform/obot`'s isolated hosted execution**: Keep database and cloud credentials inside `Obot Server`'s secret store rather than distributing raw keys to developer laptops.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 11 (R1119) Dark-Moon + NeMo Gym + datavane/tis + obot Architecture](../../../assets/github-ai-radar-2026-12-09-r11-r1119-darkmoon-nemogym-tis-obot.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Privacy Pentest, Agent Eval/RL Gym, AI Data Pipelines & MCP Governance Selection"] --> B{"What is your primary security, data integration, model training, or governance bottleneck?"}
    B -- "Turnkey cloud serverless ETL & managed compliance portals" --> C["Select Cloud Managed PaaS<br/>(Azure Data Factory + Purview + Foundry Evals)"]
    B -- "Need 50-agent autonomous pentesting that tokenizes real internal IPs/secrets locally before LLM calls" --> D["Select ASCIT31/Dark-Moon<br/>(AGPL-3.0 · ★1,477 · 50 Agents + Local Privacy Gateway + Attack Path Graph)"]
    B -- "Need one verifier suite shared across agent benchmark evals, prompt tuning & SFT/RL training" --> E["Select NVIDIA-NeMo/Gym<br/>(Apache-2.0 · ★1,403 · Official NVIDIA Eval & RL Gym · Powers Nemotron/Siemens/Koa)"]
    B -- "Need prompt-driven DataX/Flink-CDC pipelines + Ontology/Neo4j 4-way GraphRAG ChatBI" --> F["Select datavane/tis<br/>(Apache-2.0 · ★1,455 · TIS v5.1.0 Batch/Stream ETL + Neo4j GraphRAG ChatBI)"]
    B -- "Need client-agnostic MCP/LLM gateways, Git-backed catalogs & endpoint Sentry audit logs" --> G["Select obot-platform/obot<br/>(MIT · ★1,263 · Obot Server + Obot Sentry Enterprise MCP Governance)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph Gov["1. Enterprise MCP & AI Governance"]
        OBT["obot-platform/obot (MIT · ★1.2k)<br/>Obot Server Gateways · Obot Sentry · Git Catalogs"]
    end

    subgraph Data["2. AI-Native ETL & GraphRAG ChatBI"]
        OBT --> TIS["datavane/tis (Apache-2.0 · ★1.4k)<br/>DataX/Flink-CDC Agent · Ontology + Neo4j ChatBI"]
    end

    subgraph EvalRL["3. Shared-Verifier Eval & RL Gym"]
        TIS --> GYM["NVIDIA-NeMo/Gym (Apache-2.0 · ★1.4k)<br/>Harbor/OpenEnv Compatible · SFT & Online RL Rollouts"]
    end

    subgraph Pentest["4. Privacy-Tokenized 50-Agent Pentest"]
        GYM --> DKM["ASCIT31/Dark-Moon (AGPL-3.0 · ★1.4k)<br/>Local Privacy Gateway · Verifiable Attack Path Graph"]
    end
```

### 3.3 End-to-End Pipeline Creation, NeMo Gym RL Optimization, Obot Governance & DarkMoon Pentest Sequence

```mermaid
sequenceDiagram
    participant Team as Data / AI / SecOps Architect
    participant Tis as datavane/tis (ETL & ChatBI)
    participant Gym as NVIDIA-NeMo/Gym (Eval & RL Gym)
    participant Obt as obot-platform/obot (MCP Governance)
    participant Dkm as ASCIT31/Dark-Moon (Privacy Pentest)

    Team->>Tis: 1. Prompts Pipeline AI Agent to build Flink-CDC sync & defines Ontology glossary in Neo4j
    Team->>Gym: 2. Evaluates & optimizes domain agents across NeMo Gym verifiers; collects SFT/RL rollouts
    Gym->>Obt: 3. Publishes verified agents & MCP tools to Obot Git catalog with Obot Sentry auditing
    Team->>Dkm: 4. Launches DarkMoon 50-agent assessment; Privacy Gateway tokenizes real IPs & credentials
    Dkm-->>Team: 5. Delivers raw command evidence & Possible Attack Path graph to Splunk/Grafana
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `ASCIT31/Dark-Moon` (`★ 1,477`) | `NVIDIA-NeMo/Gym` (`★ 1,403`) | `datavane/tis` (`★ 1,455`) | `obot-platform/obot` (`★ 1,263`) | Cloud Managed PaaS (Data Factory + Purview + Foundry) | External Pentest + Commercial ETL/BI + Shadow MCP (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | 50-agent AI pentester with local IP/credential Privacy Gateway | Official NVIDIA agent evaluation, optimization & RL environment library | Batch/streaming ETL (`DataX/Flink-CDC`) + Neo4j GraphRAG ChatBI | Client-agnostic MCP/LLM gateway, Git catalog & endpoint auditor | Managed cloud ETL pipelines, data catalogs & model evals | Costly manual pentest retainers + per-seat BI + ungoverned MCP |
| **Key Verified Metrics** | **`★ 1,477`; 50 specialist agents + local Privacy Gateway** | **`★ 1,403`; `518 forks` + powers Nemotron, Siemens EDA & Koa** | **`★ 1,455`; `v5.1.0` Flink-CDC/DataX + 4-way GraphRAG ChatBI** | **`★ 1,263`; `Obot Server` + `Obot Sentry` correlated logs** | 99.9% SLA, zero self-hosted cluster maintenance | Tens of thousands per pentest, disconnected eval/RL scripts |
| **Best-Fit Scenario** | Continuous internal SecOps testing without leaking IPs to LLMs | Benchmarking prompt/tool edits & generating SFT/RL rollouts | Natural-language data pipeline creation & disambiguated ChatBI | Governing MCP servers, secrets & audit trails across desktop agents | Enterprises standardized 100% on managed public cloud PaaS | Teams configuring ETL by hand & tolerating unmanaged Shadow AI |
| **License** | `AGPL-3.0` (post-`edfe9cb`) | `Apache-2.0` | `Apache-2.0` | `MIT` | Commercial Cloud PaaS (metered by pipeline-hr / token) | Commercial Retainer / SaaS |
| **Monthly TCO (45-Person Team)** | **Combined 4-Pillar Stack: `$300.00/mo`** (`$60.00` VPC/local nodes + `2.40h` ops) | Included at left (`Apache-2.0` production NVIDIA recipes) | Included at left (`Apache-2.0` unified ETL + ChatBI) | Included at left (`MIT` zero per-seat governance tax) | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` retainers/SaaS + `42.5h` manual labor) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: All four repositories are verified via GitHub REST API: `ASCIT31/Dark-Moon` (`★ 1,477`, `285 forks`, `AGPL-3.0`), `datavane/tis` (`★ 1,455`, `308 forks`, `Apache-2.0`), `NVIDIA-NeMo/Gym` (`★ 1,403`, `518 forks`, `Apache-2.0`), and `obot-platform/obot` (`★ 1,263`, `265 forks`, `MIT`). Because they are not on today's Daily Trending HTML page, their 24h `stars_today` is strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `NVIDIA-NeMo/Gym`'s production case studies (NVIDIA Nemotron, Siemens EDA `Fuse AI Agent` from `0.15`, Salesforce `Koa`) and `ASCIT31/Dark-Moon`'s 50-agent Privacy Gateway architecture are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **45-person enterprise SecOps, data engineering, RL post-training, and governance team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly External Pentest Retainer & Commercial ETL/BI Spend | Monthly Manual ETL Config, Eval-to-RL Glue & Shadow MCP Audit Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: External Pentest Retainers + Commercial ETL/BI + Disjointed RL + Shadow MCP** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Data Factory + Purview + Foundry Evals`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source 4-Pillar Stack (`Dark-Moon` + `NeMo Gym` + `datavane/tis` + `obot`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`Dark-Moon` Local Privacy Gateway & Agent-Asserted Proof Review】** Have you enabled `ASCIT31/Dark-Moon`'s local Privacy Gateway to tokenize internal IPs/credentials before LLM calls, and required SecOps engineers to verify raw command outputs on agent-asserted findings (`AGPL-3.0`)?
- [ ] **【`NeMo Gym` Shared Verifier Reuse Across Eval & RL】** Are your domain acceptance checks implemented as deterministic `NVIDIA-NeMo/Gym` verifiers shared across CI prompt regression tests and SFT/RL rollout generation?
- [ ] **【`datavane/tis` Ontology Glossary & Read-Only ChatBI Isolation】** Have data stewards locked canonical metric definitions in `TIS v5.1.0` Ontology/Neo4j and bound ChatBI queries to read-only database replicas?
- [ ] **【`obot` Endpoint `Obot Sentry` & Git Catalog Enforcement】** Are desktop coding agents routed through `obot-platform/obot` gateways with `Obot Sentry` active so only Git-catalog-approved MCP servers and centrally managed secrets are used?
