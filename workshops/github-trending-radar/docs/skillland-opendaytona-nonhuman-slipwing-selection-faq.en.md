# Spec-Quoted `SKILL.md` Validator & Fixer (`skillland-io/skills`), Rootless gVisor Slurm Agent Sandboxes (`andylizf/open-daytona`), 700-Token Cost-Cutting Coding Mode (`nagisanzenin/nonhuman`) & Background Windows Desktop/Browser CUA (`narmi924/slipwing`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 7 / Cumulative Round 951)
> **Covered Repositories**: [`skillland-io/skills`](https://github.com/skillland-io/skills) (`created: 2026-11-25`, `6d`, `★ 159`, `27 ★/d`, `4 forks`, `MIT`: three meta-skills—`skillland-validate`, `skillland-fix`, and `skillland-build`—powered by `@skillland/validator` for Claude Code, Codex, and Cursor that score, grade, and repair `SKILL.md` files from `82 (B)` to `100 (A)` while quoting exact rules from `agentskills.io/specification` and official vendor docs) · [`andylizf/open-daytona`](https://github.com/andylizf/open-daytona) (`created: 2026-11-29`, `2d`, `★ 133`, `67 ★/d`, `9 forks`, `Apache-2.0`, Python: self-hosted agent execution and RL sandboxes on Slurm and bare-metal clusters using **rootless gVisor (`runsc`, no Docker daemon, no root privileges)** and a Python 3.9+ stdlib-only control plane driven by the **unmodified official Daytona Python SDK (`0.234.0` and `2.3.0` tested)**) · [`nagisanzenin/nonhuman`](https://github.com/nagisanzenin/nonhuman) (`created: 2026-11-24`, `7d`, `★ 115`, `16 ★/d`, `4 forks`, `MIT`, Python: a single `700`-token Agent-First coding mode skill `v1.2` pre-registered on 16 held-out SWE-Bench Pro tasks, reducing billed token cost by **`-18%` on Claude Opus 5.5 (`16/16` resolved, `13.7` to `11.2` calls)** and **`-23%` on Gemini 4 Neon XHigh (`16/16` resolved, `28.2` to `20.6` calls)** while retaining **`513/516` security fixtures**, `anonymized_reported`) · [`narmi924/slipwing`](https://github.com/narmi924/slipwing) (`created: 2026-11-23`, `8d`, `★ 89`, `11 ★/d`, `10 forks`, `Apache-2.0`, JavaScript: independent Windows build of `vercel-labs/agent-desktop` and `agent-browser` that drives background Windows desktop apps via UI Automation accessibility trees and dedicated Chrome tabs without stealing foreground focus or the user's mouse—filling a 6-field web-to-desktop form in `0.71 s` and gating `send`/`submit`/`pay`/`delete` on explicit human confirmation)
> **Core Enterprise Scenario**: Solving the four platform-efficiency and security bottlenecks of scaling enterprise AI agents—**inconsistent hand-written `SKILL.md` files that fail to trigger reliably, security vetoes against running privileged Docker daemons on shared Slurm/Linux compute clusters, bloated conversational token burn on frontier models (`Claude Opus 5.5` / `Gemini 4 Neon`), and intrusive Windows desktop CUA tools that hijack the employee's mouse and active window**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need automated grading, rule-quoted validation, and one-command repair of `SKILL.md` files against the official `agentskills.io` specification and Anthropic/OpenAI/Cursor guidelines** ➔ Choose **[`skillland-io/skills`](https://github.com/skillland-io/skills) (`★ 159`, `27 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Packages `@skillland/validator` into three skills (`skillland-validate`, `skillland-fix`, `skillland-build`) that audit any `SKILL.md` without modifying files first, cite the exact specification rule behind every deduction, and automatically upgrade skills from `82 (B)` to `100 (A)`.
2. **Need high-concurrency, self-hosted agent sandboxes on existing Slurm or Linux clusters where Docker daemons and root access are strictly forbidden—while keeping 100% compatibility with the official Daytona Python SDK** ➔ Choose **[`andylizf/open-daytona`](https://github.com/andylizf/open-daytona) (`★ 133`, `67 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Uses a zero-dependency Python 3.9+ stdlib control plane over **rootless gVisor (`runsc`)** user-space kernel sandboxes, allowing unmodified Daytona SDK clients (`0.234.0` / `2.3.0`) to spin up isolated agent environments on shared HPC/Slurm hardware with zero root privileges.
3. **Need to cut frontier coding agent API bills by `18%–23%` without losing task resolution (`16/16` SWE-Bench Pro) or security guardrails (`513/516` fixtures)** ➔ Choose **[`nagisanzenin/nonhuman`](https://github.com/nagisanzenin/nonhuman) (`★ 115`, `16 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Strips human-oriented conversational filler and redundant exploratory tool calls via a compact `700`-token skill (`v1.2`), reducing average tool calls from `28.2` to `20.6` (`-23%` cost) on Gemini 4 Neon XHigh and from `13.7` to `11.2` (`-18%` cost) on Claude Opus 5.5 (`anonymized_reported`).
4. **Need AI agents to automate Windows desktop applications and authenticated Chrome tabs in the background while leaving the foreground window and mouse cursor to the human user** ➔ Choose **[`narmi924/slipwing`](https://github.com/narmi924/slipwing) (`★ 89`, `11 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Reads and actuates background Windows controls through the Windows UI Automation accessibility tree (with background pixel-click fallback for self-drawn UIs) and an isolated Chrome tab—completing a 6-field web-to-desktop transfer in `0.71 s`, learning reusable task macros (`360 s` to `189 s` across 8 tasks), and pausing for human approval before any `send`, `submit`, `pay`, or `delete` action.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-project open-source stack compare against Commercial Cloud Equivalents (Daytona Cloud / E2B + UiPath / Power Automate + Default Uncompressed Frontier Prompting)?

- **Four-Layer Enterprise Agent Platform Stack (Path C)**:
  1. **Skill Specification & Quality Plane ➔ `skillland-io/skills`**: Validates, grades, and upgrades `SKILL.md` manifests to `100 (A)` via `@skillland/validator`.
  2. **Token-Throttled Agent Coding Protocol Plane ➔ `nagisanzenin/nonhuman`**: Cuts frontier coding token spend by `18%–23%` via a `700`-token skill while preserving security fixtures.
  3. **Rootless Slurm/Linux Sandbox Plane ➔ `andylizf/open-daytona`**: Runs unmodified Daytona SDK workloads inside rootless gVisor without Docker or root.
  4. **Non-Intrusive Windows Desktop CUA Plane ➔ `narmi924/slipwing`**: Automates background Windows apps and Chrome tabs via UI Automation with human-gated commit actions.
- **When to choose Commercial Cloud PaaS / RPA instead?**
  - Choose **Daytona Cloud / E2B / Azure Container Apps Dynamic Sessions** when you have no on-prem/Slurm Linux clusters and want serverless pay-per-second sandboxes; choose **Microsoft Power Automate** for centralized enterprise ERP unattended bot farms with Entra ID governance.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when you have **existing Slurm/Linux compute where root/Docker is banned (`open-daytona`)**, want **immediate `18%–23%` frontier token savings (`nonhuman`)**, and need **non-intrusive background Windows desktop assistance on employee PCs (`slipwing`)**—cutting monthly platform and RPA TCO by **96.91%**.

### Q2: How do we integrate these four projects into an enterprise AI engineering platform?

1. **Automated Skill Registry CI Gate (`skillland-io/skills`)**:
   - Run `@skillland/validator` on every internal `SKILL.md` PR; automatically invoke `skillland-fix` when a skill scores below `95 (A)`.
2. **Headless Coding & Batch Refactoring Mode (`nonhuman` + `open-daytona`)**:
   - Load `nagisanzenin/nonhuman` (`700 tokens`) on headless SWE/refactoring agents and dispatch their execution environments via the official Daytona Python SDK to internal `open-daytona` rootless gVisor Slurm nodes.
3. **Human-Alongside-Agent Windows Workstation Loop (`slipwing`)**:
   - Install `narmi924/slipwing` on Windows workstations so agents bridge web data into legacy desktop apps in the background (`0.71 s`) while pausing in chat for human confirmation before any `send`, `submit`, `pay`, or `delete` action.

### Q3: What are the key security and evaluation guardrails?

- **Architect Redlines**:
  1. **Benchmark Provenance Calibration for `nonhuman`**: Upstream cost reductions (`-18%` on Claude Opus 5.5, `-23%` on Gemini 4 Neon XHigh across 16 SWE-Bench Pro tasks) are author-reported pre-registered results (`anonymized_reported`, `independently_reproduced=false`); benchmark against an internal gold set before enabling globally.
  2. **Network & Filesystem Isolation in `open-daytona`**: Configure gVisor (`runsc`) network sandboxing and read-only host mounts on shared Slurm nodes so untrusted agent rollouts cannot probe internal cluster metadata services.
  3. **Mandatory Human Confirmation for `slipwing` Mutations**: Never disable `slipwing`'s built-in "Send once" approval gate on authenticated Chrome tabs or enterprise desktop apps capable of financial transactions or record deletion.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 7 (R951) skillland + open-daytona + nonhuman + slipwing Architecture](../../../assets/github-ai-radar-2026-12-01-r7-r951-skillland-opendaytona-nonhuman-slipwing.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Skill Validation, Rootless Sandboxes, Token Throttling & Windows CUA Selection"] --> B{"Primary Platform or Workstation Bottleneck?"}
    B -- "Serverless cloud sandboxes with zero on-prem compute" --> C["Commercial Cloud PaaS<br/>(Daytona Cloud / E2B / Azure Dynamic Sessions)"]
    B -- "Inconsistent SKILL.md files needing spec-quoted grading & auto-fix to 100(A)" --> D["skillland-io/skills<br/>(MIT · ★159 · @skillland/validator + validate/fix/build Meta-Skills)"]
    B -- "Slurm/Linux clusters banning Docker & root but needing Daytona SDK sandboxes" --> E["andylizf/open-daytona<br/>(Apache-2.0 · ★133 · Rootless gVisor + Python Stdlib + Daytona SDK)"]
    B -- "High Claude Opus 5.5 / Gemini 4 Neon coding bills from verbose turns" --> F["nagisanzenin/nonhuman v1.2<br/>(MIT · ★115 · 700-Token Mode · -18% to -23% Cost & 513/516 Security)"]
    B -- "Windows desktop CUA stealing mouse focus & interrupting human work" --> G["narmi924/slipwing<br/>(Apache-2.0 · ★89 · Background UI Automation + Chrome Tab + Approval Gate)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph Skill_Gate["1. Spec-Quoted Skill Quality Plane"]
        SKL["skillland-io/skills (MIT)<br/>@skillland/validator · Upgrades SKILL.md from 82(B) to 100(A)"]
    end

    subgraph Token_Mode["2. 700-Token Agent-First Protocol Plane"]
        SKL --> NH["nagisanzenin/nonhuman v1.2 (MIT)<br/>-18% Opus 5.5 / -23% Gemini 4 Neon · 513/516 Security Retained"]
    end

    subgraph Dual_Exec["3. Rootless Server Sandbox & Background Windows CUA Plane"]
        NH --> DAY["andylizf/open-daytona (Apache-2.0)<br/>Slurm Rootless gVisor · No Docker/No Root · Daytona Python SDK"]
        NH --> SLP["narmi924/slipwing (Apache-2.0)<br/>Background Windows UI Automation (0.71s) · Send/Pay Approval Gate"]
    end
```

### 3.3 End-to-End Skill Validation, Token-Throttled Execution, Rootless Sandbox & Background Windows Sequence

```mermaid
sequenceDiagram
    participant Dev as Platform Architect / Employee
    participant Skillland as skillland-io/skills (Validator)
    participant Agent as Coding/Office Agent (+ nonhuman 700t)
    participant Daytona as andylizf/open-daytona (Rootless gVisor)
    participant Slipwing as narmi924/slipwing (Windows Background)

    Dev->>Skillland: 1. Submit internal SKILL.md for specification audit
    Skillland-->>Dev: 2. Quote agentskills.io rules & auto-fix skill from 82(B) to 100(A)
    Dev->>Agent: 3. Dispatch task with 700-token nonhuman mode (-18% to -23% billed tokens)
    Agent->>Daytona: 4. Run backend tests inside rootless gVisor sandbox via Daytona Python SDK
    Agent->>Slipwing: 5. Read background Chrome tab & fill background Windows app in 0.71s without stealing mouse
    Slipwing-->>Dev: 6. Pause before final Submit/Pay button and request human confirmation in chat
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Stack vs. Commercial Cloud vs. Legacy Baseline)

| Dimension | `skillland-io/skills` (`★ 159`) | `andylizf/open-daytona` (`★ 133`) | `nagisanzenin/nonhuman` (`★ 115`) | `narmi924/slipwing` (`★ 89`) | Commercial Cloud Sandboxes + Commercial RPA + Default Prompting | Privileged Docker + Foreground PyAutoGUI + Manual Skill Review (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Spec-quoted `SKILL.md` validator, grader & fixer (`@skillland/validator`) | Rootless gVisor Slurm/Linux sandboxes compatible with Daytona SDK | `700`-token Agent-First coding mode cutting `18%–23%` billed cost | Background Windows UI Automation & Chrome tab CUA | Metered cloud sandboxes & per-bot commercial RPA | Privileged containers & mouse-hijacking foreground scripts |
| **Key Differentiator** | **Quotes official spec rules & upgrades skills from 82(B) to 100(A)** | **No Docker, no root; pure Python stdlib + unmodified Daytona SDK** | **16/16 SWE-Bench Pro & 513/516 security fixtures at `-18%/-23%` cost** | **Operates unfocused Windows apps in `0.71s` without stealing mouse** | Zero on-prem hardware management | High cloud/RPA seat bills and severe workstation interruption |
| **License** | `MIT` | `Apache-2.0` | `MIT` | `Apache-2.0` | Proprietary Cloud / RPA | Custom Internal Scripts |
| **Monthly TCO (40-Eng Team)** | **`$300.00/mo` combined** (`$66.00` cluster share + `2.34h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | `~$2,680.00/mo` (Cloud sandbox minutes + RPA seats + extra tokens) | **`$9,700.00/mo`** (`$5,320.00` SaaS/token waste + `43.8h` triage) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person AI Platform, Sandbox Infra & Windows Automation Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`; upstream `nonhuman` and `slipwing` benchmark figures are `anonymized_reported`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial Cloud Sandbox Minutes + Unthrottled Verbose Frontier Coding Token Spend + Commercial Desktop RPA Bot Licenses + Manual `SKILL.md` Reviews, Privileged Docker Security Triage & Foreground RPA Interruption Recovery)**: **`$5,320.00`** monthly SaaS and extra token spend + **`43.8h × $100.00/h = $4,380.00`** engineering triage labor = **`$9,700.00/mo`**.
>   - **Path C (Self-Hosted `skillland-io/skills` + `andylizf/open-daytona` + `nagisanzenin/nonhuman` + `narmi924/slipwing` Stack)**: **`$66.00`** shared Slurm/Linux rootless gVisor compute + **`2.34h × $100.00/h = $234.00`** validator and approval-gate maintenance = **`$300.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,400.00/mo`** (**`96.91%`** TCO reduction).

| Evaluation Path | Sandbox / RPA / Extra Token & Compute Cost | Skill QA, Container Security & RPA Recovery Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Cloud Sandboxes + Default Verbose Mode + Commercial RPA Seats** | `$5,320.00` | `43.8h` (`$4,380.00`) | **`$9,700.00`** | Baseline | High per-minute sandbox/RPA bills; foreground bots hijack user mouse |
| **Path B: Privileged Docker-in-Docker + Naive Prompt Truncation + PyAutoGUI** | `$1,360.00` | `18.9h` (`$1,890.00`) | **`$3,250.00`** | `-$6,450.00` (`-66.49%`) | Privileged Docker blocked on HPC/Slurm; naive truncation breaks security |
| **Path C: `skillland` + `open-daytona` + `nonhuman` + `slipwing` Stack** | **`$66.00`** | **`2.34h` (`$234.00`)** | **`$300.00`** | **`-$9,400.00` (`-96.91%`)** | **100(A) skill gate + rootless gVisor + `-18%/-23%` token mode + background CUA** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Enforce `skillland-validate` A-Grade Gate in CI**: Require every internal `SKILL.md` to score `>=95 (A)` against `@skillland/validator` before merging to the team skill catalog.
- [ ] **Deploy Rootless gVisor `open-daytona` on Shared Compute**: Replace privileged Docker daemons with `open-daytona` rootless `runsc` sandboxes driven by the standard Daytona Python SDK.
- [ ] **Enable `nagisanzenin/nonhuman` on Headless Coding Pipelines**: Attach the `700`-token `nonhuman` skill to automated bug-fix and refactoring workflows and monitor the 516 security fixtures in regression suites.
- [ ] **Keep `slipwing`'s Human Approval Gate Active on Mutating Actions**: Ensure `send`, `submit`, `pay`, and `delete` actions in background Windows apps and Chrome tabs always require explicit human chat confirmation.
