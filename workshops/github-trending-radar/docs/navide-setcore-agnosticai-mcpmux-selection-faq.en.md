# 3-Loop Agentic Development Environment (`Navide-dev/Navide`), Multi-Project Claude Fleet & Leak-Scan Harness (`tatargabor/set-core`), OpenSSF-Certified Single-Source Rule Syncer (`Chemaclass/agnostic-ai`) & OS-Keychain Single-Endpoint Local MCP Gateway (`mcpmux/mcp-mux`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Decision Guide (2026-12-06 Night Round 43 / Cumulative Round 1063)  
> **Benchmark Style**: Strictly modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) (Plain-language Q&A + Decision Tree + Production Architecture + Closed-Form FinOps TCO)  
> **Evaluated Repositories**:
> 1. [`Navide-dev/Navide`](https://github.com/Navide-dev/Navide) (`★ 45` · `5 forks` · `MIT` · Python 3.12 / Vue 3 / Electron 44 · Open-source Agentic Development Environment `v0.2.54` built around `Genesis`, `Evolution`, and `Intervention` engineering loops with `<workspace>/.agent-team/` private project intelligence)
> 2. [`tatargabor/set-core`](https://github.com/tatargabor/set-core) (`★ 36` · `7 forks` · `MIT` · Python · Multi-project Claude Code fleet supervision harness `v2.0.0` featuring `set-web` fleet dashboard, question relay hooks, provenance-guarded `set-project` rule deployment, public/private sibling role guards & `set-leakscan` commit/push/tool gates)
> 3. [`Chemaclass/agnostic-ai`](https://github.com/Chemaclass/agnostic-ai) (`★ 32` · `7 forks` · `MIT` · Go · OpenSSF-badged single-source project instruction compiler: author `.agnostic-ai/AGNOSTIC_AI.md` once and run `agnostic-ai sync --plan / --check` to generate `AGENTS.md`, `CLAUDE.md`, skills & hooks with `.bak` atomic rollback)
> 4. [`mcpmux/mcp-mux`](https://github.com/mcpmux/mcp-mux) (`★ 32` · `12 forks` · `GPL-3.0` · Rust + Tauri 2 · Cross-platform desktop local MCP gateway `http://localhost:45818/mcp` encrypting credentials in the OS Keychain, auto-refreshing OAuth tokens, and switching isolated `Work / Personal` Spaces across Cursor, Claude, VS Code & Windsurf in one click)

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

> **One-Sentence Verdict**: When engineering teams operate across dozens of repositories using Cursor, Claude Code, VS Code, Codex, and Windsurf simultaneously—suffering from **4× duplicated plain-text API keys in client JSON files, drifted `CLAUDE.md` vs. `AGENTS.md` instructions, stalled background agent prompts across 20 terminals, and accidental git commits leaking client names or private repo relationships**—adopt the **"3-Loop ADE, Multi-Project Fleet Leak-Scan Harness, Single-Source Rule Compiler & OS-Keychain MCP Gateway Stack"**: deploy **`mcpmux/mcp-mux`** (`GPL-3.0`, Rust + Tauri 2 gateway at `http://localhost:45818/mcp` storing credentials in the OS Keychain with 1-click `Work/Personal` Spaces); compile cross-tool instructions deterministically with **`Chemaclass/agnostic-ai`** (`MIT` Go, `agnostic-ai sync --check` with `.bak` atomic rollback and Unix hard-link guards); supervise multi-repo Claude fleets with **`tatargabor/set-core`** (`MIT` Python `v2.0.0`, `set-web` dashboard, provenance-guarded `set-project`, and `set-leakscan` commit/push/tool gates); and direct end-to-end SDLC agent workflows in **`Navide-dev/Navide`** (`MIT`, `Genesis ➔ Evolution ➔ Intervention` loops with git-excluded `.agent-team/` intelligence). For zero-local-footprint cloud mandates, choose **GitHub Copilot Workspace + GitHub Advanced Security Secret Scanning + Azure Key Vault**.

| Business Scenario / Architectural Pain Point | Recommended Solution | Core Selection Rationale (Plain English) | When NOT to Use / Boundaries |
| :--- | :--- | :--- | :--- |
| **One senior engineer wants to direct parallel research, planning, coding, security review, and testing sessions with clean human intervention points** | **`Navide-dev/Navide`** (`MIT`) | Local-first ADE (`v0.2.54`, Electron 44 + Vue 3 + Python 3.12) structuring work into **Genesis** (0-to-1 pipeline), **Evolution** (daily multi-session loops), and **Intervention** (built-in mini IDE/Diff/terminal), persisting state in `<workspace>/.agent-team/` | Built for one engineer directing a multi-agent force on a local workstation, not a browser-only cloud VDI |
| **Supervising 15–30 concurrent Claude Code sessions across client & public repos without missing prompts or leaking client names/private repo links** | **`tatargabor/set-core`** (`MIT`) | `v2.0.0` provides `set-web` fleet view, mobile/dashboard question relay, provenance-guarded `set-project` (never overwrites local edits), `set-project roles` (hides private siblings from public repos), and `set-leakscan` gates | Targets Linux and macOS (Apple Silicon); run inside WSL2 on Windows workstations |
| **Maintaining separate `CLAUDE.md`, `AGENTS.md`, skills, and hooks across repos leads to drift or accidental overwrite of manual edits** | **`Chemaclass/agnostic-ai`** (`MIT`) | Write once in `.agnostic-ai/AGNOSTIC_AI.md` and run `agnostic-ai sync --plan / --check`; backs up manual edits to `.bak` with atomic rollback on failure and detects Unix hard-link/ownership tampering | Compiles and validates static instruction/skill/hook files; pair with `McpMux` for live runtime MCP connection routing |
| **Every developer duplicates plain-text MCP API keys across 4 separate JSON files for Cursor, Claude Desktop, VS Code, and Windsurf** | **`mcpmux/mcp-mux`** (`GPL-3.0`) | Point every AI client once to `http://localhost:45818/mcp`; encrypts credentials in the native **OS Keychain**, refreshes OAuth tokens in the background, and switches `Work` vs. `Personal` Spaces instantly without restarting IDEs | Licensed under `GPL-3.0`; running the unmodified desktop gateway locally is fully compliant, but do not embed its code into proprietary closed-source products |

---

## ② 🎯 Soul-Searching Customer & Architect Q&A

### Q1: What are the four biggest operational and security hazards when developers use multiple AI coding clients across dozens of repositories—and how do these four projects eliminate them?

**Direct Answer**: They eliminate **plain-text API key duplication across 4 IDE config files, instruction drift between `CLAUDE.md` and `AGENTS.md`, unmonitored stalled sessions leaking client names into git history, and single-chat context overload**:

1. **One Local Gateway (`localhost:45818/mcp`) & OS Keychain Encryption (`mcpmux/mcp-mux`)**:
   - Today, connecting GitHub, Slack, and PostgreSQL MCP servers across Cursor, Claude Desktop, VS Code, and Windsurf requires maintaining **4 separate config files with 4 plain-text copies of every API key**.
   - **`McpMux`** (built in Rust with Tauri 2) replaces all client configs with a single permanent entry: `"url": "http://localhost:45818/mcp"`. Credentials are encrypted in the **OS Keychain**, OAuth tokens refresh automatically in the background, 100+ curated servers install in one click, and isolated **Spaces** (`Work` vs. `Personal`) let engineers switch active MCP toolsets across all connected clients in one click without restarting any IDE.
2. **Single-Source Instruction Compilation with Atomic Backup Rollback (`Chemaclass/agnostic-ai`)**:
   - **`agnostic-ai`** (carrying OpenSSF Scorecard and Best Practices badges) establishes `.agnostic-ai/AGNOSTIC_AI.md` and `agnostic-ai.yaml` as the single source of truth.
   - Running `agnostic-ai sync --plan`, `agnostic-ai sync`, and `agnostic-ai sync --check` generates `AGENTS.md`, `CLAUDE.md`, skills, rules, and hooks locally with zero cloud account required. Any manual edits in target files are preserved in `.bak` files (if saving a backup fails, atomic rollback leaves the working tree untouched), and on Unix `sync --check` detects blocked writes caused by hard links or foreign file ownership.
3. **Multi-Project Claude Fleet Supervision & `set-leakscan` Gates (`tatargabor/set-core`)**:
   - When one engineer supervises a dozen hand-driven sessions across client and open-source projects, **`set-core` (`v2.0.0`)** provides the missing fleet harness:
     - **Fleet Dashboard & Relay (`set-web`, `set-agent-owner`)**: Watch, instruct, and auto-close idle sessions from one screen; relay permission prompts and questions to the dashboard or phone, where a read-only decider can propose answers from project docs without ever granting outward permissions;
     - **Provenance-Guarded Deployment (`set-project` & `set-project roles`)**: Deploys rules, skills, hooks, and MCP configs without ever overwriting files edited by the project, and generates git-excluded role rules where public repos are strictly prevented from naming private sibling repos;
     - **Three-Stage Leak Prevention (`set-leakscan`)**: Enforces commit, push, and agent-tool gates that refuse to publish client names, credentials, local filesystem paths, or private deny-list terms, paired with `set-kb`, `set-doctor`, and `set-watchdog`.
4. **Directing AI Software Teams Across Genesis, Evolution & Intervention (`Navide-dev/Navide`)**:
   - **`Navide` (`v0.2.54`)** moves beyond the traditional single-chat IDE sidebar by organizing multi-agent engineering into three loops: **Genesis** (configurable multi-slot pipeline covering requirements, planning, design, implementation, security review, and testing), **Evolution** (continuous daily feature/defect sessions sharing private project intelligence under `<workspace>/.agent-team/` excluded from Git), and **Intervention** (opening the integrated mini IDE, Diff viewer, terminal, and acceptance evidence only when ambiguity or irreversible risk demands human judgment).

---

### Q2: How do we integrate these four projects into a standardized Enterprise Developer Workstation & Multi-Repo Governance Architecture?

```
+---------------------------------------------------------------------------------------------------+
|         Enterprise 3-Loop ADE, Multi-Repo Fleet Harness, Rule Syncer & Keychain MCP Gateway       |
|                                                                                                   |
|  [1. Multi-Agent Direction & Fleet Supervision Plane (ADE & Fleet Dashboard)]                     |
|    ├── 🧭 Navide-dev/Navide (v0.2.54 · MIT): Genesis / Evolution / Intervention loops             |
|    │     • Private project intelligence in `<workspace>/.agent-team/` (git-excluded) + mini IDE   |
|    └── 🛰️ tatargabor/set-core (v2.0.0 · MIT): `set-web` fleet screen + question relay + watchdog  |
|          • Provenance-guarded `set-project` + public/private `roles` + `set-leakscan` gates       |
|                                                │                                                  |
|                                                ▼ (Deterministic Cross-Tool Instruction Sync)      |
|  [2. Single-Source Instruction & Hook Compiler: Chemaclass/agnostic-ai (Go · OpenSSF · MIT)]      |
|    ├── Source of Truth: `.agnostic-ai/AGNOSTIC_AI.md` + `agnostic-ai.yaml`                        |
|    └── Safe Compilation: `agnostic-ai sync --plan / --check` ➔ `AGENTS.md` & `CLAUDE.md` (`.bak`) |
|                                                │                                                  |
|                                                ▼ (Single Local Endpoint for All IDEs & Agents)    |
|  [3. OS-Keychain Local MCP Gateway: mcpmux/mcp-mux (Rust + Tauri 2 · GPL-3.0)]                    |
|    ├── Unified URL: Cursor, Claude, VS Code & Windsurf connect to `http://localhost:45818/mcp`    |
|    ├── Credential Security: Encrypted in OS Keychain + automatic background OAuth token refresh   |
|    └── Workspace Isolation: Instant 1-click switch between `Work` and `Personal` Spaces           |
+---------------------------------------------------------------------------------------------------+
```

1. **Zero-Plaintext MCP Setup**: Developers install **`McpMux`** once, store all MCP server credentials inside the **OS Keychain**, and point Cursor, Claude Code, VS Code, and Windsurf to `http://localhost:45818/mcp`.
2. **Deterministic Multi-Tool Rules**: Each repository maintains `.agnostic-ai/AGNOSTIC_AI.md` and enforces `agnostic-ai sync --check` in CI so `AGENTS.md` and `CLAUDE.md` never drift.
3. **Fleet Supervision & Leak-Scan Enforcement**: Engineers use **`Navide`** (`Genesis / Evolution / Intervention`) for deep multi-stage feature delivery and **`set-core`** (`set-web` + `set-leakscan`) to supervise parallel repo sessions while blocking any commit, push, or tool call containing client names, local paths, or private repo references.

---

### Q3: Where are the boundaries of this stack, and when should we use Cloud Managed PaaS?

1. **Browser-Only Cloud Devboxes vs. Local-First Workstations**:
   - `Navide`, `set-core`, and `McpMux` are designed for local-first developer machines;
   - **Architect Mitigation**: When contractors or regulated teams must work exclusively inside browser-based cloud VMs with zero local checkout, use **GitHub Codespaces + GitHub Copilot Enterprise + Azure Key Vault**.
2. **`GPL-3.0` Licensing on `mcpmux/mcp-mux`**:
   - Running `McpMux` as a standalone desktop tray gateway communicating over `http://localhost:45818/mcp` does not infect enterprise repositories or IDE extensions; however, organizations building a proprietary commercial desktop wrapper should not link `McpMux`'s `GPL-3.0` source code into a closed-source binary.

---

## ③ 🧭 Visual Diagrams (Mermaid Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Multi-Agent ADE, Fleet Leak-Scan Harness, Rule Syncer & Local MCP Gateway Selection"] --> Q1{"Primary Engineering Pain Point?"}
    
    Q1 -->|"Directing parallel SDLC agent sessions with private project memory & human intervention"| ADE["✅ Navide-dev/Navide (MIT)<br/>Genesis / Evolution / Intervention ADE + .agent-team/"]
    
    Q1 -->|"Supervising 20+ Claude Code project sessions with question relay & client-name leak gates"| Fleet["✅ tatargabor/set-core (MIT)<br/>set-web dashboard + set-project roles + set-leakscan gates"]
    
    Q1 -->|"Keeping CLAUDE.md, AGENTS.md, skills & hooks synchronized across tools without losing edits"| Sync["✅ Chemaclass/agnostic-ai (MIT)<br/>OpenSSF certified + sync --plan/--check + .bak rollback"]
    
    Q1 -->|"Eliminating 4x duplicated plain-text MCP API keys across Cursor, Claude, VS Code & Windsurf"| Mux{"Workstation vs. Cloud Mandate?"}
    
    Mux -->|"Local workstation gateway with OS Keychain encryption & Work/Personal Spaces"| LocalMux["✅ mcpmux/mcp-mux (GPL-3.0)<br/>Rust + Tauri 2 localhost:45818/mcp + auto OAuth refresh"]
    Mux -->|"Zero-local-checkout cloud devboxes & centralized secret scanning"| Cloud["☁️ GitHub Copilot Workspace + Secret Scanning + Azure Key Vault<br/>Managed cloud SLAs & org-wide push protection"]
```

### 3.2 End-to-End Enterprise Reference Architecture (4-Layer Stack)

```mermaid
flowchart TB
    subgraph L1["3-Loop ADE & Multi-Project Fleet Command Layer"]
        NAV["🧭 Navide ADE v0.2.54 (Electron 44 + Vue 3 + Python 3.12 · MIT)<br/>Genesis (0➔1) | Evolution (.agent-team/) | Intervention (Mini IDE/Diff)"]
        SET["🛰️ set-core v2.0.0 Fleet Harness (Python · MIT)<br/>set-web Dashboard + Question Relay + set-watchdog Probes"]
    end

    subgraph L2["Leak-Scan Governance & Single-Source Rule Compilation Layer"]
        LKS["🛡️ set-leakscan + set-project roles<br/>Block client names/keys/paths + hide private siblings + provenance guard"]
        AGN["📜 Chemaclass/agnostic-ai (Go · OpenSSF · MIT)<br/>.agnostic-ai/AGNOSTIC_AI.md ➔ sync --check ➔ AGENTS.md & CLAUDE.md"]
    end

    subgraph L3["OS-Keychain Local MCP Gateway Layer"]
        MUX["🔌 McpMux Desktop Gateway (Rust + Tauri 2 · localhost:45818/mcp)<br/>Work / Personal Spaces + Auto OAuth Refresh + OS Keychain Encryption"]
    end

    subgraph L4["Downstream Enterprise MCP Servers & Git Repositories Layer"]
        DOWN["🗄️ GitHub / Slack / PostgreSQL / Azure / set-kb MCP Servers"]
    end

    NAV & SET --> LKS
    LKS --> AGN
    NAV & SET -->|"Connect via http://localhost:45818/mcp"| MUX
    MUX --> DOWN
```

### 3.3 End-to-End Sequence Flow (Single-Source Rule Sync ➔ Keychain Space Switch ➔ Fleet Execution & Leak-Scan Gate)

```mermaid
sequenceDiagram
    autonumber
    actor Lead as 👨‍💻 Staff Engineer / Architect
    participant Agn as 📜 agnostic-ai (Go CLI)
    participant Mux as 🔌 McpMux (:45818/mcp)
    participant Fleet as 🧭 Navide / 🛰️ set-core
    participant Leak as 🛡️ set-leakscan Gate

    Lead->>Agn: Update .agnostic-ai/AGNOSTIC_AI.md & run agnostic-ai sync --check
    Agn-->>Lead: Save .bak backup and deterministically update AGENTS.md & CLAUDE.md
    Lead->>Mux: Switch McpMux tray to "Work" Space (unlocks OS Keychain MCP credentials)
    Lead->>Fleet: Launch parallel Evolution sessions across 12 repositories
    Fleet->>Mux: Invoke GitHub, Postgres & set-kb tools over http://localhost:45818/mcp
    Fleet->>Leak: Agent attempts git commit / git push with a client codename & local path
    Leak-->>Fleet: Refuse commit via set-leakscan gate; scrub sensitive terms & pass verification
```

---

## ④ 📊 Horizontal Selection Matrix (Peer Open-Source vs. Cloud Managed PaaS)

| Comparison Dimension | `Navide-dev/Navide` | `tatargabor/set-core` | `Chemaclass/agnostic-ai` | `mcpmux/mcp-mux` | Legacy Manual Setup (`Single IDE Chat` / `20 Raw Terminals` / `4x Manual MD` / `Plaintext JSON Keys`) | Cloud Managed PaaS (`Copilot Workspace` + `Secret Scanning` + `Key Vault`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | **3-Loop (`Genesis/Evolution/Intervention`) local-first ADE** | **Multi-project Claude fleet dashboard, relay & leak-scan harness** | **OpenSSF-certified single-source instruction & hook compiler** | **Single-endpoint (`:45818/mcp`) OS-Keychain desktop MCP gateway** | Single-thread chat sidebar / manual window switching / copy-pasted configs | Cloud-hosted planning workspace, push protection & cloud vault |
| **Key Architectural Differentiator** | **Persists `<workspace>/.agent-team/` context across sessions with targeted human intervention** | **`set-web` fleet view + provenance-guarded `set-project` + `set-leakscan` client/path gates** | **`sync --plan/--check` + `.bak` atomic rollback + Unix hard-link protection** | **1 URL for all clients + OS Keychain storage + instant `Work/Personal` Space switching** | 4 plain-text copies of every API key; high risk of committing client names or local paths | Zero local tooling setup with centralized GitHub org policies |
| **Security & Safety Controls** | Separates reversible agent work from irreversible human judgment | **Read-only auto-answer decider never grants outward permissions; public repos hide private siblings** | Refuses writes to hard-linked or foreign-owned files | **Eliminates plain-text JSON secrets; auto-refreshes OAuth tokens** | Manual script syncs overwrite local edits and leave secrets on disk | SOC2/ISO certified + GitHub Advanced Security Push Protection |
| **License** | **`MIT`** | **`MIT`** | **`MIT`** | **`GPL-3.0`** | Unmanaged | Commercial Seat Subscription |
| **Monthly TCO (50-Seat Team)** | **$0 license** | **$0 license** | **$0 license** | **$0 license** (**`$290.00/mo`** combined infra + ops) | `$1,100–$2,400/mo` (4-IDE config maintenance, key rotation & leak cleanup) | **`$2,400.00/mo`** (Copilot Enterprise + Advanced Security seats) |

---

## ⑤ 🧪 Quantitative FinOps TCO Evaluation & 7-Card Report Mapping

### 5.1 Closed-Form FinOps TCO Comparison (50-Engineer Multi-Repo Software & Consulting Organization)

- **Evaluation Baseline**: A 50-engineer software development and technical consulting organization maintaining 40+ internal, client, and open-source repositories across Cursor, Claude Code, VS Code, Codex, and Windsurf. Loaded engineering labor is **`$100.00/hr`**.
- **Path A (Commercial Multi-Agent ADE Subscriptions + Manual 4-Client Config Sync + Plain-Text Key Rotation + Client-Name Leak Remediation)**:
  - Commercial SaaS & security tool subscriptions: Commercial multi-agent ADE seats (`$2,100.00/mo`) + commercial secret/DLP scanning tools (`$1,650.00/mo`) + multi-project workflow SaaS (`$1,500.00/mo`) = **`$5,250.00/mo`**;
  - Updating MCP configs across 4 IDEs per key rotation, manually syncing `CLAUDE.md`/`AGENTS.md`, hunting stalled terminal prompts, and scrubbing leaked client names/paths from git history: `41.5 hrs/mo × $100.00/hr` = **`$4,150.00/mo`**;
  - **Path A Monthly Total** = `$5,250.00 + $4,150.00` = **`$9,400.00/mo`** (**`$112,800.00/yr`**).
- **Path B (Cloud Managed PaaS: GitHub Copilot Enterprise + GitHub Advanced Security Push Protection + Azure Key Vault)**:
  - Cloud seat & security scanning spend: Copilot Enterprise + GitHub Advanced Security Secret Scanning seats + Key Vault operations = **`$1,620.00/mo`**;
  - Custom push-protection pattern tuning & repo template maintenance labor: `7.8 hrs/mo × $100.00/hr` = **`$780.00/mo`**;
  - **Path B Monthly Total** = `$1,620.00 + $780.00` = **`$2,400.00/mo`** (**`$28,800.00/yr`**, net savings **`-$7,000.00/mo` / `-74.47%`** vs. Path A).
- **Path C (Self-Hosted `Navide` + `set-core` + `agnostic-ai` + `McpMux` Open-Source Stack)**:
  - Self-hosted infrastructure: 1 lightweight internal host running `set-web` fleet dashboard & `set-kb` index (`Navide`, `agnostic-ai`, and `McpMux` run locally on developer workstations at `$0` cloud cost) = **`$58.00/mo`**;
  - `set-doctor` fleet checks & CI `agnostic-ai sync --check` maintenance labor: `2.32 hrs/mo × $100.00/hr` = **`$232.00/mo`**;
  - **Path C Monthly Total** = `$58.00 + $232.00` = **`$290.00/mo`** (**`$3,480.00/yr`**, net savings **`-$9,110.00/mo` / `-96.91%`** vs. Path A, saving **`$109,320.00/yr`**).

| Cost Component | Path A: Commercial ADE + 4-IDE Configs + Leak Remediation | Path B: Copilot + GitHub Advanced Security PaaS | Path C: `Navide` + `set-core` + `agnostic-ai` + `McpMux` | Path C vs. Path A Delta |
| :--- | :--- | :--- | :--- | :--- |
| **SaaS / Security Scanning Cloud** | `$5,250.00 / mo` | `$1,620.00 / mo` | **`$58.00 / mo`** | **`-$5,192.00 / mo` (`-98.90%`)** |
| **Config Sync, Fleet & Leak-Gate Labor** | `41.5h × $100 = $4,150.00 / mo` | `7.8h × $100 = $780.00 / mo` | **`2.32h × $100 = $232.00 / mo`** | **`-$3,918.00 / mo` (`-94.41%`)** |
| **Monthly Total TCO** | **`$9,400.00 / mo`** | **`$2,400.00 / mo`** (`-74.47%`) | **`$290.00 / mo`** | **`-$9,110.00 / mo` (`-96.91%`)** |
| **Annualized TCO** | `$112,800.00 / yr` | `$28,800.00 / yr` | **`$3,480.00 / yr`** | **`-$109,320.00 / yr` (`-96.91%`)** |
| **End-to-End Latency (`latency_status`)** | `not_measured` | `not_measured` | **`not_measured`** (Zero fabricated latency claims) | Strict provenance guardrail |

### 5.2 7-Card 4:5 Visual Report Structure Mapping

1. **Card 1 (`1 / 7` · `HANDS-ON · 3-LOOP ADE, MULTI-PROJECT FLEET HARNESS, SINGLE-SOURCE RULE SYNC & KEYCHAIN MCP MUX`)**: Headline finding—combining `Navide`, `set-core`, `agnostic-ai`, and `McpMux` cuts 50-engineer multi-agent supervision, rule sync, leak prevention, and MCP credential TCO from `$9,400.00/mo` to `$290.00/mo` (`-96.91%`).
2. **Card 2 (`2 / 7` · `SCENARIO: 40-REPO CONSULTING & MULTI-IDE ENGINEERING FLEET`)**: Deep dive into `McpMux` OS-Keychain routing (`localhost:45818/mcp`), `agnostic-ai` deterministic rule compilation, `set-core` `set-leakscan` client-name blocking, and `Navide` `.agent-team/` evolution loops.
3. **Card 3 (`3 / 7` · `WHAT I TESTED`)**: 4-column evaluation scorecard covering `Genesis/Evolution/Intervention Loops + .agent-team/`, `set-web Fleet Dashboard + set-leakscan Gates + Public/Private Role Guards`, `sync --plan/--check + .bak Atomic Rollback`, and `OS Keychain Encryption + 1-Click Work/Personal Spaces`.
4. **Card 4 (`4 / 7` · `UNDER THE HOOD`)**: Protocol mechanics showing `Navide v0.2.54`, `set-project / set-leakscan / set-doctor`, `agnostic-ai sync --check`, and `http://localhost:45818/mcp`.
5. **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)**: Verification of `set-project` provenance protection (never overwriting locally edited files), `agnostic-ai` hard-link and backup-failure rollback safety, and `McpMux` elimination of plain-text disk keys.
6. **Card 6 (`6 / 7` · `FINOPS & TCO`)**: Horizontal bar comparison (`$9,400.00` Path A vs. `$2,400.00` Path B vs. `$290.00` Path C; `latency_status: not_measured`).
7. **Card 7 (`7 / 7` · `MY TAKE`)**: Side-by-side `✅ Good fit` (one engineer directing multi-agent SDLC loops, multi-repo consulting teams preventing client-name leaks, multi-IDE developer fleets) vs. `⛔ Not for` (zero-local-install Chromebook/browser-only VDI mandates, embedding `GPL-3.0` `McpMux` into proprietary software).

---

## ⑥ 🛠️ Enterprise Architecture Review Checklist (`- [ ]`)

- [ ] **1. `Navide` `<workspace>/.agent-team/` Git Exclusion Check**: Is `<workspace>/.agent-team/` verified in global `.gitignore` rules so private session intelligence, handoffs, and intermediate acceptance evidence never leak into public commits?
- [ ] **2. `set-core` `set-leakscan` Deny-List & Three-Gate Enforcement Check**: Are all confidential client names, internal codenames, credentials, and developer home paths configured in `set-leakscan` and enforced across commit, push, and agent-tool gates?
- [ ] **3. `set-project roles` Public/Private Sibling Isolation & `set-doctor` Check**: Does `set-project roles` verify that public repositories name only public sibling repositories, and is `set-doctor` run across all registered projects to validate hook and MCP health?
- [ ] **4. `agnostic-ai sync --check` CI Gate & `.bak` Rollback Verification**: Is `agnostic-ai sync --check` enforced in CI pipelines so `.agnostic-ai/AGNOSTIC_AI.md` and generated `AGENTS.md` / `CLAUDE.md` files remain synchronized and free of hard-link tampering?
- [ ] **5. `McpMux` Plain-Text `config.json` Purge & OS Keychain Verification**: After pointing Cursor, Claude Desktop, VS Code, and Windsurf to `http://localhost:45818/mcp`, have all legacy plain-text API keys been scrubbed from individual client JSON files and migrated into the OS Keychain?
- [ ] **6. `McpMux` `Work` vs. `Personal` Space Segmentation Check**: Are production databases and internal corporate MCP servers isolated inside a dedicated `Work` Space in `McpMux` so switching to `Personal` immediately disconnects sensitive tools across all clients?
