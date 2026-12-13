# 28-Language Code Graph MCP (`Cranot/roam-code`), 1KB Capability-Contract PR Harness (`aimpact-inc/repo-harness`), On-Prem & Entra-OBO Azure DevOps MCP (`Tiberriver256/mcp-server-azure-devops`) & Current-Truth Agent Memory (`RooAGI/Membrick`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 12 / Cumulative Round `R1032`)
> **Covered Repositories**: [`Cranot/roam-code`](https://github.com/Cranot/roam-code) (**`★ 517`**, `50 forks`, `Apache-2.0`, Python `3.11+`, `pypi/roam-code`: local-first, zero-telemetry code analysis CLI and MCP server shipping **288 commands and 259 MCP tools [`17` in the default `core` preset] across 28 languages**—providing reusable SQLite dependency graphs, pattern detection, algorithmic alternatives, and scoped static checks) · [`aimpact-inc/repo-harness`](https://github.com/aimpact-inc/repo-harness) (**`★ 436`**, `36 forks`, `MIT`, TypeScript, `Bun >= 1.4.0`: repo-local workflow harness for Claude, Codex, and Pi featuring a **`~12 KB` stable root context**, **`~1 KB` capability contracts** loaded only for touched files, a caller/callee **CodeGraph**, and evidence-carrying PRs with changed files, executed checks, residual risk, and rollback plans) · [`Tiberriver256/mcp-server-azure-devops`](https://github.com/Tiberriver256/mcp-server-azure-devops) (**`★ 407`**, `144 forks`, `MIT`, TypeScript, `Node.js >= 24.0.0`: Azure DevOps MCP server exposing **77 tools across 13 toolsets** [`pr-review`, `ci-debug`, `boards`, `core`] over `stdio` or Streamable HTTP with first-class **on-premises Azure DevOps Server 2019, 2020, and 2022 (`/tfs`) support**, stateless multi-user **`entra-obo`**, and fail-closed `--read-only` scoping) · [`RooAGI/Membrick`](https://github.com/RooAGI/Membrick) (**`★ 386`**, `9 forks`, `Apache-2.0`, Rust/Python, MCP `io.github.RooAGI/membrick`: zero-database, local-first persistent memory across 8 agent harnesses that cuts memory token usage by **`75%`** by distinguishing **what is still true [current state]** from superseded historical decisions)
> **Core Enterprise Scenarios**: Enterprise engineering organizations operating across hybrid Azure DevOps estates and multi-session coding agents hit four bottlenecks: **(1) on-premises Azure DevOps Server 2019/2020/2022 (`/tfs`) instances and multi-user `entra-obo` HTTP gateways unsupported by cloud-only connectors; (2) coding agents burning tokens re-grepping the entire repository at the start of every session; (3) conflicting historical docs in the repo (e.g., Monday's doc says timeout retries = `5`, Friday's says `2`) causing standard vector RAG to return stale values; and (4) multi-session agent PRs arriving without capability contracts, test evidence, or rollback plans**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To give coding agents a reusable local code graph, pattern detector, and scoped static checker across 28 languages (288 commands / 259 MCP tools with a lean 17-tool `core` preset)** ➔ Select **[`Cranot/roam-code`](https://github.com/Cranot/roam-code) (`★ 517`, `50 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Runs 100% locally (`pip install roam-code && roam index`) with zero telemetry or cloud API keys, letting agents query file/function dependencies and algorithmic alternatives using local CPU compute instead of burning LLM tokens.
2. **To wrap repositories with a `~12 KB` root context, on-demand `~1 KB` per-file capability contracts, and PRs carrying executed checks, residual risk, and rollback plans across Claude, Codex, and Pi** ➔ Select **[`aimpact-inc/repo-harness`](https://github.com/aimpact-inc/repo-harness) (`★ 436`, `36 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Anchors long-running task state to the GitHub/Git issue and PR rather than ephemeral chat threads, separating execution evidence from human acceptance authority.
3. **To connect AI assistants to on-premises Azure DevOps Server 2019/2020/2022 (`/tfs`) or Azure DevOps Services with 77 tools across 13 scoped toolsets, `entra-obo` Streamable HTTP, and `--read-only` mode** ➔ Select **[`Tiberriver256/mcp-server-azure-devops`](https://github.com/Tiberriver256/mcp-server-azure-devops) (`★ 407`, `144 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Complements Microsoft's cloud-focused `microsoft/azure-devops-mcp` by adding on-prem TFS/ADO Server 2019–2022 compatibility, `npx -y @tiberriver256/mcp-server-azure-devops init / doctor`, `--toolsets` filtering, and stateless multi-user `entra-obo` authentication.
4. **To eliminate stale-documentation hallucinations and save `75%` of memory tokens with a zero-database local memory that knows what is still true vs. superseded** ➔ Select **[`RooAGI/Membrick`](https://github.com/RooAGI/Membrick) (`★ 386`, `9 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: When Monday's spec sets retries to `5` and Friday's changes it to `2`, `Membrick` (`io.github.RooAGI/membrick`) serves `2` as current truth and archives `5` as history across Claude Code, Codex, Gemini CLI, Antigravity, Muse Code, OpenClaw, Hermes, and RooAGI AgentFlow.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed ADO & Copilot Stack (Azure DevOps Services + `microsoft/azure-devops-mcp` + GitHub Copilot, Path B), and custom on-prem scripts + whole-repo re-grepping (Path A)?

- **Four-Layer Open-Source Hybrid ADO, Current-Truth Memory, 28-Lang CodeGraph & PR Harness Stack (Path C)**:
  1. **Hybrid On-Prem/Cloud Azure DevOps MCP Layer ➔ `Tiberriver256/mcp-server-azure-devops`**: Connects to ADO Server 2019–2022 or Cloud with `--toolsets` scoping, `--read-only` safety, and `entra-obo` Streamable HTTP.
  2. **Current-Truth Evolution Memory Layer ➔ `RooAGI/Membrick`**: Synchronizes current project truth across 8 agent harnesses with `75%` fewer tokens and zero database servers.
  3. **28-Language Local Code Intelligence Layer ➔ `Cranot/roam-code`**: Exposes the 17-tool `core` MCP preset (backed by 288 CLI commands) for local dependency tracing and static checks.
  4. **Capability-Contract & Evidence PR Layer ➔ `aimpact-inc/repo-harness`**: Loads `~12 KB` root context + `~1 KB` per-file capability contracts and produces review-ready PRs with residual risk and rollback manifests.
- **When to choose Cloud Managed ADO & Copilot Stack (Path B)?**
  - Choose **Azure DevOps Services + official `microsoft/azure-devops-mcp` + GitHub Copilot** when your organization runs 100% on cloud-hosted Azure DevOps Services without legacy on-prem TFS/ADO Server instances (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your enterprise operates **on-premises Azure DevOps Server 2019/2020/2022 or multi-user `entra-obo` HTTP gateways, and wants to eliminate whole-repo re-grepping and stale-doc regressions via `roam-code`, `repo-harness`, and `Membrick` (`100% MIT / Apache-2.0`)**—reducing monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four tools integrate end-to-end in an enterprise SDLC pipeline?

1. **Stage 1 — Scoped ADO Work Item & CI Intake (`mcp-server-azure-devops`)**:
   - Run `npx -y @tiberriver256/mcp-server-azure-devops init` and `doctor` to connect to on-prem ADO Server 2022 or Cloud with `--toolsets boards,pr-review,ci-debug`.
2. **Stage 2 — Current-Truth Recall & Local Dependency Analysis (`Membrick` + `roam-code`)**:
   - The agent queries `Membrick` for current-state architectural decisions (ignoring superseded specs) and runs `roam-code`'s `core` MCP preset across 28 languages to map callers/callees and required checks.
3. **Stage 3 — Contract-Scoped Implementation & Evidence PR (`repo-harness`)**:
   - `repo-harness` loads only the `~1 KB` capability contracts for touched files, runs `roam-code` static checks, and opens a PR containing changed files, executed checks, residual risk, and rollback instructions.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Use the 17-Tool `core` Preset in `roam-code` by Default**: Exposing all 259 `roam-code` MCP tools simultaneously bloats prompt context; keep the default `17`-tool `core` preset in MCP client configs and invoke specialized CLI commands (`288` total) on demand.
  2. **Enforce `--read-only` and `entra-obo` on Shared ADO MCP Gateways**: When running `Tiberriver256/mcp-server-azure-devops` over Streamable HTTP for a team, authenticate via `entra-obo` (never a shared admin PAT) and pass `--read-only` for triage/review agents.
  3. **Pin Runtime Prerequisites (`Node.js >= 24.0.0` & `Bun >= 1.4.0`)**: Standardize developer container/workstation images with `Node.js >= 24.0.0` (for `mcp-server-azure-devops`) and `Bun >= 1.4.0` (for `repo-harness`).

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 12 (R1032) Roam-Code + Repo-Harness + ADO-MCP + Membrick Architecture](../../../assets/github-ai-radar-2026-12-06-r12-r1032-roamcode-repoharness-adomcp-membrick.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["28-Lang Code Graph, 1KB Contract PR Harness, On-Prem ADO MCP & Current-Truth Memory Selection"] --> B{"What is your primary enterprise SDLC bottleneck?"}
    B -- "Cloud-only Azure DevOps Services with single-user local stdio" --> C["Select Official Cloud ADO MCP<br/>(microsoft/azure-devops-mcp + Azure DevOps Services)"]
    B -- "Need on-prem ADO Server 2019-2022 (/tfs), entra-obo HTTP & --read-only scoping" --> D["Select Tiberriver256/mcp-server-azure-devops<br/>(MIT · ★407 · 144 Forks · 77 Tools in 13 Toolsets + On-Prem/Cloud)"]
    B -- "Agents re-grep the repo every session; need local 28-language dependency graph & checks" --> E["Select Cranot/roam-code<br/>(Apache-2.0 · ★517 · 288 Commands / 259 MCP Tools [17 Core] · 28 Langs)"]
    B -- "Long tasks lose state & produce unreviewable PRs lacking risk/rollback evidence" --> F["Select aimpact-inc/repo-harness<br/>(MIT · ★436 · ~12KB Root + ~1KB Capability Contracts + Evidence PRs)"]
    B -- "Outdated docs in repo mislead agents; need current-truth memory with 75% fewer tokens" --> G["Select RooAGI/Membrick<br/>(Apache-2.0 · ★386 · Current-State vs History Memory Across 8 Agents)"]
```

### 3.2 End-to-End Enterprise Hybrid ADO & Evidence-Driven PR Architecture

```mermaid
flowchart LR
    subgraph ADO["1. Hybrid Azure DevOps Gateway"]
        AD["Tiberriver256/mcp-server-azure-devops (MIT · ★407)<br/>ADO Server 2019-2022 & Cloud · entra-obo · 77 Tools / --read-only"]
    end

    subgraph TruthGraph["2. Current-Truth Memory & 28-Lang Graph"]
        AD --> MB["RooAGI/Membrick (Apache-2.0 · ★386)<br/>75% Fewer Tokens · Current Truth vs Superseded History"]
        AD --> RC["Cranot/roam-code (Apache-2.0 · ★517)<br/>28-Language SQLite Code Map · 17 Core MCP Tools · Zero Telemetry"]
    end

    subgraph Harness["3. Capability-Contract & Evidence PR Layer"]
        MB --> RH["aimpact-inc/repo-harness (MIT · ★436)<br/>~12KB Root + ~1KB Capability Contracts · Evidence/Risk/Rollback PR"]
        RC --> RH
    end
```

### 3.3 On-Prem ADO Intake, Current-Truth Recall, Roam Graph Check & Evidence PR Sequence

```mermaid
sequenceDiagram
    participant Lead as Enterprise Reviewer / Architect
    participant ADO as Tiberriver256/mcp-server-azure-devops
    participant Brick as RooAGI/Membrick (Current-Truth Memory)
    participant Roam as Cranot/roam-code (28-Lang Code Graph)
    participant Harness as aimpact-inc/repo-harness (Issue-to-PR)

    Lead->>ADO: 1. Fetch ADO Server 2022 work item & CI logs via entra-obo scoped toolset
    ADO->>Harness: 2. Initialize session with ~12 KB root context
    Harness->>Brick: 3. Query current project truth (filtering out superseded specs, -75% tokens)
    Harness->>Roam: 4. Run 17-tool core MCP preset to trace 28-language callers/callees & checks
    Harness->>Harness: 5. Load ~1 KB capability contracts only for touched files & run static checks
    Harness-->>ADO: 6. Open PR carrying changed files, executed checks, residual risk & rollback
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `Cranot/roam-code` (`★ 517`) | `aimpact-inc/repo-harness` (`★ 436`) | `Tiberriver256/mcp-server-azure-devops` (`★ 407`) | `RooAGI/Membrick` (`★ 386`) | Official Cloud ADO Stack (`microsoft/azure-devops-mcp`) | Custom Scripts + Whole-Repo Re-Grepping (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Local 28-language code graph, pattern finder & static check MCP | Repo-local workflow harness producing evidence-carrying PRs | On-prem (2019–2022) & Cloud Azure DevOps MCP server (`77` tools) | Current-state vs. history persistent memory across 8 harnesses | Official cloud-focused Azure DevOps Services MCP server | Ad-hoc REST scripts + repeated repo grepping + flat doc search |
| **Key Quantified Metric** | **`28` languages, `288` commands, `259` MCP tools (`17` core preset)** | **`~12 KB` root context + `~1 KB` per-file capability contracts** | **`144 forks`; `77` tools in `13` toolsets + `entra-obo` + `--read-only`** | **`75%` fewer tokens; zero database/embedding setup (`Apache-2.0`)** | First-party Microsoft cloud ADO Services integration | High token waste, no on-prem TFS `/tfs` support, stale doc bugs |
| **Best-Fit Scenario** | Pre-patch dependency impact analysis & local algorithmic checks | Multi-session issue-to-PR workflows across Claude, Codex & Pi | Enterprises on ADO Server 2019/2020/2022 or shared `entra-obo` HTTP | Evolving codebases where decisions change across sprints | Cloud-only Azure DevOps Services teams | Tiny single-file scripts |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `Apache-2.0` | `MIT` / Cloud Service | Internal custom code |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` proxy/CI + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,400.00/mo`** (`$5,200.00` SaaS/token burn + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `Cranot/roam-code` (`★ 517`, `50 forks`, `Apache-2.0`), `aimpact-inc/repo-harness` (`★ 436`, `36 forks`, `MIT`), `Tiberriver256/mcp-server-azure-devops` (`★ 407`, `144 forks`, `MIT`), and `RooAGI/Membrick` (`★ 386`, `9 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `Cranot/roam-code` (`288` commands, `259` MCP tools, `17` core preset, `28` languages), `aimpact-inc/repo-harness` (`~12 KB` root context, `~1 KB` capability contracts), `Tiberriver256/mcp-server-azure-devops` (`77` tools across `13` toolsets), and `RooAGI/Membrick` (**`75%` token reduction**) are cited from upstream documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise hybrid Azure DevOps and AI software engineering team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Code Analysis SaaS & Whole-Repo Re-Grepping Token Spend | Monthly Stale-Doc Regression, Manual ADO Sync & Unreviewed PR Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Code Analysis SaaS + Whole-Repo Re-Grepping + Stale Docs** | `$5,200.00` | `42.0h` | `$4,200.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Official Stack (`Azure DevOps Services + Official MCP`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/mo` (`-74.47%`) |
| **Path C: Open-Source Stack (`roam-code` + `repo-harness` + `ado-mcp` + `Membrick`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Toolset Scoping & `--read-only` in `mcp-server-azure-devops`]** Scope `Tiberriver256/mcp-server-azure-devops` with `--toolsets` (`pr-review`, `ci-debug`, `boards`) and enforce `--read-only` + `entra-obo` on shared Streamable HTTP endpoints.
- [ ] **[17-Tool `core` Preset in `roam-code`]** Configure MCP clients to load `Cranot/roam-code`'s 17-tool `core` preset by default and refresh `roam index` in post-merge Git hooks.
- [ ] **[Evidence-Carrying PR Gate in `repo-harness`]** Verify that every PR opened via `aimpact-inc/repo-harness` includes changed files, executed checks, residual risk, and a rollback plan.
- [ ] **[Current-State Truth Updates in `Membrick`]** Record superseded configuration and architectural changes in `RooAGI/Membrick` so all 8 agent harnesses retrieve current truth rather than stale specs.
- [ ] **[100% Permissive `MIT / Apache-2.0` Compliance]** All four projects carry permissive `MIT` or `Apache-2.0` licenses ready for enterprise on-prem and commercial deployment.
