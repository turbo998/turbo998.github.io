# Declarative Software Factory Specification (`warpdotdev/open-factory-spec`), Deterministic Concurrency & Simulation Testing (`anomalyco/tear`), Overnight Unused-Token Backlog Scheduler (`erkamyaman/sleepytoken`) & Native-Compiled TypeScript Terminal UI (`vercel-labs/tui`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Decision Guide (GitHub Trending AI Radar `2026-12-13` Night Round 3 / Cumulative Round `R1128`)
> **Covered Projects**: [`warpdotdev/open-factory-spec`](https://github.com/warpdotdev/open-factory-spec) (Track B Breakout **`296 ★/d`**, **`★ 1,184`**, `78 forks`, `MIT`, `stars_today: not_measured`: Warp's open declarative specification for defining **Software Factories as Code** via `factory.yaml`, `stages/<name>.md`, `workers/foreman/worker.md`, `runners/<name>.yaml`, and `automations/`, standardizing multi-agent software delivery and governance across teams) · [`anomalyco/tear`](https://github.com/anomalyco/tear) (Track B Breakout **`571 ★/d`**, **`★ 1,714`**, `46 forks`, `MIT`, `stars_today: not_measured`, TypeScript: Anomaly's deterministic simulation and model-based property testing toolkit with bundled `skills/tear/SKILL.md`; drives real apps, Cloudflare Workers/Durable Objects, and real MySQL servers under thousands of deterministic concurrency interleavings across TypeScript, Rust, and Swift) · [`erkamyaman/sleepytoken`](https://github.com/erkamyaman/sleepytoken) (Track B Breakout **`230 ★/d`**, **`★ 1,150`**, `108 forks`, `MIT`, `stars_today: not_measured`, Rust: native macOS/Linux/Windows overnight token scheduler published on `crates.io` and `npm` that reclaims the ~40% of subscription AI quota that expires at daily reset to autonomously build backlog ideas from developer notes) · [`vercel-labs/tui`](https://github.com/vercel-labs/tui) (Track B Breakout **`93 ★/d`**, **`★ 837`**, `36 forks`, `Apache-2.0`, `stars_today: not_measured`, TypeScript: Vercel Labs' TypeScript terminal UI library that compiles directly to native binaries via `scriptc` and `clang` using `npx tui build`, `npx tui run`, `npx tui check`, and `npx tui doctor`)
> **Core Enterprise Scenarios**: Engineering organizations scaling from individual AI coding assistants to autonomous software factories hit four recurring bottlenecks: **(1) fragmented per-developer agent configs lack a shared, version-controlled specification for foreman orchestration, worker roles, and sandbox runners; (2) AI-generated code passes single-threaded unit tests but fails in production under concurrent check-then-act races, lost updates, and protocol edge cases; (3) ~40% of paid subscription coding-agent quota expires unused every night while technical debt and internal tool ideas pile up; and (4) platform engineers want to build fast native terminal dashboards in TypeScript without shipping bloated Electron apps**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide presents a 4-layer reference architecture, peer comparison matrix, and closed-form FinOps TCO analysis for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdicts)

