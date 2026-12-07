# 🏆 R1095 Milestone: Bright Software Factory CLI (`spec-kitty/spec-kitty`), `0.7ms` `$0` 53-Agent Local Memory (`vshulcz/deja-vu`), Single-File Multimodal DB & Serving (`pixeltable/pixeltable`) & Durable Actor Sandbox Infrastructure (`rivet-dev/agents`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 31 / **🏆 Cumulative Round `R1095` Milestone!**)
> **Covered Repositories**: [`spec-kitty/spec-kitty`](https://github.com/spec-kitty/spec-kitty) (**`★ 1,765`**, `201 forks`, `MIT`, Python 3.11+: **Bright Software Factory** CLI turning product intent into a repo-native governed workflow [`spec -> plan -> tasks -> next -> review -> accept -> merge`] around `Claude Code`, `Codex`, `Cursor`, `Gemini`, `GitHub Copilot`, `Windsurf`, and `OpenCode` with isolated Git worktrees per work package) · [`vshulcz/deja-vu`](https://github.com/vshulcz/deja-vu) (**`★ 1,762`**, `210 forks`, `MIT`, Go, `#1 Go Repository Of The Day on Trendshift`: single-binary local memory for **53 coding agents** that indexes session logs already on your disk—achieving **`97.2% R@5` on LongMemEval-S, `58%` fewer tokens, `0` LLM calls, `$0` API cost, `0.7 ms` lookup latency, and a `590-token` MCP schema**) · [`pixeltable/pixeltable`](https://github.com/pixeltable/pixeltable) (**`★ 1,671`**, `248 forks`, `Apache-2.0`, Python: **multimodal database, orchestration, and serving in one file** [`pip install -U 'pixeltable[serve]'`] that automatically keeps video, images, audio, documents, model outputs, and search indexes in sync) · [`rivet-dev/agents`](https://github.com/rivet-dev/agents) (**`★ 1,669`**, `146 forks`, `Apache-2.0`, TypeScript + Rust: Rivet's durable agent infrastructure combining **Rivet Agents** [`@rivet-dev/pi`, `@rivet-dev/sandbox-adapter` running agents as durable Rivet Actors whose memory survives restarts] and **Sandbox Agent** [`sandboxagent.dev`, controlling sandboxed coding agents over HTTP])
> **Core Enterprise Scenarios**: Enterprise software factories, multimodal AI teams, and platform architects face four critical bottlenecks: **(1) uncoordinated "dark factory" coding agents working on shared branches create merge chaos and unreviewed architectural drift instead of following a repo-native `spec -> plan -> tasks -> next -> review -> accept -> merge` gate; (2) cloud memory layers that invoke LLMs on every turn add latency, privacy risk, and extra API bills when session logs already sit on local disk; (3) multimodal applications processing video, audio, images, and PDFs require brittle custom ETL scripts to keep files, model outputs, and vector indexes in sync; and (4) sandboxed coding agents lose their in-flight state whenever a worker process or container restarts**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To build a governed "Bright Software Factory" (`spec -> plan -> tasks -> next -> review -> accept -> merge`) around `Claude Code`, `Codex`, `Cursor`, `Copilot`, and `Gemini` with isolated Git worktrees per work package** ➔ Select **[`spec-kitty/spec-kitty`](https://github.com/spec-kitty/spec-kitty) (`★ 1,765`, `201 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Keeps specs, plans, work packages, acceptance criteria, review state, and merge decisions inside your Git repository while giving parallel coding agents isolated Git worktrees.
2. **To give 53 coding agents instant cross-session recall (`97.2% R@5` on LongMemEval-S) in `0.7 ms` with `58%` fewer tokens, `0` LLM calls, and `$0` API cost by indexing on-disk session logs** ➔ Select **[`vshulcz/deja-vu`](https://github.com/vshulcz/deja-vu) (`★ 1,762`, `210 forks`, `MIT`)**.
   - **Plain-English Mechanism**: One Go binary with a compact `590-token` MCP schema that reads the session logs your coding CLIs already write to disk—requiring zero cloud uploads and zero LLM summarization calls.
3. **To unify multimodal storage (video, images, audio, documents), computed model columns, vector search indexes, and serving in a single Python file (`pixeltable[serve]`)** ➔ Select **[`pixeltable/pixeltable`](https://github.com/pixeltable/pixeltable) (`★ 1,671`, `248 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Declarative computed tables automatically propagate new media files through extraction, model inference, and index updates without external sync scripts.
4. **To run coding agents (`Pi`, etc.) as durable Rivet Actors whose memory survives restarts and control isolated sandbox agents over HTTP** ➔ Select **[`rivet-dev/agents`](https://github.com/rivet-dev/agents) (`★ 1,669`, `146 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Combines `@rivet-dev/pi` and `@rivet-dev/sandbox-adapter` with `Sandbox Agent` (`sandboxagent.dev`) so every agent gets a durable process and an HTTP control plane.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Workflow Orchestrator + Managed Multimodal Search, Path B), and Black-Box Unreviewed Agent Code + LLM-Summarized Memory Calls + Custom Multimodal ETL Glue (Path A)?

- **Four-Layer Open-Source Bright Software Factory, `0.7ms` `$0` 53-Agent Local Memory, Durable Actor Sandboxes & Single-File Multimodal Database Stack (Path C)**:
  1. **Repo-Native Spec-Driven Software Factory Layer ➔ `spec-kitty/spec-kitty`**: Enforces `spec -> plan -> tasks -> next -> review -> accept -> merge` across isolated Git worktrees.
  2. **`0.7ms` `$0` 53-Agent Local Session Memory Layer ➔ `vshulcz/deja-vu`**: Indexes on-disk session logs across 53 coding agents (`97.2% R@5`, `58%` fewer tokens, `590-token` MCP schema).
  3. **Durable Actor & HTTP Sandbox Runtime Layer ➔ `rivet-dev/agents`**: Hosts long-running agents as crash-resilient Rivet Actors (`@rivet-dev/pi`) inside HTTP-controlled sandboxes.
  4. **Single-File Multimodal DB, Orchestration & Serving Layer ➔ `pixeltable/pixeltable`**: Manages video, image, audio, and document pipelines with automatic index synchronization (`pixeltable[serve]`).
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Workflow Orchestrator + Managed Multimodal Search** when running stateless cloud functions over static cloud object buckets (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **repo-native Spec-Driven worktree governance (`Spec Kitty`), `0.7ms` `$0` memory across 53 coding agents (`deja-vu`), zero-glue multimodal tables (`Pixeltable`), and durable restart-surviving agent actors (`Rivet Agents`)**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise engineering workflow?

1. **Stage 1 — Governed Spec & Worktree Allocation (`spec-kitty/spec-kitty`)**:
   - Define product intent and acceptance criteria in `spec-kitty`, generating isolated Git worktrees for each work package across `Claude Code`, `Codex`, `Cursor`, and `Copilot`.
2. **Stage 2 — Sub-Millisecond `$0` Memory & Durable Sandbox Execution (`deja-vu` + `rivet-dev/agents`)**:
   - Run `vshulcz/deja-vu` locally so agents recall prior session decisions in `0.7 ms` (`97.2% R@5`, `$0` LLM cost), while long-running background tasks execute inside `rivet-dev/agents` durable actors (`@rivet-dev/pi` + `Sandbox Agent`).
3. **Stage 3 — Multimodal Backend Implementation & Acceptance Gate (`pixeltable` + `spec-kitty`)**:
   - Build multimodal video/audio/image/document features in a single file with `pixeltable[serve]`, then run `spec-kitty`'s `review -> accept -> merge` gate before landing on `main`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Pin Stable `spec-kitty-cli` Releases in Production Pipelines (Reserving `4.0.0rc8` for Qualification)**: As `spec-kitty`'s README notes, `4.0.0rc8` on `main` is a release candidate for qualification while stable launch acceptance is pending; use standard unpinned `uv tool install spec-kitty-cli` in production so it resolves the latest stable release.
  2. **Select Between `vshulcz/deja-vu` (`R1095`) and `zilliztech/memsearch` (`R1090`) by Memory Architecture**: Choose **`vshulcz/deja-vu`** when you want **zero LLM calls, `$0` API cost, `0.7 ms` lookup, and `53`-agent coverage** directly over existing disk logs (`590-token` MCP schema); choose **`zilliztech/memsearch`** when you want background distillation of repeated workflows into reusable `SKILL.md` files and `Jev` API reranking.
  3. **Maintain Human `review -> accept` Gates in `spec-kitty` ("Bright Software Factory, Not a Black Box")**: Keep human sign-off mandatory at the `spec`, `review`, and `accept` stages rather than letting autonomous worktrees merge directly into `main`.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 31 (R1095 Milestone) Spec Kitty + deja-vu + Pixeltable + Rivet Agents Architecture](../../../assets/github-ai-radar-2026-12-07-r31-r1095-speckitty-dejavu-pixeltable-rivetagents.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["🏆 R1095 Milestone: Enterprise Bright Software Factory, 0.7ms 53-Agent Memory, Multimodal DB & Durable Actors"] --> B{"What is your primary engineering & runtime requirement?"}
    B -- "Stateless cloud functions & basic cloud document search" --> C["Select Cloud Managed PaaS<br/>(Cloud Workflow Orchestrator + Managed Multimodal Search)"]
    B -- "Repo-native spec->plan->tasks->review->accept->merge workflow w/ Git worktrees" --> D["Select spec-kitty/spec-kitty<br/>(MIT · ★1,765 · Bright Software Factory · CC/Codex/Cursor/Copilot)"]
    B -- "0.7ms, $0 API cost, 97.2% R@5 local memory indexing disk logs of 53 coding agents" --> E["Select vshulcz/deja-vu<br/>(MIT · ★1,762 · Single Go Binary · -58% Tokens & 590-Token MCP)"]
    B -- "Multimodal database, orchestration & serving in one Python file (video/audio/img/doc)" --> F["Select pixeltable/pixeltable<br/>(Apache-2.0 · ★1,671 · pixeltable[serve] · Auto-Synced Computed Tables)"]
    B -- "Durable Rivet Actors whose memory survives restarts + HTTP Sandbox Agent control" --> G["Select rivet-dev/agents<br/>(Apache-2.0 · ★1,669 · @rivet-dev/pi + @rivet-dev/sandbox-adapter)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Factory["1. Bright Software Factory"]
        SKIT["spec-kitty/spec-kitty (MIT · ★1.7k)<br/>spec➔plan➔tasks➔review➔accept➔merge · Isolated Git Worktrees"]
    end

    subgraph FastMemory["2. 0.7ms 53-Agent Local Memory"]
        SKIT --> DEJA["vshulcz/deja-vu (MIT · ★1.7k)<br/>97.2% R@5 · 0.7ms Lookup · $0 LLM Cost · 590-Token MCP"]
    end

    subgraph DurableActor["3. Durable Actors &amp; Sandbox HTTP"]
        DEJA --> RIVT["rivet-dev/agents (Apache-2.0 · ★1.6k)<br/>Durable Rivet Actors (@rivet-dev/pi) · Sandbox Agent HTTP"]
    end

    subgraph MultimodalDB["4. Single-File Multimodal Backend"]
        RIVT --> PIXL["pixeltable/pixeltable (Apache-2.0 · ★1.6k)<br/>Video/Image/Audio/Doc Tables · Auto Index Sync · pixeltable[serve]"]
    end
```

### 3.3 End-to-End `Spec Kitty` Worktree Dispatch, `deja-vu` `0.7ms` Recall, `Rivet` Durable Actor Execution & `Pixeltable` Serving Sequence

```mermaid
sequenceDiagram
    participant Arch as Architect / Reviewer
    participant Skt as spec-kitty/spec-kitty (Bright Software Factory)
    participant Dej as vshulcz/deja-vu (0.7ms 53-Agent Disk Memory)
    participant Riv as rivet-dev/agents (Durable Actor & Sandbox HTTP)
    participant Pix as pixeltable/pixeltable (Multimodal DB & Serve)

    Arch->>Skt: 1. Author repo-native spec & plan; allocate isolated Git worktrees per work package
    Skt->>Riv: 2. Launch durable coding agent actor (@rivet-dev/pi) inside HTTP-controlled Sandbox Agent
    Riv->>Dej: 3. Query 590-token deja-vu MCP for 0.7ms recall across 53 coding agents' disk logs (97.2% R@5, $0 cost)
    Riv->>Pix: 4. Implement declarative multimodal table & serving endpoint in one file via pixeltable[serve]
    Skt->>Arch: 5. Enforce review -> accept gate on worktree deliverables before merging to main
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `spec-kitty/spec-kitty` (`★ 1,765`) | `vshulcz/deja-vu` (`★ 1,762`) | `pixeltable/pixeltable` (`★ 1,671`) | `rivet-dev/agents` (`★ 1,669`) | Cloud Managed PaaS (`Cloud Workflow + Search`) | Black-Box Agents + Paid Memory + ETL Glue (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Repo-native 7-stage Bright Software Factory CLI with Git worktrees | `0.7ms`, `$0`-cost local session-log memory for 53 coding agents | Single-file Python multimodal database, orchestration & serving | Durable Rivet Actors (`@rivet-dev/pi`) & HTTP Sandbox Agent runtime | Cloud workflow service & managed media search | Unreviewed agent branches, LLM-billed memory & custom media sync glue |
| **Key Quantified Metric** | **`★ 1,765`; `7`-stage pipeline (`spec` ➔ `merge`) + isolated worktrees** | **`★ 1,762`; `97.2% R@5`, `-58%` tokens, `0.7ms`, `$0` cost, `53` agents** | **`★ 1,671`; `1`-file multimodal DB + orchestration + `pixeltable[serve]`** | **`★ 1,669`; crash-resilient actor memory + HTTP sandbox control** | 99.9% SLA, managed cloud storage | High LLM memory summarization bills, multimodal drift, branch chaos |
| **Best-Fit Scenario** | Governed multi-agent software factories with human review/accept gates | Instant, zero-cost, zero-cloud memory across 53 local coding CLIs | Building video, image, audio & document AI backends without sync scripts | Running persistent agent processes that survive container restarts | Simple cloud-native stateless apps | Teams losing agent state on restarts and writing custom S3/DB sync scripts |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` actor/serve pods + `2.40h` ops) | Included in `$300.00/mo` stack (`$0` LLM API cost, `-58%` tokens) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,500.00` APIs/SaaS + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`spec-kitty/spec-kitty` `★ 1,765`, `vshulcz/deja-vu` `★ 1,762`, `pixeltable/pixeltable` `★ 1,671`, and `rivet-dev/agents` `★ 1,669`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `vshulcz/deja-vu`'s `97.2% R@5` on LongMemEval-S, `58%` fewer tokens, `0` LLM calls, `$0` API cost, `0.7 ms` lookup, `590-token` MCP schema, and 53 coding agents support, `spec-kitty/spec-kitty`'s 7-stage Bright Software Factory workflow, `pixeltable/pixeltable`'s single-file multimodal auto-sync, and `rivet-dev/agents`'s durable Rivet Actors are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise software factory, 53-agent memory, and multimodal engineering team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Cloud Memory LLM Calls & Multimodal SaaS Spend | Monthly Branch Chaos, Multimodal Sync Glue & Restart Loss Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Black-Box Agent Code + LLM Memory Calls + Multimodal Glue** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Workflow + Managed Multimodal Search`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`spec-kitty` + `deja-vu` + `pixeltable` + `rivet-dev/agents`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`spec-kitty` Repo-Native `spec -> accept -> merge` Gate & Isolated Worktrees]** Use `spec-kitty/spec-kitty` (pinning stable releases for production) to isolate parallel agent work packages in Git worktrees and require human `review -> accept` approval before merging.
- [ ] **[`vshulcz/deja-vu` `0.7ms` `$0`-Cost Local Session Memory]** Deploy `vshulcz/deja-vu`'s single Go binary (`590-token` MCP schema) to index existing disk session logs across 53 coding agents with zero external LLM calls.
- [ ] **[`pixeltable` Declarative Multimodal Computed Tables]** Replace custom media/embedding sync scripts with `pixeltable[serve]` computed tables for video, image, audio, and document workflows.
- [ ] **[`rivet-dev/agents` Durable Actors & HTTP Sandbox Control]** Run stateful agents as durable Rivet Actors (`@rivet-dev/pi`) paired with `Sandbox Agent` HTTP isolation so agent memory survives restarts.
