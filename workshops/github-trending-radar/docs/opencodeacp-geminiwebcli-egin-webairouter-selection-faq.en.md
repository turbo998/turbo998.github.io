# Official `agy acp` OpenCode Bridge, Zero-API-Cost Gemini Web CLI, Filesystem-First Single-Binary Rust Agent Framework & 5-Platform Web AI Router Selection Guide: `opencode-antigravity-acp` vs `gemini-web-bridge-cli` vs `egin` vs `Web-AI-Router` vs Azure APIM & Foundry (2026-12-01 Night Round 23 · R967)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`system1970/opencode-antigravity-acp` (Official Local `agy acp --stdio` Protocol Plugin for OpenCode Desktop & CLI), `Krittof/gemini-web-bridge-cli` (Zero-API-Cost Local Terminal CLI & `127.0.0.1` OpenAI Adapter over Official Gemini Web Sessions), `zaidmukaddam/egin` (Filesystem-First Single-Binary Rust Framework for Durable Backend Agents), and `wanghuayu666/Web-AI-Router` (Local-First 5-Platform Web AI Router & Closed-Loop Plan-Execute-Verify Orchestrator)** alongside Azure API Management and Microsoft Foundry.

![2026-12-01 R23 R967 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r23-r967-opencodeacp-geminiwebcli-egin-webairouter.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When developers using OpenCode Desktop or CLI want to drive their authorized Google Antigravity subscription models (such as Gemini 4 Hydrogen) through Google's official local `agy acp --stdio --process-per-session` Agent Client Protocol server—with Code Mode, MCP tools, skills, `AGENTS.md`, and plain-text cross-model handoffs without extracting OAuth tokens or spoofing HTTP headers**: Choose **`system1970/opencode-antigravity-acp`** (`47★` in 12 days, `4★/d`, `11 forks`, `MIT`, TypeScript).
2. **When individual builders want to use their authorized Gemini Web subscription (`gemini.google.com/app`) as a local terminal CLI and `127.0.0.1` OpenAI adapter on Windows 10/11 or macOS—with `/goal` autonomous loops, Task mode, Thinking trajectory visibility, and pluggable MCP connectors driven by an invisible background browser rather than cookie-scraping reverse proxies**: Choose **`Krittof/gemini-web-bridge-cli`** (`47★` in 3 days, `16★/d`, `14 forks`, `MIT`, Python 3.10+).
3. **When backend and platform teams want to define a durable production agent as a simple folder of files (`egin init my-agent --template research|ops|support|marketing|web`) and run, serve, evaluate, and benchmark it with a single compiled Rust binary—plugging cleanly into frontier cloud APIs, 6 search providers (Firecrawl, Brave, SearXNG, You.com, Parallel, context.dev), and 6 sandbox backends (microsandbox microVMs, E2B, Daytona, Vercel Sandbox, Docker, or host)**: Choose **`zaidmukaddam/egin`** (`47★` in 7 days, `7★/d`, `MIT`, Rust). For fully managed cloud multi-agent orchestration and enterprise RBAC, choose **Microsoft Foundry Agent Service + Azure API Management**.
4. **When developers want a zero-dependency local console (pure Python `asyncio` + SQLite in `~/.webai-router/`, plus the standalone `LycheePro` desktop app) that aggregates 5 logged-in web AI platforms (Gemini, ChatGPT, Claude, Grok, DeepSeek) across Chromium browsers into a closed-loop "Web AI Planning -> Local Execution Agent -> Web AI Automated Acceptance" workflow**: Choose **`wanghuayu666/Web-AI-Router`** (`56★` in 5 days, `11★/d`, `5 forks`, `MIT`).
5. **Closed-Form FinOps Verdict (10,000 monthly OpenCode ACP handoffs, local CLI `/goal` loops, durable `egin` backend agent runs, and multi-browser plan-execute-verify cycles = 100 batches)**:
   - **Path A (Duplicate Per-Token API Bills During Local Prototyping + Heavy Multi-Container Python Agent Fleets + Commercial Multi-Model Router SaaS)**: `$5,060.00/mo` fixed base + `$4,140.00/mo` usage = **`$9,200.00/mo`**;
   - **Path B (Azure API Management AI Gateway + Microsoft Foundry Durable Agents + Azure Container Apps + GitHub Copilot)**: `$2,250.00/mo` base + `$1,170.00/mo` usage = **`$3,420.00/mo`** (**62.83% savings** vs Path A with 99.99% enterprise SLA and tenant governance);
   - **Path C (Self-Hosted Open-Source Stack: `opencode-antigravity-acp` + `gemini-web-bridge-cli` + `egin` + `Web-AI-Router`)**: `$60.00/mo` single-binary Rust host & local SQLite base + `$230.00/mo` production API & sandbox usage = **`$290.00/mo`** (saving **`$8,910.00/mo`** or **96.85%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: Why do unofficial token-scraping proxies trigger account bans, how do `opencode-antigravity-acp` and `gemini-web-bridge-cli` differ architecturally, and when must teams use cloud APIs?
- **Plain-Spoken Breakdown**:
  - **Official Local ACP & Browser Automation vs Header-Spoofing Proxies**: Many grey-market adapters scrape OAuth tokens or cookies and replay private HTTP endpoints with spoofed IDE headers—violating upstream terms and triggering immediate anti-abuse blocks. By contrast, `opencode-antigravity-acp` drives **only** Google's official local `agy acp --stdio --process-per-session` binary installed on the developer's machine, using clean plain-text handoffs when switching models inside OpenCode; similarly, `gemini-web-bridge-cli` and `Web-AI-Router` drive the user's real local browser session bound strictly to `127.0.0.1`.
  - **Clear Architectural Boundary (Local Dev vs Production Services)**:
    - **Single-Developer Local Prototyping**: Use `opencode-antigravity-acp`, `gemini-web-bridge-cli`, or `Web-AI-Router` on `127.0.0.1` for personal coding, planning, and cross-model verification;
    - **Multi-User Production Backend Services**: **Never** back a customer-facing or multi-tenant service with a personal web session! For production backend agents, package the agent as a version-controlled folder and serve it with **`zaidmukaddam/egin`** connected to official enterprise APIs (**Azure OpenAI / Claude API / Gemini API / Amazon Bedrock**) or **Microsoft Foundry**.

### Q2: Why is `zaidmukaddam/egin`'s "Filesystem-First, Single-Rust-Binary" design such a strong fit for production backend agents?
- **Eliminating Framework Bloat**:
  - Traditional Python agent frameworks pull in dozens of transitive dependencies, scatter prompts across class hierarchies, and require separate tooling for HTTP serving, evaluation, and sandboxing.
  - In `egin`, **an agent is just a folder of files** (`egin init my-agent --template research|ops|support|marketing|web`). One compiled Rust binary runs (`egin run`), serves over HTTP (`egin serve`), evaluates (`egin eval`), and benchmarks (`egin benchmark`) that folder—while letting you swap models (OpenAI, Claude, Gemini, Bedrock, Vercel AI Gateway, You.com), web search (Firecrawl, Brave, SearXNG, Parallel, context.dev), and hardware sandboxes (`microsandbox` microVMs, E2B, Daytona, Vercel Sandbox, Docker) via declarative config.

### Q3: What compliance and security guardrails must architects enforce?
1. **Strict `127.0.0.1` Single-User Scope for Subscription Bridges**: Enforce that `opencode-antigravity-acp`, `gemini-web-bridge-cli`, and `Web-AI-Router` run exclusively on the individual subscription holder's workstation (`127.0.0.1`), never exposed over LAN/WAN or pooled across multiple users.
2. **MicroVM Isolation for `egin` Tool Execution**: When deploying `egin` backend agents that execute shell or code tools (`ops` or `web` templates), always configure `egin` to use hardware-isolated sandboxes (`microsandbox` per-session microVMs, `E2B`, or `Daytona`) rather than raw `host` execution.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise & Developer Model Routing, Terminal Bridges & Durable Backend Agent Selection"] --> B{"Workload Tier: Individual Local Workstation vs Multi-User Production Backend?"}
    B -->|"1. Local Dev: Using Antigravity Models Inside OpenCode"| C{"Require Official Local agy acp --stdio Compliance?"}
    C -->|"Yes: Zero Token Scraping + Code Mode + Plain-Text Handoffs"| C1["system1970/opencode-antigravity-acp (MIT)"]
    C -->|"No: Organization-Wide Multi-Tenant Cloud Gateway"| C2["Azure API Management AI Gateway"]

    B -->|"2. Local Dev: Terminal Loops & Multi-Browser Cross-Review"| D{"Single-Terminal CLI vs 5-Platform Plan-Execute-Verify Console?"}
    D -->|"Terminal /goal Loops + Thinking Trajectory + 127.0.0.1 Adapter"| D1["Krittof/gemini-web-bridge-cli (MIT)"]
    D -->|"5-Platform Web AI Planning ➔ Local Agent ➔ Auto-Acceptance"| D2["wanghuayu666/Web-AI-Router (Zero-Dep Python + SQLite)"]

    B -->|"3. Production Backend: Durable, Evaluable Agent Microservices"| E{"Deployment & Operations Model?"}
    E -->|"Folder-as-Agent + Single Rust Binary (run/serve/eval/bench)"| E1["zaidmukaddam/egin (6 Search + 6 MicroVM/Sandbox Backends)"]
    E -->|"Fully Managed Cloud Multi-Agent PaaS"| E2["Microsoft Foundry Agent Service"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph LocalDev["Individual Developer Workstation (Bound to 127.0.0.1 Only)"]
        OC["OpenCode + opencode-antigravity-acp<br/>(Official agy acp --stdio · Code Mode)"]
        GCLI["gemini-web-bridge-cli<br/>(/goal Loops · Thinking Trajectory · MCP)"]
        WAR["Web-AI-Router Local Console<br/>(5-Platform Plan ➔ Local Execute ➔ Auto-Verify)"]
    end

    subgraph ProdBackend["Production Durable Agent Tier (zaidmukaddam/egin)"]
        DIR["Git-Tracked Agent Folder<br/>(research / ops / support / marketing / web)"]
        BIN["egin Single Rust Binary<br/>(run · serve · eval · benchmark)"]
        DIR --> BIN
    end

    subgraph PluggableInfra["Pluggable Production Models, Search & Sandboxes"]
        LLM["Official Enterprise APIs<br/>(Azure OpenAI / Claude / Gemini / Bedrock)"]
        SRCH["6 Search Adapters<br/>(Firecrawl / Brave / SearXNG / You.com)"]
        SBX["6 Sandbox Backends<br/>(microsandbox microVM / E2B / Daytona)"]
    end

    OC -->|"Authors Agent Folder"| DIR
    GCLI -->|"Prototypes Prompts Locally"| DIR
    WAR -->|"Cross-Verifies Acceptance"| DIR
    BIN --> LLM
    BIN --> SRCH
    BIN --> SBX
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Solution Architect / Backend Engineer
    participant WAR as Web-AI-Router (Local 5-Platform Console)
    participant OC as OpenCode + opencode-antigravity-acp
    participant Egin as egin (Single Rust Binary)
    participant Sbx as microsandbox / Firecrawl

    Dev->>WAR: Requests architecture plan & acceptance criteria for an Ops Triage Agent
    WAR->>WAR: Coordinates local Claude & Gemini web sessions to draft spec & acceptance rubric
    Dev->>OC: Uses OpenCode (driving official agy acp --stdio) to scaffold egin agent folder
    OC->>Egin: Runs egin init ops-agent --template ops & writes tool definitions
    Dev->>Egin: Executes egin eval & egin benchmark in CI
    Egin->>Sbx: Runs agent tasks inside per-session microsandbox microVMs with Firecrawl search
    Egin-->>WAR: Passes automated acceptance check & deploys single Rust binary to production
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `system1970/opencode-antigravity-acp` | `Krittof/gemini-web-bridge-cli` | `zaidmukaddam/egin` | `wanghuayu666/Web-AI-Router` | Open-Source Peers (Cookie-Scraping Proxies / Heavy Python Frameworks / Manual Tab Switching) | Managed Cloud / Commercial PaaS (Azure APIM + Microsoft Foundry + Commercial Router Clouds) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Official local `agy acp` stdio plugin for OpenCode Desktop & CLI | Local terminal CLI & `127.0.0.1` adapter over authorized Gemini Web sessions | Filesystem-first, single-Rust-binary durable backend agent runner & evaluator | Local-first 5-platform Web AI router & plan-execute-verify orchestrator | Ban-prone header spoofers, bloated Python dependency trees, or manual copy-pasting | Enterprise-governed cloud API gateway & managed agent PaaS |
| **Best-Fit Scenario** | Using Antigravity subscription models inside OpenCode with Code Mode & MCP | Running `/goal` autonomous loops and local MCP tools from a terminal at zero API cost | Shipping durable, Git-versioned backend agents with pluggable search & microVM sandboxes | Orchestrating Gemini, ChatGPT, Claude, Grok & DeepSeek locally for planning & review | Short-lived throwaway scripts | Multi-tenant production services requiring 99.99% SLA, RBAC, and compliance auditing |
| **Key Differentiator** | Drives official `agy acp --stdio`; never extracts OAuth tokens or spoofs headers | Invisible background browser (not a reverse proxy), Thinking trajectories & `/goal` mode | Single Rust binary handles `init`, `run`, `serve`, `eval` & `benchmark` across 6 sandboxes | Pure Python stdlib (`asyncio` + SQLite) with zero 3rd-party dependencies; 100% local data | High account-ban risk, dependency conflicts, or lack of built-in evaluation harnesses | Enterprise SLA, Entra Managed Identity, and commercial indemnification |
| **Integration Effort** | Very Low (`npm` package for OpenCode) | Very Low (Python 3.10+ CLI + local `127.0.0.1` endpoint) | Very Low (`egin init` templates + single binary deployment) | Very Low (Zero-dep script or `LycheePro` desktop installer) | Medium–High | Low (Standard Azure SDK / REST integration) |
| **Ops Complexity** | Very Low (Managed per-session by OpenCode) | Very Low (Local single-user CLI) | Very Low (Stateless single Rust binary + folder of files) | Very Low (Local `~/.webai-router/` SQLite state) | High | Very Low (Fully managed cloud services) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial subscription / per-token billing |
| **Monthly TCO (10k workflows)** | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | `~$580.00–$1,200.00/mo` (including duplicate dev API bills & heavy container RAM) | **Path A: `$9,200.00/mo`** / **Path B (Azure): `$3,420.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 40-person full-stack and backend AI engineering team executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning local OpenCode ACP model handoffs, terminal `/goal` prototyping loops, 5-platform Web AI plan/acceptance reviews, and production `egin` backend agent evaluations.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Duplicate Dev API Bills + Heavy Python Container Fleet + Commercial Router SaaS | Path B: Azure Governed Stack (Azure APIM AI Gateway + Microsoft Foundry Durable Agents + ACA + Copilot) | Path C: Self-Hosted Open-Source Stack (`opencode-antigravity-acp` + `gemini-web-bridge-cli` + `egin` + `Web-AI-Router`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,060.00 / mo`** (`$1,460` router SaaS + `$1,800` multi-container RAM fleet + `$1,800` redundant dev subscriptions) | **`$2,250.00 / mo`** (APIM Standard v2 + Foundry base pool + GitHub Copilot seats) | **`$60.00 / mo`** (Lightweight `egin` single-binary Rust host & local storage base) |
| **Marginal Cost per 100 Workflows** | **`$41.40 / 100 runs`** (Unnecessary per-token API spend during local dev + commercial router fees) | **`$11.70 / 100 runs`** (Foundry batch inference + elastic ACA compute) | **`$2.30 / 100 runs`** (Zero extra API cost for local single-user prototyping + lean `egin` production runs) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,140.00 / mo`** (`100 × $41.40`) | **`$1,170.00 / mo`** (`100 × $11.70`) | **`$230.00 / mo`** (`100 × $2.30`) |
| **Total Monthly TCO** | **`$9,200.00 / mo`** (Baseline) | **`$3,420.00 / mo`** (Saves `$5,780.00/mo`, **-62.83%** vs Path A) | **`$290.00 / mo`** (Saves **`$8,910.00/mo`**, **-96.85%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Official `agy acp` Only] Prohibit OAuth-Scraping Plugins in OpenCode**: Verify that OpenCode workstations use `opencode-antigravity-acp` over Google's official local `agy acp --stdio` server and never extract tokens or spoof headers.
- [ ] **[Loopback-Only Binding for Local Bridges] Restrict `gemini-web-bridge-cli` & `Web-AI-Router` to `127.0.0.1` Single-User Dev Use**: Ensure browser-session tools are used strictly by the individual account holder on their local machine and never exposed as shared team proxies.
- [ ] **[MicroVM Sandboxing for Production `egin` Agents] Configure `microsandbox`, `E2B`, or `Daytona` in `egin` Production Configs**: Never run untrusted tool execution in `egin`'s `host` mode in production; bind production `egin serve` instances to official enterprise LLM APIs and per-session microVM sandboxes.
- [ ] **[CI Evaluation Gate] Run `egin eval` & `egin benchmark` on Every Agent Folder Commit**: Treat agent folders as versioned code and gate merges on `egin`'s built-in evaluation harness.