1. **Need a declarative, Git-versioned specification (`factory.yaml`) to standardize multi-agent software factories (Foreman, Triage/Spec/Implement/Review Workers, Sandbox Runners & Governance) across your engineering org** ➔ Choose **[`warpdotdev/open-factory-spec`](https://github.com/warpdotdev/open-factory-spec) (`296 ★/d`, `★ 1,184`, `MIT`)**.
   - **Plain-English Mechanism**: Instead of every developer maintaining ad-hoc local prompts, `Open Factory Spec (OFS)` defines an infrastructure-agnostic directory contract (`factory.yaml`, `stages/`, `workers/foreman/`, `runners/`, `webhooks/`) so teams can version, measure, and govern their entire multi-agent software factory as code.
2. **Need to catch concurrency race conditions, lost database updates, and distributed state bugs in AI-written code before they reach production** ➔ Choose **[`anomalyco/tear`](https://github.com/anomalyco/tear) (`571 ★/d`, `★ 1,714`, `MIT`)**.
   - **Plain-English Mechanism**: Standard unit tests only execute one happy-path ordering. `tear` acts as the deterministic clock, network, and scheduler for your real application, Workers/Durable Objects, and real MySQL database—exploring thousands of concurrent action interleavings and checking invariants after every step.
3. **Need to reclaim the ~40% of subscription AI coding tokens that expire unused at 3am by turning developer backlog notes into working branches overnight** ➔ Choose **[`erkamyaman/sleepytoken`](https://github.com/erkamyaman/sleepytoken) (`230 ★/d`, `★ 1,150`, `MIT`)**.
   - **Plain-English Mechanism**: `sleepytoken` monitors your subscription reset window, reads your engineering notes and prior agent sessions, and dispatches coding agents overnight to build prototypes and tech-debt fixes using leftover quota that would otherwise vanish.
4. **Need to build high-frame-rate terminal dashboards and agent CLIs in TypeScript that compile directly to standalone native executables** ➔ Choose **[`vercel-labs/tui`](https://github.com/vercel-labs/tui) (`93 ★/d`, `★ 837`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Write terminal apps in TypeScript (Node.js 24+ ES modules) with streaming Markdown, latency ridgelines, and split panes, then run `npx tui build` to compile via `scriptc` and `clang` into a fast native binary.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How should an enterprise choose between this 4-repo open-source stack (Path C), Cloud Managed PaaS (GitHub Actions Cloud Runners + Azure Load Testing + Managed Copilot Fleet, Path B), and Ad-Hoc Agent Setups + Expired Quota Waste + Production Race Incidents (Path A)?

- **4-Layer Declarative Software Factory, Overnight Quota Harvesting, Deterministic Concurrency Testing & Native TUI Reference Architecture (Path C)**:
  1. **Declarative Software Factory Control Plane ➔ `warpdotdev/open-factory-spec`**: Defines repository scope, governance rules, `foreman` orchestration, specialist `workers/`, and isolated `runners/` in version-controlled YAML/Markdown.
  2. **Overnight Unused-Quota Backlog Scheduler ➔ `erkamyaman/sleepytoken`**: Triggers before daily quota reset to convert leftover subscription tokens into isolated feature-branch implementations of backlog notes.
  3. **Deterministic Concurrency & State Verification Gate ➔ `anomalyco/tear`**:Equips verification workers with `skills/tear/SKILL.md` to run thousands of deterministic async and SQL interleavings against real application processes.
  4. **Native-Compiled TypeScript Terminal Observatory ➔ `vercel-labs/tui`**: Compiles custom TypeScript developer consoles into native binaries (`npx tui build`) for inspecting factory runs, streaming outputs, and latency metrics.
- **When to prefer Cloud Managed PaaS (Path B)?**
  - When all workflows run exclusively on cloud-hosted GitHub Actions and Azure Load Testing with per-minute billing rather than seat subscriptions, choose **GitHub Cloud Runners + Azure Load Testing** (`$2,450.00/mo` for a 45-person team).
- **When to choose this open-source 4-repo stack (Path C)?**
  - When the engineering organization wants to **standardize multi-agent software factories in Git, reclaim ~40% of wasted overnight subscription quota, eliminate production concurrency bugs deterministically, and ship native TypeScript TUIs**, Path C reduces monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (saving **`$9,400.00/mo`** or **`96.91%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Define your team's software factory under `open-factory-spec`**:
   - Commit `factory.yaml`, `stages/*.md`, `workers/foreman/worker.md`, and sandboxed `runners/*.yaml` so every developer and CI runner shares the exact same factory definition.
2. **Step 2: Schedule `sleepytoken` for overnight backlog branches and gate merges with `tear`**:
   - Configure `sleepytoken` to pick tagged backlog items before quota reset and run them inside isolated factory worktrees; require the verification stage to run `anomalyco/tear` property models against real state transitions and MySQL queries.
3. **Step 3: Build internal operator consoles with `vercel-labs/tui`**:
   - Validate the compiler toolchain via `npx tui doctor`, author a live factory dashboard in TypeScript, and run `npx tui build` to distribute a single native binary to engineers.

### Q3: What are the key operational and governance guardrails?

- **Architect Guardrails**:
  1. **Constrain `erkamyaman/sleepytoken` to isolated branches and non-production sandboxes**: Unattended overnight runs must execute strictly inside `open-factory-spec` sandboxed runners on throwaway feature branches—**never grant unattended overnight agents production deployment credentials or unapproved external spend permissions**.
  2. **Use `anomalyco/tear` deterministic stand-ins for paid external APIs**: While `tear` drives your real application and database, always replace external LLM or payment gateways with `tear`'s deterministic stand-ins during 1,000+ interleaving runs.
  3. **Standardize Node.js 24+ and `clang` in build containers for `vercel-labs/tui`**: Run `npx tui check` in CI to verify both TypeScript types and native compilation before releasing internal CLI binaries.

---

## 3. 🧭 Visual Architecture & Selection Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 3 (R1128) open-factory-spec + tear + sleepytoken + vercel-labs/tui Architecture](../../../assets/github-ai-radar-2026-12-13-r3-r1128-openfactoryspec-tear-sleepytoken-verceltui.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Software Factory Spec, Deterministic Concurrency Testing, Token Scheduling & Native TUI"] --> B{"What is your primary engineering & architecture bottleneck?"}
    B -- "Pure cloud-hosted CI runners with standard HTTP load testing needs" --> C["Choose Cloud Managed PaaS<br/>(GitHub Cloud Runners + Azure Load Testing + Copilot Fleet)"]
    B -- "Fragmented per-developer agent setups lacking unified Foreman, Workers & Runner governance" --> D["Choose warpdotdev/open-factory-spec<br/>(MIT · 296★/d · ★1,184 · Declarative Software Factory Spec factory.yaml)"]
    B -- "AI-written code passes happy-path tests but fails under concurrent races & DB interleavings" --> E["Choose anomalyco/tear<br/>(MIT · 571★/d · ★1,714 · Deterministic Concurrency & Property Testing)"]
    B -- "40% of subscription AI tokens expire unused at 3am while backlog ideas sit untouched" --> F["Choose erkamyaman/sleepytoken<br/>(MIT · 230★/d · ★1,150 · Overnight Leftover-Token Backlog Builder)"]
    B -- "Want to build fast native-compiled terminal UIs in TypeScript without Electron bloat" --> G["Choose vercel-labs/tui<br/>(Apache-2.0 · 93★/d · ★837 · TypeScript + scriptc/clang Native TUI)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph Spec["1. Declarative Software Factory Layer"]
        OFS["warpdotdev/open-factory-spec (MIT · ★1.1k)<br/>factory.yaml · foreman + specialist workers · runners/"]
    end

    subgraph NightRun["2. Overnight Quota Scheduler Layer"]
        OFS --> SLEEP["erkamyaman/sleepytoken (MIT · ★1.1k)<br/>Reclaims ~40% Expiring Quota · Builds Backlog Notes Overnight"]
    end

    subgraph SimTest["3. Deterministic Concurrency Gate Layer"]
        SLEEP --> TEAR["anomalyco/tear (MIT · ★1.7k)<br/>Deterministic Clock/Net/Scheduler · Real App & MySQL Race Finder"]
    end

    subgraph NativeTUI["4. Native TypeScript Terminal UI Layer"]
        TEAR --> VTUI["vercel-labs/tui (Apache-2.0 · ★837)<br/>npx tui build Native Binary · Streaming Markdown & Latency Charts"]
    end
```

### 3.3 End-to-End Software Factory Definition, Overnight Quota Execution, Deterministic Race Testing & TUI Review Sequence

```mermaid
sequenceDiagram
    participant Eng as Platform Architect / Developer
    participant OFS as warpdotdev/open-factory-spec (Factory Spec)
    participant Sleep as erkamyaman/sleepytoken (Overnight Scheduler)
    participant Tear as anomalyco/tear (Deterministic Tester)
    participant TUI as vercel-labs/tui (Native TS Console)

    Eng->>OFS: 1. Commit factory.yaml, foreman rules, specialist workers & sandbox runners/
    Sleep->>OFS: 2. Wake before 3am quota reset, read backlog notes & trigger isolated factory workers
    OFS->>Tear: 3. Load skills/tear/SKILL.md and execute 1,000s of deterministic async/MySQL interleavings
    Tear-->>OFS: 4. Catch and fix check-then-act race conditions; verify all state invariants pass
    OFS-->>TUI: 5. Engineer opens native-compiled vercel-labs/tui console in the morning to review verified PRs
```

---

## 4. 📊 Peer Open-Source vs. Commercial Cloud Service Selection Matrix

| Dimension | `warpdotdev/open-factory-spec` (`★ 1,184`) | `anomalyco/tear` (`★ 1,714`) | `erkamyaman/sleepytoken` (`★ 1,150`) | `vercel-labs/tui` (`★ 837`) | Cloud Managed PaaS (`GitHub Cloud Runners + Azure Load Testing`) | Ad-Hoc Configs + Expired Quota + Happy-Path Tests (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Architectural Role** | Declarative "Software Factory as Code" specification (`factory.yaml`) | Deterministic concurrency simulation & property testing toolkit | Overnight unused-token scheduler turning notes into projects | TypeScript terminal UI framework compiled to native binaries | Managed cloud CI runners & distributed HTTP load testing | Fragmented local agent configs, 40% wasted quota & uncaught race bugs |
| **Key Quantitative Metric** | **`296 ★/d`; unified Foreman, Specialist Workers, Stages & Runners spec** | **`571 ★/d`; TS/Rust/Swift property tests driving real apps & MySQL** | **`230 ★/d`; reclaims `~40%` expiring daily quota across macOS/Linux/Win** | **`93 ★/d`; Node 24+ TypeScript compiled to native code via `scriptc`/`clang`** | 99.9% SLA, elastic cloud runner scaling | ~40% wasted subscription spend & non-reproducible production race bugs |
| **Best-Fit Scenario** | Standardizing multi-agent delivery and governance across engineering teams | Verifying stateful backends, payment flows, Workers & databases against races | Automatically clearing tech debt and building prototypes overnight | Building fast internal agent CLIs and live terminal dashboards in TypeScript | Cloud-native CI/CD and standard throughput load testing | Unstandardized teams running manual single-threaded tests |
| **License** | `MIT` | `MIT` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS (per runner-minute / virtual-user hour) | Mixed proprietary SaaS & ad-hoc scripts |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` local runner/storage + `2.40h` ops) | Same (`MIT` deterministic replay eliminating production race incidents) | Same (zero extra API fee; reclaims `~40%` already-paid subscription quota) | Same (`Apache-2.0` native binary distribution with zero Electron bloat) | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,400.00` quota waste/SaaS + `43.0h` incident rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Evidence (`measured`)**: All four primary repositories in this round are verified in today's sealed GitHub Search API snapshot [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json) (LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`), with `stars_today` strictly recorded as **`not_measured`**: `warpdotdev/open-factory-spec` (`★ 1,184`, `78 forks`, `296 ★/d`, `MIT`), `anomalyco/tear` (`★ 1,714`, `46 forks`, `571 ★/d`, `MIT`), `erkamyaman/sleepytoken` (`★ 1,150`, `108 forks`, `230 ★/d`, `MIT`), and `vercel-labs/tui` (`★ 837`, `36 forks`, `93 ★/d`, `Apache-2.0`).
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `erkamyaman/sleepytoken`'s figure of ~40% unused subscription quota at daily reset is cited from its official README.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: The closed-form monthly TCO comparison below models a **45-person software factory and platform engineering team** (`$100.00/h` loaded engineering rate) and is deterministically verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Expired Quota Waste & Commercial Orchestration/Testing SaaS | Monthly Concurrency Incident Debugging & Fragmented Config Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Ad-Hoc Agent Configs + 40% Expired Quota + Production Race Bugs** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`GitHub Cloud Runners + Azure Load Testing`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`open-factory-spec` + `tear` + `sleepytoken` + `tui`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Software Factory Standardization]**: Have you centralized team agent definitions, stage prompts, and sandbox runner configs into a Git-versioned `factory.yaml` layout following `warpdotdev/open-factory-spec`?
- [ ] **[Deterministic Concurrency Gate]**: Are stateful services, database transactions, and Durable Objects tested under `anomalyco/tear` (`skills/tear/SKILL.md`) with external APIs mocked by deterministic stand-ins?
- [ ] **[Sandboxed Overnight Token Harvesting]**: Is `erkamyaman/sleepytoken` restricted to isolated feature branches and non-production sandboxes so unattended overnight runs never touch live systems?
- [ ] **[Native TUI Toolchain Verification]**: Have you verified Node.js 24+, `scriptc`, and `clang` via `npx tui doctor` and `npx tui check` before building internal native CLIs with `vercel-labs/tui`?
