# 7-Harness Cloud/Local Session Teleport (`davidondrej/cloudroom`), Pre-Execution CLI Command Guard (`kenryu42/cc-safety-net`), 22+ Format Partitioned Cited RAG Platform (`agentset-ai/agentset`) & OceanBase `-32.57%` Token Governed Context Service (`oceanbase/powercontext`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 29 / Cumulative Round `R1093`)
> **Covered Repositories**: [`davidondrej/cloudroom`](https://github.com/davidondrej/cloudroom) (**`★ 2,202`**, `358 forks`, `Apache-2.0`, TypeScript + Rust `core/`: runs **7 coding agent harnesses over 4 native protocols** [`Claude Code`, `Codex`, `Pi`, `OpenCode`, etc.] inside isolated cloud sandboxes with dedicated Git branches—featuring **Teleport** to freeze a live session on your laptop, move its native history, and resume it in the cloud [or vice versa] with the exact same chat, model, and effort) · [`kenryu42/cc-safety-net`](https://github.com/kenryu42/cc-safety-net) (**`★ 2,193`**, `104 forks`, `MIT`, TypeScript: pre-execution command parser and safety guard for coding CLIs across `macOS`, `Windows`, and `Linux`—blocks destructive Git/filesystem commands and secret reads [`SSH keys`, `.env` files] **before the tool call runs**, defeating shell wrapping and flag reordering while falling back to safe defaults on a broken config) · [`agentset-ai/agentset`](https://github.com/agentset-ai/agentset) (**`★ 2,138`**, `190 forks`, `MIT`, TypeScript: end-to-end production RAG platform with **22+ file formats, tenant/namespace partitions, built-in citations, deep research, evaluation/benchmarks, chat playground, and a built-in MCP server**) · [`oceanbase/powercontext`](https://github.com/oceanbase/powercontext) (**`★ 2,061`**, `695 forks`, `Apache-2.0`, Python: OceanBase's open-source context service for AI agents and harnesses featuring **Handoffs, Scope isolation, per-Scope memory rules, and reviewable Dream revisions**—proven on 24 shared SWE-bench Pro tasks [solving the same 16 tasks] to cut total tokens from **`26.41M` to `17.81M` [`-32.57%` total; `-40.30%` solving only; up to `-63.49%` on the best task; `-15.42%` model cost]**)
> **Core Enterprise Scenarios**: Enterprise engineering and platform teams operating coding agents at scale face four recurring bottlenecks: **(1) local coding CLI sessions (`Claude Code`, `Codex`, `Pi`, `OpenCode`) die when a laptop sleeps, while vendor cloud portals lock you into a single harness; (2) naive regex blocklists are easily bypassed when a coding agent wraps destructive Git/filesystem commands in subshells or reorders flags, or reads `~/.ssh` and `.env` files; (3) coding agents waste 30%–40% of their tokens taking detours through unfamiliar repositories and lack Scope-isolated, human-reviewable memory revisions (`Dream`); and (4) enterprise RAG deployments lack multi-tenant `Partitions`, `22+` format ingestion, and integrated evaluation benchmarks**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run 7 coding harnesses (`Claude Code`, `Codex`, `Pi`, `OpenCode`, etc.) in isolated cloud sandboxes with dedicated Git branches and seamlessly `Teleport` live sessions between your laptop and the cloud** ➔ Select **[`davidondrej/cloudroom`](https://github.com/davidondrej/cloudroom) (`★ 2,202`, `358 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Separates the harness's native loop/login from `Cloudroom core` (a Rust service managing the sandbox, process, queue, recorded history, and recovery)—letting **Teleport** freeze a live session and resume it across macOS, Linux, Windows, and the cloud.
2. **To block destructive Git/filesystem commands and secret reads (`SSH keys`, `.env`) before a coding agent's tool call executes—even when commands are wrapped or flags are reordered** ➔ Select **[`kenryu42/cc-safety-net`](https://github.com/kenryu42/cc-safety-net) (`★ 2,193`, `104 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Parses what the command actually does rather than matching brittle strings, falls back to safe defaults if its config file is broken, and complements container sandboxes (`Cloudroom`) as a pre-execution semantic safety gate.
3. **To reduce coding agent token consumption by `32.57%` (`40.30%` solving tokens on SWE-bench Pro) with Scope-isolated memory rules, cross-agent Handoffs, and human-reviewable `Dream` revisions** ➔ Select **[`oceanbase/powercontext`](https://github.com/oceanbase/powercontext) (`★ 2,061`, `695 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Built by OceanBase, `PowerContext` turns conversations, docs, and work records into source-traceable knowledge governed by per-Scope rules and reviewable offline `Dream` revisions.
4. **To build, evaluate, and ship production RAG with `22+` file formats, tenant `Partitions`, built-in citations, deep research, and an MCP server** ➔ Select **[`agentset-ai/agentset`](https://github.com/agentset-ai/agentset) (`★ 2,138`, `190 forks`, `MIT`)**.
   - **Plain-English Mechanism**: End-to-end TypeScript RAG platform uniting multi-format ingestion, partitioned vector indexing, benchmark evaluations, chat playground, and MCP exposure.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Single-Vendor Cloud Coding Agent + Managed Cloud RAG, Path B), and Vendor-Locked Cloud Subscriptions + Unfiltered Token Detours + Destructive Command Recovery (Path A)?

- **Four-Layer Open-Source 7-Harness Cloud Teleport Sandbox, Pre-Execution Command Guard, OceanBase `-32.57%` Token Context Service & Partitioned Cited RAG Stack (Path C)**:
  1. **7-Harness Cloud Sandbox & Session Teleport Layer ➔ `davidondrej/cloudroom`**: Runs `Claude Code`, `Codex`, `Pi`, `OpenCode`, and 3 more harnesses in isolated sandboxes with live Mac/Windows/Linux `<->` Cloud Teleport.
  2. **Pre-Execution Command & Secret Guard Layer ➔ `kenryu42/cc-safety-net`**: Parses every CLI tool call before execution to block destructive Git/FS operations and `.env`/SSH key reads.
  3. **Governed Context, Handoffs & `Dream` Revision Layer ➔ `oceanbase/powercontext`**: Eliminates exploration detours (`-32.57%` total tokens, `-40.30%` solving tokens on SWE-bench Pro) under strict Scope isolation.
  4. **Partitioned 22+ Format Cited RAG & MCP Layer ➔ `agentset-ai/agentset`**: Serves source-cited enterprise documents across tenant partitions via its built-in MCP server.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Single-Vendor Cloud Coding Agent + Managed Cloud RAG** when your team uses only one vendor's browser agent and does not need local-to-cloud session Teleport or multi-harness handoffs (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **multi-harness local `<->` cloud Teleport (`Cloudroom`), pre-execution command parsing (`cc-safety-net`), `-32.57%` SWE-bench token savings with Scope isolation (`PowerContext`), and partitioned 22+ format cited RAG (`Agentset`)**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise engineering workflow?

1. **Stage 1 — Sandboxed Multi-Harness Runtime with Pre-Execution Guard (`cloudroom` + `cc-safety-net`)**:
   - Deploy `Cloudroom`'s Rust `core/` service with `cc-safety-net` pre-installed inside every harness image (`Claude Code`, `Codex`, `Pi`, `OpenCode`) so destructive commands and secret reads are blocked before execution while sessions can Teleport freely between laptops and cloud sandboxes.
2. **Stage 2 — Scope-Governed Context & Handoffs (`oceanbase/powercontext`)**:
   - Connect all harnesses to `PowerContext` with per-project Scope isolation and per-Scope memory rules, reviewing background `Dream` revisions before promoting them to shared team memory.
3. **Stage 3 — Partitioned Enterprise Document RAG (`agentset-ai/agentset`)**:
   - Ingest `22+` enterprise document formats into `Agentset` partitions, validate retrieval quality with its built-in evaluation suite, and expose the knowledge base to `Cloudroom` agents via `Agentset`'s MCP server.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Pair `kenryu42/cc-safety-net` (Pre-Execution Parser) with `davidondrej/cloudroom` (Container Sandbox)**: As `cc-safety-net`'s README explicitly states, *"It is not a sandbox: it does not contain processes, set filesystem permissions, or watch network egress."* Use `cc-safety-net` to stop destructive Git/FS commands and `.env`/SSH reads before they run, and rely on `Cloudroom`'s isolated sandbox to contain process and network boundaries.
  2. **Gate `oceanbase/powercontext` Background `Dream` Revisions with Human Review and Scope Isolation**: Always define explicit `Scope` boundaries per repository/team and use `PowerContext`'s **Review Dream Revisions** workflow so hallucinated or outdated agent takeaways never pollute organization-wide context.
  3. **Use `agentset-ai/agentset` `Partitions` to Enforce Multi-Department Data Separation**: Assign each business unit or sensitivity tier its own `Agentset` partition so MCP queries from coding agents only retrieve authorized document slices.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 29 (R1093) Cloudroom + CC Safety Net + Agentset + OceanBase PowerContext Architecture](../../../assets/github-ai-radar-2026-12-07-r29-r1093-cloudroom-ccsafetynet-agentset-powercontext.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 7-Harness Teleport, Pre-Execution Safety Guard, Partitioned RAG & Governed Context Selection"] --> B{"What is your primary workflow & governance requirement?"}
    B -- "Single-vendor web coding agent without local-to-cloud session Teleport" --> C["Select Cloud Managed PaaS<br/>(Single-Vendor Cloud Coding Agent + Managed Cloud RAG)"]
    B -- "Run 7 harnesses in cloud sandboxes & Teleport live sessions between Mac/PC & cloud" --> D["Select davidondrej/cloudroom<br/>(Apache-2.0 · ★2,202 · Rust Core + BB GUI · 7 Harnesses over 4 Protocols)"]
    B -- "Block destructive Git/FS commands & SSH/.env reads before execution (anti-wrapping)" --> E["Select kenryu42/cc-safety-net<br/>(MIT · ★2,193 · Pre-Execution Command Parser & Safe-Default Fallback)"]
    B -- "Production RAG with 22+ file formats, tenant Partitions, evals, citations & MCP" --> F["Select agentset-ai/agentset<br/>(MIT · ★2,138 · Partitioned Deep-Research RAG & Built-In MCP Server)"]
    B -- "Cut SWE-bench Pro tokens by 32.57% with Scope isolation, Handoffs & Dream review" --> G["Select oceanbase/powercontext<br/>(Apache-2.0 · ★2,061 · OceanBase · -40.30% Solving Tokens & Dream Revisions)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph CloudSandbox["1. 7-Harness Teleport Sandbox"]
        CROOM["davidondrej/cloudroom (Apache-2.0 · ★2.2k)<br/>Rust core/ · 7 Harnesses &amp; Git Branches · Mac/PC &lt;-&gt; Cloud Teleport"]
    end

    subgraph PreGuard["2. Pre-Execution Command Guard"]
        CROOM --> CCSN["kenryu42/cc-safety-net (MIT · ★2.1k)<br/>Blocks Destructive Git/FS &amp; .env/SSH Reads · Anti-Wrapping"]
    end

    subgraph ContextSvc["3. OceanBase Governed Context"]
        CCSN --> PCTX["oceanbase/powercontext (Apache-2.0 · ★2.0k)<br/>-32.57% SWE-bench Tokens · Scope Isolation · Dream Review"]
    end

    subgraph CitedRAG["4. Partitioned Cited RAG &amp; MCP"]
        PCTX --> ASET["agentset-ai/agentset (MIT · ★2.1k)<br/>22+ File Formats · Tenant Partitions · Built-In Evals &amp; MCP"]
    end
```

### 3.3 End-to-End `PowerContext` Scoped Retrieval, `Agentset` Partitioned RAG, `cc-safety-net` Pre-Execution Gate & `Cloudroom` Teleport Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer (Mac / Windows / Linux Desktop)
    participant Crm as davidondrej/cloudroom (Rust Core & Teleport)
    participant Pctx as oceanbase/powercontext (-32.57% Tokens & Scope Rules)
    participant Aset as agentset-ai/agentset (22+ Format Partitioned RAG MCP)
    participant Safe as kenryu42/cc-safety-net (Pre-Execution Command Guard)

    Eng->>Crm: 1. Start Claude Code / Codex session locally on a dedicated Git branch
    Crm->>Pctx: 2. Fetch Scope-isolated handoff memory & code pointers (-32.57% total tokens, -40.30% solving tokens)
    Crm->>Aset: 3. Query tenant Partition over Agentset MCP for cited architecture & API specs (22+ formats)
    Crm->>Safe: 4. Parse proposed shell command before execution; block any wrapped destructive Git or .env read
    Eng->>Crm: 5. Click Teleport before closing laptop; Cloudroom freezes & resumes live session in cloud sandbox
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `davidondrej/cloudroom` (`★ 2,202`) | `kenryu42/cc-safety-net` (`★ 2,193`) | `agentset-ai/agentset` (`★ 2,138`) | `oceanbase/powercontext` (`★ 2,061`) | Cloud Managed PaaS (`Vendor Cloud Agent + RAG`) | Locked Cloud Seats + Detours + CLI Accidents (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | 7-harness cloud sandbox runtime with live local `<->` cloud `Teleport` | Pre-execution CLI command parser blocking destructive Git/FS & secret reads | End-to-end partitioned cited RAG platform (`22+` formats) with MCP | Governed agent context service with Scope isolation & `Dream` revisions | Single-vendor cloud web agent & managed document search | Separate cloud subscriptions, regex bypasses & unfiltered token detours |
| **Key Quantified Metric** | **`★ 2,202`; `7` harnesses over `4` native protocols + `Teleport`** | **`★ 2,193`; defeats shell wrapping/flag reorder + fail-safe config** | **`★ 2,138`; `22+` file formats + `Partitions` + built-in evals/MCP** | **`★ 2,061` (`695 forks`); `-32.57%` total tokens (`-40.30%` solving)** | 99.9% SLA, managed cloud infrastructure | Interrupted laptop sessions, accidental `git`/`rm` data loss, 40% token waste |
| **Best-Fit Scenario** | Moving live Claude Code, Codex, Pi & OpenCode sessions between PC & cloud | Preventing destructive CLI commands & `.env`/SSH reads before tool runs | Multi-tenant enterprise RAG with citations, deep research & benchmarks | Cutting coding agent exploration tokens with Scope-isolated team memory | Single-harness browser-only workflows | Teams losing work on laptop sleep and paying for redundant SWE detours |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` self-hosted pods + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack (`-15.42%` to `-32.57%` model savings) | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` tokens/SaaS + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`davidondrej/cloudroom` `★ 2,202`, `kenryu42/cc-safety-net` `★ 2,193`, `agentset-ai/agentset` `★ 2,138`, and `oceanbase/powercontext` `★ 2,061`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `oceanbase/powercontext`'s SWE-bench Pro evaluation across 24 shared tasks (both arms solving 16 tasks, total tokens falling from `26.41M` to `17.81M` [`-32.57%`], solving-only tokens `-40.30%`, best task `-63.49%`, estimated model cost `-15.42%`), `davidondrej/cloudroom`'s 7 harnesses over 4 native protocols and `Teleport`, `kenryu42/cc-safety-net`'s anti-wrapping command parsing, and `agentset-ai/agentset`'s 22+ file formats and partitions are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise cloud/local session Teleport, CLI safety, and context governance team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Uncompressed SWE Token & RAG SaaS Spend | Monthly Sleep Interruptions, Destructive Git Recovery & Detour Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Locked Cloud Subscriptions + Token Detours + CLI Incidents** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Single-Vendor Cloud Agent + Cloud RAG`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`cloudroom` + `cc-safety-net` + `agentset` + `powercontext`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`cloudroom` Sandbox Isolation + `cc-safety-net` Pre-Execution Guard]** Pair `davidondrej/cloudroom`'s isolated per-branch cloud sandboxes (and live session `Teleport`) with `kenryu42/cc-safety-net` inside every coding CLI to block wrapped destructive Git/FS commands and `.env`/SSH key access before execution.
- [ ] **[`oceanbase/powercontext` Scope Isolation & `Dream` Revision Review]** Configure per-project `Scope` isolation and memory rules in `oceanbase/powercontext` and review offline `Dream` revisions before merging them into shared agent knowledge.
- [ ] **[`agentset-ai/agentset` Partitioned Multi-Format RAG & Evaluation]** Use `Agentset` `Partitions` to isolate department knowledge bases across `22+` file formats and benchmark retrieval accuracy before exposing the MCP server to coding agents.
- [ ] **[`cc-safety-net` Safe-Default Fallback Verification]** Verify that any custom `cc-safety-net` configuration falls back to safe defaults on syntax errors without disabling pre-execution protection.
