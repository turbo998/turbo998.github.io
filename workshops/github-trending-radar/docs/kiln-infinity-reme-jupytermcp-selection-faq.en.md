# Git-Native Eval & Synthetic-Data Workbench (`Kiln-AI/Kiln`), `0.1ms` Hybrid Tensor/Vector DB (`infiniflow/infinity`), File-as-Memory Self-Evolving Agent KB (`agentscope-ai/ReMe`) & Real-Time Jupyter MCP Server (`datalayer/jupyter-mcp-server`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 12 / Cumulative Round `R1120` Milestone)
> **Covered Repositories**: [`Kiln-AI/Kiln`](https://github.com/Kiln-AI/Kiln) (**`★ 5,330`**, `408 forks`, `NOASSERTION`, Python: full-loop AI development workbench and open-source library covering Eval Builder [auto-generated judges & synthetic datasets], prompt optimization, multimodal drag-and-drop RAG, subagents, and fine-tuning; automatically syncs to Git for non-technical collaborators and connects to Claude Code, Codex, and OpenCode over **Kiln MCP**) · [`infiniflow/infinity`](https://github.com/infiniflow/infinity) (**`★ 4,791`**, `465 forks`, `Apache-2.0`, C++: AI-native database built by the RAGFlow team for hybrid search across **dense embeddings, sparse embeddings, multi-vector tensors [ColBERT], and full-text**, achieving **`0.1ms` query latency and `15K+ QPS`** on million-scale vector datasets and **`1ms` latency and `12K+ QPS`** on 33M-document full-text search) · [`agentscope-ai/ReMe`](https://github.com/agentscope-ai/ReMe) (**`★ 3,906`**, `364 forks`, `Apache-2.0`, Python: AgentScope's local-first, self-evolving **"Memory as File, File as Memory"** engine that stores durable agent memory as readable Markdown with frontmatter and `[[wikilinks]]`, retrieves line-level passages via `BM25 + optional embeddings + wikilink expansion`, and runs a **Proactive Runtime** triggered by events or cron expressions across QwenPaw and DeepSeek Harness) · [`datalayer/jupyter-mcp-server`](https://github.com/datalayer/jupyter-mcp-server) (**`★ 1,341`**, `215 forks`, `BSD-3-Clause`, Python: real-time Model Context Protocol server for Jupyter Notebooks shipping `/datalayer:notebook` and `/datalayer:run` skills for Claude Code, keeping notebook kernels running on the server even after the agent disconnects)
> **Core Enterprise Scenarios**: Enterprise AI evaluation, search infrastructure, and data science teams face four recurring bottlenecks: **① Domain experts cannot easily contribute to Git-based eval datasets, and coding agents lack an MCP bridge to trigger automated judge evaluations and synthetic data generation; ② Combining vector search, full-text search, and multi-vector tensor reranking across tens of millions of documents in separate systems introduces 100ms+ tail latency; ③ Opaque binary memory databases prevent humans from inspecting, editing, or Git-versioning what their agents remember; ④ Coding agents executing data science workflows lose kernel state whenever a CLI session disconnects**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When aligning domain experts and coding agents (Claude Code / Codex) around Git-synced evals, synthetic data generation, multimodal RAG, and prompt optimization via MCP** ➔ Choose **[`Kiln-AI/Kiln`](https://github.com/Kiln-AI/Kiln) (`★ 5,330`, `408 forks`)**.
   - **Plain-English Mechanism**: `Kiln` provides a one-click desktop app (Mac/Win/Linux) that syncs evals, judges, and synthetic datasets to Git automatically while exposing a native MCP server so coding agents can run evals and tune prompts programmatically.
2. **When serving sub-millisecond (`0.1ms–1ms`) 4-way hybrid search across dense vectors, sparse vectors, multi-vector tensors, and 33M-document full-text** ➔ Choose **[`infiniflow/infinity`](https://github.com/infiniflow/infinity) (`★ 4,791`, `465 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Engineered in C++ by the RAGFlow team, `Infinity` executes dense, sparse, tensor, and full-text retrieval in one engine—delivering `0.1ms` latency (`15K+ QPS`) on 1M vectors and `1ms` latency (`12K+ QPS`) on 33M full-text documents.
3. **When storing cross-agent memory as human-editable Markdown files with `[[wikilinks]]`, line-level BM25/vector recall, and cron-driven proactive maintenance** ➔ Choose **[`agentscope-ai/ReMe`](https://github.com/agentscope-ai/ReMe) (`★ 3,906`, `364 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `ReMe` treats every memory entry as a standard Markdown file with frontmatter and wikilinks shared across QwenPaw and DeepSeek Harness, retrieving exact line-level passages without flooding the context window.
4. **When connecting Claude Code or Codex to live Jupyter Notebooks via MCP with persistent kernel execution that survives agent disconnects** ➔ Choose **[`datalayer/jupyter-mcp-server`](https://github.com/datalayer/jupyter-mcp-server) (`★ 1,341`, `215 forks`, `BSD-3-Clause`)**.
   - **Plain-English Mechanism**: With `/datalayer:notebook` and `/datalayer:run`, agents manipulate cells and inspect outputs in real time while long-running training or analytics jobs continue uninterrupted on the Jupyter server.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this open-source 4-pillar stack (Path C), Cloud Managed PaaS (Azure AI Foundry Evals + Azure AI Search + Azure ML Notebooks, Path B), and commercial eval SaaS + costly vector clusters + manual notebooks (Path A)?

- **4-Tier Enterprise Sub-Millisecond Hybrid Search, Markdown Memory, Live Jupyter MCP & Git-Native Eval Reference Architecture (Path C)**:
  1. **Sub-Millisecond 4-Way Hybrid Tensor/Vector DB Layer ➔ `infiniflow/infinity`**: Powers `0.1ms–1ms` hybrid retrieval across dense, sparse, tensor, and full-text indexes.
  2. **File-as-Memory Markdown & Proactive Runtime Layer ➔ `agentscope-ai/ReMe`**: Maintains human-auditable Markdown + wikilink memory across agent harnesses.
  3. **Persistent Real-Time Jupyter MCP Layer ➔ `datalayer/jupyter-mcp-server`**: Enables coding agents to run interactive data science notebooks with disconnect-resilient kernels.
  4. **Git-Native Eval, Synthetic Data & MCP Optimization Layer ➔ `Kiln-AI/Kiln`**: Bridges domain experts and coding agents via Git-synced evaluations and `Kiln MCP`.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry + Azure AI Search + Azure ML** when multi-region cloud SLA and managed cloud compute instances are required (`$2,480.00/mo` for a 45-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you want **`0.1ms` C++ hybrid tensor search (`Infinity`), transparent Markdown wikilink memory (`ReMe`), persistent Jupyter MCP execution, and Git-synced team evals (`Kiln`)**, cutting 45-person monthly TCO from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (net savings **`-$9,500.00/mo`**, **`-96.94%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Deploy `infiniflow/infinity` for large-corpus hybrid search and `agentscope-ai/ReMe` for evolving workspace memory**:
   - Index enterprise document collections in `Infinity` and store evolving project procedures as Markdown files in `ReMe`.
2. **Step 2: Connect coding agents to `jupyter-mcp-server` and `Kiln MCP`**:
   - Use `/datalayer:run` for exploratory data analysis and `Kiln MCP` to evaluate RAG/agent changes against Git-tracked golden datasets.

### Q3: What are the critical data-privacy and licensing guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Self-host `datalayer/jupyter-mcp-server` inside your VPC when analyzing internal data**: While Datalayer offers a zero-process hosted endpoint (`https://mcp.datalayer.run/mcp`), always connect internal enterprise agents to self-hosted Jupyter instances so proprietary data stays within your VPC.
  2. **Review `Kiln-AI/Kiln`'s repository license terms (`NOASSERTION` on GitHub)**: Verify the license scope of the desktop app vs. the Python library in your enterprise SBOM before embedding.
  3. **Version-control `agentscope-ai/ReMe` Markdown directories with secret-scanning hooks**: Because `ReMe` writes plain Markdown files, attach Git pre-commit secret scanners so credentials are never persisted into shared memory notes.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 12 (R1120 Milestone) Kiln + infinity + ReMe + jupyter-mcp-server Architecture](../../../assets/github-ai-radar-2026-12-09-r12-r1120-kiln-infinity-reme-jupytermcp.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Git-Native Evals, 0.1ms Hybrid Tensor DB, Markdown Memory & Jupyter MCP Selection"] --> B{"What is your primary evaluation, retrieval latency, or data science bottleneck?"}
    B -- "Multi-region cloud search SLA & managed cloud ML compute" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry Evals + AI Search + Azure ML)"]
    B -- "Non-coders need Git-synced evals/judges & coding agents need MCP-driven synthetic data/evals" --> D["Select Kiln-AI/Kiln<br/>(★5,330 · Git-Native Eval/RAG/Synthetic Data Studio + Kiln MCP)"]
    B -- "Need 0.1ms-1ms 4-way hybrid search (dense + sparse + tensor + full-text) at 12K-15K+ QPS" --> E["Select infiniflow/infinity<br/>(Apache-2.0 · ★4,791 · C++ AI-Native DB · 0.1ms 1M Vec & 1ms 33M Docs)"]
    B -- "Black-box vector memory is uneditable; need Markdown + wikilinks & proactive cron upkeep" --> F["Select agentscope-ai/ReMe<br/>(Apache-2.0 · ★3,906 · File-as-Memory Markdown + Line-Level Recall)"]
    B -- "Coding agents need real-time Jupyter Notebook execution that survives CLI disconnects" --> G["Select datalayer/jupyter-mcp-server<br/>(BSD-3-Clause · ★1,341 · Real-Time Jupyter MCP + Persistent Kernels)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph HybridDB["1. 0.1ms 4-Way Hybrid Tensor DB"]
        INF["infiniflow/infinity (Apache-2.0 · ★4.7k)<br/>Dense + Sparse + Tensor + FTS · 0.1ms / 15K+ QPS"]
    end

    subgraph FileMem["2. File-as-Memory Markdown KB"]
        INF --> REM["agentscope-ai/ReMe (Apache-2.0 · ★3.9k)<br/>Markdown + Wikilinks · Line Recall · Proactive Runtime"]
    end

    subgraph Jupyter["3. Persistent Jupyter MCP Layer"]
        REM --> JUP["datalayer/jupyter-mcp-server (BSD-3-Clause · ★1.3k)<br/>/datalayer:notebook & run · Disconnect-Safe Kernels"]
    end

    subgraph EvalStudio["4. Git-Native Eval & Synthetic Data"]
        JUP --> KLN["Kiln-AI/Kiln (★5.3k · 408 forks)<br/>Eval Builder · Synthetic Data · Kiln MCP"]
    end
```

### 3.3 End-to-End Sub-Millisecond Retrieval, Markdown Memory Evolution, Jupyter Experiment & Kiln Eval Sequence

```mermaid
sequenceDiagram
    participant Team as Domain Expert / AI Architect
    participant Inf as infiniflow/infinity (0.1ms Hybrid DB)
    participant Rem as agentscope-ai/ReMe (Markdown Memory)
    participant Jup as datalayer/jupyter-mcp-server (Live Kernel)
    participant Kln as Kiln-AI/Kiln (Git Eval Studio)

    Team->>Inf: 1. Indexes 33M enterprise docs for 0.1ms-1ms 4-way dense/sparse/tensor/FTS retrieval
    Inf->>Rem: 2. Agents store procedures in Markdown + wikilinks; Proactive Runtime refines daily notes
    Team->>Jup: 3. Coding agent runs feature/retrieval analysis in persistent Jupyter kernel via /datalayer:run
    Jup->>Kln: 4. Triggers Kiln MCP to generate synthetic evals, score RAG variants & sync to Git
    Kln-->>Team: 5. Domain experts review judge alignments in Kiln desktop app and approve release
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `Kiln-AI/Kiln` (`★ 5,330`) | `infiniflow/infinity` (`★ 4,791`) | `agentscope-ai/ReMe` (`★ 3,906`) | `datalayer/jupyter-mcp-server` (`★ 1,341`) | Cloud Managed PaaS (Foundry Evals + AI Search + Azure ML) | Commercial Eval SaaS + Costly Vector Clusters (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Git-native eval, synthetic data, RAG & fine-tuning workbench + MCP | C++ 4-way hybrid (dense/sparse/tensor/FTS) AI-native database | Markdown + wikilinks self-evolving agent memory & Proactive Runtime | Real-time Jupyter Notebook MCP server with persistent kernels | Managed cloud evaluations, enterprise search & ML notebooks | Per-seat eval SaaS + high-latency multi-system search + manual notebooks |
| **Key Verified Metrics** | **`★ 5,330`; auto Git sync + Eval Builder + Kiln MCP** | **`★ 4,791`; `0.1ms/15K+ QPS` (1M vec) & `1ms/12K+ QPS` (33M FTS)** | **`★ 3,906`; File-as-Memory + BM25/vector/wikilink line recall** | **`★ 1,341`; `BSD-3-Clause` + `/datalayer:run` persistent jobs** | 99.9% SLA, multi-region replication, zero C++ DB ops | High managed vector bills at 33M scale, manual spreadsheet evals |
| **Best-Fit Scenario** | Cross-functional eval curation, synthetic data & MCP agent tuning | Ultra-low-latency hybrid retrieval & ColBERT tensor reranking | Transparent, human-editable shared memory across agent harnesses | Agent-driven data science & long-running notebook experiments | Cloud-only teams needing fully managed search & ML workspaces | Teams manually copying code into Jupyter & paying per-seat eval fees |
| **License** | `NOASSERTION` (free app + open library) | `Apache-2.0` | `Apache-2.0` | `BSD-3-Clause` | Commercial Cloud PaaS (metered by partition / compute-hr) | Proprietary Commercial SaaS |
| **Monthly TCO (45-Person Team)** | **Combined 4-Pillar Stack: `$300.00/mo`** (`$60.00` VPC/local nodes + `2.40h` ops) | Included at left (`Apache-2.0` C++ efficiency) | Included at left (`Apache-2.0` plain Markdown files) | Included at left (`BSD-3-Clause` self-hosted MCP) | **`$2,480.00/mo`** (`$1,700.00` cloud + `7.8h` ops) | **`$9,800.00/mo`** (`$5,500.00` SaaS/vector cloud + `43.0h` manual work) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: All four repositories are verified via GitHub REST API: `Kiln-AI/Kiln` (`★ 5,330`, `408 forks`), `infiniflow/infinity` (`★ 4,791`, `465 forks`, `Apache-2.0`), `agentscope-ai/ReMe` (`★ 3,906`, `364 forks`, `Apache-2.0`), and `datalayer/jupyter-mcp-server` (`★ 1,341`, `215 forks`, `BSD-3-Clause`). Because they are not on today's Daily Trending HTML page, their 24h `stars_today` is strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `infiniflow/infinity`'s `0.1ms / 15K+ QPS` (1M vectors) and `1ms / 12K+ QPS` (33M docs full-text) benchmarks, plus `agentscope-ai/ReMe`'s line-level wikilink recall and Proactive Runtime, are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **45-person enterprise AI evaluation, search infrastructure, and data science team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Eval SaaS & Managed Vector Cluster Spend | Monthly Manual Eval Curation, Hybrid Search Tuning & Notebook Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Eval SaaS + Costly Vector Clusters + Manual Notebooks** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Foundry Evals + AI Search + Azure ML`)** | `$1,700.00` | `7.8h` | `$780.00` | **`$2,480.00`** | `$29,760.00` | `-$7,320.00/mo` (`-74.69%`) |
| **Path C: Open-Source 4-Pillar Stack (`Kiln` + `infinity` + `ReMe` + `jupyter-mcp`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`jupyter-mcp-server` VPC Self-Hosting for Proprietary Data】** Have you deployed `datalayer/jupyter-mcp-server` inside your internal VPC (rather than pointing sensitive notebooks to the public `mcp.datalayer.run` host) with browser action approvals enabled?
- [ ] **【`infiniflow/infinity` 4-Way Hybrid Weight Regression via `Kiln MCP`】** Are dense, sparse, tensor, and full-text fusion weights in `Infinity` regression-tested automatically through `Kiln MCP` before production rollout?
- [ ] **【`agentscope-ai/ReMe` Git Backup & Secret-Scanning Hooks】** Have you attached pre-commit secret scanners to the `ReMe` Markdown memory repository so credentials are never committed into shared agent notes?
- [ ] **【License & SBOM Verification (`Apache-2.0` / `BSD-3-Clause` / `Kiln`)】** Have `infinity`, `ReMe`, `jupyter-mcp-server`, and `Kiln` been registered in your enterprise SBOM with verified license boundaries?
