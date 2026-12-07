# Enterprise Google Terminal Agent (`google-gemini/gemini-cli`), Private Anthropic-Compatible RAG & Tool API Layer (`zylon-ai/private-gpt`), ByteDance Volcengine `viking://` Context Filesystem DB (`volcengine/OpenViking`) & Microsoft Accessibility-Tree Browser MCP (`microsoft/playwright-mcp`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 3 / Cumulative Round `R1067`)
> **Covered Repositories**: [`google-gemini/gemini-cli`](https://github.com/google-gemini/gemini-cli) (**`★ 109,740`**, `15,105 forks`, `Apache-2.0`, TypeScript: Google's 109.7k-star open-source terminal agent `@google/gemini-cli` dedicated to enterprise **Gemini Code Assist Standard / Enterprise** and **Code Assist for GitHub** workflows on Google Cloud, with official architectural guidance distinguishing it from **Antigravity CLI (`agy`)** for Gemini 4 Argon+ interactive multi-agent coding and **Gemini API CLI (`gemini-api`)** for stateless CI/script commands) · [`zylon-ai/private-gpt`](https://github.com/zylon-ai/private-gpt) (**`★ 57,663`**, `7,633 forks`, `Apache-2.0`, Python: open-source production API layer following the **Anthropic/Claude Messages API** specification and `:8080/ui` workbench over any OpenAI-compatible local inference server [`Ollama`, `llama.cpp`, `vLLM`, `magnitude`] via `OPENAI_API_BASE`, delivering citation-backed Agentic RAG, built-in tools [`web search`, `web fetch`, `code execution`], MCP connectors, and structured SQL/CSV database access) · [`volcengine/OpenViking`](https://github.com/volcengine/OpenViking) (**`★ 43,315`**, `3,639 forks`, `AGPL-3.0`, Python: ByteDance Volcengine's open-source Context Database for AI Agents that unifies knowledge [`Resources`], user preferences/experiences [`Memories`], and procedural [`Skills`] under a virtual `viking://` filesystem with auto-generated directory summaries [`ls / tree / read / write / grep`] and a visual **OpenViking Studio**) · [`microsoft/playwright-mcp`](https://github.com/microsoft/playwright-mcp) (**`★ 40,663`**, `3,552 forks`, `Apache-2.0`, TypeScript: Microsoft's official Playwright Model Context Protocol server operating on structured **accessibility tree** snapshots rather than pixel screenshots, with explicit architectural guidance on when to select stateful **`playwright-mcp`** vs token-lean **`microsoft/playwright-cli` + SKILLS**)
> **Core Enterprise Scenarios**: Enterprise architecture teams building private AI assistants, knowledge bases, and browser automation pipelines face four critical selection decisions: **(1) navigating Google's three distinct CLI tools (`gemini-cli` vs `agy` vs `gemini-api`) without misconfiguring enterprise licenses or running invalid Gemini 4+ benchmarks; (2) avoiding months of boilerplate engineering when turning raw local LLM servers (`Ollama`/`vLLM`) into full-featured applications with cited RAG, SQL access, and MCP support; (3) replacing opaque black-box vector memory stores with a white-box context hierarchy that humans and agents can browse and edit; and (4) choosing between stateful MCP accessibility-tree introspection (`playwright-mcp`), token-lean CLI skills (`playwright-cli`), and costly vision-based CUA**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **For organizations standardized on Google Cloud Gemini Code Assist Standard / Enterprise licenses requiring a governed terminal agent** ➔ Select **[`google-gemini/gemini-cli`](https://github.com/google-gemini/gemini-cli) (`★ 109,740`, `15,105 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism & Selection Boundary**: As documented in the official repository, Google splits its terminal tooling into three purpose-built CLIs: use **`gemini-cli`** (`@google/gemini-cli`) for enterprise **Gemini Code Assist Standard / Enterprise** on Google Cloud; use **`Antigravity CLI (agy)`** for interactive multi-agent coding and benchmarking on **Gemini 4 Argon+** or Google AI Pro/Ultra plans; and use **`Gemini API CLI (gemini-api)`** for stateless commands in CI/CD scripts.
2. **To turn any local OpenAI-compatible inference engine (`Ollama`, `vLLM`, `llama.cpp`, `magnitude`) into an Anthropic Messages API-compatible backend with cited Agentic RAG, SQL/CSV tools, and MCP connectors** ➔ Select **[`zylon-ai/private-gpt`](https://github.com/zylon-ai/private-gpt) (`★ 57,663`, `7,633 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Instead of building document ingestion, citation tracking, tool execution, and MCP routing from scratch on top of raw `/v1/chat/completions`, `PrivateGPT` connects to your local LLM server via `OPENAI_API_BASE` and `OPENAI_EMBEDDING_API_BASE` and exposes a complete Claude-API-modeled application layer plus a built-in `:8080/ui` testing workbench.
3. **To replace black-box vector embedding stores with a white-box virtual filesystem (`viking://`) that unifies agent Knowledge, Memory, and Skills with auto-generated directory summaries** ➔ Select **[`volcengine/OpenViking`](https://github.com/volcengine/OpenViking) (`★ 43,315`, `3,639 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Organizes everything an agent knows into a navigable `viking://` directory tree where every folder carries an auto-generated summary. Agents scan folder summaries first (`ls`, `tree`) before reading specific files (`read`, `grep`), while human operators inspect and edit agent memories directly in **OpenViking Studio**.
4. **To drive deterministic browser automation and self-healing web loops over structured accessibility trees without paying for vision models** ➔ Select **[`microsoft/playwright-mcp`](https://github.com/microsoft/playwright-mcp) (`★ 40,663`, `3,552 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Uses Playwright's structured accessibility snapshots instead of pixel screenshots. Follow Microsoft's official selection rule: choose **`playwright-mcp`** for stateful exploratory automation and self-healing E2E tests where continuous page introspection is paramount, and choose **`playwright-cli + SKILLS`** for codebase-heavy coding agents that need maximum context-window efficiency.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Azure AI Foundry + Azure AI Search + ACA, Path B), and commercial Knowledge SaaS + Vision Browser Clouds (Path A)?

- **Four-Layer Open-Source Enterprise Private AI, White-Box Context DB & A11y Browser Stack (Path C)**:
  1. **Enterprise Terminal Agent & MCP Host Layer ➔ `google-gemini/gemini-cli`**: Provides governed terminal orchestration under Google Cloud Code Assist IAM (or pairs with `agy` for Gemini 4 Argon+ workloads).
  2. **White-Box Virtual Filesystem Context Layer ➔ `volcengine/OpenViking`**: Unifies enterprise documents (`Resources`), cross-session user/project context (`Memories`), and SOPs (`Skills`) under `viking://` with progressive summary disclosure.
  3. **Private Claude-API & Cited Agentic RAG Application Layer ➔ `zylon-ai/private-gpt`**: Connects to on-prem `vLLM` / `Ollama` servers via `OPENAI_API_BASE` to serve cited RAG, structured SQL/CSV queries, and code execution.
  4. **Accessibility-Tree Deterministic Browser Layer ➔ `microsoft/playwright-mcp`**: Executes stateful browser workflows and self-healing tests over structured accessibility trees without vision model overhead.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry + Azure AI Search + Azure Container Apps** when your organization requires zero-ops managed vector/hybrid search with native Microsoft Entra ID document-level ACLs (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you require **100% on-prem data residency, human-inspectable `viking://` agent memory trees, a turnkey Claude-API-compatible RAG/SQL application layer over local models, and vision-free Playwright accessibility automation**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise environment?

1. **Stage 1 — Private Application API Provisioning (`zylon-ai/private-gpt`)**:
   - Install `private-gpt[core]` via `uv` with pinned dependencies, point `OPENAI_API_BASE` and `OPENAI_EMBEDDING_API_BASE` to internal `vLLM` or `Ollama` endpoints (`qwen3.5:35b` + `mxbai-embed-large`), and expose the Anthropic-compatible API on `:8080`.
2. **Stage 2 — Progressive Context Hierarchy Setup (`volcengine/OpenViking`)**:
   - Mount `OpenViking` and **OpenViking Studio** so agents browse auto-summarized `viking://` directories via `ls`, `tree`, `read`, and `grep` rather than stuffing raw vector chunks into every prompt.
3. **Stage 3 — Terminal Orchestration & Stateful A11y Browser Verification (`google-gemini/gemini-cli` + `microsoft/playwright-mcp`)**:
   - Configure `gemini-cli` to query `OpenViking` and `PrivateGPT` for cited domain rules and database state, then invoke `playwright-mcp` to execute and verify web workflows over structured accessibility snapshots.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Never Use `google-gemini/gemini-cli` to Benchmark Gemini 4+ Models**: As explicitly warned in `google-gemini/gemini-cli`'s README, its harness is designed for enterprise Code Assist workflows and is **not tuned for Gemini 4+ models (such as Gemini 4 Argon)**, producing unrepresentative benchmark scores. Always route Gemini 4+ interactive coding and evaluations to **`Antigravity CLI (agy)`**.
  2. **Isolate `volcengine/OpenViking` (`AGPL-3.0`) as an Internal Microservice**: Because `OpenViking` is licensed under **`AGPL-3.0`**, deploy it as an unmodified internal context database service over HTTP/MCP rather than embedding modified source code into externally hosted commercial SaaS products.
  3. **Match `playwright-mcp` vs `playwright-cli` to Context Window Budgets**: Use `microsoft/playwright-mcp` for dedicated web automation and self-healing test loops that benefit from persistent accessibility-tree introspection; switch to `microsoft/playwright-cli` + SKILLS inside codebase-heavy coding agents to conserve prompt tokens.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 3 (R1067) Gemini CLI + PrivateGPT + OpenViking + Playwright MCP Architecture](../../../assets/github-ai-radar-2026-12-07-r3-r1067-geminicli-privategpt-openviking-playwrightmcp.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Terminal Agent, Private RAG API, White-Box Context DB & Browser MCP Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Managed cloud vector search & agent hosting with zero storage ops" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + Azure AI Search + ACA)"]
    B -- "Enterprise Google Cloud Code Assist terminal agent (vs agy for Gemini 4+)" --> D["Select google-gemini/gemini-cli<br/>(Apache-2.0 · ★109,740 · Enterprise Code Assist CLI; use agy for Gemini 4+)"]
    B -- "Turn local Ollama/vLLM into an Anthropic-API-compatible RAG, SQL & MCP backend" --> E["Select zylon-ai/private-gpt<br/>(Apache-2.0 · ★57,663 · Claude Messages API + Cited RAG + SQL/CSV + /ui)"]
    B -- "Replace black-box vector memory with a navigable, human-editable context tree" --> F["Select volcengine/OpenViking<br/>(AGPL-3.0 Internal Service · ★43,315 · viking:// Virtual FS + Auto Summaries)"]
    B -- "Stateful, vision-free browser automation over structured accessibility trees" --> G["Select microsoft/playwright-mcp<br/>(Apache-2.0 · ★40,663 · Official A11y Tree MCP; use playwright-cli for lean coding)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Terminal["1. Enterprise Terminal Host Layer"]
        GCLI["google-gemini/gemini-cli (Apache-2.0 · ★109.7k)<br/>Enterprise Code Assist IAM · Native MCP Client"]
    end

    subgraph ContextDB["2. White-Box Context Filesystem Layer"]
        GCLI --> VIK["volcengine/OpenViking (AGPL-3.0 · ★43.3k)<br/>viking:// Knowledge/Memory/Skills · Directory Summaries + Studio"]
    end

    subgraph AppAPI["3. Private Claude-API & Cited RAG Layer"]
        VIK --> PGPT["zylon-ai/private-gpt (Apache-2.0 · ★57.6k)<br/>Anthropic Messages API · Cited RAG · SQL/CSV · /ui Workbench"]
    end

    subgraph Browser["4. Accessibility-Tree Browser Layer"]
        PGPT --> PWM["microsoft/playwright-mcp (Apache-2.0 · ★40.6k)<br/>Structured A11y Snapshots · Self-Healing Web Loops"]
    end
```

### 3.3 End-to-End Progressive Context Discovery, Cited Private RAG & A11y Browser Execution Sequence

```mermaid
sequenceDiagram
    participant Eng as Solution Architect / Engineer
    participant Gem as google-gemini/gemini-cli (Enterprise Agent)
    participant Vik as volcengine/OpenViking (viking:// Context DB)
    participant Pgpt as zylon-ai/private-gpt (Private Claude API)
    participant Pwm as microsoft/playwright-mcp (A11y Browser MCP)

    Eng->>Gem: 1. Dispatch internal workflow audit, data verification & E2E browser task
    Gem->>Vik: 2. Run ls/tree on viking:// directory summaries & read relevant memory/skill nodes
    Gem->>Pgpt: 3. Query PrivateGPT API for citation-backed document RAG & structured SQL/CSV checks
    Pgpt-->>Gem: 4. Return verified facts with exact document citations over local LLM server
    Gem->>Pwm: 5. Drive playwright-mcp over structured accessibility snapshots to execute web actions
    Pwm-->>Eng: 6. Complete E2E verification & write updated operational lessons back to viking://
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `google-gemini/gemini-cli` (`★ 109,740`) | `zylon-ai/private-gpt` (`★ 57,663`) | `volcengine/OpenViking` (`★ 43,315`) | `microsoft/playwright-mcp` (`★ 40,663`) | Cloud Managed PaaS (`Azure AI Foundry + AI Search`) | Commercial Knowledge SaaS + Vision Browser Cloud (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Official terminal agent for Google Cloud Gemini Code Assist enterprises | Anthropic-API-compatible private RAG, tool, SQL & MCP layer over local LLMs | Virtual `viking://` filesystem context DB unifying knowledge, memory & skills | Official Microsoft Playwright MCP server using structured accessibility trees | Managed cloud agent orchestration, hybrid vector search & container hosting | Per-seat proprietary RAG SaaS + screenshot-based vision browser cloud |
| **Key Quantified Metric** | **`★ 109,740` (`15,105 forks`); enterprise Google Cloud IAM & MCP** | **`★ 57,663` (`7,633 forks`); full Claude API primitives + `:8080/ui`** | **`★ 43,315` (`3,639 forks`); auto directory summaries + OpenViking Studio** | **`★ 40,663` (`3,552 forks`); zero-vision-model structured A11y snapshots** | 99.9% SLA, Entra ID ACLs, zero infrastructure ops | Black-box memory drift, high vision token bills, per-seat lock-in |
| **Best-Fit Scenario** | Google Cloud Code Assist Standard/Enterprise terminal workflows | Building private AI apps, cited RAG & Text-to-SQL over local `Ollama`/`vLLM` | Auditable multi-session agent memory & progressive context disclosure | Stateful web automation, exploratory testing & self-healing browser loops | Enterprises standardized on Azure managed search and AI services | Non-technical teams purchasing turnkey SaaS subscriptions |
| **License** | `Apache-2.0` | `Apache-2.0` | `AGPL-3.0` (internal service boundary) | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Eng Team)** | **`$300.00/mo` combined stack** (`$60.00` infra/storage + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,500.00` SaaS/API + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`google-gemini/gemini-cli` `★ 109,740`, `zylon-ai/private-gpt` `★ 57,663`, `volcengine/OpenViking` `★ 43,315`, and `microsoft/playwright-mcp` `★ 40,663`) is verified directly via the GitHub REST API; because these repositories are drawn from the broader ecosystem search pool rather than the 16-row Daily Trending HTML page, `stars_today` is strictly labeled **`not_measured`**.
> - **Upstream Architectural Specifications (`anonymized_reported`, `independently_reproduced=false`)**: The three-CLI product boundary (`gemini-cli` vs `agy` vs `gemini-api`), `private-gpt`'s Anthropic API layer over `OPENAI_API_BASE`, `OpenViking`'s `viking://` filesystem with auto-generated directory summaries, and Microsoft's `playwright-mcp` vs `playwright-cli` token-efficiency guidance are cited directly from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise AI platform and application team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Per-Seat RAG SaaS & Vision Browser API Spend | Monthly Black-Box Memory Debugging, UI Rework & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Per-Seat Knowledge SaaS + Vision Browser Cloud** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + AI Search`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`gemini-cli` + `private-gpt` + `OpenViking` + `playwright-mcp`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Google CLI Routing Governance]** Route Google Cloud **Gemini Code Assist Standard / Enterprise** workloads to `google-gemini/gemini-cli`, route **Gemini 4 Argon+** interactive coding and benchmarking to **Antigravity CLI (`agy`)**, and route stateless CI/CD script invocations to **`gemini-api`**.
- [ ] **[`OpenViking` `AGPL-3.0` Service Boundary & Studio Audit]** Deploy `volcengine/OpenViking` as an internal network microservice over `viking://` without modifying its `AGPL-3.0` kernel for external SaaS redistribution, and audit agent memory updates via self-hosted **OpenViking Studio**.
- [ ] **[`PrivateGPT` Reproducible Offline Deployment]** Install `zylon-ai/private-gpt` using pinned wheel dependencies and internal `OPENAI_API_BASE` / `OPENAI_EMBEDDING_API_BASE` endpoints so document ingestion, citations, and SQL queries remain 100% inside the enterprise VPC.
- [ ] **[`playwright-mcp` vs `playwright-cli` Workload Split]** Use `microsoft/playwright-mcp` for stateful exploratory web automation and self-healing E2E tests, and switch to `microsoft/playwright-cli` + SKILLS inside large-codebase coding agent sessions to preserve context window capacity.
