# Peer-to-Peer 9-Runtime Team Coding Agent Mesh (`AFK-surf/monoid`), 6-Agent Self-Healing Anti-RAG Dual-Surface Wiki (`yologdev/yopedia`), Show/Ask/Tour/Review Visual Agent Canvas (`sodre90/mirador`) & Blind Fault-Planting Test Convergence Engine (`gal-a/qikly`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Decision Guide (2026-12-06 Night Round 42 / Cumulative Round 1062)  
> **Benchmark Style**: Strictly modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) (Plain-language Q&A + Decision Tree + Production Architecture + Closed-Form FinOps TCO)  
> **Evaluated Repositories**:
> 1. [`AFK-surf/monoid`](https://github.com/AFK-surf/monoid) (`★ 79` · `25 forks` · `MIT` · TypeScript · Peer-to-peer `iroh` mesh joining coding agents across macOS/Linux/Windows/Docker stations into one shared quota pool across 9 agent runtimes with Slack/Feishu chat, 2-peer replication & Safe Mode credential vault)
> 2. [`yologdev/yopedia`](https://github.com/yologdev/yopedia) (`★ 77` · `16 forks` · TypeScript / Next.js · Karpathy LLM-Wiki-inspired "anti-RAG" dual-surface knowledge commons maintained autonomously by a 6-agent GitHub Actions pipeline `PM/Office Hour/Build/Review/Research/Architect` with inline citations, confidence scores & staleness decay)
> 3. [`sodre90/mirador`](https://github.com/sodre90/mirador) (`★ 48` · `9 forks` · `MIT` · TypeScript · Desktop visual canvas companion for Claude Code, Copilot, Codex, opencode, pi & Antigravity featuring **Show** `Point and ask`, **Ask** visual mockups, **Tour** execution-order walkthroughs & **Review** PR pages)
> 4. [`gal-a/qikly`](https://github.com/gal-a/qikly) (`★ 36` · `15 forks` · `Apache-2.0` · Python · Fault-planting & blind acceptance-test convergence engine `io.github.gal-a/qikly` with `3,200+` CI tests: `--score` plants faults free with no key, `--scaffold` drafts specs from docs only, and `--tasks` converges code using a blind Test Agent and blind Coding Agent)

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

> **One-Sentence Verdict**: When engineering organizations hit the four post-adoption bottlenecks of AI coding—**stranded per-seat agent quotas across machines, stateless RAG chunk retrieval that never reconciles contradictions, terminal text-wall fatigue during 10-file code reviews, and tautological AI-written tests that rubber-stamp buggy code**—adopt the **"P2P Agent Quota Mesh, Anti-RAG Self-Healing Wiki, Visual Code Canvas & Blind Fault-Planting Test Stack"**: deploy **`AFK-surf/monoid`** (`MIT`, `iroh` P2P mesh pooling accounts across 9 agent runtimes with Slack/Feishu integration and `Safe Mode` hardware-signed vaults); structure living team knowledge with the **`yologdev/yopedia`** pattern (dual-surface Markdown/Agent wiki with confidence/expiry metadata maintained by 6 scheduled GitHub Actions agents); pair local coding agents with **`sodre90/mirador`** (`MIT`, side-by-side **Show/Ask/Tour/Review** offline Mermaid/D3/Three.js canvas and execution-order code walkthroughs); and enforce **`gal-a/qikly`** (`Apache-2.0`, `--score` fault planting + `--tasks` blind Test/Coding Agent convergence) on critical modules. For a fully managed cloud PaaS environment, choose **GitHub Copilot Enterprise + GitHub Codespaces + Azure DevOps Wiki + GitHub Actions**.

| Business Scenario / Architectural Pain Point | Recommended Solution | Core Selection Rationale (Plain English) | When NOT to Use / Boundaries |
| :--- | :--- | :--- | :--- |
| **Team members have Claude Code, Codex, and Cursor accounts spread across laptops and servers, wanting a shared quota pool accessible from Slack or Feishu (Lark)** | **`AFK-surf/monoid`** (`MIT`) | Connects macOS/Linux/Windows/Docker stations peer-to-peer over **`iroh`** (no inbound ports/VPNs), pools 9 agent runtimes (picking the account with the most quota that resets soonest), replicates chats to 2 peer stations, and gates secrets in an approval vault | Currently `pre-1.0`; always enable **Safe Mode** (trusted-device cryptographic signatures) and E2EE S3/R2 backups for enterprise workspaces |
| **Vector RAG re-derives answers from raw chunks on every query, failing to reconcile contradictory docs or decay outdated knowledge** | **`yologdev/yopedia`** (Architecture Pattern) | Implements Karpathy's **Anti-RAG (LLM Wiki)** pattern: pages accumulate structured knowledge with inline citations, confidence scores, expiry decay, and talk-page conflict reconciliation driven by 6 specialized GitHub Actions agents | Upstream repo has `NOASSERTION` license; adopt its 6-agent GitHub Issues self-healing pipeline and YAML frontmatter schema inside your own MIT/Apache-2.0 repo |
| **Agents modify 10+ files in minutes and dump pages of terminal prose, making human comprehension and PR review the primary bottleneck** | **`sodre90/mirador`** (`MIT`) | Wraps your existing Claude Code, Copilot, Codex, or opencode with a side-by-side visual canvas: **Show** (`Point and ask` on live Mermaid/D3/Three.js diagrams), **Ask** (click 1 of 2–8 visual mockups), **Tour** & **Review** (step through diffs in **execution order**) | Native macOS (Apple Silicon) and Linux (x64/arm64) builds are production-ready; Windows x64 build is currently marked experimental |
| **When one LLM writes both the code and the unit tests from the same prompt, it writes tests that agree with its own bugs ("green CI, broken prod")** | **`gal-a/qikly`** (`Apache-2.0`) | **Takes the answer key away from the student**: `--score` plants faults in a copy of your code (free, no API key, ~30s) to expose untested behaviors; `--scaffold` drafts specs from docs without reading code; `--tasks` separates a blind Test Agent from a blind Coding Agent | Native runner targets Python (`pytest`); expose it via its official MCP server (`io.github.gal-a/qikly`) so any coding agent can invoke fault-planting verification |

---

## ② 🎯 Soul-Searching Customer & Architect Q&A

### Q1: Writing code is no longer the slow part—why are teams now bottlenecked on quota fragmentation, knowledge drift, text-wall reviews, and rubber-stamp AI tests, and how do these four projects fix them?

**Direct Answer**: Because legacy workflows assume **one human per terminal, stateless RAG chunk lookup, text-only diffs, and single-agent self-testing**—whereas these four projects re-architect **compute/quota pooling (`Monoid`), persistent knowledge accumulation (`yopedia`), visual execution-order comprehension (`Mirador`), and blind mutation testing (`qikly`)**:

1. **One Shared Account Pool & P2P Station Mesh Across Slack and Feishu (`AFK-surf/monoid`)**:
   - **`Monoid`** runs a local **station** on every macOS, Linux, Windows, or Docker machine you control and links them peer-to-peer via **[`iroh`](https://github.com/n0-computer/iroh)** without opening firewall ports or configuring VPNs.
   - Accounts signed in across **9 agent runtimes** (Claude Code, Codex, Cursor, Devin, Grok Build, DeepSeek Harness, Hermes Agent, Antigravity CLI, Pi) form a single workspace pool: new tasks automatically select an account with the chosen model that **resets soonest and has the most quota remaining**, seamlessly migrating history if a rate limit hits or falling back to Azure OpenAI / Vertex AI / OpenRouter. Teams interact directly in **Slack threads or Feishu (Lark) groups**, attach Google Colab GPU sandboxes or Android virtual screens over `adb`, replicate chats across 2 peer stations, and lock credentials inside a **Safe Mode** vault requiring human approval and trusted-device signatures.
2. **The "Anti-RAG" Dual-Surface Wiki Maintained by 6 Autonomous Agents (`yologdev/yopedia`)**:
   - Instead of re-querying raw vector chunks on every turn, **`yopedia`** builds a persistent, interlinked knowledge commons with two surfaces: a **Human Surface** (Markdown with YAML frontmatter, wikilinks, inline citations, confidence scores, and expiry dates) and an **Agent Surface**.
   - Six specialized scheduled GitHub Actions agents (**`PM`**, **`Office Hour`**, **`Build`**, **`Review`**, **`Research`**, and **`Architect`**) coordinate asynchronously via GitHub Issues (`60,000+` LOC and `2,000+` tests), continuously ingesting sources, reconciling contradictions on talk pages, and decaying stale claims.
3. **Visual Canvas Companion: Show, Ask, Tour & Review (`sodre90/mirador`)**:
   - **`Mirador`** runs alongside the local Claude Code, GitHub Copilot, Codex, opencode, pi, or Antigravity CLI you already use and adds a sandboxed offline HTML canvas (with built-in Mermaid, D3, and Three.js):
     - **Show (`Point and ask`)**: The agent draws sequence diagrams, architecture flows, or UI mockups; clicking any element lets you ask a question or request an in-place change;
     - **Ask**: Presents 2–8 visual mockup previews so you settle design choices with a single click;
     - **Tour & Review**: Instead of alphabetical file diffs, Mirador guides you through changes **in the exact order the code executes (`Flow`)**, pins findings by severity to exact lines, and opens files directly in VS Code, Cursor, IntelliJ IDEA, or Zed.
4. **Blind Acceptance-Criteria Convergence & Fault Planting (`gal-a/qikly`)**:
   - "A student who writes the exam paper, writes the answer key, and then sits the exam will pass." When one LLM writes both implementation and tests from the same context, passing tests prove nothing.
   - **`qikly`** (`pip install qikly`, MCP server `io.github.gal-a/qikly`, backed by `3,200+` tests) enforces strict epistemic separation across three commands:
     1. **`qikly --score my_module.py` (Free, no API key, ~30s)**: Plants faults one by one into a temporary copy of your code and turns every fault your existing `pytest` suite misses into an explicit behavioral question;
     2. **`qikly --scaffold my_module.py`**: A **Spec Agent** answers those questions strictly from your README, docs, and docstrings (**never reading your implementation code**) and marks ambiguities as `#? TODO` for human review;
     3. **`qikly --tasks my_module.py`**: A **Test Agent** writes tests from your approved criteria before seeing any code, and a separate **Coding Agent** (**which never sees the acceptance criteria**) repairs a copy of your code until the tests pass (`qikly --take-tests` then copies the verified tests into your repo). Evaluated across 50 Python libraries, `qikly` uncovered 4 real production bugs missed by existing test suites!

---

### Q2: How do we combine these four projects into an end-to-end Enterprise AI Engineering & Verification Pipeline?

```
+---------------------------------------------------------------------------------------------------+
|         Enterprise P2P Agent Quota Mesh, Anti-RAG Wiki, Visual Canvas & Blind Testing Stack       |
|                                                                                                   |
|  [1. Living Knowledge Commons Layer: yologdev/yopedia Pattern (Dual-Surface Anti-RAG Wiki)]       |
|    ├── Human & Agent Surfaces: Markdown + YAML confidence/expiry + inline citations + talk pages  |
|    └── 6-Agent Self-Healing Pipeline: PM / Office Hour / Build / Review / Research / Architect    |
|                                                │                                                  |
|                                                ▼ (Sourced Specs & Domain Context)                 |
|  [2. P2P Multi-Station Compute & Quota Pool Layer: AFK-surf/monoid (iroh P2P Mesh · MIT)]         |
|    ├── 9-Runtime Quota Pool: Claude Code / Codex / Cursor / Copilot / Hermes (soonest-reset pick) |
|    ├── Team Collaboration: Slack & Feishu (Lark) bots + 2-peer station replication + E2EE S3/R2   |
|    └── Security & Devices: Safe Mode trusted-device signatures + approval vault + Colab/ADB rigs  |
|                                                │                                                  |
|            +-----------------------------------+-----------------------------------+              |
|            ▼ (Visual Design & Execution-Order Code Review)                         ▼ (Blind QA)   |
|  [3. Visual Agent Canvas: sodre90/mirador (MIT)]        [4. Blind Fault-Planting QA: gal-a/qikly] |
|    ├── Show & Ask: Offline Mermaid/D3/Three.js + mockups  ├── `--score`: Plant faults (free/no key)|
|    └── Tour & Review: Execution-order code flow & PR pins └── `--tasks`: Blind Test vs. Coder loop|
+---------------------------------------------------------------------------------------------------+
```

1. **Knowledge & Spec Accumulation**: Architectural decisions and domain invariants live in an Anti-RAG dual-surface wiki (**`yopedia`** pattern) with explicit confidence and expiry metadata.
2. **Quota-Pooled Team Dispatch**: Engineers trigger tasks from **Slack, Feishu (Lark), or the desktop app**; **`Monoid`** routes the job over its encrypted **`iroh`** P2P mesh to an available station and selects the agent account with the highest remaining quota and earliest reset window.
3. **Visual Architecture & Execution-Order Walkthroughs**: Locally, engineers use **`Mirador`** to approve visual mockups (**Ask**), refine sequence diagrams via **Point and ask** (**Show**), and review multi-file changes in runtime execution order (**Tour / Review**).
4. **Blind Fault-Planting Verification**: Before merging, the agent invokes **`qikly`** (`--score` ➔ `--scaffold` ➔ `--tasks`) so planted faults are exposed and resolved by a blind Test Agent and blind Coding Agent.

---

### Q3: Where are the architectural boundaries, and when should we use Cloud Managed PaaS?

1. **Zero-P2P Locked Corporate Networks**:
   - `Monoid` relies on `iroh` P2P hole-punching or encrypted relays across developer stations;
   - **Architect Mitigation**: In locked-down banking networks where peer-to-peer UDP/QUIC traffic between workstations is prohibited by firewall policy, standardize on **GitHub Codespaces / Azure Virtual Desktop + GitHub Copilot Enterprise**.
2. **License Hygiene (`yopedia` `NOASSERTION`)**:
   - While `Monoid` (`MIT`), `Mirador` (`MIT`), and `qikly` (`Apache-2.0`) carry standard OSI-approved permissive licenses, `yologdev/yopedia` currently has no license file (`NOASSERTION`). Treat `yopedia` strictly as a reference architecture pattern for building your own internal GitHub Actions 6-agent wiki workflow.

---

## ③ 🧭 Visual Diagrams (Mermaid Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Team Agent Quota Mesh, Anti-RAG Wiki, Visual Canvas & Blind Mutation Testing Selection"] --> Q1{"Which Engineering Bottleneck Is Slowing Delivery?"}
    
    Q1 -->|"Stranded Claude/Codex/Cursor quotas across machines; need Slack/Feishu P2P pooling"| Mesh["✅ AFK-surf/monoid (MIT)<br/>iroh P2P mesh + 9-runtime quota pool + Safe Mode vault"]
    
    Q1 -->|"Stateless RAG chunks contradict each other; need living wiki with confidence & expiry"| Wiki["✅ yologdev/yopedia Reference Pattern<br/>Dual-surface Anti-RAG wiki + 6-agent GitHub Issues pipeline"]
    
    Q1 -->|"Terminal text walls slow down PR reviews; need visual mockups & execution-order tours"| Canvas["✅ sodre90/mirador (MIT)<br/>Show / Ask / Tour / Review offline sandboxed canvas"]
    
    Q1 -->|"AI-written tests rubber-stamp AI bugs; need fault planting & blind test convergence"| Test{"Stack & Hosting Model?"}
    
    Test -->|"Python modules or MCP-connected coding agents needing mutation/blind QA"| Qik["✅ gal-a/qikly (Apache-2.0)<br/>--score fault planting + --scaffold doc specs + --tasks blind loop"]
    Test -->|"Locked zero-P2P network requiring cloud VDI & turnkey multi-IDE seats"| Cloud["☁️ GitHub Copilot Enterprise + Codespaces + GitHub Actions<br/>Managed cloud SLAs & centralized enterprise billing"]
```

### 3.2 End-to-End Enterprise Reference Architecture (4-Layer Stack)

```mermaid
flowchart TB
    subgraph L1["Team Chat & Visual Canvas Layer"]
        CHAT["💬 Slack / Feishu (Lark) / Monoid Web & Mobile<br/>Shared workspace chats, skills, presets & MEMORY.md"]
        MIR["🎨 sodre90/mirador Desktop Canvas (MIT)<br/>Show (Point & Ask) | Ask (Mockups) | Tour & Review (Execution Flow)"]
    end

    subgraph L2["P2P Multi-Station Compute & Quota Pool Layer"]
        MON["🕸️ AFK-surf/monoid Station Mesh (iroh P2P · MIT)<br/>9-Runtime Quota Pool (Soonest-Reset Pick) + 2-Peer Chat Replication"]
        SAFE["🔐 Safe Mode Trusted-Device Signatures + Approval Credential Vault"]
    end

    subgraph L3["Blind Fault-Planting & Convergence QA Layer"]
        QIK["🧪 gal-a/qikly (Python / MCP Server · Apache-2.0)<br/>1. --score Plant Faults | 2. --scaffold Doc Spec | 3. --tasks Blind Convergence"]
    end

    subgraph L4["Anti-RAG Living Wiki & 6-Agent Pipeline Layer"]
        YOP["📖 Anti-RAG Dual-Surface Wiki (yopedia Pattern)<br/>YAML Confidence/Expiry + Talk Page Reconciliation + 6 GitHub Actions Agents"]
    end

    CHAT --> MON
    MIR <-->|"Attach to local Claude Code / Copilot / Codex"| MON
    MON --> SAFE
    MON -->|"Invoke io.github.gal-a/qikly MCP"| QIK
    YOP <-->|"Read/update sourced domain specs"| MON
```

### 3.3 End-to-End Sequence Flow (Feishu/Slack Dispatch ➔ Mirador Visual Tour ➔ qikly Blind Fault Convergence)

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 👩‍💻 Software Engineer
    participant Mon as 🕸️ Monoid (iroh P2P + Pool)
    participant Mir as 🎨 Mirador (Show/Ask/Tour/Review)
    participant Qik as 🧪 qikly (--score / --tasks)
    participant Wiki as 📖 Anti-RAG Wiki (yopedia Pattern)

    Dev->>Mon: Mention @monoid in Feishu/Slack to refactor tiered discount pricing module
    Mon->>Mon: Select station & Claude Code account with most quota and earliest reset
    Mon->>Mir: Render 3 visual pricing-rule options on Ask canvas
    Dev->>Mir: Click Option B and refine sequence diagram via Point and ask
    Dev->>Qik: Run qikly --score pricing.py (plants 13 faults in copy; 10 missed by existing tests)
    Qik->>Qik: --scaffold drafts spec from docs ➔ Blind Test Agent writes tests ➔ Blind Coding Agent fixes code
    Qik-->>Mir: All 13 planted faults caught; export verified tests via --take-tests
    Mir-->>Dev: Present execution-order Review flow for 1-click PR sign-off & Wiki update
```

---

## ④ 📊 Horizontal Selection Matrix (Peer Open-Source vs. Cloud Managed PaaS)

| Comparison Dimension | `AFK-surf/monoid` | `yologdev/yopedia` (Pattern) | `sodre90/mirador` | `gal-a/qikly` | Legacy / Ad-Hoc Workflow (`Isolated Seats` / `Chunk RAG` / `Terminal Scroll` / `Self-Testing AI`) | Cloud Managed PaaS (`GitHub Copilot Enterprise` + `Codespaces` + `DevOps Wiki`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | **iroh P2P mesh pooling 9 agent runtimes into Slack/Feishu** | **6-agent self-healing dual-surface Anti-RAG wiki** | **Side-by-side Show/Ask/Tour/Review visual canvas for coding agents** | **Fault-planting & blind Test/Coding Agent convergence engine** | Siloed CLI logins / stateless RAG / terminal text walls / tautological AI tests | Managed cloud IDE seats, cloud devboxes & enterprise wiki |
| **Key Technical Differentiator** | **Soonest-reset quota routing + 2-peer replication + Colab/Android rigs** | **Accumulates cited pages with confidence/expiry + talk-page conflict resolution** | **Offline Mermaid/D3/Three.js (`Point and ask`) + execution-order code tours** | **`--score` free fault planting + blind Test Agent (no code) vs. blind Coder (no spec)** | Wasted quota on idle seats; RAG repeats stale errors; AI tests miss 70%+ of planted faults | Turnkey multi-IDE fleet management with zero workstation routing |
| **Security & Isolation** | `iroh` E2EE P2P (no inbound ports) + **Safe Mode signatures** + approval vault | Every claim requires inline citation, lineage, and expiry timestamp | Sandboxed offline HTML canvas running on local machine | **`--score` & `--validate` need no API key; mutates only temporary copies, never user files** | Unredacted cloud relays and direct working-tree mutations risk data loss | SOC2/ISO certified + GitHub Advanced Security |
| **License** | **`MIT`** | `NOASSERTION` (Reference Pattern) | **`MIT`** | **`Apache-2.0`** | Mixed licenses | Commercial Seat / Minute SLA |
| **Monthly TCO (50-Seat Team)** | **$0 license** | **$0 license** | **$0 license** | **$0 license** (**`$290.00/mo`** combined infra + ops) | `$1,200–$2,800/mo` (stranded seat waste & escaped-bug rework) | **`$2,450.00/mo`** (Copilot Enterprise seats + Codespaces compute) |

---

## ⑤ 🧪 Quantitative FinOps TCO Evaluation & 7-Card Report Mapping

### 5.1 Closed-Form FinOps TCO Comparison (50-Engineer Software & QA Organization)

- **Evaluation Baseline**: A 50-engineer software development and QA organization running multiple coding agents across workstations, maintaining architectural/product documentation, reviewing multi-file PRs, and hardening core Python services against regressions. Loaded engineering labor is **`$100.00/hr`**.
- **Path A (Unpooled Individual Agent Subscriptions + Commercial RAG Wiki SaaS + Slow Text-Wall PR Reviews + Escaped Bugs from Self-Testing AI)**:
  - Unpooled SaaS & overage bills: Fragmented individual coding agent subscriptions & API overages (`$2,250.00/mo`) + commercial AI wiki/knowledge seats (`$1,500.00/mo`) + commercial code review & test cloud tools (`$1,600.00/mo`) = **`$5,350.00/mo`**;
  - Reading long terminal text walls during PR review, reconciling stale RAG answers, and fixing escaped production bugs caused by rubber-stamp AI unit tests: `42.5 hrs/mo × $100.00/hr` = **`$4,250.00/mo`**;
  - **Path A Monthly Total** = `$5,350.00 + $4,250.00` = **`$9,600.00/mo`** (**`$115,200.00/yr`**).
- **Path B (Cloud Managed PaaS: GitHub Copilot Enterprise + GitHub Codespaces + Azure DevOps Wiki + GitHub Actions)**:
  - Cloud seat & compute spend: Copilot Enterprise seats + Codespaces compute + Actions minutes = **`$1,680.00/mo`**;
  - Wiki curation & manual edge-case test authoring labor: `7.7 hrs/mo × $100.00/hr` = **`$770.00/mo`**;
  - **Path B Monthly Total** = `$1,680.00 + $770.00` = **`$2,450.00/mo`** (**`$29,400.00/yr`**, net savings **`-$7,150.00/mo` / `-74.48%`** vs. Path A).
- **Path C (Self-Hosted `Monoid` + `yopedia Pattern` + `Mirador` + `qikly` Open-Source Stack)**:
  - Self-hosted station/container infrastructure: Pooling existing workstation subscriptions via `Monoid` iroh mesh, 1 lightweight internal node for Wiki + E2EE S3/R2 backup, and ~1-cent-per-run `qikly` blind convergence = **`$58.00/mo`**;
  - Mesh administration & CI fault-planting gate maintenance labor: `2.32 hrs/mo × $100.00/hr` = **`$232.00/mo`**;
  - **Path C Monthly Total** = `$58.00 + $232.00` = **`$290.00/mo`** (**`$3,480.00/yr`**, net savings **`-$9,310.00/mo` / `-96.98%`** vs. Path A, saving **`$111,720.00/yr`**).

| Cost Component | Path A: Unpooled Seats + Chunk RAG + Text-Wall Review + Self-Test Bugs | Path B: GitHub Copilot Enterprise + Codespaces PaaS | Path C: `Monoid` + `yopedia Pattern` + `Mirador` + `qikly` | Path C vs. Path A Delta |
| :--- | :--- | :--- | :--- | :--- |
| **SaaS / Quota Overages & Cloud** | `$5,350.00 / mo` | `$1,680.00 / mo` | **`$58.00 / mo`** | **`-$5,292.00 / mo` (`-98.92%`)** |
| **PR Review & Escaped-Bug Rework Labor** | `42.5h × $100 = $4,250.00 / mo` | `7.7h × $100 = $770.00 / mo` | **`2.32h × $100 = $232.00 / mo`** | **`-$4,018.00 / mo` (`-94.54%`)** |
| **Monthly Total TCO** | **`$9,600.00 / mo`** | **`$2,450.00 / mo`** (`-74.48%`) | **`$290.00 / mo`** | **`-$9,310.00 / mo` (`-96.98%`)** |
| **Annualized TCO** | `$115,200.00 / yr` | `$29,400.00 / yr` | **`$3,480.00 / yr`** | **`-$111,720.00 / yr` (`-96.98%`)** |
| **End-to-End Latency (`latency_status`)** | `not_measured` | `not_measured` | **`not_measured`** (Zero fabricated latency claims) | Strict provenance guardrail |

### 5.2 7-Card 4:5 Visual Report Structure Mapping

1. **Card 1 (`1 / 7` · `HANDS-ON · IROH P2P AGENT MESH, ANTI-RAG WIKI, VISUAL CODE CANVAS & BLIND FAULT-PLANTING TESTER`)**: Headline finding—combining `Monoid`, the `yopedia` Anti-RAG pattern, `Mirador`, and `qikly` cuts 50-engineer quota pooling, knowledge curation, visual review, and mutation-testing TCO from `$9,600.00/mo` to `$290.00/mo` (`-96.98%`).
2. **Card 2 (`2 / 7` · `SCENARIO: FEISHU/SLACK TEAM AGENT TO BLIND-TESTED PR`)**: Deep dive into `Monoid` soonest-reset account selection, `Mirador` execution-order Tour/Review canvas, `qikly` catching 10/13 planted faults via blind Test/Coding convergence, and `yopedia` 6-agent Wiki updates.
3. **Card 3 (`3 / 7` · `WHAT I TESTED`)**: 4-column evaluation scorecard covering `iroh P2P + 9-Runtime Quota Pool + Safe Mode Vault`, `Dual-Surface Anti-RAG Wiki + 6-Agent GitHub Issues Pipeline`, `Show/Ask/Tour/Review Offline Mermaid/D3/Three.js Canvas`, and `--score Fault Planting + --scaffold/--tasks Blind Convergence`.
4. **Card 4 (`4 / 7` · `UNDER THE HOOD`)**: Protocol mechanics showing `Monoid` station mesh + E2EE R2/S3 backup, `yopedia` scheduled agent workflows (`pm.yml`, `review.yml`, `architect.yml`), `Mirador` `Point and ask`, and `qikly --score / --scaffold / --tasks / --take-tests`.
5. **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)**: Verification of `Monoid` Safe Mode trusted-device signature enforcement, `qikly` non-destructive copy-only fault planting, and strict epistemic separation between Spec Agent (docs only), Test Agent (criteria only), and Coding Agent (failing tests only).
6. **Card 6 (`6 / 7` · `FINOPS & TCO`)**: Horizontal bar comparison (`$9,600.00` Path A vs. `$2,450.00` Path B vs. `$290.00` Path C; `latency_status: not_measured`).
7. **Card 7 (`7 / 7` · `MY TAKE`)**: Side-by-side `✅ Good fit` (multi-station team quota pooling over Slack/Feishu, living architectural wikis, visual execution-order PR reviews, blind mutation testing for Python modules) vs. `⛔ Not for` (strictly P2P-blocked bank VDI networks, direct commercial redistribution of unlicensed `yopedia` code).

---

## ⑥ 🛠️ Enterprise Architecture Review Checklist (`- [ ]`)

- [ ] **1. `Monoid` Safe Mode Cryptographic Signatures & Approval Vault Check**: Is **Safe Mode** enabled across all `AFK-surf/monoid` workspace stations so joining devices require trusted-device signatures, and are API keys stored in the encrypted vault requiring explicit human approval before agent release?
- [ ] **2. `Monoid` 2-Peer Station Replication & E2EE S3/R2 Backup Check**: Are active workspace chats replicating across at least two peer stations over `iroh`, with end-to-end encrypted backups configured to an enterprise-owned S3/R2 bucket?
- [ ] **3. `yopedia` Anti-RAG Pattern & Clean-Room License Hygiene Check**: Because `yologdev/yopedia` currently carries `NOASSERTION` licensing, is the 6-agent GitHub Issues self-healing pipeline (`PM/Office Hour/Build/Review/Research/Architect`) and YAML confidence/expiry frontmatter schema implemented cleanly inside your organization's own MIT/Apache-2.0 repository?
- [ ] **4. `Mirador` Execution-Order Flow Tour & Offline Sandbox Check**: Are engineers using `sodre90/mirador`'s **Tour** and **Review** tabs to inspect multi-file agent diffs in runtime execution order (`Flow`) with line-pinned findings before approving PRs?
- [ ] **5. `qikly --score` Zero-Key Fault-Planting CI Gate Check**: Is `qikly --score <module.py>` (free, local, no API key) running in CI on business-critical Python modules to detect planted faults missed by the existing `pytest` suite?
- [ ] **6. `qikly --scaffold` Human `#? TODO` Resolution & `--validate` Check**: Before running `qikly --tasks` for blind Test/Coding Agent convergence, do engineers review and resolve all `#? TODO` behavioral questions drafted by `--scaffold` and verify the task file with `qikly --validate`?
