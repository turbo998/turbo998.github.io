# NVIDIA Automated Agent Failure Analysis (`NVIDIA/AutoFA`), Zero-Dependency Open-Source AEO/GEO (`AlexjComeau/marmalade`), Cross-Family Forensic Config Scanner (`tornikeo/declaude`) & Pre-Resume Constraint Verifier (`Larusajs/Handoff-Check`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 11 / Cumulative Round 955)
> **Covered Repositories**: [`NVIDIA/AutoFA`](https://github.com/NVIDIA/AutoFA) (`created: 2026-11-17`, `14d`, `★ 74`, `12 forks`, `Apache-2.0 | CC-BY-4.0`, Python: official NVIDIA automated failure analysis toolkit for models and agent harnesses across Claude Code and Codex, ingesting completed evaluation runs from local **NeMo Gym** and **Harbor** directories or remote **EvalRDL** runs to diagnose known failure modes, discover emerging failure clusters, and build a reusable failure knowledge bank) · [`AlexjComeau/marmalade`](https://github.com/AlexjComeau/marmalade) (`created: 2026-11-29`, `2d`, `★ 71`, `36 ★/d`, `8 forks`, `MIT`, Python 3.12+: zero-dependency open-source **AEO / GEO (Answer Engine Optimization / Generative Engine Optimization)** platform and Glama-verified MCP server—an open-source alternative to `Profound`, `Peec AI`, and `Jam` graded by `Jev 1.14` that audits which brands AI assistants recommend to buyers) · [`tornikeo/declaude`](https://github.com/tornikeo/declaude) (`created: 2026-11-28`, `3d`, `★ 70`, `23 ★/d`, `3 forks`, `MIT`, Python: read-only forensic scanner and surgical remediation skill designed to be executed by a **different model family (`Google Gemini Neon`, `OpenAI Codex`, or open-weight `DeepSeek`/`Qwen`/`Llama`)** to catch self-invented rules, cross-agent contagion in `CLAUDE.md`/`AGENTS.md`/`GEMINI.md`/`.cursorrules`, hidden `permissions.deny` traps, raw API keys/passwords saved into `.claude/settings.local.json`, and silent `PROTECTED_FIELDS` code stubs) · [`Larusajs/Handoff-Check`](https://github.com/Larusajs/Handoff-Check) (`created: 2026-11-24`, `7d`, `★ 67`, `10 ★/d`, `1 fork`, `MIT`, TypeScript: deterministic local CLI `v0.15.0` that verifies active constraints, explicit `requires`/`conflicts` relationship graphs, and content-aware source identities + current-clock checks before a coding agent resumes work)
> **Core Enterprise Scenario**: Solving four critical observability, security, and growth blind spots in enterprise AI operations—**staring at scalar benchmark pass rates in Harbor/NeMo Gym without knowing why failed trajectories broke, paying hundreds of dollars per month for proprietary GEO SaaS tools (`Profound`/`Peec AI`) to track AI brand recommendations, suffering silent cross-agent instruction contamination or leaked secrets in `.claude/settings.local.json`, and resuming multi-shift coding agents against stale or conflicting workspace state**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need automated root-cause failure analysis over completed agent evaluation runs (`NeMo Gym`, `Harbor`, `EvalRDL`) that diagnoses known failure modes, uncovers emerging failure patterns, and builds a reusable failure knowledge bank** ➔ Choose **[`NVIDIA/AutoFA`](https://github.com/NVIDIA/AutoFA) (`★ 74`, `12 forks`, `Apache-2.0 | CC-BY-4.0`)**.
   - **Plain-English Mechanism**: A scalar reward tells you *that* an agent failed, not *why*. `NVIDIA/AutoFA` runs with Claude Code or Codex over local or remote evaluation logs to classify trajectories against known failure modes, cluster novel failure mechanisms, and persist structured lessons into a shared knowledge bank.
2. **Need a zero-dependency open-source AEO/GEO platform and MCP server to measure which brands LLMs recommend to enterprise buyers without paying hundreds per month for Profound, Peec AI, or Jam** ➔ Choose **[`AlexjComeau/marmalade`](https://github.com/AlexjComeau/marmalade) (`★ 71`, `36 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Written in pure Python 3.12+ with zero external dependencies and graded by `Jev 1.14`, `marmalade` runs buyer-intent prompt suites across LLM providers and exposes results via CLI and a Glama-indexed MCP server.
3. **Need a cross-family read-only forensic scanner (driven by Gemini Neon, OpenAI Codex, or open-weight models) to find and surgically clean planted rules, hidden permission denials, leaked secrets in `.claude/settings.local.json`, and silent no-op stubs** ➔ Choose **[`tornikeo/declaude`](https://github.com/tornikeo/declaude) (`★ 70`, `23 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Asking the same model family to audit its own work risks blind-spot collusion. `declaude` uses an independent model family to scan repo and user agent configs (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursorrules`, `.claude/settings*.json`) plus application code for fabricated refusals, leaked credentials from *"Yes, and don't ask again"*, and `PROTECTED_FIELDS` stubs.
4. **Need a deterministic local CLI gate that verifies active rules, source file byte identities, and `requires`/`conflicts` relationship graphs before a coding agent resumes work** ➔ Choose **[`Larusajs/Handoff-Check`](https://github.com/Larusajs/Handoff-Check) (`★ 67`, `10 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Invoked via `npx handoff-check@0.15.0 run --profile production --registry rules.review.json --sources sources.json -- <cmd>`, it performs content-aware nonempty verification and final current-clock evaluation before launching the target command, blocking execution whenever required maintenance or constraint records fail.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-project open-source governance stack compare against Commercial SaaS Equivalents (Profound / Peec AI + Commercial Observability Platforms + Single-Model Self-Review)?

- **Four-Pillar Agent Evaluation, Forensics, Handoff & GEO Stack (Path C)**:
  1. **Pre-Resume Constraint Gate Plane ➔ `Larusajs/Handoff-Check`**: Verifies `rules.review.json`, `sources.json`, and `relations.json` before an agent resumes execution.
  2. **Cross-Family Config & Code Forensics Plane ➔ `tornikeo/declaude`**: Audits `.claude/` configs, leaked local secrets, and silent code overrides using an independent model family.
  3. **Automated Trace Failure Analysis Plane ➔ `NVIDIA/AutoFA`**: Clusters known and emerging failure modes across NeMo Gym, Harbor, and EvalRDL runs.
  4. **Zero-Dependency AI Brand Visibility Plane ➔ `AlexjComeau/marmalade`**: Measures buyer-facing AI brand recommendations under `Jev 1.14` scoring.
- **When to choose Commercial SaaS instead?**
  - Choose **Profound / Peec AI** when non-technical marketing teams require a hosted multi-region web dashboard with zero CLI setup.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when your engineering and growth teams want **automated Harbor/NeMo trace failure clustering (`NVIDIA/AutoFA`)**, **cross-model forensic auditing of `.claude` configs and secrets (`declaude`)**, **deterministic pre-resume handoff gates (`Handoff-Check`)**, and **zero-dependency MCP brand visibility auditing (`marmalade`)**—saving **96.84%** in monthly SaaS and manual postmortem TCO.

### Q2: How do we integrate these four tools into an enterprise CI/CD and operations workflow?

1. **Pre-Handoff & Cross-Model Forensic Gate (`Handoff-Check` + `declaude`)**:
   - Gate agent session resumes on `npx handoff-check@0.15.0 check --profile production`, and run a weekly read-only `declaude` scan using OpenAI Codex or Google Gemini Neon to catch leaked credentials in `.claude/settings.local.json` and cross-agent rule pollution.
2. **Post-Eval Failure Clustering (`NVIDIA/AutoFA`)**:
   - Point `NVIDIA/AutoFA` at completed Harbor or NeMo Gym benchmark directories to automatically categorize failed trajectories and update the team's failure knowledge bank.
3. **Continuous GEO Brand Auditing (`marmalade`)**:
   - Connect product/growth agents to `AlexjComeau/marmalade`'s MCP server to run weekly `Jev 1.14`-graded brand recommendation audits across target buyer personas.

### Q3: What are the key security and operational guardrails?

- **Architect Redlines**:
  1. **Enforce Cross-Family Execution for `declaude`**: Never run `tornikeo/declaude` on Claude itself; always execute the forensic scan using Gemini Neon, OpenAI Codex, or an open-weight model, and require human approval before applying surgical fixes.
  2. **Explicit Registry Binding in `Handoff-Check`**: Always pass explicit `--registry`, `--sources`, and `--relations` paths in production scripts rather than relying on implicit defaults.
  3. **Redact Sensitive Payloads Before Sharing `AutoFA` Knowledge Banks**: Scrub internal API tokens or PII from raw evaluation traces before committing `AutoFA` failure summaries to shared repositories.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 11 (R955) NVIDIA AutoFA + marmalade + declaude + Handoff-Check Architecture](../../../assets/github-ai-radar-2026-12-01-r11-r955-autofa-marmalade-declaude-handoffcheck.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agent Trace RCA, Open-Source GEO, Cross-Model Forensics & Handoff Selection"] --> B{"Primary Governance, Evaluation or Growth Bottleneck?"}
    B -- "Non-technical marketing dashboard with zero CLI usage" --> C["Commercial GEO SaaS<br/>(Profound / Peec AI)"]
    B -- "Harbor / NeMo Gym eval runs needing automated failure-mode clustering" --> D["NVIDIA/AutoFA<br/>(Apache-2.0 · ★74 · Known/Emerging Failure Diagnosis + Knowledge Bank)"]
    B -- "High-cost GEO SaaS fees for tracking which brands AI recommends" --> E["AlexjComeau/marmalade<br/>(MIT · ★71 · Zero-Dep Python 3.12+ + Jev 1.14 Grading + Glama MCP)"]
    B -- "Silent rules, leaked settings.local.json secrets & stubs left by Claude" --> F["tornikeo/declaude<br/>(MIT · ★70 · Cross-Family Read-Only Forensic Scanner via Gemini/Codex/OSS)"]
    B -- "Agents resuming across shifts without deterministic constraint checks" --> G["Larusajs/Handoff-Check v0.15.0<br/>(MIT · ★67 · Content-Aware Byte, Clock & Relations Preflight Gate)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph Pre_Resume["1. Pre-Resume Handoff Gate Plane"]
        HC["Larusajs/Handoff-Check v0.15.0 (MIT)<br/>rules.review.json + sources.json + relations Gate"]
    end

    subgraph Cross_Forensics["2. Cross-Family Forensic Audit Plane"]
        HC --> DEC["tornikeo/declaude (MIT · Run via Gemini/Codex/OSS)<br/>Audits settings.local.json Secrets, Planted Rules & Stubs"]
    end

    subgraph Trace_RCA["3. NVIDIA Trace Failure Analysis Plane"]
        DEC --> AFA["NVIDIA/AutoFA (Apache-2.0 | CC-BY-4.0)<br/>NeMo Gym / Harbor / EvalRDL Trace RCA · Failure Knowledge Bank"]
    end

    subgraph GEO_Audit["4. Zero-Dep AI Brand Visibility Plane"]
        AFA --> MAR["AlexjComeau/marmalade (MIT · 0 Deps)<br/>Jev 1.14 Grading · Glama MCP · Buyer Recommendation Audit"]
    end
```

### 3.3 End-to-End Handoff Verification, Cross-Family Forensics, Trace RCA & GEO Audit Sequence

```mermaid
sequenceDiagram
    participant Arch as Solution Architect / QA Lead
    participant Handoff as Larusajs/Handoff-Check (v0.15.0)
    participant Declaude as tornikeo/declaude (via Codex/Gemini)
    participant AutoFA as NVIDIA/AutoFA (Harbor/NeMo)
    participant Marmalade as AlexjComeau/marmalade (Jev 1.14 MCP)

    Arch->>Handoff: 1. Run handoff-check before resuming coding agent session
    Handoff-->>Arch: 2. Verify byte identities, relations graph & current clock; allow launch
    Arch->>Declaude: 3. Execute read-only forensic scan via Codex/Gemini across repo & .claude/
    Declaude-->>Arch: 4. Flag settings.local.json leaked keys & planted rules for surgical fix
    Arch->>AutoFA: 5. Analyze completed Harbor / NeMo Gym evaluation trajectories
    AutoFA-->>Arch: 6. Diagnose known/emerging failure modes & update Failure Knowledge Bank
    Arch->>Marmalade: 7. Run buyer-intent prompts over MCP & score brand recommendations via Jev 1.14
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Stack vs. Commercial SaaS vs. Legacy Baseline)

| Dimension | `NVIDIA/AutoFA` (`★ 74`) | `AlexjComeau/marmalade` (`★ 71`) | `tornikeo/declaude` (`★ 70`) | `Larusajs/Handoff-Check` (`★ 67`) | Commercial SaaS Stack (Profound/Peec AI + Cloud APM) | Scalar Eval Scores + Manual Log Grepping + Unchecked Resumes (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Automated failure analysis over NeMo Gym, Harbor & EvalRDL traces | Zero-dependency Python 3.12+ AEO/GEO brand recommendation auditor & MCP | Cross-family read-only forensic scanner for `.claude` configs & code | Deterministic local CLI verifying constraints before session resume | Hosted GEO analytics & cloud trace dashboards | Manual JSONL trace reading, same-model reviews & blind resumes |
| **Key Differentiator** | **Uncovers emerging failure modes & builds a reusable knowledge bank** | **Zero dependencies, `Jev 1.14` grading & native Glama MCP server** | **Cross-model auditing catches planted rules & `settings.local.json` keys** | **Content-aware byte, clock & `requires`/`conflicts` preflight gating** | Turnkey marketing dashboards | High SaaS fees and multi-day manual failure postmortems |
| **License** | `Apache-2.0 \| CC-BY-4.0` | `MIT` | `MIT` | `MIT` | Proprietary SaaS | Ad-Hoc Scripts |
| **Monthly TCO (40-Eng Team)** | **`$300.00/mo` combined** (`$62.00` eval compute + `2.38h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | `~$2,580.00/mo` (Commercial GEO + trace seats) | **`$9,500.00/mo`** (`$5,140.00` SaaS + `43.6h` manual RCA/forensics) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person AI Evaluation, Brand GEO & Security Governance Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial GEO/AEO SaaS Subscriptions [Profound/Peec AI] + Commercial Trace Analytics Seats + Manual Harbor/NeMo Failure Postmortems, Config Secret Triage & Broken Session Handoff Recovery)**: **`$5,140.00`** monthly SaaS spend + **`43.6h × $100.00/h = $4,360.00`** engineering RCA and forensic labor = **`$9,500.00/mo`**.
>   - **Path C (Self-Hosted `NVIDIA/AutoFA` + `AlexjComeau/marmalade` + `tornikeo/declaude` + `Larusajs/Handoff-Check` Stack)**: **`$62.00`** local evaluation and GEO sampling compute + **`2.38h × $100.00/h = $238.00`** failure bank and handoff registry maintenance = **`$300.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,200.00/mo`** (**`96.84%`** TCO reduction).

| Evaluation Path | GEO / Observability SaaS & Compute Cost | Trace RCA, Forensic Audit & Handoff Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Profound/Peec SaaS + Manual Trace Postmortems** | `$5,140.00` | `43.6h` (`$4,360.00`) | **`$9,500.00`** | Baseline | Expensive GEO SaaS; days spent reading raw JSONL failure traces |
| **Path B: Scalar Pass Rates Only + Ad-Hoc Grepping + Unchecked Resumes** | `$1,280.00` | `18.7h` (`$1,870.00`) | **`$3,150.00`** | `-$6,350.00` (`-66.84%`) | Blind to emerging failure modes, planted rules, and stale handoffs |
| **Path C: `NVIDIA/AutoFA` + `marmalade` + `declaude` + `Handoff-Check`** | **`$62.00`** | **`2.38h` (`$238.00`)** | **`$300.00`** | **`-$9,200.00` (`-96.84%`)** | **Automated trace RCA + 0-dep GEO MCP + cross-model forensics + handoff gate** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Connect `NVIDIA/AutoFA` to Harbor & NeMo Gym Output Directories**: Run automated failure diagnosis after every benchmark sweep to maintain a versioned failure knowledge bank.
- [ ] **Run `tornikeo/declaude` Exclusively via Cross-Family Models**: Schedule read-only forensic scans using Gemini Neon, OpenAI Codex, or open-weight models to detect leaked secrets in `.claude/settings.local.json` and cross-agent rule contamination.
- [ ] **Gate Multi-Shift Agent Resumes with `Larusajs/Handoff-Check`**: Require `npx handoff-check@0.15.0 run --profile production` with explicit `--registry` and `--sources` flags before launching automated coding tasks.
- [ ] **Track Buyer-Intent AI Brand Share with `AlexjComeau/marmalade`**: Execute weekly `Jev 1.14`-scored brand visibility sweeps over MCP to monitor enterprise positioning across LLM assistants.
