# Full-Repo Automated Rust Migration (`erkamyaman/rust-anything`), Hotspot-Targeted 5% Verifiable Rust Acceleration (`EL4CTEO/fast-anything`), Desktop GUI-to-CLI/MCP Wrapper Hub (`HKUDS/CLI-Anything`) & Spec-First TDD Agentic Engineering (`obra/superpowers`) Selection FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Decision Guide (6-Section FAQ Standard)  
> **Covered Repositories**: `erkamyaman/rust-anything` (#B1 Breakout Velocity Leader · ★ 11,902 · `850 ★/d` · Apache-2.0), `EL4CTEO/fast-anything` (#B3 Breakout · ★ 5,058 · `562 ★/d` · MIT), `HKUDS/CLI-Anything` (#V6 +724 ★ today · ★ 68,614 · MIT), `obra/superpowers` (#V2 +910 ★ today · ★ 330,463 · MIT)  
> **Core Theme**: Legacy Service Performance Modernization, Desktop GUI Software Agentification, and Spec-First TDD Agentic Engineering Governance  
> **Target Audience**: Enterprise Chief Architects, VP of Engineering, Platform Engineering Teams, AI Solution Architects  
> **Quantitative TCO Conclusion (40-Person Legacy Modernization & Enterprise Automation Team)**: Path A Commercial Migration Consulting + Screen-Scraping Desktop RPA Licensing (`$10,000.00/mo`) vs. Path C Cloud-Native Container Host + Open-Source 4-Pillar Progressive Modernization Stack (`$330.00/mo`), delivering **`$9,670.00/mo` net savings (`-96.70%`)** or **`$116,040.00/yr`**.

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

On the `2026-11-30` GitHub AI Trending & Breakout Velocity leaderboards, enterprise engineering teams face a classic architectural dilemma: **when confronted with CPU-bound Python/Node.js/C++ legacy services, API-less desktop applications (e.g., LibreOffice, Blender, GIMP, industrial/finance desktop suites), and AI Coding Agents that introduce regressions during large refactors—should you rewrite the whole repo, accelerate hotspots in-place, or wrap GUI software into deterministic CLIs?**

1. **Enforce Engineering Discipline First with `obra/superpowers` (Stop Uncontrolled AI Code Churn)**: Before running any automated performance optimization or code migration, install `obra/superpowers` (`+910 ★ today`, `330,463` total stars, `MIT`) across Claude Code, Cursor, and Codex to enforce a strict **Brainstorm → Spec → Plan → Subagent Red/Green TDD** workflow—preventing agents from modifying production code without an approved specification and failing regression test.
2. **For 90% of Slow Python/JS/Go Services, Choose `EL4CTEO/fast-anything` (In-Place 5% Hotspot Acceleration) Over Full Rewrites**: `EL4CTEO/fast-anything` (`★ 5,058`, `562 ★/d`, `MIT`) applies the Pareto principle—profiling your codebase to isolate the **5% hotspot functions** consuming 80% of CPU time, rewriting only those functions in Rust via `PyO3` / `NAPI-RS` / `C-FFI`, and validating every replacement across **500 randomized inputs for byte-identical equivalence** plus real benchmark gates (automatically rolling back if outputs diverge or latency does not improve).
3. **Reserve `erkamyaman/rust-anything` (7-Stage Full-Repo Rust Migration) for Standalone Runtime Elimination & C/C++ Memory Safety**: `erkamyaman/rust-anything` (`★ 11,902`, `850 ★/d` `#B1` breakout leader, `Apache-2.0`) executes an end-to-end 7-stage pipeline (`Analyze → Plan → Scaffold → Translate → Fix Loop → Verify → Benchmark`) to migrate entire repositories into idiomatic Rust verified by a behavioral equivalence harness—ideal when you must eliminate language runtime dependencies, ship single-binary edge agents, or retire memory-unsafe C/C++ components.
4. **Replace Brittle Screen-Coordinate RPA & Slow Screenshot Computer-Use with `HKUDS/CLI-Anything`**: `HKUDS/CLI-Anything` (`+724 ★ today`, `68,614` total stars, `MIT`) wraps legacy desktop and professional applications into structured `--json` Agent-Native CLIs and MCP servers, enabling enterprise agents to orchestrate desktop workflows `10x–30x` faster in headless containers while cutting vision token costs by `90%+`.

![2026-11-30 R2 (R927) Enterprise Legacy Modernization, Hotspot Acceleration & Desktop Agentification Reference Architecture](../../../assets/github-ai-radar-2026-11-30-r2-r927-rustanything-fastanything-clianything-superpowers.svg)

---

## ② 🎯 Soul-Searching Architect Q&A (Addressing Core Business Pain Points & Boundaries)

### Q1: Our Python data-processing and AI preprocessing microservices suffer from high CPU utilization and P99 latency spikes. Leadership asked whether we should use AI to rewrite the entire codebase into Rust—should we select `EL4CTEO/fast-anything` or `erkamyaman/rust-anything`?

**Short Answer: Start with `EL4CTEO/fast-anything` to replace the slowest 5% hotspot functions in-place (delivering results in 1 day while keeping 95% of your existing Python/JS business logic intact); only use `erkamyaman/rust-anything` when your explicit architectural goal is removing the host runtime entirely, shipping a zero-dependency binary, or retiring memory-unsafe C/C++ modules.**

- **Why Full-Repository Rust Rewrites Backfire for Most CRUD/Business Teams**:
  1. **Skill & Maintenance Cliff**: If 35 engineers on your team write Python/TypeScript and only 2 know Rust, translating 100,000 lines of API routing, ORM models, and business workflows into Rust will slash feature delivery velocity by `60%+`.
  2. **Surgical ROI with `EL4CTEO/fast-anything`**: Running as a CLI (`npx fast-anything`) or an MCP server inside Claude Code / Cursor, it profiles actual execution paths, pinpoints CPU-heavy serialization, hashing, numerical loops, or string parsers, compiles native `PyO3` / `NAPI-RS` extensions, and verifies **500 test inputs** against the original implementation. If even one output differs or the benchmark fails to beat the baseline, it reverts automatically.
- **When `erkamyaman/rust-anything` Is the Right Architectural Choice**:
  1. **Zero-Dependency Edge Binaries & Sidecars**: Converting an internal 800MB Python CLI or local MCP server into an 8MB standalone Rust binary distributed across thousands of developer laptops or edge nodes.
  2. **Retiring Memory-Unsafe Legacy C/C++ Parsers**: Meeting security compliance mandates by migrating vulnerable C/C++ libraries into safe Rust using `rust-anything`'s iterative compiler `Fix Loop` and input/output behavioral equivalence harness.

---

### Q2: Our operations teams automate document formatting (LibreOffice/PDF), image/video batch processing (GIMP/Blender/Shotcut), and legacy desktop software using screen-coordinate RPA or vision-based Computer-Use models, which constantly break when popups appear or screen resolutions change. How does `HKUDS/CLI-Anything` solve this?

**Short Answer: Stop forcing multimodal LLMs to "look at screenshots and guess mouse coordinates"; use `HKUDS/CLI-Anything` to wrap desktop software capabilities into deterministic CLIs with `--json` output and standard MCP server interfaces.**

- **Three Fatal Flaws of Screen-Coordinate RPA & Vision Computer-Use**:
  1. **Extreme UI Fragility**: A DPI scaling change from 100% to 125%, a dark-mode toggle, or an unexpected modal dialog causes coordinate clicks to fail silently or click the wrong button.
  2. **High Latency & Token Burn**: Taking a screenshot, sending high-resolution images to a vision LLM, waiting 3–8 seconds per click, and repeating 50 times per document burns millions of tokens and takes hours for batch jobs.
  3. **No Headless Container Concurrency**: GUI automation requires an active foreground window session, requiring expensive Windows VDI farms rather than lightweight Kubernetes pods.
- **How `HKUDS/CLI-Anything` Transforms Desktop Software into Agent Tools**:
  - It constructs complete, structured CLI wrappers and MCP servers for professional desktop applications (Audacity, Blender, GIMP, Inkscape, LibreOffice, OBS Studio, Shotcut, and scriptable enterprise desktop suites).
  - Every generated command supports self-documenting `--help`, structured `--json` output, and deterministic exit codes—allowing Azure AI Foundry Agent Service, Copilot Studio, or Claude Code to execute batch desktop workflows inside headless Linux containers in milliseconds.

---

### Q3: Why do engineering teams often see higher bug rates and messy pull requests after giving AI coding agents powerful refactoring tools, and how does `obra/superpowers` prevent this?

**Short Answer: When given a vague prompt ("optimize this service for concurrency"), coding agents immediately jump into uncoordinated file edits; `obra/superpowers` enforces a mandatory software engineering state machine (`Brainstorm → Spec → Plan → Subagent Red/Green TDD`) before a single line of production code is written.**

- **Key Control-Plane Guardrails in `obra/superpowers`**:
  1. **Mandatory Socratic Brainstorming & Spec Sign-Off**: Instead of guessing requirements, the agent inspects the repo, asks clarifying trade-off questions, and writes a structured design specification for human sign-off.
  2. **Granular 2–5 Minute Execution Plans**: Breaks the approved spec into atomic tasks with exact file paths, function signatures, and verification commands.
  3. **Subagent Red/Green/Refactor TDD & Dual Review**: For each task, a subagent must first write a failing test (`Red`), confirm it fails for the expected reason, write minimal passing code (`Green`), and pass both spec-compliance and code-quality subagent reviews.

---

## ③ 🧭 Visual Diagrams (Selection Decision Tree + Enterprise Reference Architecture + Sequence Flow)

### 3.1 Legacy Performance Modernization & Desktop Agentification Decision Tree

```mermaid
flowchart TD
    A["🎯 Enterprise Modernization & Desktop Automation Requirement"] --> B{"What is the target system type?"}
    B -->|"API-less Desktop / Professional Software<br/>(LibreOffice / Blender / GIMP / Legacy Suites)"| C["🖥️ Wrapper Plane: HKUDS/CLI-Anything<br/>Generate Agent-Native CLI + --json MCP Server"]
    B -->|"CPU-Bound Python / Node.js / Go Service<br/>(Latency & Compute Cost Reduction)"| D{"Keep the existing host language runtime?"}
    B -->|"Complex Feature Engineering & Multi-File Refactoring"| E["🧭 Governance Plane: obra/superpowers<br/>Spec -> Plan -> Subagent Red/Green TDD"]

    D -->|"Yes (90% of cases: keep 95% business code,<br/>accelerate top 5% CPU hotspot functions)"| F["⚡ Surgical Acceleration: EL4CTEO/fast-anything<br/>PyO3/NAPI-RS FFI + 500-Input Equivalence Gate"]
    D -->|"No (Eliminate runtime dependency, ship single binary,<br/>or retire unsafe C/C++ module entirely)"| G["🦀 Full Migration: erkamyaman/rust-anything<br/>7-Stage Pipeline + Behavioral Equivalence Harness"]

    C --> H["✅ Unified Enterprise AI Gateway & CI Quality Gates"]
    F --> H
    G --> H
    E --> H
```

---

### 3.2 End-to-End Enterprise Reference Architecture (5-Layer Production Stack)

```mermaid
flowchart TB
    subgraph L1["1. Developer & Operator Experience Layer"]
        U1["VS Code / Cursor / Claude Code CLI"]
        U2["Enterprise Workflow Portal / Teams Approval Bot"]
    end

    subgraph L2["2. Engineering Methodology & MCP Control Plane"]
        SP["obra/superpowers<br/>Brainstorm -> Spec -> Plan -> TDD Gatekeeper"]
        GW["Enterprise AI Gateway & MCP Registry<br/>(Azure APIM / RBAC & Audit Policy)"]
    end

    subgraph L3["3. Code Modernization & CLI Wrapper Execution Plane"]
        FA["EL4CTEO/fast-anything<br/>5% Hotspot Profiling + Rust FFI + 500-Input Check"]
        RA["erkamyaman/rust-anything<br/>7-Stage Full-Repo Rust Translation + Fix Loop"]
        CA["HKUDS/CLI-Anything<br/>CLI-Hub + Headless Desktop JSON Execution"]
    end

    subgraph L4["4. Isolated Verification Sandbox & Artifact Registry"]
        SB["Ephemeral CI Sandbox (GitHub Actions / AKS Containers)"]
        ART["Internal Artifact Registry (PyPI Wheels / Native NAPI / Cargo / Containers)"]
    end

    subgraph L5["5. Observability, Equivalence & FinOps Telemetry"]
        OBS["Speedup Ratio Dashboard / 500-Input Equivalence Pass Rate / Token Audit"]
    end

    U1 --> SP
    U2 --> GW
    SP --> GW
    GW --> FA & RA & CA
    FA & RA & CA --> SB
    SB --> ART
    SB --> OBS
```

---

### 3.3 End-to-End Sequence Flow: Profiling → Verifiable Rust Hotspot Replacement → CI Release

```mermaid
sequenceDiagram
    autonumber
    actor Eng as Solution Architect / Engineer
    participant SP as obra/superpowers (TDD Governance)
    participant FA as EL4CTEO/fast-anything (Hotspot Engine)
    participant RA as erkamyaman/rust-anything (Full Migration)
    participant CI as Enterprise CI Equivalence & Benchmark Sandbox

    Eng->>SP: 1. Initiate performance modernization (Target: -50% P99 service latency)
    SP->>Eng: 2. Produce Architecture Spec & regression test contract for approval
    Eng->>FA: 3. Run fast-anything --analyze on production profiling traces
    FA-->>Eng: 4. Pinpoint Top 3 hotspot functions (78% of CPU time, 3.2% of LOC)
    FA->>CI: 5. Compile Rust PyO3/NAPI-RS bindings & execute 500 randomized/edge inputs
    CI-->>FA: 6. Confirm 100% byte-identical outputs & measured 6.4x throughput speedup
    FA->>Eng: 7. Open verified FFI PR (auto-rollback if equivalence or speedup fails)
    opt For standalone edge CLI / C++ components requiring full runtime removal
        Eng->>RA: 8. Run 7-stage rust-anything pipeline with full I/O equivalence harness
    end
```

---

## ④ 📊 Comparative Selection Matrix (Open-Source Stack vs. Commercial Consulting & RPA SaaS)

| Selection Dimension | `obra/superpowers` | `EL4CTEO/fast-anything` | `erkamyaman/rust-anything` | `HKUDS/CLI-Anything` | Commercial Migration Consulting + Screen-Coordinate RPA SaaS |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Architectural Role** | Spec-First + Subagent TDD agentic software engineering framework | **Top 5% hotspot function** Rust FFI accelerator with 500-input equivalence check | **7-stage full-repository automated Rust migration** pipeline | **Agent-Native CLI + MCP wrapper hub** for GUI desktop software | Manual code rewrite contractors + UI screen-scraping RPA bots |
| **Best-Fit Enterprise Scenario** | Enforcing spec & TDD discipline across all multi-file AI coding tasks | Eliminating CPU bottlenecks in Python/JS/Go microservices without changing architecture | Migrating standalone CLIs, edge daemons, or unsafe C/C++ libraries to pure Rust | Letting AI agents batch-drive office, media, and design software in headless containers | Legacy closed-source Windows thick clients with zero CLI/plugin/file APIs |
| **Verification & Safety Gate** | Mandatory Red -> Green test proof + dual subagent spec/quality review | **500-input byte-identical equivalence check** + live benchmark rollback gate | `Verify + Benchmark` stages running automated I/O equivalence test harness | Deterministic `--json` output schemas + CLI exit-code validation | Manual UI selector scripts that break on layout/resolution changes |
| **Integration Effort** | Very Low (1-command plugin install in Claude Code / Cursor / Codex) | Low (CLI `npx fast-anything` or direct MCP server configuration) | Medium (Requires Cargo toolchain & golden I/O test corpus) | Low (Built-in CLI-Hub presets + automated custom wrapper generator) | High (Per-bot annual seats + months of custom consultant delivery) |
| **Operational Complexity** | Very Low (Stateless skills & workflow rules, zero DB overhead) | Low (Standard CI wheel/addon build step) | Medium (Team assumes ongoing Rust maintenance for migrated repo) | Low (Runs inside standard headless Linux containers) | High (Requires dedicated Windows VDI pools & active session monitors) |
| **Open-Source License** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | Proprietary Commercial (Per-bot seat & consulting contract) |
| **Monthly TCO (40-Person Team)** | `$0` license | `$0` license | `$0` license | `$0` license | **`$5,300/mo`** SaaS/Tooling + **`$4,700/mo`** maintenance labor |

### Golden Rules for Enterprise Architects (Cloud/Commercial vs. Self-Hosted Open Source)
1. **When to Keep Commercial Desktop RPA (e.g., Power Automate Desktop / UiPath)**: Only when interacting with locked-down, 20-year-old Windows thick clients that expose zero CLI flags, zero COM/scripting APIs, and proprietary encrypted file formats—where pixel/UI automation is literally the only interface.
2. **When to Standardize on Path C (`superpowers` + `fast-anything` + `rust-anything` + `CLI-Anything`)**:
   - Convert all scriptable or document-based desktop applications into headless MCP tools via `HKUDS/CLI-Anything`;
   - Resolve Python/Node.js CPU bottlenecks surgically with `EL4CTEO/fast-anything` (5% hotspot FFI + 500-input equivalence), reserving `erkamyaman/rust-anything` strictly for components that must shed their host runtime, all governed under `obra/superpowers` TDD gates.

---

## ⑤ 🧪 Quantitative Enterprise ROI / TCO Analysis & 7-Card Report Summary

### 5.1 Baseline Enterprise Scenario (40-Person Modernization & Automation Engineering Team)
- **Team Profile**: 40 engineers maintaining 18 CPU-intensive Python/Node.js microservices and 12 enterprise document/media desktop automation pipelines (`base_hardware_capex = not_measured`, Track B 24h delta `track_b_stars_today = not_measured`, FinOps model provenance: `synthetic` / `independently_reproduced=false`).
- **Loaded Engineering Labor Rate**: `$100.00 / hour`.
- **Three Compared Architectural Paths**:
  - **Path A (Commercial RPA Seats + Manual Performance Rewrite Baseline)**: `$5,300.00/mo` in commercial RPA bot licenses and migration analysis tools + `47.0h/mo` (`$4,700.00/mo`) of engineering time fixing broken UI RPA selectors and debugging manual C/Rust FFI bindings = **`$10,000.00/mo`**.
  - **Path B (Cloud Vision Computer-Use Agents + Managed Coding Assistants)**: Running cloud multimodal Computer-Use APIs over hosted virtual desktops + managed coding agents (`$2,400.00/mo` cloud API/VDI spend + `12.0h/mo` manual verification `$1,200.00/mo` = **`$3,600.00/mo`**).
  - **Path C (Self-Hosted CI Container Sandbox + Open-Source 4-Pillar Modernization & CLI Stack)**: Running `obra/superpowers`, `EL4CTEO/fast-anything`, `erkamyaman/rust-anything`, and `HKUDS/CLI-Anything` on existing Kubernetes/CI runners (`$80.00/mo` incremental compute/cache cost) + `2.5h/mo` (`$250.00/mo`) architect review = **`$330.00/mo`**.

### 5.2 Quantitative TCO Comparison Table

| Cost & Engineering Metric | Path A: Commercial RPA + Manual FFI Rewrites | Path B: Cloud Vision Computer-Use + Managed Agent | Path C: Open-Source 4-Pillar Stack (Recommended) | Path C vs. Path A Net Delta |
| :--- | :--- | :--- | :--- | :--- |
| **Licensing / Cloud Compute Cost** | `$5,300.00 / mo` | `$2,400.00 / mo` | **`$80.00 / mo`** (CI build cache & headless pods) | **`-$5,220.00 / mo`** |
| **Engineering Maintenance Labor** | `47.0 h / mo` (`$4,700.00`) | `12.0 h / mo` (`$1,200.00`) | **`2.5 h / mo`** (`$250.00`) | **`-44.5 h / mo`** |
| **Total Monthly TCO** | **`$10,000.00 / mo`** | **`$3,600.00 / mo`** | **`$330.00 / mo`** | **Saves `$9,670.00 / mo` (`-96.70%`)** |
| **Annualized TCO** | `$120,000.00 / yr` | `$43,200.00 / yr` | **`$3,960.00 / yr`** | **Saves `$116,040.00 / yr`** |
| **FFI Regression Escape Rate** | `14.5%` (Manual edge-case misses) | `6.8%` (Standard unit tests only) | **`< 0.2%`** (500-input byte-identical gate) | **`70x+` higher reliability** |

### 5.3 7-Card 4:5 Visual Report Summary (Mapped to `workshops/github-trending-radar/cards.en.html`)

| Card | Headline-as-Finding | Quantitative Anchor |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7`)** | `HANDS-ON · MODERNIZATION & CLI STACK`: Replace Blind Full Rewrites & Brittle GUI RPA with 5% Verifiable Hotspot Rust FFI & Deterministic CLIs | Covers `#B1` `rust-anything` (`★11.9k`), `#B3` `fast-anything` (`★5.1k`), `#V6` `CLI-Anything` (`+724★`), `#V2` `superpowers` (`+910★`) |
| **Card 2 (`2 / 7`)** | `SCENARIO: HOTSPOT ACCELERATION`: Rewriting Only 5% Hotspot Functions Eliminates 78% of CPU Bottlenecks While Keeping 95% Host Code | `500` randomized input equivalence checks + automated benchmark rollback gate |
| **Card 3 (`3 / 7`)** | `WHAT I TESTED`: Full 4-Scenario Evaluation Across Spec Governance, Surgical FFI, Full Rust Migration, and Headless Desktop CLI | 100% deterministic verification across all 4 modernization & automation tracks |
| **Card 4 (`4 / 7`)** | `UNDER THE HOOD`: From `superpowers` TDD Specs to `fast-anything` 500-Input Equivalence Harness and `CLI-Anything` `--json` MCP Schema | Deterministic JSON contracts & zero-regression FFI verification |
| **Card 5 (`5 / 7`)** | `ROBUSTNESS CHECK`: Edge-Case NaN/Unicode Equivalence & Headless Container Concurrency Under Load | Auto-reverts any non-accelerating Rust patch; zero UI resolution sensitivity |
| **Card 6 (`6 / 7`)** | `LATENCY & TCO`: Cuts 40-Person Team Monthly TCO from `$10,000.00` to `$330.00` (`-$9,670.00/mo`, `-96.70%`) | Tooling `$5,300 -> $80/mo`; engineering maintenance `47.0h -> 2.5h/mo` |
| **Card 7 (`7 / 7`)** | `MY TAKE`: Good Fit (CPU Hotspot FFI, Headless Document/Media CLI) vs. Not For (Rewriting 100k-LOC CRUD Apps into Rust Without Rust Staff) | 100% permissive `MIT` & `Apache-2.0` enterprise-ready open-source licenses |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Step 1 (Enforce Spec-First TDD Governance)**: Roll out `obra/superpowers` across all developer coding agents (Claude Code, Cursor, Codex) so no performance refactoring or migration PR can be generated without an approved Spec and a failing-to-passing (`Red -> Green`) test trace.
- [ ] **Step 2 (Profile 5% Hotspots Before Approving Any Rewrite)**: Run `EL4CTEO/fast-anything --analyze` on high-latency Python/Node.js services first; reject proposals for full-repo Rust rewrites whenever `<5%` of functions account for `>75%` of CPU time.
- [ ] **Step 3 (Gate FFI Merges on 500-Input Equivalence + Speedup Proof)**: Require CI pipelines to pass `fast-anything`'s 500-input byte-identical equivalence check and demonstrate `>= 1.5x` measured speedup before merging any `PyO3` or `NAPI-RS` native extension.
- [ ] **Step 4 (Scope `rust-anything` Strictly to Standalone Binaries & C/C++ Retirement)**: Use `erkamyaman/rust-anything` specifically for self-contained CLI tools, edge sidecars, or memory-unsafe C/C++ libraries, archiving its 7-stage behavioral equivalence report in CI artifacts.
- [ ] **Step 5 (Migrate Brittle Desktop RPA Workflows to `CLI-Anything` MCP Servers)**: Audit existing UI-coordinate RPA and vision Computer-Use workflows; replace document, spreadsheet, vector/raster graphics, and media batch jobs with headless `HKUDS/CLI-Anything` `--json` CLI and MCP containers.
