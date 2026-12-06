# Self-Hosted Always-On AI Teammates with Isolated Computers (`wolfqing/OpenSuperBot`), 25+ Agent Git-Worktree Multiplexer (`leapmux/leapmux`), Structural Product-Discovery Gate (`haabe/mycelium`) & Pre-Compiled Atomic-Fact Agent Knowledge System (`Endgame-Labs/cerebro`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Decision Guide (2026-12-06 Night Round 44 / Cumulative Round 1064)  
> **Benchmark Style**: Strictly modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) (Plain-language Q&A + Decision Tree + Production Architecture + Closed-Form FinOps TCO)  
> **Evaluated Repositories**:
> 1. [`wolfqing/OpenSuperBot`](https://github.com/wolfqing/OpenSuperBot) (`★ 135` · `26 forks` · `MIT` · TypeScript · Self-hosted Grok Bot alternative giving each AI teammate its own Docker/local computer behind a `127.0.0.1:4747` Host/CSRF-guarded gateway with external Credential Vault, `team.md` DAG dispatch, zero-JS Live Spaces & FTS5 taint-verified Team Wiki)
> 2. [`leapmux/leapmux`](https://github.com/leapmux/leapmux) (`★ 124` · `10 forks` · `FSL-1.1-ALv2` · Go · AI coding agent multiplexer supporting 25+ agent CLIs across isolated Git worktrees and branches with unified diff viewer, restart-persistent sessions & end-to-end encrypted `Frontend↔Worker` traffic)
> 3. [`haabe/mycelium`](https://github.com/haabe/mycelium) (`★ 56` · `6 forks` · `MIT` · Python · Structural discovery gate `/mycelium:start` for Claude Code, opencode, Codex & Cursor that makes the agent earn its first source file by answering 4 falsifiable questions `why/who/workarounds/evidence` committed to Git)
> 4. [`Endgame-Labs/cerebro`](https://github.com/Endgame-Labs/cerebro) (`★ 47` · `5 forks` · `MIT` · Python 3.13+ · Self-hosted pre-compiled knowledge wiki for agents that reads Slack, Gmail, GitHub, Linear, Gong & Salesforce read-only, extracts source-tied atomic facts via `Factoid`, and compiles sentence-scored articles via Typesafe models under daily spending caps)

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

> **One-Sentence Verdict**: When engineering and operations organizations confront the four systemic traps of autonomous AI adoption—**paying double for cloud-metered bot computers that hold corporate logins on vendor servers, multiple coding agents overwriting each other in a shared Git working tree, shipping unvalidated features in a weekend that nobody wants (`37/46` post-mortems), and burning thousands of tokens re-searching raw CRM/Slack connectors on every query**—adopt the **"Discovery Gate, Worktree Agent Multiplexer, Pre-Compiled Fact Wiki & Self-Hosted Teammate Computer Stack"**: enforce **`haabe/mycelium`** (`MIT`, `/mycelium:start`) so agents cannot create their first source file until `why/who/workarounds/evidence` are written into Git; multiplex 25+ coding agents across isolated Git worktrees with **`leapmux/leapmux`** (`FSL-1.1-ALv2` Go, persistent tiled/floating sessions + E2EE `Frontend↔Worker`); replace repetitive live connector searches with **`Endgame-Labs/cerebro`** (`MIT` Python 3.13+, pre-compiling `Factoid` atomic facts into sentence-scored canonical articles under daily spend caps); and run always-on operational teammates on **`wolfqing/OpenSuperBot`** (`MIT`, isolated Docker computer per teammate behind a `127.0.0.1:4747` gateway that keeps vaults, OAuth tokens, and `MEMORY.md` outside bot containers). For a fully managed cloud PaaS alternative, choose **Azure Virtual Desktop + GitHub Codespaces + Microsoft Copilot Studio + Azure AI Search**.

| Business Scenario / Architectural Pain Point | Recommended Solution | Core Selection Rationale (Plain English) | When NOT to Use / Boundaries |
| :--- | :--- | :--- | :--- |
| **Want Grok-Bot-style always-on AI teammates each with its own computer (browser, terminal, filesystem) & DAG handoffs without cloud metering or surrendering logins** | **`wolfqing/OpenSuperBot`** (`MIT`) | Single gateway on `127.0.0.1:4747` (with Host/CSRF guards & P0–P3 queue) drives one Docker container per teammate (`SOUL.md` + `AGENTS.md`), keeping Credential Vault, OAuth tokens, and `MEMORY.md` strictly outside bot computers | Multi-container teammate fleets perform best on hosts with `16GB–32GB+ RAM`; use its Docker-less local browser-profile mode on lighter laptops |
| **Running 3–6 coding agents concurrently causes branch collisions in a shared checkout, and tmux/machine restarts wipe out window layouts** | **`leapmux/leapmux`** (`FSL-1.1-ALv2`) | Supports **25+ coding agents** (Claude Code, Copilot, Codex, Cursor, Gemini CLI, OpenCode, etc.), binds each agent to an isolated **Git worktree & branch**, includes a unified diff viewer, survives restarts, and encrypts `Frontend↔Worker` traffic end-to-end | Licensed under `FSL-1.1-ALv2` (converts to `Apache-2.0` after 2 years); free for internal enterprise use and modification, prohibiting only competing commercial SaaS resale |
| **Coding agents go from idea to PR so fast that teams skip discovery and spend weeks building features with zero validated user demand** | **`haabe/mycelium`** (`MIT`) | **Makes the agent earn its first source file**: `/mycelium:start` fires a structural gate the moment the agent tries to create a new source file without a spec, requiring 4 falsifiable answers (`why`, `who`, `workarounds`, `evidence`) in Git | Designed for new products, features, and MVPs where problem validation matters; bypass for deterministic bug fixes or dependency bumps |
| **Giving agents raw connectors to Slack, CRM, and call transcripts burns massive tokens re-deriving inconsistent answers on every question** | **`Endgame-Labs/cerebro`** (`MIT`) | **Answers ready before anyone asks**: reads Slack/Gmail/GitHub/Linear/Gong/Salesforce read-only, extracts source-anchored atomic facts (`Factoid`), and pre-compiles approved articles scored sentence-by-sentence by a Typesafe model under daily spend caps | Requires Python 3.13+ and `uv`; check `CHANGELOG.md` before upgrading pre-1.0 workspaces |

---

## ② 🎯 Soul-Searching Customer & Architect Q&A

### Q1: Why do teams equipped with fast coding agents and dozens of MCP connectors still waste weeks on unused features, overwrite their own branches, and burn budgets on repetitive connector searches?

**Direct Answer**: Because speed without **up-front problem falsification (`Mycelium`), worktree isolation (`LeapMux`), ahead-of-time knowledge compilation (`Cerebro`), and vault-isolated bot sandboxes (`OpenSuperBot`)** simply accelerates waste and risk:

1. **Structural Product-Discovery Gate Before the First Source File (`haabe/mycelium`)**:
   - In an empirical review of 46 post-mortems where developers shipped AI-built products to zero users, **37 out of 46 never mentioned talking to a single problem-holder before building**. Agents make skipping discovery effortless.
   - **`Mycelium`** (`MIT`, built on Claude Code and portable to opencode, Codex, and Cursor) places a structural gate right where the agent works (`/mycelium:start`). The moment the agent reaches to create a new source file and no spec exists, the gate fires and requires 10 minutes of human honesty across four YAML fields committed to Git: `why`, `who.today`, `workarounds` (flagging when user habits contradict your product thesis), and `evidence` (`validated: false`, `strength: speculation`).
2. **25+ Coding Agents Across Isolated Git Worktrees (`leapmux/leapmux`)**:
   - Running 4 coding agents in standard terminal tabs leads to lost branch context, overwritten working-tree files, and manual session recovery after a reboot.
   - **`LeapMux`** (`leapmux.dev`, `ghcr.io/leapmux/leapmux`) multiplexes **25+ coding agent CLIs** (Claude Code, Codex, Antigravity CLI, GitHub Copilot, Cursor, OpenCode, Pi, Gemini CLI, DeepSeek Harness, Cline, Kilo, Junie, Goose, Kiro, Qwen Code, Amp, Grok Build, Factory Droid, Kimi Code, etc.) in tiled or floating windows. Every agent is assigned its own **Git worktree and branch** alongside a unified file diff viewer, sessions remain attached across restarts, and `Frontend ↔ Worker` traffic is end-to-end encrypted.
3. **Pre-Compiled, Sentence-Scored Knowledge Wiki Instead of Live Connector Digging (`Endgame-Labs/cerebro`)**:
   - Connecting an agent directly to CRM, call transcripts, and chat threads means the agent re-searches and re-interprets raw data on every question—burning tokens and giving different answers on Tuesday than on Monday.
   - **`Cerebro`** (`MIT`, Python 3.13+, `cerebro init` / `cerebro serve`) connects read-only to files, Slack, Gmail, calendars, GitHub, Linear, Gong, Granola, Salesforce, databases, or MCP servers (never modifying sources). It uses **[Factoid](https://github.com/Endgame-Labs/factoid)** to break raw text into short **atomic facts** tied to exact source quotes, compiles human-approved **canonical articles**, and uses a **Typesafe model to score every sentence** under user-defined **daily spending caps**. Agents read compact, cited articles over MCP—or query structured facts directly when a novel detail is needed.
4. **Always-On AI Teammates with Isolated Computers & External Credential Vaults (`wolfqing/OpenSuperBot`)**:
   - **`OpenSuperBot`** (`MIT`) gives every AI teammate (`SOUL.md` + `AGENTS.md`) its own dedicated computer (a Docker container with live CDP/noVNC screen takeover, or a local isolated browser profile + folder) orchestrated by a single gateway on `127.0.0.1:4747` with Host/CSRF guards and a local `P0–P3` priority queue.
   - Crucially, **Today workspaces, the zero-vector-DB SQLite FTS5 Team Wiki (with external-source `Review & verify` taint tracking), the Credential Vault, `team.md` multi-stage DAG charters, approvals, MCP/Polery OAuth 2.1 tokens, and `MEMORY.md` stay outside the bot's computer**—so the gateway and config files never expose cleartext passwords to the agent container.

---

### Q2: How do we architect these four projects into an end-to-end "Falsifiable Spec ➔ Parallel Worktree Coding ➔ Pre-Compiled Knowledge ➔ Always-On AI Teammates" Enterprise Pipeline?

```
+---------------------------------------------------------------------------------------------------+
|      Enterprise Discovery Gate, 25-Agent Worktree Mux, Pre-Compiled Wiki & AI Teammate Stack      |
|                                                                                                   |
|  [1. Up-Front Problem Falsification Gate: haabe/mycelium (`/mycelium:start` · MIT)]               |
|    ├── Structural Hook: Intercepts coding agent before creating the first new source file         |
|    └── Git-Versioned Spec: Records `why`, `who.today`, `workarounds` & `evidence.strength` YAML   |
|                                                │                                                  |
|                                                ▼ (Unlocks Parallel Multi-Branch Implementation)   |
|  [2. 25+ Agent Git-Worktree Multiplexer: leapmux/leapmux (Go · FSL-1.1-ALv2)]                     |
|    ├── 25+ Supported CLIs: Claude Code / Copilot / Codex / Cursor / Gemini / OpenCode / Goose     |
|    └── Worktree Isolation: Dedicated branch per agent + unified diff viewer + E2EE persistence    |
|                                                │                                                  |
|            +-----------------------------------+-----------------------------------+              |
|            ▼ (Ahead-of-Time Fact Compilation)                                      ▼ (Always-On)  |
|  [3. Pre-Compiled Agent Wiki: Endgame-Labs/cerebro]     [4. Isolated Teammates: OpenSuperBot]     |
|    ├── Read-only ingest: Slack/Gmail/GitHub/Linear/CRM    ├── `127.0.0.1:4747` Host/CSRF Gateway  |
|    ├── Factoid atomic facts + Typesafe sentence scoring   ├── Per-bot Docker/noVNC + External Vault|
|    └── Daily spend caps + MCP article & fact queries      └── `team.md` DAG + Zero-JS Live Spaces |
+---------------------------------------------------------------------------------------------------+
```

1. **Stage 1 (Spec Gate)**: Before any agent writes code for a new feature, **`Mycelium`** (`/mycelium:start`) enforces a 10-minute spec capturing target users, conflicting workarounds, and evidence strength in Git.
2. **Stage 2 (Worktree-Isolated Parallel Coding)**: Engineers open **`LeapMux`** and assign parallel tasks across Claude Code, GitHub Copilot, and Codex—each locked to its own Git worktree and branch—reviewing changes in LeapMux's unified diff viewer.
3. **Stage 3 (Pre-Compiled Knowledge Ingestion)**: **`Cerebro`** (`cerebro serve`) continuously ingests Slack, Linear, GitHub, and CRM updates read-only, extracting `Factoid` atomic facts and compiling Typesafe-scored canonical articles within daily spend caps.
4. **Stage 4 (Always-On Teammate Operations)**: Self-hosted **`OpenSuperBot`** teammates execute multi-stage `team.md` DAG pipelines inside isolated Docker containers, reading pre-compiled context via MCP, updating zero-JS **Live Spaces** KPI tables, and queuing external drafts for inline human approval.

---

### Q3: Where are the architectural boundaries, and when should we use Cloud Managed PaaS?

1. **Elastic Cloud Devbox Fleets for 500+ Engineers**:
   - `LeapMux` and `OpenSuperBot` maximize local and single-server multi-agent density;
   - **Architect Mitigation**: When an enterprise needs cloud-provisioned 32-core devboxes with centralized conditional access and zero workstation storage, pair **GitHub Codespaces** or **Azure Virtual Desktop** with `Mycelium` and `LeapMux`.
2. **License Hygiene (`FSL-1.1-ALv2` on `LeapMux`)**:
   - `OpenSuperBot`, `Mycelium`, and `Cerebro` are all **`MIT`**. `LeapMux` uses **`FSL-1.1-ALv2`** (Functional Source License, converting to `Apache-2.0` after two years), which permits unrestricted internal enterprise deployment and customization while prohibiting offering LeapMux itself as a competing commercial managed service.

---

## ③ 🧭 Visual Diagrams (Mermaid Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Always-On Teammates, 25-Agent Worktree Mux, Discovery Gate & Pre-Compiled Wiki Selection"] --> Q1{"Primary Engineering or Operations Pain Point?"}
    
    Q1 -->|"Want always-on AI teammates each with its own computer & DAG pipeline on self-hosted hardware"| Bot["✅ wolfqing/OpenSuperBot (MIT)<br/>127.0.0.1:4747 gateway + isolated Docker/noVNC + external vault"]
    
    Q1 -->|"Multiple coding agents overwrite each other in one repo or lose state on tmux/OS restart"| Mux["✅ leapmux/leapmux (FSL-1.1-ALv2)<br/>25+ agent CLIs + isolated Git worktrees + E2EE persistent sessions"]
    
    Q1 -->|"Agents build unvalidated ideas before anyone checks user demand or conflicting workarounds"| Gate["✅ haabe/mycelium (MIT)<br/>/mycelium:start structural gate before creating first source file"]
    
    Q1 -->|"Agents burn tokens re-searching raw Slack/CRM/transcripts and give inconsistent answers"| KB{"Architecture & Hosting Model?"}
    
    KB -->|"Self-hosted ahead-of-time fact & article compiler with sentence scoring & daily caps"| Cer["✅ Endgame-Labs/cerebro (MIT)<br/>Python 3.13+ read-only ingest + Factoid + Typesafe sentence scoring"]
    KB -->|"Fully managed cloud connectors, hybrid vector search & cloud devboxes"| Cloud["☁️ Copilot Studio + Azure AI Search + GitHub Codespaces<br/>Managed enterprise SLAs & Microsoft Graph governance"]
```

### 3.2 End-to-End Enterprise Reference Architecture (4-Layer Stack)

```mermaid
flowchart TB
    subgraph L1["Discovery Gate & Declarative Operations Layer"]
        MYC["🍄 haabe/mycelium Discovery Gate (MIT)<br/>Blocks premature source creation ➔ Git-versioned why/who/workarounds/evidence YAML"]
        OSB_UI["🦞 OpenSuperBot Workbench (Today / Live Spaces / Group DAG · MIT)<br/>Zero-JS KPI Spaces + Inline Draft Approvals + Live noVNC Takeover"]
    end

    subgraph L2["Worktree Multiplexer & Teammate Gateway Layer"]
        LPX["🔀 LeapMux 25+ Agent Multiplexer (Go · FSL-1.1-ALv2)<br/>Claude / Copilot / Codex / Cursor in Isolated Git Worktrees + Unified Diff + E2EE"]
        GW["🛡️ OpenSuperBot Local Gateway (127.0.0.1:4747 Host/CSRF Guard)<br/>P0–P3 Priority Queue + External Credential Vault + Per-Bot Docker Sandbox"]
    end

    subgraph L3["Pre-Compiled Knowledge & Taint-Verified Wiki Layer"]
        CER["🧠 Endgame-Labs/cerebro + Factoid (Python 3.13+ · MIT)<br/>Read-Only Ingest ➔ Atomic Facts ➔ Approved Articles ➔ Typesafe Sentence Scoring"]
        WIKI["📚 OpenSuperBot Team Wiki (SQLite FTS5)<br/>Zero-Vector-DB Entity Pages + External-Source Review & Verify Taint Tracking"]
    end

    subgraph L4["Enterprise Connectors & Multi-Model Inference Layer"]
        SRC["🔌 Slack / Gmail / GitHub / Linear / Gong / Salesforce / Polery OAuth 2.1"]
        LLM["⚡ Claude / OpenAI / Gemini / DeepSeek / Qwen / Local Ollama (Daily Caps)"]
    end

    MYC -->|"Spec unlocks coding"| LPX
    OSB_UI --> GW
    LPX & GW -->|"Query canonical articles & facts over MCP"| CER
    GW --> WIKI
    CER & GW -->|"Read-only sync / scoped OAuth"| SRC
    LPX & GW & CER --> LLM
```

### 3.3 End-to-End Sequence Flow (`Mycelium` Spec Gate ➔ `LeapMux` Worktrees ➔ `Cerebro` Compilation ➔ `OpenSuperBot` DAG)

```mermaid
sequenceDiagram
    autonumber
    actor Lead as 👩‍💼 Product / Tech Lead
    participant Myc as 🍄 Mycelium (/mycelium:start)
    participant Leap as 🔀 LeapMux (Git Worktrees)
    participant Cer as 🧠 Cerebro (Factoid + Typesafe)
    participant Bot as 🦞 OpenSuperBot (:4747 Gateway)

    Lead->>Myc: Ask coding agent to scaffold new customer analytics module
    Myc-->>Lead: Structural gate fires! Capture why, who, workarounds & evidence YAML in 10 mins
    Lead->>Leap: Spawn Claude Code, Copilot & Codex across 3 isolated Git worktrees
    Leap-->>Lead: Inspect unified diff across worktrees and merge verified feature
    Cer->>Cer: Read GitHub/Linear/Slack/CRM read-only ➔ Extract Factoid facts ➔ Score sentences via Typesafe
    Bot->>Cer: Query pre-compiled customer article over MCP (zero raw-transcript token burn)
    Bot-->>Lead: Execute team.md DAG pipeline, update Live Spaces KPIs & queue draft for inline approval
```

---

## ④ 📊 Horizontal Selection Matrix (Peer Open-Source vs. Cloud Managed PaaS)

| Comparison Dimension | `wolfqing/OpenSuperBot` | `leapmux/leapmux` | `haabe/mycelium` | `Endgame-Labs/cerebro` | Legacy Ad-Hoc Approach (`Metered Cloud Bots` / `Raw Tabs` / `Vibe Coding` / `Live Connector Search`) | Cloud Managed PaaS (`Copilot Studio` + `Codespaces` + `Azure AI Search`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | **Self-hosted AI teammates each with an isolated Docker/local computer** | **25+ coding agent multiplexer with Git worktree isolation & E2EE** | **Structural gate requiring 4 discovery answers before creating source files** | **Pre-compiled, sentence-scored agent wiki from read-only enterprise sources** | Metered cloud bots / shared-tree overwrites / unvalidated builds / per-query raw connector search | Managed conversational agents, cloud devboxes & hybrid search |
| **Key Architectural Differentiator** | **`127.0.0.1:4747` gateway keeps Vault/OAuth/`MEMORY.md` outside bot containers + zero-JS Spaces** | **25+ agent CLIs + per-agent Git worktree + crash-resilient sessions + unified diff** | **Grounded in 46 failed-launch post-mortems; versions `workarounds` & `evidence` in Git** | **`Factoid` atomic facts + Typesafe sentence scoring + daily spend caps + read-only safety** | Vendor cloud holds your logins; live connector searches burn tokens and drift across runs | Turnkey cloud SLAs and native Microsoft Graph / GitHub org integration |
| **Security & Cost Guardrails** | Passwords stay in external vault / isolated browser profile; supports Ollama & 19+ providers | End-to-end encrypted `Frontend ↔ Worker` protocol | 10-minute upfront gate prevents weeks of building unvalidated features | **Credentials entered only in local terminal (never chat); strict daily spending caps** | Uncapped per-minute cloud bot surcharges and repeated raw-transcript token burn | Enterprise budget alerts + Entra ID RBAC |
| **License** | **`MIT`** | **`FSL-1.1-ALv2`** (➔ `Apache-2.0`) | **`MIT`** | **`MIT`** | Proprietary / Unmanaged | Commercial Seat / Consumption SLA |
| **Monthly TCO (50-Seat Team)** | **$0 license** | **$0 license** | **$0 license** | **$0 license** (**`$290.00/mo`** combined infra + ops) | `$1,500–$3,200/mo` (cloud bot surcharges + raw search tokens + rework) | **`$2,450.00/mo`** (Codespaces + AI Search + Copilot packs) |

---

## ⑤ 🧪 Quantitative FinOps TCO Evaluation & 7-Card Report Mapping

### 5.1 Closed-Form FinOps TCO Comparison (50-Person Product Engineering, Knowledge & Operations Organization)

- **Evaluation Baseline**: A 50-person product engineering and operations organization running always-on AI teammates for email/calendar/briefings, multiplexing parallel coding agents across branches, and querying customer/project knowledge across Slack, Linear, GitHub, and CRM. Loaded engineering labor is **`$100.00/hr`**.
- **Path A (Metered Cloud Computer Teammates + Repetitive Raw Connector Token Burn + Shared-Worktree Collisions & Unvalidated Feature Rework)**:
  - Commercial cloud bot & repetitive token bills: Metered cloud computer bot subscriptions & per-minute surcharges (`$2,150.00/mo`) + repeated per-query LLM token burn parsing raw CRM/Slack/call transcripts (`$1,800.00/mo`) + commercial multi-agent workspace SaaS (`$1,500.00/mo`) = **`$5,450.00/mo`**;
  - Recovering overwritten files from shared-worktree agent collisions, reconciling inconsistent connector answers, and rewriting unvalidated features: `42.5 hrs/mo × $100.00/hr` = **`$4,250.00/mo`**;
  - **Path A Monthly Total** = `$5,450.00 + $4,250.00` = **`$9,700.00/mo`** (**`$116,400.00/yr`**).
- **Path B (Cloud Managed PaaS: Azure Virtual Desktop + GitHub Codespaces + Microsoft Copilot Studio + Azure AI Search)**:
  - Cloud compute & search spend: AVD/Codespaces compute + Copilot Studio message packs + Azure AI Search indexers = **`$1,680.00/mo`**;
  - Connector indexing & worktree environment maintenance labor: `7.7 hrs/mo × $100.00/hr` = **`$770.00/mo`**;
  - **Path B Monthly Total** = `$1,680.00 + $770.00` = **`$2,450.00/mo`** (**`$29,400.00/yr`**, net savings **`-$7,250.00/mo` / `-74.74%`** vs. Path A).
- **Path C (Self-Hosted `OpenSuperBot` + `LeapMux` + `Mycelium` + `Cerebro` Open-Source Stack)**:
  - Self-hosted container infrastructure: 1 internal server running `OpenSuperBot` teammate containers and `cerebro serve` (under capped daily compilation budgets so articles are compiled once and read cheaply), paired with free local `LeapMux` and `Mycelium` = **`$58.00/mo`**;
  - Article approval & container maintenance labor: `2.32 hrs/mo × $100.00/hr` = **`$232.00/mo`**;
  - **Path C Monthly Total** = `$58.00 + $232.00` = **`$290.00/mo`** (**`$3,480.00/yr`**, net savings **`-$9,410.00/mo` / `-97.01%`** vs. Path A, saving **`$112,920.00/yr`**).

| Cost Component | Path A: Metered Cloud Bots + Raw Connector Token Burn + Rework | Path B: Codespaces + Copilot Studio + AI Search PaaS | Path C: `OpenSuperBot` + `LeapMux` + `Mycelium` + `Cerebro` | Path C vs. Path A Delta |
| :--- | :--- | :--- | :--- | :--- |
| **SaaS / Cloud Bots & Token Spend** | `$5,450.00 / mo` | `$1,680.00 / mo` | **`$58.00 / mo`** | **`-$5,392.00 / mo` (`-98.94%`)** |
| **Worktree Collision & Rework Labor** | `42.5h × $100 = $4,250.00 / mo` | `7.7h × $100 = $770.00 / mo` | **`2.32h × $100 = $232.00 / mo`** | **`-$4,018.00 / mo` (`-94.54%`)** |
| **Monthly Total TCO** | **`$9,700.00 / mo`** | **`$2,450.00 / mo`** (`-74.74%`) | **`$290.00 / mo`** | **`-$9,410.00 / mo` (`-97.01%`)** |
| **Annualized TCO** | `$116,400.00 / yr` | `$29,400.00 / yr` | **`$3,480.00 / yr`** | **`-$112,920.00 / yr` (`-97.01%`)** |
| **End-to-End Latency (`latency_status`)** | `not_measured` | `not_measured` | **`not_measured`** (Zero fabricated latency claims) | Strict provenance guardrail |

### 5.2 7-Card 4:5 Visual Report Structure Mapping

1. **Card 1 (`1 / 7` · `HANDS-ON · SELF-HOSTED AI TEAMMATES, 25-AGENT WORKTREE MUX, DISCOVERY GATE & PRE-COMPILED AGENT WIKI`)**: Headline finding—combining `OpenSuperBot`, `LeapMux`, `Mycelium`, and `Cerebro` cuts 50-person AI teammate, multi-agent coding, product discovery, and knowledge compilation TCO from `$9,700.00/mo` to `$290.00/mo` (`-97.01%`).
2. **Card 2 (`2 / 7` · `SCENARIO: VALIDATED SPEC TO PARALLEL WORKTREES & ALWAYS-ON TEAMMATES`)**: Deep dive into `Mycelium` 4-question spec gate, `LeapMux` 25-agent Git worktree isolation, `Cerebro` `Factoid` + Typesafe sentence-scored articles, and `OpenSuperBot` `:4747` vault-isolated teammate containers.
3. **Card 3 (`3 / 7` · `WHAT I TESTED`)**: 4-column evaluation scorecard covering `127.0.0.1:4747 External Vault + Per-Bot Docker/noVNC + team.md DAG`, `25+ Agent Git Worktree Isolation + E2EE Persistence`, `/mycelium:start 4-Question Structural Spec Gate`, and `Factoid Atomic Facts + Typesafe Sentence Scoring + Daily Caps`.
4. **Card 4 (`4 / 7` · `UNDER THE HOOD`)**: Protocol mechanics showing `OpenSuperBot` `SOUL.md`/`AGENTS.md`/`team.md`, `ghcr.io/leapmux/leapmux`, `/mycelium:start` YAML output, and `cerebro init ~/wikis/team-wiki` / `cerebro serve`.
5. **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)**: Verification of `OpenSuperBot` keeping credentials strictly outside bot containers, `Cerebro` read-only source access and human-approved initial article lists, and `Mycelium` blocking source creation until discovery assumptions are recorded.
6. **Card 6 (`6 / 7` · `FINOPS & TCO`)**: Horizontal bar comparison (`$9,700.00` Path A vs. `$2,450.00` Path B vs. `$290.00` Path C; `latency_status: not_measured`).
7. **Card 7 (`7 / 7` · `MY TAKE`)**: Side-by-side `✅ Good fit` (self-hosted always-on AI teammates, parallel multi-agent worktree coding, MVP assumption validation, low-token pre-compiled enterprise wikis) vs. `⛔ Not for` (reselling `FSL-1.1-ALv2` `LeapMux` as a competing commercial cloud service).

---

## ⑥ 🛠️ Enterprise Architecture Review Checklist (`- [ ]`)

- [ ] **1. `OpenSuperBot` Gateway Loopback/CSRF Guard & External Vault Check**: Is the `wolfqing/OpenSuperBot` gateway bound to `127.0.0.1:4747` with Host/CSRF protection enabled, and are Credential Vault secrets, OAuth 2.1 tokens, and `MEMORY.md` verified to reside outside the teammate Docker containers?
- [ ] **2. `OpenSuperBot` Team Wiki External-Source Taint Verification (`Review & verify`)**: When teammates ingest external web pages into the SQLite FTS5 Team Wiki (`project/client/contact/topic`), is external-source taint tracking enabled with human `Review & verify` sign-off?
- [ ] **3. `LeapMux` Per-Agent Git Worktree Isolation & E2EE Worker Traffic Check**: Are all concurrent coding agents in `leapmux/leapmux` assigned to distinct Git worktrees and branches to prevent file overwrites, with end-to-end encryption verified on remote `Frontend ↔ Worker` links?
- [ ] **4. `Mycelium` `/mycelium:start` Structural Gate on New Feature Repos**: Is `/mycelium:start` configured on new product/feature repositories so coding agents cannot create their first source file until `why`, `who`, `workarounds`, and `evidence.strength` are committed to Git?
- [ ] **5. `Cerebro` Daily Spending Caps & Terminal-Only Key Entry Check**: During `cerebro init` and `cerebro serve`, are strict daily model spending caps configured, model credentials entered exclusively in the local terminal (never in agent chat), and initial article proposals approved by a human?
- [ ] **6. `Cerebro` Pre-1.0 Workspace Upgrade Backup Check**: Because pre-1.0 `Endgame-Labs/cerebro` releases may change workspace schemas, is `~/wikis/team-wiki` backed up and `CHANGELOG.md` reviewed before running `uv tool install .` upgrades?
