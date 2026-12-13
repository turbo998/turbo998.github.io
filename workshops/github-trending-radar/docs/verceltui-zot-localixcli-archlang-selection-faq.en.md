# Native-Compiled TypeScript Terminal UI (`vercel-labs/tui`), Durable 30-Provider Go Agent Harness (`patriceckhart/zot`), `<4MB` Rust Terminal/ACP/CI Coding Agent (`localixai/localix-cli`) & Floor-Plans-as-Code CAD Compiler MCP (`ChanMeng666/archlang`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 24 / Cumulative Round `R1044`)
> **Covered Repositories**: [`vercel-labs/tui`](https://github.com/vercel-labs/tui) (**`★ 477`**, `22 forks`, `Apache-2.0`, TypeScript, `npm/tui`: Vercel Labs TypeScript library for fast terminal apps on `Node.js 24+` where `runApp` draws from a declarative `view` function—handling keys, paste, mouse, Unicode widths, and screen diffing—and compiles to a single native executable with **`scriptc`**) · [`patriceckhart/zot`](https://github.com/patriceckhart/zot) (**`★ 374`**, `55 forks`, `MIT`, Go `1.25.5+`: single-static-binary Go coding agent harness with **30+ built-in providers**, `tui`/`print`/`json` modes, built-in Telegram bot, polyglot JSON-RPC extensions, `AGENTS.md`/`SKILL.md`/`.zot` portability, and **durable crash-recoverable runs** [`zot continuous run/serve/attach` over local journal, SQLite, or PostgreSQL `--backend postgres` where interrupted tools are never silently repeated]) · [`localixai/localix-cli`](https://github.com/localixai/localix-cli) (**`★ 371`**, `17 forks`, `MIT`, Rust: single Rust binary **under `4 MB`** [`llx`] for interactive terminals, editor integration over **ACP**, and bounded **CI** automation) · [`ChanMeng666/archlang`](https://github.com/ChanMeng666/archlang) (**`★ 311`**, `29 forks`, `MIT`, TypeScript, `@chanmeng666/archlang`: open-source **Floor Plans as Code** DSL compiling `.arch` source into dimensioned **SVG, DXF, PDF, and PNG** architectural plans with strict geometric validation [`validate --strict --json`], single-room locking [`impact --lock`], Agent Skill, and HTTP/local **MCP server**)
> **Core Enterprise Scenarios**: Developer-tooling, CI/CD automation, and AEC/workplace-design teams face four operational bottlenecks: **(1) shipping internal TypeScript terminal UIs without forcing users to install heavy Node.js dependency trees; (2) long-running coding agents crashing mid-run and silently re-executing non-idempotent bash/API tools upon restart; (3) slow, bloated coding CLIs inside ephemeral CI containers and editor ACP extensions; and (4) LLMs hallucinating invalid wall geometry and un-dimensioned coordinates when asked to draft architectural floor plans**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To build high-frame-rate terminal UIs in TypeScript (`Node.js 24+`) with automatic screen diffing, mouse/paste/Unicode handling, and single-binary native compilation via `scriptc`** ➔ Select **[`vercel-labs/tui`](https://github.com/vercel-labs/tui) (`★ 477`, `22 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Write a declarative `view(state)` function passed to `runApp`; `tui` handles terminal input and screen diffing, and `scriptc` (`clang` + linker) compiles the TypeScript file into a standalone native binary.
2. **To run a single-static-binary Go coding agent harness across 30+ model providers with Postgres-backed crash recovery (`zot continuous`) that reports interrupted tools instead of silently re-running them** ➔ Select **[`patriceckhart/zot`](https://github.com/patriceckhart/zot) (`★ 374`, `55 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Supports `tui`, `print`, and `json` modes, a built-in Telegram bot, `AGENTS.md`/`SKILL.md`/`.zot` portable agents, and `zot continuous serve/attach` backed by local journals, SQLite, or PostgreSQL (`--backend postgres`), persisting approvals, steering, budgets, and tasks.
3. **To embed a `< 4 MB` native Rust coding agent across your terminal (with interactive inline UI controls), your code editor (via ACP), and bounded CI pipelines** ➔ Select **[`localixai/localix-cli`](https://github.com/localixai/localix-cli) (`★ 371`, `17 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Ships as an ultra-compact `< 4 MB` Rust binary (`llx`) that connects to editors via the Agent Client Protocol (ACP) and executes bounded tasks in CI using ChatGPT sign-in, OpenRouter, API keys, or local models.
4. **To let coding agents generate geometrically validated, dimensioned floor plans in AutoCAD `.dxf`, `.svg`, and `.pdf` by writing diffable `.arch` code over Skill or MCP** ➔ Select **[`ChanMeng666/archlang`](https://github.com/ChanMeng666/archlang) (`★ 311`, `29 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Instead of guessing raw SVG coordinates, the agent writes `.arch` code; the ArchLang compiler runs `validate --strict --json` to catch geometric/lint errors, supports `impact --lock` to edit a single room without shifting adjacent rooms, and exports CAD-ready DXF/PDF/SVG files.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component native TS TUI, durable Go harness, `<4MB` Rust ACP/CI agent & ArchLang CAD DSL stack (Path C), Cloud Managed CAD & CI PaaS (Autodesk Cloud APIs + GitHub Hosted Runners + Azure OpenAI, Path B), and commercial CAD seats + unguarded CI agents (Path A)?

- **Four-Layer Open-Source Native TS TUI, Durable Crash-Safe Harness, `<4MB` ACP/CI Agent & CAD Compiler Stack (Path C)**:
  1. **Native-Compiled TypeScript Terminal UI Layer ➔ `vercel-labs/tui`**: Renders rich interactive terminal dashboards in TypeScript and compiles them into native executables via `scriptc`.
  2. **Durable 30-Provider Go Harness Layer ➔ `patriceckhart/zot`**: Persists long-running agent sessions, approvals, steering, and budgets in SQLite/PostgreSQL (`zot continuous`) without silently repeating interrupted tools.
  3. **`< 4 MB` Rust Editor ACP & Bounded CI Layer ➔ `localixai/localix-cli`**: Runs fast, bounded coding tasks inside CI pipelines and ACP-compatible editors.
  4. **Floor-Plans-as-Code CAD Compiler & MCP Layer ➔ `ChanMeng666/archlang`**: Compiles LLM-authored `.arch` floor plans into validated SVG, DXF, and PDF drawings via CLI, Skill, or MCP.
- **When to choose Cloud Managed CAD & CI PaaS (Path B)?**
  - Choose **Autodesk Cloud APIs + GitHub Actions Hosted Runners + Azure OpenAI** when your workflows require heavy cloud 3D BIM rendering and managed cloud runners (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams want **native-compiled TypeScript TUIs (`Apache-2.0`), crash-recoverable Postgres-backed agent runs across 30+ providers (`zot`), `< 4 MB` Rust binaries for ACP editors and CI (`localix-cli`), and deterministic `.arch`-to-DXF floor-plan compilation (`archlang`)**—reducing monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four tools work together in an enterprise workflow?

1. **Stage 1 — Custom Terminal Developer Console (`vercel-labs/tui`)**:
   - Build internal streaming chat, latency telemetry, and deployment TUIs in TypeScript and compile them to standalone native binaries with `scriptc`.
2. **Stage 2 — Long-Horizon Durable Runs (`zot`) + Fast Editor/CI Execution (`localix-cli`)**:
   - Use `zot continuous serve --backend postgres` for multi-hour tasks that require Telegram notifications and crash-safe tool auditing, while deploying the `< 4 MB` `localix-cli` binary inside editor ACP sessions and CI jobs.
3. **Stage 3 — Automated CAD Floor-Plan Generation (`ArchLang`)**:
   - Attach `https://mcp.archlang.uk/mcp` (or `npx @chanmeng666/archlang`) so `zot` and `localix-cli` can compile spatial briefs into `.arch` code, enforce `validate --strict --json`, apply single-room edits with `impact --lock`, and export `.dxf` / `.pdf` plans.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Pin Exact Versions of `vercel-labs/tui` Prior to 1.0**: As noted in the upstream README, `vercel-labs/tui` is an experimental Vercel Labs library whose API will evolve before `1.0`; pin exact semver versions and standardize on `Node.js 24+` in build pipelines.
  2. **Require Operator Review on Interrupted Tools in `zot continuous`**: Take advantage of `patriceckhart/zot`'s guarantee that interrupted tools are reported rather than silently repeated—always inspect the interrupted tool state before resuming a crashed `zot continuous` session.
  3. **Enforce `validate --strict --json` and `impact --lock` in `ArchLang`**: Never export `.arch` floor plans to AutoCAD `.dxf` until `validate --strict --json` returns zero geometric/lint findings, and always use `impact --lock` when modifying individual rooms in an approved layout.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 24 (R1044) vercel-labs/tui + zot + localix-cli + ArchLang Architecture](../../../assets/github-ai-radar-2026-12-06-r24-r1044-verceltui-zot-localixcli-archlang.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Native TS TUI, Durable Go Harness, <4MB Rust ACP/CI Agent & ArchLang CAD DSL Selection"] --> B{"What is your primary CLI/TUI, CI agent or CAD automation bottleneck?"}
    B -- "Cloud 3D BIM rendering & managed cloud runners" --> C["Select Cloud Managed PaaS<br/>(Autodesk Cloud APIs + GitHub Hosted Runners)"]
    B -- "Want to write fast terminal UIs in TypeScript (Node 24+) and compile to a native executable" --> D["Select vercel-labs/tui<br/>(Apache-2.0 · ★477 · runApp/view Diffing + scriptc Native Compilation)"]
    B -- "Need a static Go binary with 30+ providers, Telegram bot & Postgres crash-recoverable continuous runs" --> E["Select patriceckhart/zot<br/>(MIT · ★374 · 55 Forks · Go 1.25.5+ · zot continuous + No Silent Tool Replay)"]
    B -- "Need a <4MB Rust coding agent for interactive terminals, editor ACP & bounded CI pipelines" --> F["Select localixai/localix-cli<br/>(MIT · ★371 · <4MB Rust Binary · Terminal Inline Controls + ACP + CI)"]
    B -- "Need coding agents to write diffable .arch code that compiles to validated SVG/DXF/PDF floor plans" --> G["Select ChanMeng666/archlang<br/>(MIT · ★311 · Floor Plans as Code DSL · validate --strict + impact --lock + MCP)"]
```

### 3.2 End-to-End Enterprise Native TUI, Durable/CI Dual Harness & CAD Compiler Architecture

```mermaid
flowchart LR
    subgraph NativeTUI["1. Native-Compiled TypeScript TUI Layer"]
        VT["vercel-labs/tui (Apache-2.0 · ★477)<br/>Node 24+ · runApp(view) Screen Diffing · scriptc Native Binary"]
    end

    subgraph AgentHarnesses["2. Durable Go & <4MB Rust Dual-Harness Layer"]
        VT --> ZOT["patriceckhart/zot (MIT · ★374 · Go 1.25.5+)<br/>30+ Providers · Telegram Bot · zot continuous (SQLite/Postgres Crash-Safe)"]
        VT --> LLX["localixai/localix-cli (MIT · ★371 · <4MB Rust)<br/>Interactive Planner UI · Editor ACP · Bounded CI Execution"]
    end

    subgraph FloorPlanDSL["3. Floor-Plans-as-Code CAD Compiler & MCP Layer"]
        ZOT --> AL["ChanMeng666/archlang (MIT · ★311)<br/>.arch DSL · validate --strict --json · impact --lock · SVG/DXF/PDF Export"]
        LLX --> AL
    end
```

### 3.3 Native TUI Dispatch, `zot continuous` Durable Execution, `localix-cli` CI Gate & `ArchLang` DXF Export Sequence

```mermaid
sequenceDiagram
    participant Eng as Architect / Designer / CI Pipeline
    participant TUI as vercel-labs/tui (scriptc Native TUI)
    participant Zot as patriceckhart/zot (Postgres Continuous Serve)
    participant Localix as localixai/localix-cli (<4MB Rust ACP/CI)
    participant Arch as ChanMeng666/archlang (.arch Compiler + MCP)

    Eng->>TUI: 1. Submit spatial layout & repository automation task from native-compiled TUI
    TUI->>Zot: 2. Persist approvals, steering & budgets in zot continuous (--backend postgres)
    Zot->>Arch: 3. Generate plan.arch over MCP, run validate --strict --json & lock rooms via impact --lock
    Arch->>Localix: 4. Run bounded <4MB localix-cli check in CI & export dimensioned AutoCAD .dxf / PDF plans
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `vercel-labs/tui` (`★ 477`) | `patriceckhart/zot` (`★ 374`) | `localixai/localix-cli` (`★ 371`) | `ChanMeng666/archlang` (`★ 311`) | Cloud Managed PaaS (`Autodesk Cloud + Hosted CI`) | Commercial CAD Seats + Unguarded CI Agents (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | TypeScript terminal UI library compiling to native executables via `scriptc` | Single-binary Go coding harness with 30+ providers & Postgres crash recovery | `< 4 MB` Rust coding agent for terminal, editor ACP & bounded CI runs | Floor-plans-as-code DSL compiling `.arch` to validated SVG/DXF/PDF via MCP | Cloud CAD APIs & managed CI runners | Expensive CAD seats + heavy CLIs + unsafe crash reruns |
| **Key Quantified Metric** | **`Apache-2.0`; `Node.js 24+`; Unicode/mouse screen diffing + `scriptc`** | **`55 forks`; Go `1.25.5+`; 30+ providers; never silently repeats interrupted tools** | **`< 4 MB` Rust binary; keyboard inline planner + ACP + bounded CI** | **`MIT`; compiles `.arch` to SVG/DXF/PDF/PNG with `validate --strict` & `impact --lock`** | Managed cloud SLAs & elastic runners | High CAD license fees, hallucinated SVG walls & duplicate crash side effects |
| **Best-Fit Scenario** | Building fast, native-compiled terminal apps and dashboards in TypeScript | Long-horizon multi-provider agent runs needing Postgres durability & Telegram | Fast editor ACP integration and sub-second CI container agent checks | Automating dimensioned floor plans and CAD `.dxf` exports from natural language | Heavy cloud 3D BIM pipelines | Manual CAD drafting & ad-hoc shell scripts |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary Commercial Software |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` Postgres/CI cache + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,400.00/mo`** (`$5,250.00` CAD/SaaS + `41.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `vercel-labs/tui` (`★ 477`, `22 forks`, `Apache-2.0`), `patriceckhart/zot` (`★ 374`, `55 forks`, `MIT`), `localixai/localix-cli` (`★ 371`, `17 forks`, `MIT`), and `ChanMeng666/archlang` (`★ 311`, `29 forks`, `MIT`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise developer-tooling, CI automation, and spatial CAD engineering team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly CAD Drafting Licenses, CI Agent Minutes & Tooling SaaS | Monthly Manual CAD Redrawing, Crash Rerun Triage & Packaging Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial CAD Licenses + Unbounded Crash Reruns + Heavy CLIs** | `$5,250.00` | `41.5h` | `$4,150.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Autodesk Cloud API + Hosted CI + Azure OpenAI`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/mo` (`-74.47%`) |
| **Path C: Open-Source Stack (`vercel-labs/tui` + `zot` + `localix-cli` + `archlang`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Version Pinning & `scriptc` Toolchain for `vercel-labs/tui`]** Pin exact `tui` versions before `1.0` and standardize `Node.js 24+` + `clang` in native binary build containers.
- [ ] **[Postgres Durable Backend & Interrupted-Tool Audit in `zot`]** Run long-horizon `patriceckhart/zot` tasks via `zot continuous serve --backend postgres` and review any reported interrupted tools before resuming.
- [ ] **[Bounded CI Step Caps in `localix-cli`]** Configure `< 4 MB` `localixai/localix-cli` CI jobs with explicit turn and path bounds.
- [ ] **[Strict Geometric Validation & Room Locking in `ArchLang`]** Require `validate --strict --json` zero-error checks and `impact --lock` single-room guards before exporting `.dxf` / `.pdf` plans from `ChanMeng666/archlang`.
- [ ] **[100% Permissive License Stack]** All four components use `Apache-2.0` (`vercel-labs/tui`) or `MIT` (`zot`, `localix-cli`, `archlang`), enabling frictionless commercial distribution.
