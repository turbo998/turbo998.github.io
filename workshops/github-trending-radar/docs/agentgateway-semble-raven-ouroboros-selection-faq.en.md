# Rust Unified LLM/MCP/A2A Proxy (`agentgateway/agentgateway`), `-99%` Token CPU Code Search (`MinishLab/semble`), Recursive Self-Improving Host Harness (`EverMind-AI/Raven`) & Interview-First Seed Spec Gate (`Q00/ouroboros`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 13 / Cumulative Round `R1077`)
> **Covered Repositories**: [`agentgateway/agentgateway`](https://github.com/agentgateway/agentgateway) (**`★ 6,698`**, `1,174 forks`, `Apache-2.0`, Rust: AI-native Rust proxy uniting **LLM Gateway** [budget/spend controls, failover], **MCP Gateway** [tool federation across stdio/HTTP/SSE/Streamable HTTP, OpenAPI-to-MCP, OAuth], **A2A Gateway** [capability discovery & modality negotiation], and **Kubernetes Inference Gateway** [routing by GPU utilization, KV cache, LoRA adapters, and queue depth] with CEL RBAC, Bedrock/Model Armor/OpenAI guardrails, and OpenTelemetry) · [`MinishLab/semble`](https://github.com/MinishLab/semble) (**`★ 6,535`**, `297 forks`, `MIT`, Python: CPU-only code search engine and MCP server built for coding agents that uses **`~99% fewer tokens` than `grep+read`**, indexing repos in **`~500 ms`** [`~950× faster` than transformer embedders] and answering queries in **`~1 ms`** [`~25× faster`] at **`0.856 NDCG@10`** accuracy with zero GPU or API keys) · [`EverMind-AI/Raven`](https://github.com/EverMind-AI/Raven) (**`★ 6,441`**, `291 forks`, `Apache-2.0`, Python: *"The Harness of Harnesses"* [`arXiv:2609.33439`, HuggingFace `#1` Paper of the Day] built for **Recursive Self-Improvement [RSI]** on `EverOS`, shipping `Raven-Research`, `Raven-Code`, `Raven-Design`, and `Raven-Oncall` with a live **Multi-Agent Trajectory Observability** waterfall timeline) · [`Q00/ouroboros`](https://github.com/Q00/ouroboros) (**`★ 6,416`**, `629 forks`, `MIT`, Python: spec-first coding harness `ouroboros-ai` [`ooo interview`, `ooo auto`, `ouroboros gui`] enforcing *"Ask first, build second, check always"* via checkable **Seed** specifications)
> **Core Enterprise Scenarios**: Enterprise platform and engineering teams scaling multi-agent systems face four major bottlenecks: **(1) traditional HTTP API gateways cannot federate MCP Streamable HTTP tools, negotiate A2A agent capabilities, or route inference traffic based on GPU KV-cache pressure; (2) coding agents relying on raw `grep + file read` loops burn tens of thousands of prompt tokens per lookup; (3) multi-day multi-agent runs lack a unified step-level trajectory waterfall and cannot self-improve their planning logic; and (4) vague one-line prompts cause coding agents to build the wrong architecture before requirements are clarified**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To govern agent-to-LLM, agent-to-tool (MCP), and agent-to-agent (A2A) traffic in a single Rust proxy with CEL RBAC, multi-vendor guardrails, and K8s GPU KV-cache routing** ➔ Select **[`agentgateway/agentgateway`](https://github.com/agentgateway/agentgateway) (`★ 6,698`, `1,174 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Combines LLM spend controls, MCP tool federation (stdio/SSE/Streamable HTTP + OpenAPI conversion), A2A capability discovery, and Kubernetes Inference Gateway routing (aware of GPU utilization, KV cache, and LoRA adapters) in one Rust binary.
2. **To cut coding-agent search tokens by `~99%` vs. `grep+read` with `~500 ms` indexing and `~1 ms` queries on pure CPU (`0.856 NDCG@10`)** ➔ Select **[`MinishLab/semble`](https://github.com/MinishLab/semble) (`★ 6,535`, `297 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Runs entirely on CPU with zero API keys (`uv tool install semble && semble install`), auto-detecting Claude Code, Cursor, Codex, and OpenCode to register as an MCP server, `AGENTS.md` instruction block, `semble-search` sub-agent, or one-line pointer skill.
3. **To orchestrate long-horizon multi-agent projects across Research, Code, Design, and Oncall with a live waterfall trajectory timeline and Recursive Self-Improvement (RSI)** ➔ Select **[`EverMind-AI/Raven`](https://github.com/EverMind-AI/Raven) (`★ 6,441`, `291 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Acting as a Host Agent over `EverOS` cross-session memory, `Raven` generates execution DAGs, visualizes every agent turn on a single waterfall timeline, and iteratively evaluates and adopts improvements to its own harness.
4. **To enforce spec-first coding ("Ask first, build second, check always") by interviewing users into a verifiable Seed specification before agents write code** ➔ Select **[`Q00/ouroboros`](https://github.com/Q00/ouroboros) (`★ 6,416`, `629 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Uses `ooo interview` or `ouroboros gui` to ask clarifying questions until requirements are unambiguous, writes a checkable **Seed** specification with acceptance criteria, delegates to your coding agent, and verifies the output against the Seed.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Azure API Management AI Gateway + Azure AI Search, Path B), and Commercial Gateway SaaS + Raw `grep+read` (Path A)?

- **Four-Layer Open-Source Spec Gate, RSI Host Harness, `-99%` Token CPU Search & Rust LLM/MCP/A2A Gateway Stack (Path C)**:
  1. **Interview-First Seed Specification Layer ➔ `Q00/ouroboros`**: Turns ambiguous user requests into checkable Seed specs before execution starts.
  2. **RSI Multi-Agent Orchestration & Trajectory Waterfall Layer ➔ `EverMind-AI/Raven`**: Coordinates `Raven-Research`, `Raven-Code`, `Raven-Design`, and `Raven-Oncall` with full step-level waterfall observability.
  3. **Sub-Millisecond CPU Code Search Layer ➔ `MinishLab/semble`**: Supplies exact code chunks to coding agents in `~1 ms` using `~99%` fewer tokens than `grep+read`.
  4. **Unified Rust LLM/MCP/A2A Proxy & KV Routing Layer ➔ `agentgateway/agentgateway`**: Enforces CEL RBAC, OAuth, content guardrails, and K8s GPU KV-cache-aware routing across all outbound agent traffic.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure API Management (APIM) AI Gateway + Azure AI Search** when your enterprise already standardizes all north-south API governance and token quotas on managed Azure APIM (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you require **native MCP/A2A protocol federation, K8s GPU KV-cache routing, `~99%` code-search token reduction on CPU, and spec-first multi-agent orchestration**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Spec Clarification (`Q00/ouroboros`)**:
   - Run `ooo interview` or `ouroboros gui` to resolve requirement gaps and lock a verifiable Seed specification.
2. **Stage 2 — Multi-Agent DAG Execution & CPU Code Retrieval (`EverMind-AI/Raven` + `MinishLab/semble`)**:
   - Feed the Seed spec to `Raven`, whose coding agents invoke `semble` (`--type subagent` or `mcp`) to retrieve exact code snippets in `~1 ms` on CPU (`-99%` tokens).
3. **Stage 3 — Governed Protocol Proxy & Verification (`agentgateway` + `ouroboros`)**:
   - Route all LLM, MCP, and A2A calls through `agentgateway` with CEL RBAC and OpenTelemetry tracing, then run `ouroboros` post-build checks against the Seed acceptance criteria.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Run `uv cache clean semble` After Upgrading `MinishLab/semble` for MCP Clients**: As documented in `semble`'s upgrade notes, MCP clients cache the `uv` tool environment; always run `uv tool upgrade semble && uv cache clean semble` and restart the MCP client after version upgrades.
  2. **Run Codex CLI Inside WSL2 on Windows When Using `Q00/ouroboros`**: Per `ouroboros`'s platform support guide, native Windows support is experimental and Codex CLI requires WSL2.
  3. **Use `--type subagent` or `--type skill` in `semble install` to Keep Root `AGENTS.md` Lean**: In unattended CI/sandbox setups (`semble install --agent claude --type mcp subagent --yes`), prefer `subagent` or `skill` mode so full CLI documentation does not bloat every turn's root instruction prompt.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 13 (R1077) Agentgateway + Semble + EverMind Raven + Ouroboros Architecture](../../../assets/github-ai-radar-2026-12-07-r13-r1077-agentgateway-semble-raven-ouroboros.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise LLM/MCP/A2A Gateway, CPU Code Search, RSI Host Harness & Spec Gate Selection"] --> B{"What is your primary architectural bottleneck?"}
    B -- "Managed cloud API gateway & search standardized on Azure APIM" --> C["Select Cloud Managed PaaS<br/>(Azure API Management AI Gateway + Azure AI Search)"]
    B -- "Single Rust proxy for LLM spend, MCP federation, A2A & K8s GPU KV-cache routing" --> D["Select agentgateway/agentgateway<br/>(Apache-2.0 · ★6,698 · Rust LLM/MCP/A2A Proxy + CEL RBAC + OTel)"]
    B -- "Coding agents waste tokens on grep+read; need ~1ms CPU search (-99% tokens)" --> E["Select MinishLab/semble<br/>(MIT · ★6,535 · ~500ms Index [950x] · ~1ms Query [25x] · 0.856 NDCG@10)"]
    B -- "Multi-day multi-agent runs need waterfall trajectory observability & RSI" --> F["Select EverMind-AI/Raven<br/>(Apache-2.0 · ★6,441 · arXiv:2609.33439 · Trajectory Waterfall + EverOS)"]
    B -- "Vague prompts cause rework; need interview-first Seed specs & verification" --> G["Select Q00/ouroboros<br/>(MIT · ★6,416 · ooo interview/auto + Checkable Seed Spec + GUI)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph SpecGate["1. Interview-First Seed Spec Gate"]
        OURO["Q00/ouroboros (MIT · ★6.4k)<br/>ooo interview ➔ Seed Spec · Acceptance Verification"]
    end

    subgraph HostRSI["2. RSI Host Harness &amp; Trajectory Waterfall"]
        OURO --> RAV["EverMind-AI/Raven (Apache-2.0 · ★6.4k)<br/>Research/Code/Design/Oncall · Live Waterfall Timeline"]
    end

    subgraph CodeSearch["3. -99% Token CPU Code Search"]
        RAV --> SEM["MinishLab/semble (MIT · ★6.5k)<br/>~500ms Index · ~1ms Query · 0.856 NDCG@10 on CPU"]
    end

    subgraph Gateway["4. Rust LLM/MCP/A2A Proxy Layer"]
        RAV --> AGW["agentgateway (Apache-2.0 · ★6.6k)<br/>LLM+MCP+A2A Proxy · CEL RBAC · K8s KV-Cache Routing"]
        SEM --> AGW
    end
```

### 3.3 End-to-End Seed Spec Interview, `-99%` Token Code Retrieval, Governed Proxy Routing & Verification Sequence

```mermaid
sequenceDiagram
    participant Dev as Solution Architect / Developer
    participant Ouro as Q00/ouroboros (Seed Spec Gate)
    participant Rav as EverMind-AI/Raven (Host RSI Agent)
    participant Sem as MinishLab/semble (CPU Code Search)
    participant Agw as agentgateway (Rust LLM/MCP/A2A Proxy)

    Dev->>Ouro: 1. Run ooo interview to clarify ambiguities & generate checkable Seed spec
    Ouro->>Rav: 2. Hand Seed spec to Raven Host Agent to orchestrate Research/Code/Design DAG
    Rav->>Sem: 3. Query semble-search on CPU (~1ms query, ~99% fewer tokens than grep+read)
    Rav->>Agw: 4. Route LLM, MCP tool & A2A calls through agentgateway (CEL RBAC + Guardrails)
    Agw-->>Rav: 5. Balance across K8s GPU KV-cache nodes & stream live trajectory waterfall
    Rav-->>Ouro: 6. Verify final output against Seed acceptance criteria before completion
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `agentgateway/agentgateway` (`★ 6,698`) | `MinishLab/semble` (`★ 6,535`) | `EverMind-AI/Raven` (`★ 6,441`) | `Q00/ouroboros` (`★ 6,416`) | Cloud Managed PaaS (`Azure APIM + AI Search`) | Commercial Gateway SaaS + Raw `grep+read` (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Rust proxy for LLM, MCP federation, A2A & K8s inference routing | CPU-only code search engine & MCP cutting `grep+read` tokens by `~99%` | Recursive self-improving (RSI) Host Agent with waterfall observability | Interview-first specification (`Seed`) & verification harness | Managed cloud API/AI gateway & hybrid search service | Metered gateway SaaS + raw `grep+read` + unspec'd vibe coding |
| **Key Quantified Metric** | **`★ 6,698`; LLM+MCP+A2A + CEL RBAC + K8s KV routing** | **`★ 6,535`; `-99%` tokens, `~500ms` index (`950×`), `~1ms` query (`25×`), `0.856` NDCG** | **`★ 6,441`; HF `#1` paper `arXiv:2609.33439` + live waterfall** | **`★ 6,416`; `ooo interview/auto` + checkable Seed specs + GUI** | 99.95% SLA, Entra ID RBAC, global managed edge | `100×` excess search tokens, opaque agent loops, spec drift |
| **Best-Fit Scenario** | Securing & routing enterprise LLM, MCP & A2A traffic on K8s | Fast, zero-GPU/zero-key code search across local & remote repos | Long-horizon multi-agent delivery across research, code, design & ops | Preventing ambiguous-prompt rework across existing coding agents | Enterprises standardized on Azure API Management | Ad-hoc prototypes without token or spec governance |
| **License** | `Apache-2.0` | `MIT` | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Eng Team)** | **`$300.00/mo` combined stack** (`$60.00` proxy/nodes + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` SaaS/tokens + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`agentgateway/agentgateway` `★ 6,698`, `MinishLab/semble` `★ 6,535`, `EverMind-AI/Raven` `★ 6,441`, and `Q00/ouroboros` `★ 6,416`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `MinishLab/semble`'s `~99%` token reduction vs. `grep+read`, `~500 ms` indexing (`~950×` faster), `~1 ms` query latency (`~25×` faster), and `0.856 NDCG@10` on CPU, and `EverMind-AI/Raven`'s (`arXiv:2609.33439`) 4-day 42-round autonomous project delivery are cited from upstream documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise AI gateway and coding platform team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Gateway SaaS & `grep+read` Token Spend | Monthly Ambiguous-Spec Rework, Trace Debugging & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Proprietary Gateway SaaS + `grep+read` + Unspecified Rework** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure APIM AI Gateway + AI Search`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`agentgateway` + `semble` + `Raven` + `ouroboros`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`agentgateway` CEL RBAC & Multi-Layered Guardrails]** Configure CEL authorization policies, OAuth/JWT validation, and content guardrails on `agentgateway` before exposing internal MCP and A2A endpoints.
- [ ] **[`Semble` Sub-Agent/Skill Mode & `uv cache clean`]** Install `MinishLab/semble` using `--type subagent` or `--type skill` to keep root `AGENTS.md` files concise, and run `uv cache clean semble` after package upgrades.
- [ ] **[`Ouroboros` Seed Spec Gate & Windows WSL2 Setup]** Require `ooo interview` Seed specifications before starting multi-file implementations, and run Codex CLI inside WSL2 on Windows machines.
- [ ] **[`Raven` Waterfall Trajectory Audit & RSI Review]** Monitor multi-agent runs through `EverMind-AI/Raven`'s Trajectory Observability waterfall and gate RSI harness self-modifications behind human review.
