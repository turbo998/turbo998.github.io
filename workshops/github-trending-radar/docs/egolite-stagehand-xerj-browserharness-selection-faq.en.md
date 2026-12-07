# Parallel-Spaces Agent Browser (`citrolabs/ego-lite`), Credential-Safe Self-Healing Web SDK (`browserbase/stagehand`), `2.7×` Lower-Token Single-Binary Rust Search & MCP (`xerj-org/xerj`) & Self-Writing Helper Browser Harness (`browser-use/browser-harness`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 5 / Cumulative Round `R1069`)
> **Covered Repositories**: [`citrolabs/ego-lite`](https://github.com/citrolabs/ego-lite) (**`★ 26,650`**, `1,497 forks`, `MIT`, JavaScript: native agent-shared browser for macOS [Apple Silicon/Intel] and Windows where humans and AI agents work in parallel inside isolated **Spaces** within the same browser, sharing real logins and tabs via the `ego-browser` skill [`npx skills add citrolabs/ego-lite`] without stealing window focus) · [`browserbase/stagehand`](https://github.com/browserbase/stagehand) (**`★ 26,281`**, `1,857 forks`, `MIT`, TypeScript/Python/Go: Browserbase's v4 SDK for browser agents combining **`observe()`** [returns DOM selectors so credentials filled via `page.locator().fill()` never reach the LLM], **`act()`** [self-heals when forms redesign], and **`extract()`** [Zod v4 / Pydantic schema-validated structured extraction] with persistent `./browser-data` cookies) · [`xerj-org/xerj`](https://github.com/xerj-org/xerj) (**`★ 25,586`**, `1,395 forks`, `Apache-2.0`, Rust: JVM-free single-binary Rust AI search engine, Elasticsearch replacement [**`0 failed` on `1,448 / 1,458` ES-YAML conformance tests**], `/_memory` agent memory store, and native MCP server; upstream benchmarks report **`2.7× fewer output tokens`** than a `grep`-driven coding agent [`16/16` solved] and **`220 ms P50` CPU latency** at **`$42` CPU per million queries** with only **`1/160` wrong answers** on `XERJ Query-1` vs `9–15` for Opus 5.5 RAG) · [`browser-use/browser-harness`](https://github.com/browser-use/browser-harness) (**`★ 19,409`**, `1,930 forks`, `MIT`, Python: core browser harness inside `browser-use` CLI + `browser-use --cli-mcp` that connects to real logged-in Chrome over CDP and automatically writes missing domain helpers into `agent-workspace/agent_helpers.py` as it works)
> **Core Enterprise Scenarios**: Enterprise engineering and operations teams scaling browser automation and code/document search face four major bottlenecks: **(1) local browser agents hijack mouse/keyboard focus away from human operators or launch blank browser profiles missing corporate SSO sessions; (2) passing login credentials through natural-language agent prompts leaks plaintext secrets to external LLM providers, while static CSS selectors break on every UI redesign; (3) running JVM-heavy Elasticsearch clusters for agent search/memory consumes excessive RAM, while raw `grep`-driven coding agents burn `2.7×` excess output tokens; and (4) general-purpose browser agents re-infer the same multi-step clicks on every run instead of compiling reusable Python helpers**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To let humans and AI agents share real logged-in browser sessions in parallel without the agent ever stealing window focus** ➔ Select **[`citrolabs/ego-lite`](https://github.com/citrolabs/ego-lite) (`★ 26,650`, `1,497 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Instead of fighting over a single foreground Chrome window or spinning up an unauthenticated headless browser, `ego-lite` isolates agent tasks into dedicated **Spaces** inside the same browser, automatically registering the `ego-browser` skill across local coding agents.
2. **To build production TypeScript, Python, or Go browser pipelines with zero credential exposure to LLMs, self-healing actions, and Zod/Pydantic-validated extraction** ➔ Select **[`browserbase/stagehand`](https://github.com/browserbase/stagehand) (`★ 26,281`, `1,857 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Separates selector discovery from secret entry: `stagehand.observe("find the password input")` returns the DOM selector so your code calls `page.locator(selector).fill(process.env.APP_PASSWORD)` locally without ever sending secrets to the model, followed by self-healing `act()` and schema-enforced `extract()`.
3. **To replace JVM-heavy Elasticsearch clusters with a single Rust binary that cuts coding-agent output tokens by `2.7×` and answers fact queries in `220 ms P50` on CPU** ➔ Select **[`xerj-org/xerj`](https://github.com/xerj-org/xerj) (`★ 25,586`, `1,395 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Combines `BM25 + kNN + hybrid` search, `/_memory` agent memory, and native MCP in one Rust binary passing `1,448/1,458` ES-YAML conformance tests (`0 failed`), with an offline lexical default embedder and `XERJ Query-1` achieving `159/160` accuracy on CPU (`$42` per 1M queries).
4. **To connect coding agents to your real Chrome over CDP while automatically compiling missing page interactions into reusable `agent_helpers.py` functions** ➔ Select **[`browser-use/browser-harness`](https://github.com/browser-use/browser-harness) (`★ 19,409`, `1,930 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Integrated into the `browser-use` CLI (`uv tool install browser-use` + `browser-use --cli-mcp`), it inspects live pages over CDP and writes reusable Python helpers into `agent-workspace/agent_helpers.py` whenever a domain action is missing.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Azure AI Search + ACA Browser Pool, Path B), and Managed JVM Elasticsearch + Commercial Browser SaaS (Path A)?

- **Four-Layer Open-Source Parallel Browser, Self-Healing Extraction & Rust Search Stack (Path C)**:
  1. **Parallel-Spaces Desktop Browser Host Layer ➔ `citrolabs/ego-lite`**: Hosts concurrent human and agent browsing in isolated Spaces sharing authenticated sessions.
  2. **Self-Writing Helper Harness Layer ➔ `browser-use/browser-harness`**: Synthesizes reusable `agent_helpers.py` functions during exploratory CDP automation.
  3. **Credential-Safe Self-Healing SDK Layer ➔ `browserbase/stagehand`**: Runs scheduled production workflows using `observe() + locator.fill() + act() + extract()` with Zod/Pydantic validation.
  4. **Single-Binary Rust Search & `/_memory` MCP Layer ➔ `xerj-org/xerj`**: Indexes extracted records, code, and logs with `2.7×` lower output tokens than `grep` and `220 ms P50` CPU fact retrieval.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Search + Azure Container Apps** when your organization requires multi-terabyte managed cloud search with native Microsoft Entra ID document-level RBAC (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **focus-free parallel desktop browsing, zero-LLM-exposure credential entry, self-healing schema extraction, and a JVM-free single-binary Rust search/memory engine**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Single-Binary Search & Memory Provisioning (`xerj-org/xerj`)**:
   - Launch `xerj` with zero-config autoindexing over repositories, logs, and extracted JSONL records, exposing `/_memory` and native MCP to coding and workflow agents.
2. **Stage 2 — Credential-Safe Self-Healing Extraction (`browserbase/stagehand`)**:
   - Use `Stagehand` with `./browser-data` persistence; fill credentials locally via `observe()` selectors, navigate via self-healing `act()`, and validate extracted tables via `extract()` before indexing into `xerj`.
3. **Stage 3 — Interactive Parallel Spaces & Helper Synthesis (`citrolabs/ego-lite` + `browser-use/browser-harness`)**:
   - Run interactive desktop agent tasks inside `ego-lite` Spaces while `browser-harness` records reusable `agent_helpers.py` routines.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Never Pass Passwords or API Keys Inside `stagehand.act()` Prompts**: Always use `stagehand.observe()` to locate credential inputs and fill them directly via Playwright's `page.locator(selector).fill(process.env.SECRET)` so secrets never enter LLM prompt logs.
  2. **Freeze and Code-Review `agent_helpers.py` Before Production Promotion**: Allow `browser-use/browser-harness` to auto-write `agent_helpers.py` only in development environments; commit reviewed helpers to Git and mount `agent_helpers.py` read-only in production jobs.
  3. **Start with `xerj`'s Offline Lexical Embedder Before Opting Into the `~90 MB` Neural Download**: `xerj` ships an offline lexical embedder by default that requires zero model downloads and powers `220 ms P50` CPU retrieval; enable the opt-in `~90 MB` neural embedder only when cross-lingual semantic matching is required.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 5 (R1069) ego-lite + Stagehand + XERJ + Browser-Harness Architecture](../../../assets/github-ai-radar-2026-12-07-r5-r1069-egolite-stagehand-xerj-browserharness.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agent Browser, Self-Healing Extraction & AI Search Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Managed cloud search at multi-TB scale with native Entra ID ACLs" --> C["Select Cloud Managed PaaS<br/>(Azure AI Search + ACA Container Pool)"]
    B -- "Human & agent parallel browsing on Mac/Windows without focus theft" --> D["Select citrolabs/ego-lite<br/>(MIT · ★26,650 · Isolated Browser Spaces + ego-browser Skill)"]
    B -- "Production web SDK with zero-LLM secret fill, self-healing act() & Zod extract()" --> E["Select browserbase/stagehand<br/>(MIT · ★26,281 · observe() + act() + extract() across TS/Python/Go)"]
    B -- "JVM-free single-binary Rust ES replacement cutting agent output tokens by 2.7x" --> F["Select xerj-org/xerj<br/>(Apache-2.0 · ★25,586 · 1,448/1,458 ES-YAML + 220ms CPU Query-1 + MCP)"]
    B -- "CDP browser harness that auto-writes reusable agent_helpers.py functions" --> G["Select browser-use/browser-harness<br/>(MIT · ★19,409 · Self-Writing Helpers + browser-use --cli-mcp)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Desktop["1. Parallel-Spaces Browser Layer"]
        EGO["citrolabs/ego-lite (MIT · ★26.6k)<br/>Isolated Agent Spaces · Shared Logins · Zero Focus Theft"]
    end

    subgraph Evolve["2. Self-Writing Helper Harness Layer"]
        EGO --> BH["browser-use/browser-harness (MIT · ★19.4k)<br/>Auto-Generated agent_helpers.py · --cli-mcp"]
    end

    subgraph SDK["3. Credential-Safe Self-Healing SDK"]
        BH --> STG["browserbase/stagehand (MIT · ★26.2k)<br/>observe() Local Secret Fill · act() · Zod/Pydantic extract()"]
    end

    subgraph Search["4. Single-Binary Rust Search & Memory"]
        STG --> XRJ["xerj-org/xerj (Apache-2.0 · ★25.5k)<br/>BM25+kNN+/_memory · 2.7x Fewer Tokens · 220ms CPU Query-1"]
    end
```

### 3.3 End-to-End Credential-Safe Login, Self-Healing Extraction & Rust Hybrid Indexing Sequence

```mermaid
sequenceDiagram
    participant Op as Operator / Engineer
    participant Ego as citrolabs/ego-lite (Agent Space)
    participant Stg as browserbase/stagehand (v4 SDK)
    participant Har as browser-use/browser-harness (agent_helpers.py)
    participant Xrj as xerj-org/xerj (Rust Search & MCP)

    Op->>Ego: 1. Trigger background portal sync in isolated Agent Space without losing foreground focus
    Ego->>Stg: 2. Call observe() for login selectors & fill credentials locally (0 secret exposure to LLM)
    Stg->>Har: 3. Synthesize & reuse deterministic domain helper in agent_helpers.py
    Har-->>Stg: 4. Navigate via self-healing act() & pull schema-validated records via extract()
    Stg->>Xrj: 5. Index extracted JSONL & code into single-binary XERJ (ES-compatible, no JVM)
    Xrj-->>Op: 6. Serve 220ms P50 CPU answers & MCP queries using 2.7x fewer output tokens
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `citrolabs/ego-lite` (`★ 26,650`) | `browserbase/stagehand` (`★ 26,281`) | `xerj-org/xerj` (`★ 25,586`) | `browser-use/browser-harness` (`★ 19,409`) | Cloud Managed PaaS (`Azure AI Search + ACA`) | Managed JVM ES + Commercial Browser SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Agent-native browser with parallel isolated Spaces for humans & agents | Production browser agent SDK (`observe / act / extract`) in TS/Python/Go | Single-binary Rust AI search engine, ES replacement & `/_memory` MCP | Real-Chrome CDP harness that auto-writes `agent_helpers.py` functions | Managed cloud hybrid vector search & elastic container hosting | JVM Elasticsearch cluster + metered cloud browser SaaS |
| **Key Quantified Metric** | **`★ 26,650`; parallel Spaces + auto-installed `ego-browser` skill** | **`★ 26,281`; zero-LLM credential fill + Zod v4 / Pydantic extraction** | **`★ 25,586`; `2.7×` fewer tokens; `220ms P50` CPU (`$42/1M`); `1,448/1,458` ES** | **`★ 19,409`; auto-synthesized `agent_helpers.py` + `--doctor`** | 99.9% SLA, Entra ID ACLs, zero cluster maintenance | Heavy JVM heap, `2.7×` grep token waste, brittle selectors |
| **Best-Fit Scenario** | Desktop co-browsing where agents use logged-in sessions in background Spaces | Production invoice/data extraction & UI-resilient authenticated flows | Drop-in Elasticsearch replacement, low-token code search & offline QA | Turning exploratory browser tasks into reusable Python helper libraries | Enterprises standardized on Azure managed search infrastructure | Legacy teams operating dedicated JVM search nodes and cloud scrapers |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary / SaaS |
| **Monthly TCO (45-Eng Team)** | **`$300.00/mo` combined stack** (`$60.00` infra/storage + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` cluster/SaaS + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`citrolabs/ego-lite` `★ 26,650`, `browserbase/stagehand` `★ 26,281`, `xerj-org/xerj` `★ 25,586`, and `browser-use/browser-harness` `★ 19,409`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `xerj-org/xerj`'s `2.7×` output token reduction (`16/16` solved), `1,448 / 1,458` ES-YAML conformance (`0 failed`), and `XERJ Query-1`'s `220 ms P50` CPU latency, `$42` CPU per million queries, and `1/160` wrong answers (vs `9–15` for Opus 5.5 RAG) are cited from upstream benchmark documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise AI search and web automation team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly JVM Search Cluster & Browser SaaS Spend | Monthly Broken Selector Maintenance, Token Waste & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Managed JVM Elasticsearch + Commercial Browser SaaS** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Search + ACA`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`ego-lite` + `stagehand` + `xerj` + `browser-harness`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`Stagehand` `observe()` Secret Isolation]** Enforce a lint/review rule requiring all credential inputs to use `stagehand.observe()` + Playwright `page.locator().fill(process.env.SECRET)` rather than passing secrets inside `stagehand.act()` strings.
- [ ] **[`XERJ` Single-Binary ES Conformance & MCP Setup]** Validate existing Elasticsearch queries against `xerj-org/xerj`'s `1,448/1,458` ES-YAML support and mount its `/_memory` and MCP endpoints in coding agents to save `2.7×` output tokens over raw `grep`.
- [ ] **[`browser-harness` Read-Only Production Helpers]** Review and lock `agent-workspace/agent_helpers.py` generated by `browser-use/browser-harness` in Git before promoting automation workflows to unattended production schedules.
- [ ] **[`ego-lite` Workspace Space Separation]** Configure dedicated Agent Spaces in `citrolabs/ego-lite` so background agent automation never touches foreground administrative tabs.
