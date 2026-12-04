# Security-First Go LLM/MCP/A2A Gateway (`NeuralTrust/TrustGate`), 126-Config GUI Agent Harness Evaluator (`MassLab-SII/Harness2`), Verified -86% Claude Code Token Optimizer (`hazemdawahi/fewer`) & AES-256-GCM Encrypted Postgres/pgvector Memory MCP (`svetlovtech/capsa`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-04 Night Round 7 / 🏆 **Cumulative Round 995 Milestone**)
> **Covered Repositories**: [`NeuralTrust/TrustGate`](https://github.com/NeuralTrust/TrustGate) (`created: 2026-11-24`, `10d`, **`★ 49`**, **`5 ★/d`**, `7 forks`, `Apache-2.0`, Go 1.27: open-source security-first AI gateway built in Go that routes, secures, and observes traffic across applications, AI agents, LLM providers, **MCP servers**, and **agent-to-agent (A2A)** channels with inline guardrails and semantic caching) · [`MassLab-SII/Harness2`](https://github.com/MassLab-SII/Harness2) (`created: 2026-11-30`, `4d`, **`★ 50`**, **`12 ★/d`**, `Apache-2.0`, Python: official implementation of **`Harness²`** from *"Harness Tax for GUI Agents"* (`arXiv:2611.36377`)—the first configurable, composable framework evaluating desktop GUI agents on **OSWorld** across **126 harness configurations** (`3 output protocols × 3 action interfaces × 7 history/image pairs × 2 resolutions`), proving that switching only the action interface on `Qwen3.8 Flash Next` drops mean score from **`81.64` to `28.90`**) · [`hazemdawahi/fewer`](https://github.com/hazemdawahi/fewer) (`created: 2026-11-26`, `8d`, **`★ 50`**, **`6 ★/d`**, `4 forks`, `Apache-2.0`, Rust: Claude Code token optimizer verified across public GitHub Actions runs on clean Linux and Windows runners (9 tasks × 12 runs on Claude Code `2.1.332` with Opus 5.5, Sonnet 5.5, Haiku 5.5, and Fable 5.2)—cutting token usage by **`86%` (`87%–93%` per round)** and dollar cost by **`79%–95%`** with identical task accuracy) · [`svetlovtech/capsa`](https://github.com/svetlovtech/capsa) (`created: 2026-12-02`, `2d`, **`★ 45`**, **`23 ★/d`**, `Apache-2.0`, Go: encrypted-at-rest memory and knowledge base for AI agents storing **OKF (Open Knowledge Format)** markdown bundles in **PostgreSQL with `pgvector`**, sealing every concept, chunk, version, raw note, and search query per value with **AES-256-GCM**, and serving semantic search and versioned writes over **Streamable HTTP MCP** with scoped bearer tokens)
> **Core Enterprise Scenario**: Solving four critical platform engineering challenges—**securing MCP and A2A traffic alongside standard LLM calls, eliminating the `52.7-point` GUI "Harness Tax" before blaming underlying VLM weights, cutting runaway Claude Code token bills by `86%` without accuracy loss, and ensuring that a PostgreSQL `pgvector` database dump leaks zero plaintext agent memories**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need a single high-performance Go gateway to route, cache, and enforce inline security guardrails across LLM APIs, MCP servers, and agent-to-agent (A2A) traffic** ➔ Choose **[`NeuralTrust/TrustGate`](https://github.com/NeuralTrust/TrustGate) (`★ 49`, `5 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Legacy proxies only inspect `/v1/chat/completions`. `TrustGate` (Go 1.27) sits across application-to-LLM, agent-to-MCP, and agent-to-agent traffic—applying security guardrails, multi-provider failover, semantic caching, and unified observability in one binary.
2. **Need to benchmark desktop/web GUI agents across 126 harness configurations (`3 protocols × 3 action interfaces × 7 history pairs × 2 resolutions`) so you don't lose `50+` accuracy points to a suboptimal harness** ➔ Choose **[`MassLab-SII/Harness2`](https://github.com/MassLab-SII/Harness2) (`★ 50`, `12 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Demonstrates the **"Harness Tax"** (`arXiv:2611.36377`): running the exact same model (`Qwen3.8 Flash Next`) on the same 55 OSWorld tasks yields **`81.64`** under the best action interface and **`28.90`** under a mismatched one. `Harness²` ships all 126 configurations, parsers, and executors so teams tune their harness before paying for bigger models.
3. **Need to cut Claude Code token usage by `86%` (`79%–95%` in dollar cost) across Opus 5.5, Sonnet 5.5, Haiku 5.5, and Fable 5.2 with publicly auditable GitHub Actions proof** ➔ Choose **[`hazemdawahi/fewer`](https://github.com/hazemdawahi/fewer) (`★ 50`, `6 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: A lightweight Rust tool backed by reproducible GitHub Actions workflow runs (9 tasks × 12 iterations on clean Linux and Windows runners) showing `87%–93%` fewer tokens per round and 100% matching task answers.
4. **Need a PostgreSQL + `pgvector` agent memory server over Streamable HTTP MCP where every chunk, concept, version, and search query is sealed at rest with per-value `AES-256-GCM`** ➔ Choose **[`svetlovtech/capsa`](https://github.com/svetlovtech/capsa) (`★ 45`, `23 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: A single Go binary that stores OKF markdown bundles in any PostgreSQL + `pgvector` instance while encrypting every value with `AES-256-GCM` so a database dump exposes zero plaintext knowledge, exposing bilingual semantic search and versioned writes via scoped bearer tokens over Streamable HTTP MCP.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this 100% Apache-2.0 four-repo stack compare against Managed Cloud PaaS (Azure APIM + Azure PostgreSQL TDE + Azure AI Foundry Eval) and Commercial SaaS?

- **Four-Layer Open-Source Token Optimizer, Security Gateway, GUI Harness Evaluator & Encrypted Memory Stack (Path C)**:
  1. **Client-Side Token Reduction Plane ➔ `hazemdawahi/fewer`**: Cuts Claude Code token consumption by `86%` before requests leave the workstation.
  2. **Unified LLM / MCP / A2A Security Gateway Plane ➔ `NeuralTrust/TrustGate`**: Enforces guardrails, failover, and semantic caching across LLM, MCP, and A2A calls in Go.
  3. **126-Configuration GUI Harness Optimization Plane ➔ `MassLab-SII/Harness2`**: Eliminates the GUI Harness Tax across output protocols, action spaces, history windows, and screen resolutions.
  4. **Per-Value AES-256-GCM Encrypted Memory Plane ➔ `svetlovtech/capsa`**: Seals OKF knowledge and agent queries at rest in PostgreSQL `pgvector` behind Streamable HTTP MCP.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **Azure API Management + Azure Database for PostgreSQL** when disk-level Transparent Data Encryption (TDE) and cloud-managed API gateways satisfy your compliance checklist.
  - Choose **Self-Hosted Apache-2.0 Stack (Path C)** when you need **86% lower Claude Code token spend**, **inline MCP/A2A gateway guardrails**, **systematic OSWorld GUI harness optimization**, and **application-layer `AES-256-GCM` encryption against DB dump leaks**—saving **96.94%** in monthly TCO.

### Q2: How do we integrate these four projects into an enterprise AI platform?

1. **Token-Optimized Coding & Gateway Enforcement (`fewer` ➔ `TrustGate`)**:
   - Engineers enable `hazemdawahi/fewer` locally to cut redundant Claude Code context tokens by `86%`, routing all LLM, MCP, and A2A traffic through `NeuralTrust/TrustGate` for policy enforcement and semantic caching.
2. **Encrypted Knowledge Persistence & GUI Harness Calibration (`capsa` + `Harness2`)**:
   - Agents read and write shared OKF memories over Streamable HTTP MCP via `svetlovtech/capsa` (encrypted per value with `AES-256-GCM` in PostgreSQL `pgvector`), while desktop CUA workflows are benchmarked across `MassLab-SII/Harness2`'s 126 configurations before production rollout.

### Q3: What are the key security and operational guardrails?

- **Architect Redlines**:
  1. **Store `svetlovtech/capsa` AES-256-GCM Keys in External KMS/Vault, Never in PostgreSQL**: Keep the encryption key strictly in process memory injected from KMS/Vault so a stolen PostgreSQL backup remains cryptographically useless.
  2. **Calibrate GUI Agent Action Interfaces with `MassLab-SII/Harness2` on Every Model Upgrade**: Never assume the same coordinate format or screenshot history window is optimal across different VLM families.
  3. **Scope Bearer Tokens & MCP Policies in `NeuralTrust/TrustGate` and `capsa`**: Issue least-privilege read vs. write tokens per agent role.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 7 (R995 Milestone) TrustGate + Harness2 + fewer + capsa Architecture](../../../assets/github-ai-radar-2026-12-04-r7-r995-trustgate-harness2-fewer-capsa.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise AI/MCP Gateway, GUI Harness Eval, Token Optimizer & Encrypted Memory Selection"] --> B{"Primary Bottleneck in Enterprise Agent Infrastructure?"}
    B -- "Standard cloud REST gateway & disk-level TDE encryption suffice" --> C["Managed Cloud PaaS<br/>(Azure APIM + Azure PostgreSQL TDE + Foundry Eval)"]
    B -- "Need one Go gateway securing LLM, MCP Server & A2A traffic" --> D["NeuralTrust/TrustGate<br/>(Apache-2.0 · ★49 · Go 1.27 Security Gateway + Semantic Cache)"]
    B -- "Desktop GUI agents underperform due to unmeasured Harness Tax" --> E["MassLab-SII/Harness2<br/>(Apache-2.0 · ★50 · 126 OSWorld Configs · Fixes 28.90 -> 81.64 Drop)"]
    B -- "Claude Code token limits & dollar bills burn too fast" --> F["hazemdawahi/fewer<br/>(Apache-2.0 · ★50 · Rust Optimizer · -86% Tokens Verified on GitHub Actions)"]
    B -- "Plaintext pgvector DB dumps risk leaking confidential agent memories" --> G["svetlovtech/capsa<br/>(Apache-2.0 · ★45 · Go + pgvector · Per-Value AES-256-GCM + HTTP MCP)"]
```

### 3.2 End-to-End Enterprise Production Reference Architecture

```mermaid
flowchart LR
    subgraph Client["1. Client Token Optimization Plane"]
        FEW["hazemdawahi/fewer (Apache-2.0 · Rust)<br/>-86% Claude Code Tokens · -79% to -95% Cost"]
    end

    subgraph Gateway["2. LLM / MCP / A2A Security Gateway Plane"]
        FEW --> TG["NeuralTrust/TrustGate (Apache-2.0 · Go 1.27)<br/>Inline Guardrails · Semantic Cache · Multi-Provider Failover"]
    end

    subgraph Memory["3. Per-Value Encrypted Memory Plane"]
        TG --> CAP["svetlovtech/capsa (Apache-2.0 · Go)<br/>PostgreSQL + pgvector · AES-256-GCM At Rest · Streamable HTTP MCP"]
    end

    subgraph Eval["4. 126-Config GUI Harness Evaluation Plane"]
        TG --> H2["MassLab-SII/Harness2 (Apache-2.0 · Python)<br/>3x3x7x2 = 126 OSWorld Configs · Eliminates GUI Harness Tax"]
    end
```

### 3.3 End-to-End GUI Harness Calibration, Fewer Token Compression, TrustGate Routing & Capsa Encrypted Memory Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer / GUI Agent
    participant H2 as MassLab-SII/Harness2 (126 Configs)
    participant Fewer as hazemdawahi/fewer (-86% Tokens)
    participant Gate as NeuralTrust/TrustGate (Go Gateway)
    participant Capsa as svetlovtech/capsa (AES-256-GCM MCP)

    Eng->>H2: 1. Benchmark model across 126 OSWorld configs to select 81.64-score action interface
    Eng->>Fewer: 2. Execute coding/automation turns with 86% token reduction
    Fewer->>Gate: 3. Route LLM, MCP & A2A calls through TrustGate guardrails & semantic cache
    Gate->>Capsa: 4. Read/write versioned OKF memories over Streamable HTTP MCP
    Capsa-->>Gate: 5. Seal/unseal concepts & queries in memory with AES-256-GCM on PostgreSQL+pgvector
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `NeuralTrust/TrustGate` (`★ 49`) | `MassLab-SII/Harness2` (`★ 50`) | `hazemdawahi/fewer` (`★ 50`) | `svetlovtech/capsa` (`★ 45`) | Managed Cloud PaaS (Azure APIM + PostgreSQL + Foundry) | Unoptimized Tokens + Commercial Gateway/Vector SaaS (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Go security gateway for LLM, MCP & A2A traffic | 126-configuration OSWorld GUI agent harness evaluator | Rust token optimizer cutting Claude Code tokens by `86%` | Per-value `AES-256-GCM` encrypted memory MCP on `pgvector` | Managed cloud API gateway, DB & eval suite | Full-token spend + commercial proxy + plaintext vector SaaS |
| **Key Differentiator** | **Secures LLM, MCP & A2A traffic in one Go binary** | **Quantifies `81.64 vs 28.90` score swing on same model** | **Public GitHub Actions proof: `-86%` tokens, `-79%–95%` $** | **DB dump leaks zero plaintext concepts, notes, or queries** | Turnkey cloud SLAs & disk-level TDE | High monthly token burn & plaintext vector dump exposure |
| **License** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Eng Team)** | **`$300.00/mo` combined** (`$60.00` Go/PG infra + `2.4h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | `~$2,650.00/mo` (Gateway + DB + uncompacted tokens) | **`$9,800.00/mo`** (`$5,420.00` tokens/SaaS + `43.8h` rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (45-Person AI Platform, Security & GUI Automation Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Unoptimized Claude Code Token Spend + Commercial AI Gateway & Vector DB SaaS + Trial-and-Error GUI Agent Harness Debugging & Custom Encryption Glue Labor)**: **`$5,420.00`** monthly token and SaaS bills + **`43.8h × $100.00/h = $4,380.00`** engineering debugging and security glue labor = **`$9,800.00/mo`**.
>   - **Path C (Self-Hosted `NeuralTrust/TrustGate` + `MassLab-SII/Harness2` + `hazemdawahi/fewer` + `svetlovtech/capsa` 100% `Apache-2.0` Stack)**: **`$60.00`** Go gateway and PostgreSQL/`pgvector` container compute + **`2.4h × $100.00/h = $240.00`** policy and key rotation ops = **`$300.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,500.00/mo`** (**`96.94%`** TCO reduction).

| Evaluation Path | Token Bills, Gateway & Vector SaaS / Infra Cost | GUI Harness Debugging & Security Glue Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Unoptimized Claude Tokens + Commercial Gateway SaaS + Blind GUI Tuning** | `$5,420.00` | `43.8h` (`$4,380.00`) | **`$9,800.00`** | Baseline | 6x higher token burn; `52.7-pt` GUI score loss from wrong action interface |
| **Path B: Ad-Hoc Prompt Truncation + Nginx Proxy + Plaintext pgvector** | `$1,450.00` | `19.2h` (`$1,920.00`) | **`$3,370.00`** | `-$6,430.00` (`-65.61%`) | Lacks MCP/A2A guardrails; database dumps expose plaintext chunks |
| **Path C: `TrustGate` + `Harness2` + `fewer` + `capsa` Stack** | **`$60.00`** | **`2.4h` (`$240.00`)** | **`$300.00`** | **`-$9,500.00` (`-96.94%`)** | **`-86%` tokens + Go MCP/A2A gateway + 126-config GUI eval + AES-256 MCP** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Roll Out `hazemdawahi/fewer` Across Claude Code Workstations**: Verify `-86%` token reduction and answer parity against your repository's regression suite.
- [ ] **Route All LLM, MCP, and A2A Traffic Through `NeuralTrust/TrustGate`**: Enable inline guardrails, semantic caching, and provider failover policies.
- [ ] **Benchmark Desktop/Web CUA Agents with `MassLab-SII/Harness2`**: Evaluate candidate VLM models across the `3 × 3 × 7 × 2` harness grid to eliminate the GUI Harness Tax before production deployment.
- [ ] **Deploy `svetlovtech/capsa` with External KMS Key Injection**: Confirm that all OKF markdown chunks, versions, and queries are `AES-256-GCM` encrypted at rest in PostgreSQL `pgvector` and accessed only via scoped bearer tokens.
