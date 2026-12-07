# Hermes Lossless Memory Engine (`electricsheephq/lcm-x`), Dual-Agent Spec-Verified Software Factory (`pullboard-dev/pullboard`), Zero-Dependency `~150ms` MCP Browser Video Editor (`ronak-create/FableCut`) & Grade-A Pentested Enterprise Agent OS (`Abilityai/trinity`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 44 / Cumulative Round `R1108`)
> **Covered Repositories**: [`electricsheephq/lcm-x`](https://github.com/electricsheephq/lcm-x) (**`★ 879`**, `33 forks`, `MIT`, Python: lossless memory context engine [`hermes-lcm-x` / `context.engine: lcm-x`] for **Hermes Agent [`>= 0.21.3`]** that stores every conversation turn in a local store instead of lossily compacting it away, searchable locally with zero API keys or with optional cloud embeddings and Voyage reranking) · [`pullboard-dev/pullboard`](https://github.com/pullboard-dev/pullboard) (**`★ 857`**, `98 forks`, `MIT`, JavaScript: spec-driven autonomous software factory [`npx pullboard init --blueprint web-app`] proven across **`4,858` agent runs** on its own board—built on **5 primitives [`Items`, `Shouts`, `Spec`, `Doctrine`, `Activity`]** and **10 bundled blueprints** where an independent second agent verifies every change against your approved Spec rows) · [`ronak-create/FableCut`](https://github.com/ronak-create/FableCut) (**`★ 847`**, `118 forks`, `MIT`, JavaScript: zero-dependency [`one node server.js`] Premiere-style non-linear browser video editor listed in the official MCP Registry [`io.github.ronak-create/fablecut`]—exposing the entire timeline as `project.json` over MCP + REST with **`~150 ms` SSE hot-reloading** and isolated `Ctrl+Z` undo steps for agent edits) · [`Abilityai/trinity`](https://github.com/Abilityai/trinity) (**`★ 837`**, `166 forks`, `Apache-2.0`, Python: **Trinity `1.0.6`**, an independently pentested [**UnderDefense Grade A**] self-hosted AI Agents Platform for AI-native companies running `Claude Code`, `OpenAI Codex`, `Gemini CLI`, and `OpenCode` across departments and reporting lines with built-in **Cornelius** compounding cognition, `Track / Propose / Auto` stewards, closed-by-default network isolation, and Git/audit receipts)
> **Core Enterprise Scenarios**: Enterprise engineering, media automation, and AI-native operations teams face four recurring bottlenecks: **(1) context compaction in long-running Hermes Agent sessions summarizes away exact CLI flags, file paths, and earlier decisions; (2) autonomous coding agents drift away from product intent over multi-week runs when no independent second agent verifies each change against a canonical Spec and Doctrine; (3) AI video tools hide edits behind opaque generation APIs instead of exposing a live JSON timeline where humans and agents collaborate with separate undo stacks; and (4) self-hosted enterprise agent platforms often lack independent Grade-A penetration test certification, department-level governance, and closed-by-default network boundaries**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To eliminate lossy context compaction in Hermes Agent (`>= 0.21.3`) by keeping every turn in a local, agent-searchable store with zero required API keys** ➔ Select **[`electricsheephq/lcm-x`](https://github.com/electricsheephq/lcm-x) (`★ 879`, `33 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Installs via `hermes plugins install hermes-lcm-x --enable` and `hermes config set context.engine lcm-x`, preserving full turn history locally with optional Voyage reranking.
2. **To run a spec-driven software factory (`Items`, `Shouts`, `Spec`, `Doctrine`, `Activity`) across 10 project blueprints where nothing is done until a second independent agent verifies it** ➔ Select **[`pullboard-dev/pullboard`](https://github.com/pullboard-dev/pullboard) (`★ 857`, `98 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Battle-tested across `4,858` agents on Pullboard's own repo—giving each agent an isolated worktree lane while escalating only human judgment calls via `Shouts`.
3. **To let AI agents and humans co-edit video in a zero-dependency (`node server.js`) Premiere-style browser NLE where `project.json` hot-reloads in `~150 ms` and `Ctrl+Z` undoes agent cuts separately** ➔ Select **[`ronak-create/FableCut`](https://github.com/ronak-create/FableCut) (`★ 847`, `118 forks`, `MIT`, official MCP Registry `io.github.ronak-create/fablecut`)**.
   - **Plain-English Mechanism**: Treats `project.json` (media, clips, tracks, effects, keyframes, transitions) as the universal interface over MCP + REST.
4. **To self-host an independently pentested (`UnderDefense Grade A`) enterprise Agent OS (`Trinity 1.0.6`) that organizes `Claude Code`, `Codex`, and `Gemini CLI` into departments with `Cornelius` compounding memory and audit receipts** ➔ Select **[`Abilityai/trinity`](https://github.com/Abilityai/trinity) (`★ 837`, `166 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Keeps external MCP and agent SSH closed to the network by default, wakes agents automatically when inbox approvals or delegated tasks complete, and records every action in Git and audit logs.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Enterprise Agent Seats + Hosted Video API + Cloud Project Board, Path B), and Lossy Compaction Amnesia + Uninspected Spec Drift + Blackbox Video APIs + Rented Agent Seats (Path A)?

- **Four-Layer Open-Source Grade-A Enterprise Agent OS, Hermes Lossless Memory, Pullboard Dual-Agent Spec Factory & FableCut MCP Video NLE Stack (Path C)**:
  1. **Department-Governed & Grade-A Pentested Runtime Layer ➔ `Abilityai/trinity` (`v1.0.6`)**: Runs `Claude Code`, `Codex`, `Gemini`, and `OpenCode` in closed-by-default containers with `Track / Propose / Auto` stewards and `Cornelius` cognition.
  2. **Lossless Turn Retention & Search Layer ➔ `electricsheephq/lcm-x`**: Replaces lossy Hermes context compaction with a searchable local turn archive (`lcm-x`).
  3. **Spec/Doctrine Enforcement & Second-Agent Verification Layer ➔ `pullboard-dev/pullboard`**: Coordinates worktree lanes across 10 blueprints and requires independent agent inspection against approved Spec rows.
  4. **Zero-Dependency `project.json` Video NLE Layer ➔ `ronak-create/FableCut`**: Enables MCP/REST agent video editing with `~150 ms` SSE hot-reloads and isolated `Ctrl+Z` undo steps.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Enterprise Agent Seats + Hosted Video API + Cloud Project Board** when your team has no self-hosting infrastructure and only generates occasional template videos (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **sovereign Grade-A pentested agent operations (`Trinity 1.0.6`), zero compaction amnesia in Hermes (`lcm-x`), dual-agent Spec verification (`Pullboard`), and live MCP browser video editing (`FableCut`)**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate into an AI-native company's engineering and media pipeline?

1. **Stage 1 — Department Governance & Lossless Context (`Abilityai/trinity` + `electricsheephq/lcm-x`)**:
   - Deploy `Trinity 1.0.6` across engineering and product departments and enable `hermes-lcm-x` (`context.engine: lcm-x`) so long-running Hermes agents retain every turn without compaction loss.
2. **Stage 2 — Spec-Driven Autonomous Delivery (`pullboard-dev/pullboard`)**:
   - Initialize a project board from one of Pullboard's 10 blueprints (`npx pullboard init --blueprint web-app`), approve the canonical `Spec` rows, and let builder and inspector agents execute and verify tasks across isolated worktree lanes.
3. **Stage 3 — Co-Edited Product Walkthrough Videos (`ronak-create/FableCut`)**:
   - Connect agents to `FableCut` over MCP (`node server.js`) to assemble release walkthrough timelines in `project.json` while humans refine cuts live in the browser (`~150 ms` SSE reload).

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Configure Both `hermes-lcm-x` and `lcm-x` in `electricsheephq/lcm-x`**: Both the plugin manifest name (`hermes-lcm-x`) and the runtime context engine name (`lcm-x`) must be enabled in Hermes (`>= 0.21.3`) followed by a daemon restart.
  2. **Upgrade `Abilityai/trinity` to `1.0.6` and Keep External Network Access Closed by Default**: Always run `Trinity 1.0.6+` (which includes the 2026-12-05 security fixes) and keep external MCP and agent SSH bound to the host until explicitly opened by an administrator.
  3. **Enforce Strict Separation Between Builder and Inspector Agents in `pullboard-dev/pullboard`**: Never allow the agent that wrote an `Item` to verify its own work; require a second independent agent to inspect against human-approved `Spec` and `Doctrine` rules.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 44 (R1108) LCM-X + Pullboard + FableCut + Trinity Architecture](../../../assets/github-ai-radar-2026-12-07-r44-r1108-lcmx-pullboard-fablecut-trinity.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Hermes Lossless Memory, Dual-Agent Spec Factory, MCP Video NLE & Grade-A Agent OS Selection"] --> B{"What is your primary architectural & operational requirement?"}
    B -- "Rented SaaS agent seats & blackbox video APIs without self-hosting" --> C["Select Cloud Managed PaaS<br/>(Cloud Enterprise Agent Seats + Hosted Video API + Cloud Board)"]
    B -- "Keep every Hermes Agent turn in a local searchable store without lossy compaction" --> D["Select electricsheephq/lcm-x<br/>(MIT · ★879 · hermes-lcm-x / lcm-x · Hermes >= 0.21.3 + Voyage Rerank)"]
    B -- "Enforce Spec & Doctrine across worktree lanes with 2nd-agent verification" --> E["Select pullboard-dev/pullboard<br/>(MIT · ★857 · 4,858 Cycled Agents · 5 Primitives & 10 Blueprints)"]
    B -- "Zero-dependency browser video NLE driven by AI agents via project.json & MCP" --> F["Select ronak-create/FableCut<br/>(MIT · ★847 · 1 node server.js · ~150ms SSE Reload & Isolated Ctrl+Z)"]
    B -- "UnderDefense Grade-A pentested self-hosted Agent OS with departments & Cornelius" --> G["Select Abilityai/trinity<br/>(Apache-2.0 · ★837 · Trinity 1.0.6 · Closed-by-Default & Audit Receipts)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph CompanyOS["1. Trinity 1.0.6 Grade-A Agent OS"]
        TRIN["Abilityai/trinity (Apache-2.0 · ★837)<br/>UnderDefense Grade A · Departments/Stewards · Cornelius Brain"]
    end

    subgraph LosslessMem["2. LCM-X Lossless Hermes Memory"]
        TRIN --> LCMX["electricsheephq/lcm-x (MIT · ★879)<br/>hermes-lcm-x Plugin · Uncompacted Local Turn Store"]
    end

    subgraph SpecFactory["3. Pullboard Dual-Agent Spec Factory"]
        LCMX --> PULL["pullboard-dev/pullboard (MIT · ★857)<br/>10 Blueprints · 5 Primitives (Spec/Doctrine) · 2nd-Agent Check"]
    end

    subgraph VideoNLE["4. FableCut Zero-Dep MCP Video NLE"]
        PULL --> FABL["ronak-create/FableCut (MIT · ★847)<br/>project.json Timeline · ~150ms SSE Reload · Separate Ctrl+Z"]
    end
```

### 3.3 End-to-End `Trinity` Governance, `LCM-X` Recall, `Pullboard` Dual-Agent Verification & `FableCut` Timeline Edit Sequence

```mermaid
sequenceDiagram
    participant Lead as Product / Engineering Lead
    participant Trin as Abilityai/trinity (v1.0.6 Grade-A OS)
    participant Lcmx as electricsheephq/lcm-x (Lossless Hermes Memory)
    participant Pull as pullboard-dev/pullboard (Builder + Inspector)
    participant Fabl as ronak-create/FableCut (MCP Browser Video NLE)

    Lead->>Trin: 1. Approve project Spec & Doctrine on Pullboard inside Trinity department workspace
    Trin->>Lcmx: 2. Recall exact uncompacted historical turns via lcm-x local context engine
    Lcmx->>Pull: 3. Builder agent implements Item in isolated worktree; 2nd Inspector agent verifies vs Spec
    Pull->>Fabl: 4. Media agent edits FableCut project.json over MCP; browser UI hot-reloads in ~150ms
    Lead->>Fabl: 5. Fine-tune timeline (Ctrl+Z isolates agent cuts) & seal Git/audit receipt in Trinity
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `electricsheephq/lcm-x` (`★ 879`) | `pullboard-dev/pullboard` (`★ 857`) | `ronak-create/FableCut` (`★ 847`) | `Abilityai/trinity` (`★ 837`) | Cloud Managed PaaS (`Cloud Seats + Video API`) | Compaction Amnesia + Spec Drift (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Lossless local memory context engine (`lcm-x`) for Hermes Agent | Spec-driven autonomous software factory with 2nd-agent verification | Zero-dependency MCP/REST browser non-linear video editor (`project.json`) | Grade-A pentested self-hosted AI company OS (`Trinity 1.0.6`) | Vendor-rented cloud agent seats & blackbox video APIs | Lossy context summaries, unverified single-agent drift & opaque video renders |
| **Key Quantified Metric** | **`★ 879`; `100%` uncompacted turns + `0` local API keys** | **`★ 857`; `4,858` cycled agents + `10` blueprints + `5` primitives** | **`★ 847`; `0` npm deps + `~150ms` SSE reload + separate `Ctrl+Z`** | **`★ 837` (`166 forks`); `v1.0.6` + `UnderDefense Grade A` pentest** | 99.9% SLA, cloud-hosted console | Repeated re-prompting after compaction & expensive full-video re-renders |
| **Best-Fit Scenario** | Long-running Hermes Agent sessions needing exact historical recall | Multi-month autonomous product builds governed by Spec & Doctrine | Co-editing product demos & videos across humans and MCP agents | Running an AI-native company on self-hosted Claude/Codex/Gemini fleets | Small teams renting turnkey SaaS | Teams losing memory on compaction and renting closed vendor platforms |
| **License** | `MIT` | `MIT` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` self-hosted node + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` seats/APIs + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`electricsheephq/lcm-x` `★ 879`, `pullboard-dev/pullboard` `★ 857`, `ronak-create/FableCut` `★ 847`, and `Abilityai/trinity` `★ 837`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `electricsheephq/lcm-x`'s lossless Hermes (`>= 0.21.3`) turn store (`hermes-lcm-x` / `lcm-x`), `pullboard-dev/pullboard`'s `4,858` cycled agents, 5 primitives (`Items`, `Shouts`, `Spec`, `Doctrine`, `Activity`), 10 blueprints, and second-agent verification, `ronak-create/FableCut`'s zero-dependency `node server.js`, `project.json` timeline, `~150 ms` SSE reload, and isolated `Ctrl+Z` undo stack, and `Abilityai/trinity`'s (`v1.0.6`) UnderDefense Grade A pentest certification, `Cornelius` architecture, and closed-by-default network design are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise lossless memory, Spec factory, MCP video NLE, and Trinity platform team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Rented Agent Seats, Video APIs & Workflow SaaS Spend | Monthly Re-Explaining Compacted Turns, Spec Drift & Video Edit Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Lossy Compaction + Uninspected Spec Drift + Blackbox Video + Rented Seats** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Agent Seats + Hosted Video API + Cloud Board`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`lcm-x` + `pullboard` + `FableCut` + `trinity`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`electricsheephq/lcm-x` Dual Manifest/Engine Configuration in Hermes `>= 0.21.3`]** Enable both `hermes-lcm-x` and `context.engine: lcm-x` so Hermes Agent keeps every turn searchable in local storage without lossy compaction.
- [ ] **[`pullboard-dev/pullboard` Approved `Spec` Canon & Second-Agent Verification]** Initialize projects from Pullboard blueprints (`npx pullboard init --blueprint ...`) and require an independent second agent to verify every `Item` against approved `Spec` rows.
- [ ] **[`ronak-create/FableCut` `project.json` Timeline Versioning & Isolated `Ctrl+Z`]** Drive `FableCut` (`node server.js`) via MCP/REST for automated video timelines while preserving human override via separate `Ctrl+Z` undo steps.
- [ ] **[`Abilityai/trinity` `1.0.6` Security Patching & Closed-by-Default Network Isolation]** Run `Trinity 1.0.6+` with external MCP and agent SSH closed by default, organizing `Claude Code`, `Codex`, and `Gemini` agents with `Track / Propose / Auto` stewards and audit receipts.
