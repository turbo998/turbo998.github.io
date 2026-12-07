# Chromium-Free Rust Headless Browser (`h4ckf0r0day/obscura`), `95% Recall@15` Self-Hosted Context & Profile Engine (`supermemoryai/supermemory`), LangChain Batteries-Included Agent Harness (`langchain-ai/deepagents`) & 54-Tool Zero-DB Coding Agent Memory (`rohitg00/agentmemory`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 4 / Cumulative Round `R1068`)
> **Covered Repositories**: [`h4ckf0r0day/obscura`](https://github.com/h4ckf0r0day/obscura) (**`★ 39,199`**, `3,160 forks`, `Apache-2.0`, Rust: lightweight, stealthy headless browser engine written in Rust for AI agents and web scraping that performs native rendering, screenshots, live screencasts, and PDF export **without spawning a Chromium browser process**, executing JavaScript via V8 and exposing a Chrome DevTools Protocol `CDP` endpoint compatible with Puppeteer and Playwright; inspired Cloudflare Kitesurf's first prototype) · [`supermemoryai/supermemory`](https://github.com/supermemoryai/supermemory) (**`★ 32,126`**, `2,811 forks`, `MIT`, TypeScript: unified memory and context engine reporting **`#1` on `LongMemEval`, `LoCoMo`, and `ConvoMem`** with **`95% Recall@15`**, **`99.4%` context reduction**, and **`~50ms` auto-maintained user profiles**, featuring temporal fact updates, contradiction handling, automatic forgetting, real-time webhook connectors [Google Drive, Gmail, Notion, OneDrive, GitHub], multi-modal extractors, and single-binary zero-config local execution) · [`langchain-ai/deepagents`](https://github.com/langchain-ai/deepagents) (**`★ 31,847`**, `4,512 forks`, `MIT`, Python/TypeScript: LangChain's opinionated, batteries-included agent harness `create_deep_agent` and terminal `Deep Agents Code` built on LangGraph, bundling sub-agents with isolated context windows, pluggable local/sandboxed/remote filesystems, automatic thread summarization & disk tool-output offloading, shell execution, and human-in-the-loop `HITL` approval gates) · [`rohitg00/agentmemory`](https://github.com/rohitg00/agentmemory) (**`★ 30,809`**, `2,752 forks`, `Apache-2.0`, TypeScript: persistent cross-agent coding memory `@agentmemory/agentmemory` extending Karpathy's LLM Wiki pattern with confidence scoring, lifecycle, knowledge graphs, and hybrid search across **54 MCP tools**, **12 auto capture hooks**, **0 external DB dependencies**, and **5,700+ passing tests**, complete with secret scrubbing and keyless offline recall across 11+ coding CLIs)
> **Core Enterprise Scenarios**: Enterprise engineering and automation teams scaling web-enabled and multi-session agents face four systemic bottlenecks: **(1) spawning dozens of full Headless Chromium processes for concurrent web agents exhausts server RAM and triggers container OOM kills; (2) naive context pipelines stuff entire conversation histories and RAG chunks into prompts instead of maintaining a compact, contradiction-aware user/project profile; (3) wiring sub-agent context isolation, large tool-output disk offloading, and human approval gates from scratch on raw LangGraph requires weeks of boilerplate code; and (4) coding context and root-cause fixes are lost whenever developers switch between Claude Code, Copilot CLI, Cursor, and Codex**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run high-concurrency headless browser automation, screenshots, and PDF exports via standard Playwright/Puppeteer CDP without the memory overhead of a Chromium browser process** ➔ Select **[`h4ckf0r0day/obscura`](https://github.com/h4ckf0r0day/obscura) (`★ 39,199`, `3,160 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Replaces heavyweight Chromium processes with a native Rust rendering engine + V8 JavaScript runtime that speaks the Chrome DevTools Protocol (`CDP`), allowing existing Puppeteer and Playwright scripts to connect with a fraction of the RAM footprint.
2. **To unify enterprise document connectors (OneDrive/GDrive/Notion/GitHub), temporal fact extraction, automatic forgetting, and `~50ms` user profiles with a `99.4%` context reduction** ➔ Select **[`supermemoryai/supermemory`](https://github.com/supermemoryai/supermemory) (`★ 32,126`, `2,811 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Combines RAG and conversational memory into a single ontology that resolves temporal contradictions, forgets expired facts, and serves `95% Recall@15` context in a single API call or a zero-config local binary (`curl -fsSL https://supermemory.ai/install | bash`).
3. **To adopt an opinionated, batteries-included LangGraph harness with built-in sub-agent isolation, disk tool-output offloading, pluggable filesystems, and HITL approvals** ➔ Select **[`langchain-ai/deepagents`](https://github.com/langchain-ai/deepagents) (`★ 31,847`, `4,512 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Sits above LangGraph and LangChain's minimal `create_agent` to provide `create_deep_agent` (Python & TypeScript `deepagents.js`), automatically offloading oversized tool outputs to disk, summarizing long threads, and delegating subtasks to isolated sub-agents.
4. **To share persistent, secret-scrubbed architectural decisions and session handoffs across Claude Code, Copilot CLI, Cursor, Codex, and 11+ coding agents with zero external database dependencies** ➔ Select **[`rohitg00/agentmemory`](https://github.com/rohitg00/agentmemory) (`★ 30,809`, `2,752 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Installs via `npx -y @agentmemory/agentmemory@latest` with **54 MCP tools**, **12 automatic session hooks**, **0 external databases**, and **5,700+ passing tests**, supporting keyless keyword recall, optional semantic embeddings, and a live knowledge-graph viewer.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Azure AI Foundry + ACA Dynamic Sessions, Path B), and commercial Cloud Browser Grids + Memory SaaS (Path A)?

- **Four-Layer Open-Source Agent Harness, Dual-Plane Memory & Rust Headless Browser Stack (Path C)**:
  1. **Long-Horizon Orchestration & Context Offloading Harness Layer ➔ `langchain-ai/deepagents`**: Orchestrates multi-step planning, sub-agent delegation, disk offloading of large tool outputs, and human-in-the-loop approvals.
  2. **Enterprise Connector & `50ms` Profile Memory Layer ➔ `supermemoryai/supermemory`**: Syncs enterprise documents and maintains contradiction-resolved user/project context at `99.4%` context compression.
  3. **Cross-CLI Coding Session Handoff & Knowledge Graph Layer ➔ `rohitg00/agentmemory`**: Captures and scrubs coding session decisions via 12 automatic hooks and exposes 54 MCP tools for cross-agent continuation.
  4. **Chromium-Free Rust CDP Browser Layer ➔ `h4ckf0r0day/obscura`**: Executes high-concurrency web rendering, scraping, and PDF/screenshot capture over CDP without Chromium process bloat.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry + ACA Dynamic Sessions** when your team prioritizes zero self-hosted container operations and native Azure cloud governance (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **high-density Chromium-free browser automation, 99.4% memory context compression, turnkey LangGraph deep-agent primitives, and zero-DB cross-CLI coding memory**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Deep Agent Harness Initialization (`langchain-ai/deepagents`)**:
   - Initialize `create_deep_agent` with a pluggable sandboxed filesystem backend and human-in-the-loop tool approval gates.
2. **Stage 2 — Chromium-Free Web Execution (`h4ckf0r0day/obscura`)**:
   - Point Playwright/Puppeteer tools inside `deepagents` sub-agents to `Obscura`'s CDP endpoint; `deepagents` automatically offloads large scraped payloads to disk while keeping the main prompt clean.
3. **Stage 3 — Dual-Plane Memory Persistence (`supermemoryai/supermemory` + `rohitg00/agentmemory`)**:
   - Store enterprise document and user profile state in self-hosted `Supermemory` (`~50ms` recall), while recording code-level decisions and cross-CLI handoffs in `AgentMemory` (54 MCP tools with automatic secret scrubbing).

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Route Heavy WebGL Pages Around `h4ckf0r0day/obscura`**: As documented in `Obscura`'s README, its WebGL preview and certain browser-specific features have documented limits compared to full desktop Chromium; use `Obscura` for the `90%+` majority of DOM/V8 web automation and configure a fallback pool of standard Chromium instances for heavy 3D/WebGL targets.
  2. **Keep `AGENTMEMORY_AUTO_COMPRESS` Opt-In for Air-Gapped Environments**: `rohitg00/agentmemory` runs in keyless mode by default with zero external API calls; only enable `AGENTMEMORY_AUTO_COMPRESS=true` when pointed to an approved internal LLM endpoint.
  3. **Select the Right Layer in the LangChain Stack**: Use raw `LangGraph` when you need custom cyclic state machines; use `langchain-ai/deepagents` when you want pre-built sub-agent spawning, disk output offloading, and on-demand skill loading out of the box.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 4 (R1068) Obscura + Supermemory + DeepAgents + AgentMemory Architecture](../../../assets/github-ai-radar-2026-12-07-r4-r1068-obscura-supermemory-deepagents-agentmemory.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Headless Browser, Agent Harness & Persistent Memory Selection"] --> B{"What is your primary architectural bottleneck?"}
    B -- "Managed cloud containers & vector search with zero host ops" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + ACA Dynamic Sessions)"]
    B -- "Concurrent Headless Chromium instances exhaust RAM & trigger OOMs" --> D["Select h4ckf0r0day/obscura<br/>(Apache-2.0 · ★39,199 · Chromium-Free Rust Rendering + V8 + CDP Endpoint)"]
    B -- "Unified RAG + temporal fact updates + ~50ms user profiles at 99.4% compression" --> E["Select supermemoryai/supermemory<br/>(MIT · ★32,126 · 95% Recall@15 + Single-Binary Self-Hosted Engine)"]
    B -- "Avoid writing custom sub-agent isolation, disk offloading & HITL on LangGraph" --> F["Select langchain-ai/deepagents<br/>(MIT · ★31,847 · Batteries-Included create_deep_agent + deepagents.js)"]
    B -- "Share secret-scrubbed coding decisions across 11+ CLIs with 0 external DBs" --> G["Select rohitg00/agentmemory<br/>(Apache-2.0 · ★30,809 · 54 MCP Tools + 12 Auto Hooks + 5,700+ Tests)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Harness["1. Batteries-Included Agent Harness"]
        DA["langchain-ai/deepagents (MIT · ★31.8k)<br/>create_deep_agent · Sub-Agents · Disk Output Offload · HITL"]
    end

    subgraph ContextMem["2. Enterprise Context & Profile Engine"]
        DA --> SM["supermemoryai/supermemory (MIT · ★32.1k)<br/>95% Recall@15 · 99.4% Compression · ~50ms Profiles"]
    end

    subgraph CodingMem["3. Cross-CLI Coding Memory Layer"]
        DA --> AM["rohitg00/agentmemory (Apache-2.0 · ★30.8k)<br/>54 MCP Tools + 12 Auto Hooks · Secret Scrubbing · 0 External DBs"]
    end

    subgraph Browser["4. Chromium-Free Rust CDP Browser"]
        SM --> OBS["h4ckf0r0day/obscura (Apache-2.0 · ★39.1k)<br/>Native Rust Rendering + V8 · Playwright/Puppeteer CDP"]
        AM --> OBS
    end
```

### 3.3 End-to-End Long-Horizon Planning, Chromium-Free Web Scraping & Cross-CLI Handoff Sequence

```mermaid
sequenceDiagram
    participant Dev as Solution Architect / Developer
    participant Deep as langchain-ai/deepagents (Agent Harness)
    participant SMem as supermemoryai/supermemory (Context Engine)
    participant Obs as h4ckf0r0day/obscura (Rust CDP Browser)
    participant AMem as rohitg00/agentmemory (54-Tool MCP)

    Dev->>Deep: 1. Submit long-horizon competitive research & codebase adaptation task
    Deep->>SMem: 2. Fetch ~50ms project profile & synced OneDrive/GitHub docs (99.4% context reduction)
    Deep->>Obs: 3. Spawn isolated sub-agents driving Obscura over CDP without Chromium process bloat
    Obs-->>Deep: 4. Return rendered DOM/PDFs; DeepAgents offloads large payloads to disk
    Deep->>AMem: 5. Trigger 12 auto hooks to scrub secrets & persist decisions in 0-DB local store
    AMem-->>Dev: 6. Pass HITL approval gate & enable instant handoff across Claude/Copilot/Codex
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `h4ckf0r0day/obscura` (`★ 39,199`) | `supermemoryai/supermemory` (`★ 32,126`) | `langchain-ai/deepagents` (`★ 31,847`) | `rohitg00/agentmemory` (`★ 30,809`) | Cloud Managed PaaS (`Azure AI Foundry + ACA`) | Commercial Cloud Browser Grid + Memory SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Chromium-free Rust headless browser with V8 & CDP endpoint | Unified memory, RAG, connector & `~50ms` user profile engine | Opinionated LangGraph harness with sub-agents, FS & disk offload | Zero-DB, 54-tool MCP persistent memory across 11+ coding CLIs | Managed cloud agent orchestration, sessions & vector search | Per-minute cloud Chromium grid + per-call proprietary memory SaaS |
| **Key Quantified Metric** | **`★ 39,199`; native rendering + V8 + CDP without Chromium** | **`★ 32,126`; `95% Recall@15`, `99.4%` compression, `~50ms` profiles** | **`★ 31,847` (`4,512 forks`); sub-agent isolation + disk offload** | **`★ 30,809`; `54` MCP tools + `12` hooks + `0` DBs + `5,700+` tests** | 99.9% SLA, Entra ID RBAC, elastic container scaling | High Chromium RAM usage, lost CLI context, steep usage bills |
| **Best-Fit Scenario** | High-concurrency web scraping & lightweight CDP agent automation | Personalized enterprise assistants & multi-source knowledge sync | Long-horizon research, coding & multi-step workflows with HITL | Sharing decisions, fixes & handoffs across heterogeneous coding CLIs | Enterprises standardized on Azure managed cloud infrastructure | Teams paying retail SaaS rates for cloud browsers and vector APIs |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$290.00/mo` combined stack** (`$58.00` infra/storage + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/VM + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`h4ckf0r0day/obscura` `★ 39,199`, `supermemoryai/supermemory` `★ 32,126`, `langchain-ai/deepagents` `★ 31,847`, and `rohitg00/agentmemory` `★ 30,809`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `supermemoryai/supermemory`'s `95% Recall@15`, `99.4%` context reduction, and `~50ms` user profile latency across `LongMemEval`, `LoCoMo`, and `ConvoMem`, and `rohitg00/agentmemory`'s `54` MCP tools, `12` auto hooks, `0` external DBs, and `5,700+` passing tests are cited from upstream documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise AI agent and automation engineering team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Cloud Chromium Grid & Memory SaaS Spend | Monthly OOM Debugging, Context Overflow & Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Cloud Chromium Grid + Memory SaaS + Custom Glue** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + ACA`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`obscura` + `supermemory` + `deepagents` + `agentmemory`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`Obscura` + Chromium Fallback Routing]** Route standard DOM/V8 web scraping and automation to `h4ckf0r0day/obscura` over CDP for low-RAM concurrency, while maintaining a fallback Chromium pool for pages requiring full desktop WebGL pipelines.
- [ ] **[`Supermemory` Local Binary & Temporal Policy]** Deploy `supermemoryai/supermemory` in single-binary self-hosted mode and verify temporal contradiction resolution and automatic forgetting rules on internal datasets.
- [ ] **[`DeepAgents` Disk Offloading & HITL Gates]** Configure `langchain-ai/deepagents` (`create_deep_agent`) to offload oversized tool outputs to disk and enforce human-in-the-loop approval before state-mutating shell or filesystem calls.
- [ ] **[`AgentMemory` Secret Scrubbing & Keyless Recall]** Enable `@agentmemory/agentmemory` across developer CLIs (`Claude Code`, `Copilot CLI`, `Cursor`, `Codex`) in keyless mode and verify that secret scrubbing strips credentials before local persistence.
