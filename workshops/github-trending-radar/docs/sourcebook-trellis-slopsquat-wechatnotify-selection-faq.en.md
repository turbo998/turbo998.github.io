# Source-Grounded Research Studio (`abundantbeing/sourcebook`), Eval-First Cost-Capped Agent Framework (`xtong629/trellis-agent`), 6-Surface Slopsquatting Firewall (`agivanttechnologies/SlopSquatShield`) & Self-Hosted WeCom Notification Gateway (`xuliang2024/wechat-notify-agent`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 5 / Cumulative Round 949)
> **Covered Repositories**: [`abundantbeing/sourcebook`](https://github.com/abundantbeing/sourcebook) (`created: 2026-11-24`, `7d`, `★ 81`, `12 ★/d`, `3 forks`, `MIT`, JavaScript/Python: local-first open-source NotebookLM alternative for Hermes Desktop backed by SQLite WAL + FTS5 BM25 + semantic vector RRF hybrid retrieval, **Deep Find** multi-pass scanning across 40–200+ documents, numbered marginalia citations, a live **Claim Ledger** auditing cross-source contradictions, and **8 interactive Studio formats** including 2-host Audio Overviews) · [`xtong629/trellis-agent`](https://github.com/xtong629/trellis-agent) (`created: 2026-11-17`, `14d`, `★ 109`, `8 ★/d`, `10 forks`, `Apache-2.0`, Python: eval-first, cost-capped, mock-testable Python agent framework `v0.2` featuring content-hashed task sets, **11 scorer types + calibrated `llm_judge`**, **`CostMeter`** splitting agent vs. judge costs with hard budget cutoffs, `jieba` Chinese + stemmed English SQLite FTS5/RRF memory with decay, `ReflectingAgent` self-checks, and byte-identical network-blocked mock test suites) · [`agivanttechnologies/SlopSquatShield`](https://github.com/agivanttechnologies/SlopSquatShield) (`created: 2026-11-22`, `9d`, `★ 84`, `9 ★/d`, `45 forks`, `Apache-2.0`, TypeScript: pre-install supply-chain defense against AI package-hallucination traps (*slopsquatting*) across **npm, PyPI, and Maven Central**, operating across **6 surfaces**—shell wrapper, AI agent hooks for Claude Code/Cursor/Codex/Antigravity, CI shims, manifest scanner, Git pre-commit, and IDEs—where 2+ deterministic WARNs trigger an automatic BLOCK) · [`xuliang2024/wechat-notify-agent`](https://github.com/xuliang2024/wechat-notify-agent) (`created: 2026-11-30`, `1d`, `★ 99`, `99 ★/d`, `24 forks`, `MIT`, Python: self-hosted WeCom / personal WeChat notification gateway built on **Python + PostgreSQL (`SKIP LOCKED` queue, zero Redis/MQ)** with `AES-256-GCM` credential encryption, serialized cross-worker `access_token` caching under a single egress IP, `Idempotency-Key` 15-minute deduplication, `20 msg/min` per-recipient rate limiting, and structured `fix` error contracts for AI agents)
> **Core Enterprise Scenario**: Hardening autonomous research and coding agents for production—**keeping sensitive multi-document research local with cross-source contradiction auditing, bounding LLM evaluation and execution budgets to the cent, blocking hallucinated/typosquatted `npm`/`pip`/`mvn` packages before installation, and delivering reliable mobile human-in-the-loop (HITL) notifications when long-running agent tasks finish or block**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need a local-first NotebookLM alternative that ingests 40–200+ private PDFs, DOCX files, CSVs, and URLs into SQLite WAL, audits cross-source contradictions in a Claim Ledger, and generates 8 Studio formats (including 2-host Audio Overviews) on any model** ➔ Choose **[`abundantbeing/sourcebook`](https://github.com/abundantbeing/sourcebook) (`★ 81`, `12 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Combines SQLite FTS5 BM25 keyword search, phrase boosting, local semantic vectors via Reciprocal Rank Fusion (RRF), regex lookup, and Deep Find multi-pass scanning. Every claim is linked to numbered source passages, cross-checked against other documents in a live Claim Ledger, and rendered into 8 Studio deliverables across any Hermes-configured local or cloud LLM.
2. **Need a Python agent framework where every prompt, planner, or memory change is gated by versioned evaluations, byte-identical offline mock tests, and hard dollar budgets** ➔ Choose **[`xtong629/trellis-agent`](https://github.com/xtong629/trellis-agent) (`★ 109`, `8 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `trellis-agent` (`v0.2`) treats evaluation and FinOps as first-class primitives: `CostMeter` tracks agent and judge spend separately against a hard budget (counting the crossing call), 11 scorer types + `llm_judge` detect regressions via `compare`, `jieba` Chinese + English FTS5/RRF memory manages retention/decay, and offline mock models guarantee byte-identical CI runs with network access blocked.
3. **Need to block AI coding agents (`Claude Code`, `Cursor`, `Codex CLI`, `Antigravity`) from installing hallucinated or slopsquatted packages across npm, PyPI, and Maven** ➔ Choose **[`agivanttechnologies/SlopSquatShield`](https://github.com/agivanttechnologies/SlopSquatShield) (`★ 84`, `45 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Intercepts package installations across 6 surfaces before code executes. It immediately **BLOCKs** non-existent packages or public packages colliding with internal private names, and issues transparent **WARNs** for packages `<14 days old`, `<500 weekly downloads`, `1–2 letters from a popular package` (exempting `100,000+` download staples like `vitest`), or missing a source repo link—where **2+ WARNs deterministically equal a BLOCK**.
4. **Need a self-hosted, zero-Redis notification gateway that pushes AI agent completion receipts, approval prompts, and CI alerts straight to personal WeChat or WeCom via one HTTP `curl`** ➔ Choose **[`xuliang2024/wechat-notify-agent`](https://github.com/xuliang2024/wechat-notify-agent) (`★ 99`, `99 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Replaces quota-limited third-party relays (ServerChan / PushPlus) with a single Docker Compose stack (`Python + PostgreSQL SKIP LOCKED`). It serializes `access_token` refreshes through a single trusted egress IP (eliminating WeCom `errcode 60020`), enforces 15-minute `Idempotency-Key` deduplication and `20 msg/min` per-user rate limits across a 6-state lifecycle, and translates API errors into actionable `fix` JSON hints for agents.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-project open-source stack compare against Managed Cloud PaaS (NotebookLM Enterprise + Azure AI Foundry Eval + GitHub Dependabot/Socket + Cloud Notification Services)?

- **Four-Layer Trusted Research, Evaluation & Execution Stack (Path C)**:
  1. **Source-Grounded Research & Claim Ledger Plane ➔ `abundantbeing/sourcebook`**: Local SQLite WAL hybrid RRF retrieval + contradiction ledger + 8 Studio outputs.
  2. **Eval-First & Cost-Capped Agent Kernel Plane ➔ `xtong629/trellis-agent`**: Content-hashed evals + `CostMeter` hard budgets + CJK/English FTS5 memory + `ReflectingAgent`.
  3. **Pre-Install Slopsquatting Firewall Plane ➔ `agivanttechnologies/SlopSquatShield`**: 6-surface pre-execution blocking across npm, PyPI, and Maven.
  4. **Idempotent Mobile HITL Notification Plane ➔ `xuliang2024/wechat-notify-agent`**: Single-call HTTP gateway to personal WeChat/WeCom with `SKIP LOCKED` reliability.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **NotebookLM Enterprise + Azure AI Foundry + GitHub Advanced Security** when documents are cleared for public cloud storage and your organization prefers managed SaaS dashboards.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when handling **air-gapped/confidential research corpora (`sourcebook`)**, requiring **network-blocked byte-identical agent unit tests and strict per-run dollar caps (`trellis-agent`)**, needing **pre-install blocking of LLM-hallucinated packages inside agent hooks (`SlopSquatShield`)**, and operating **WeCom/WeChat mobile HITL alerts without third-party relay quotas (`wechat-notify-agent`)**—saving **96.77%** in monthly SaaS and incident triage TCO.

### Q2: How do we integrate these four components end-to-end in an enterprise AI workflow?

1. **Multi-Document Synthesis & Contradiction Auditing (`sourcebook`)**:
   - Ingest internal specs, financial filings, and transcripts into `sourcebook`; run Deep Find and the Claim Ledger to surface cross-document contradictions before feeding verified facts to downstream workflows.
2. **Budget-Capped Agent Execution & Pre-Install Supply-Chain Gating (`trellis-agent` + `SlopSquatShield`)**:
   - Build task workflows on `trellis-agent` with `CostMeter` hard caps and offline mock regression suites; run `slopsquatshield init --all` on developer machines and CI runners so every agent `npm`/`pip`/`mvn` install is vetted before execution.
3. **Mobile HITL Escalation & Completion Receipts (`wechat-notify-agent`)**:
   - Wire Claude Code / Codex `Stop` hooks and `trellis-agent` budget/reflection alerts to `wechat-notify-agent` with an `Idempotency-Key` so engineers receive instant, deduplicated mobile notifications.

### Q3: What are the key production guardrails?

- **Architect Redlines**:
  1. **Prototype Scope Awareness for `trellis-agent` (`v0.2`)**: As documented upstream, `trellis-agent` is a clean, well-tested research prototype (`v0.2`); use its `CostMeter`, 11-scorer evaluation harness, and CJK/English FTS5 memory for bounded internal workflows and CI regression gates rather than exposing it directly as a multi-tenant public internet server.
  2. **Fail-Closed CI Policy for `SlopSquatShield` Exit Code `3`**: By default, `SlopSquatShield` exits with code `3` (`not verified`) without blocking if a package registry is unreachable; in enterprise CI pipelines, treat exit code `3` as a hard failure and route lookups through an authenticated internal registry mirror.
  3. **Fixed Egress IP & `AES-256-GCM` Key Management for `wechat-notify-agent`**: Deploy `wechat-notify-agent` behind a static NAT egress IP allowlisted in WeCom and store the master encryption key in a secrets manager.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 5 (R949) SourceBook + trellis-agent + SlopSquatShield + wechat-notify-agent Architecture](../../../assets/github-ai-radar-2026-12-01-r5-r949-sourcebook-trellis-slopsquat-wechatnotify.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Grounded Research, Cost-Capped Eval, Slopsquat Defense & Mobile HITL Selection"] --> B{"Primary Production Readiness Requirement?"}
    B -- "Public-cloud document summarization & managed CVE scanning" --> C["Managed Cloud PaaS<br/>(NotebookLM Enterprise + Azure AI Foundry + GHAS)"]
    B -- "Local 40-200+ doc hybrid retrieval, Claim Ledger & 8 Studio formats" --> D["abundantbeing/sourcebook<br/>(MIT · ★81 · SQLite WAL + BM25/RRF + Claim Ledger + 2-Host Audio)"]
    B -- "Measurable agent planning/memory, hard dollar caps & offline mock tests" --> E["xtong629/trellis-agent v0.2<br/>(Apache-2.0 · ★109 · 11 Scorers + CostMeter + Byte-Identical Mocks)"]
    B -- "Pre-install blocking of hallucinated npm/PyPI/Maven packages in agent hooks" --> F["agivanttechnologies/SlopSquatShield<br/>(Apache-2.0 · ★84 · 6 Surfaces + 2 WARNs = Deterministic BLOCK)"]
    B -- "Self-hosted idempotent WeCom / personal WeChat push gateway" --> G["xuliang2024/wechat-notify-agent<br/>(MIT · ★99 · Postgres SKIP LOCKED + Serialized Token + 15m Dedupe)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph Grounded_Research["1. Local Claim-Audited Research Plane"]
        SB["abundantbeing/sourcebook (MIT)<br/>SQLite WAL + BM25/Vector RRF · Claim Ledger · 8 Studio Formats"]
    end

    subgraph Measurable_Agent["2. Eval-First Cost-Capped Agent Plane"]
        SB --> TR["xtong629/trellis-agent v0.2 (Apache-2.0)<br/>11 Scorers + CostMeter Hard Cap · CJK/EN FTS5 + RRF Memory"]
    end

    subgraph Supply_Chain_Guard["3. 6-Surface Slopsquatting Firewall Plane"]
        TR --> SSS["agivanttechnologies/SlopSquatShield (Apache-2.0)<br/>npm / PyPI / Maven · Shell + Agent Hooks + CI (2 WARN = BLOCK)"]
    end

    subgraph Mobile_HITL["4. Idempotent WeCom / WeChat Gateway Plane"]
        SSS --> WCN["xuliang2024/wechat-notify-agent (MIT)<br/>Postgres SKIP LOCKED · AES-256-GCM · 15m Idempotent Push"]
    end
```

### 3.3 End-to-End Claim Verification, Pre-Install Slopsquat Blocking & WeChat Alert Sequence

```mermaid
sequenceDiagram
    participant Eng as Architect / Engineer
    participant SB as abundantbeing/sourcebook
    participant Trellis as xtong629/trellis-agent (CostMeter)
    participant Shield as SlopSquatShield (Agent Hook)
    participant WeCom as wechat-notify-agent (Postgres Queue)

    Eng->>SB: 1. Load 100+ local PDFs/CSVs/URLs; run Deep Find & Claim Ledger audit
    SB-->>Eng: 2. Return passage-cited synthesis, contradiction ledger & 2-host Audio Overview
    Eng->>Trellis: 3. Execute cost-capped agent workflow verified by offline mock regression gate
    Trellis->>Shield: 4. Coding agent attempts pip/npm install of a hallucinated look-alike package
    Shield-->>Trellis: 5. Flag <14d age + <500 weekly downloads (2 WARNs = BLOCK); abort install
    Trellis->>WeCom: 6. Send completion or security block alert with Idempotency-Key
    WeCom-->>Eng: 7. Deliver deduplicated notification to personal WeChat with actionable fix JSON
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `abundantbeing/sourcebook` (`★ 81`) | `xtong629/trellis-agent` (`★ 109`) | `agivanttechnologies/SlopSquatShield` (`★ 84`) | `xuliang2024/wechat-notify-agent` (`★ 99`) | Managed Cloud PaaS (NotebookLM Enterprise + Foundry Eval + GHAS) | Commercial Search + Eval/SCA SaaS + Paid Push Relays (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Local SQLite WAL research notebook, Claim Ledger & 8-format Studio | Eval-first, cost-capped, mock-testable Python agent framework | 6-surface pre-install slopsquatting firewall for npm, PyPI & Maven | Self-hosted Python+Postgres WeCom / WeChat push gateway | Cloud-hosted research assistant, eval runner & repo scanner | Per-seat commercial knowledge, eval, SCA & relay subscriptions |
| **Key Differentiator** | **Multi-provider local notebooks + live Claim Ledger + 8 Studio outputs** | **Separate agent/judge `CostMeter` + byte-identical offline mocks** | **Blocks hallucinated packages inside agent hooks (2 WARNs = BLOCK)** | **Zero Redis/MQ; serialized token refresh eliminates WeCom `60020`** | Turnkey cloud deployment | Expensive per-seat meters; post-commit SCA misses live agent installs |
| **License** | `MIT` | `Apache-2.0` | `Apache-2.0` | `MIT` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$302.00/mo` combined** (`$64.00` container/DB + `2.38h` ops) | Included in `$302.00/mo` stack | Included in `$302.00/mo` stack | Included in `$302.00/mo` stack | `~$2,410.00/mo` (Enterprise seats + live eval API burn) | **`$9,350.00/mo`** (`$5,040.00` SaaS/relays + `43.1h` manual audit/triage) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person AI Research, Eval, AppSec & DevOps Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial Enterprise Document Research SaaS + Commercial LLM Eval/FinOps Seats + Commercial SCA Subscriptions & Paid Push Relays + Manual Cross-Document Claim Auditing, Un-Mocked Live-API Test Burn & Dependency Incident Triage)**: **`$5,040.00`** monthly SaaS and relay spend + **`43.1h × $100.00/h = $4,310.00`** engineering and analyst labor = **`$9,350.00/mo`**.
>   - **Path C (Self-Hosted `abundantbeing/sourcebook` + `xtong629/trellis-agent` + `agivanttechnologies/SlopSquatShield` + `xuliang2024/wechat-notify-agent` Stack)**: **`$64.00`** shared PostgreSQL and fixed-IP container compute + **`2.38h × $100.00/h = $238.00`** evaluation task-set and registry rule maintenance = **`$302.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,048.00/mo`** (**`96.77%`** TCO reduction).

| Evaluation Path | Research / Eval / SCA SaaS & Compute Cost | Claim Audit, Eval Rerun & Incident Triage Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Notebook/Eval/SCA SaaS + Paid Relays + Manual Claim Checks** | `$5,040.00` | `43.1h` (`$4,310.00`) | **`$9,350.00`** | Baseline | Confidential docs leave premises; live-API unit tests burn budget |
| **Path B: Basic Vector RAG + Uncapped Pytest LLM Calls + Raw Webhook Scripts** | `$1,290.00` | `18.4h` (`$1,840.00`) | **`$3,130.00`** | `-$6,220.00` (`-66.52%`) | No cross-source contradiction ledger, pre-install slopsquat gate, or token serialization |
| **Path C: `sourcebook` + `trellis-agent` + `SlopSquatShield` + `wechat-notify-agent`** | **`$64.00`** | **`2.38h` (`$238.00`)** | **`$302.00`** | **`-$9,048.00` (`-96.77%`)** | **Local Claim Ledger + cost-capped offline mocks + 6-surface shield + WeCom gateway** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Run `sourcebook` Locally Against Approved Enterprise Endpoints**: Keep sensitive research notebooks inside local SQLite WAL storage and review the live Claim Ledger before publishing executive briefings or Studio artifacts.
- [ ] **Gate Agent PRs with `trellis-agent` Network-Blocked Mock Tests & `CostMeter`**: Run byte-identical offline mock evaluations on every PR and enforce hard `CostMeter` budgets on live benchmark runs.
- [ ] **Install `SlopSquatShield` Across All Agent Hooks & Register Private Namespaces**: Execute `slopsquatshield init --all` across developer workstations and CI runners, listing all internal package prefixes as private so public registry collisions are blocked immediately.
- [ ] **Deploy `wechat-notify-agent` with Static Egress IP & `AES-256-GCM` Encryption**: Host the Python + PostgreSQL gateway behind a fixed NAT IP allowlisted in WeCom and enforce `Idempotency-Key` headers on all agent notification hooks.
