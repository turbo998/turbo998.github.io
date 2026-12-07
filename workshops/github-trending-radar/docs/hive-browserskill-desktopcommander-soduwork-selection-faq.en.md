# Queen-Colony Agent Runtime (`aden-hive/hive`), Tencent Borrow-and-Return Browser Bridge (`Tencent/BrowserSkill`), Paginated Terminal & Native Office MCP (`wonderwhy-er/DesktopCommanderMCP`) & Cross-Harness Review Engine (`mdiri-ai/SoduWork`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 9 / Cumulative Round `R1073`)
> **Covered Repositories**: [`aden-hive/hive`](https://github.com/aden-hive/hive) (**`★ 11,207`**, `5,628 forks`, `Apache-2.0`, Python: Y Combinator-backed **OpenHive** runtime for business agent colonies where a **Queen Agent** clarifies the key scope question, **executes the first item herself to distill a verified reusable skill**, fans out parallel worker agents writing to a shared **on-disk SQLite tracker**, and audits/fixes worker rows before reporting) · [`Tencent/BrowserSkill`](https://github.com/Tencent/BrowserSkill) (**`★ 10,968`**, `818 forks`, `MIT`, TypeScript: Tencent's browser workspace bridge [`bsk` CLI + `bsk mcp` + `@wxg-prc-cpg/browser-skill-dsh-plugin`] connecting 11+ agent harnesses [`Codex`, `Claude Code`, `Cursor`, `OpenClaw`, `CodeBuddy`, `WorkBuddy`, `Pi`, `Hermes`, `Qoder`, `DeepSeek Harness`] to logged-in Chrome or Microsoft Edge inside a separate visible **Agent Window**, supporting **explicit tab borrowing & returning** and pause-and-reconcile human co-editing) · [`wonderwhy-er/DesktopCommanderMCP`](https://github.com/wonderwhy-er/DesktopCommanderMCP) (**`★ 10,560`**, `1,323 forks`, `MIT`, JavaScript: all-in-one developer and office MCP server `@wonderwhy-er/desktop-commander` featuring interactive process/SSH control with **offset/length output pagination** and **negative-offset tail reading**, in-memory Python/Node.js/R execution, **native Excel [`.xlsx/.xls/.xlsm`], PDF, and surgical XML `.docx` editing**, symlink-traversal guards, and bounded local audit history via `get_recent_tool_calls`) · [`mdiri-ai/SoduWork`](https://github.com/mdiri-ai/SoduWork) (**`★ 10,267`**, `1,024 forks`, `MIT`, JavaScript: self-hosted multi-harness team delivery engine across `Pi`, `OpenCode`, `DeepSeek Harness`, `Qwen Code`, `Kimi Code`, and `Codex` built on *"One harness does the work, another reviews it against acceptance criteria, and the requester signs off"*, saving verified workflows as revocable team plugins)
> **Core Enterprise Scenarios**: Enterprise engineering and operations teams scaling parallel research, browser/office automation, and multi-agent delivery face four major failure modes: **(1) naive multi-agent fan-out spawns dozens of parallel workers before validating the methodology on a single sample, polluting results with unverified hallucinations; (2) browser agents overwrite tabs the human is actively editing or fail to reconcile manual human edits mid-task; (3) long-running terminal commands and office document generation require external heavy dependencies or overflow LLM context windows; and (4) single-harness agents grade their own homework without independent cross-model review against explicit acceptance criteria**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run parallel business research and operations where a Queen Agent proves the method on item #1, fans out workers to an on-disk SQLite tracker, and audits every row before reporting** ➔ Select **[`aden-hive/hive`](https://github.com/aden-hive/hive) (`★ 11,207`, `5,628 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Eliminates rigid pre-drawn workflow graphs. The Queen Agent resolves ambiguity, executes the first unit of work herself to codify a reusable skill, spawns parallel worker agents that write to a shared SQLite table on disk (not the context window), and inspects/corrects worker errors before returning the final deliverable.
2. **To connect 11+ coding and workflow agents to your existing logged-in Chrome or Edge with explicit tab borrowing/returning and pause-and-reconcile co-editing** ➔ Select **[`Tencent/BrowserSkill`](https://github.com/Tencent/BrowserSkill) (`★ 10,968`, `818 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Exposes `bsk` CLI and `bsk mcp` across `Codex`, `Claude Code`, `Cursor`, `WorkBuddy`, `CodeBuddy`, `OpenClaw`, `Pi`, `Hermes`, and `DeepSeek Harness`. Work runs inside a dedicated **Agent Window**, existing user tabs can be explicitly borrowed and returned, and agents automatically reconcile manual human edits after a pause.
3. **To give agents paginated terminal/SSH process control, in-memory script execution, and native Excel (`.xlsx/.xlsm`), PDF, and surgical XML `.docx` editing in one MCP server** ➔ Select **[`wonderwhy-er/DesktopCommanderMCP`](https://github.com/wonderwhy-er/DesktopCommanderMCP) (`★ 10,560`, `1,323 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Prevents context overflow via offset/length process output pagination and negative-offset (`tail`-style) file reads, executes Python/Node.js/R in memory without temp-file clutter, edits `.xlsx`, `.pdf`, and `.docx` natively, and logs every call to `get_recent_tool_calls`.
4. **To enforce "Harness A does the work, Harness B reviews it against acceptance criteria on a different model, and the requester signs off"** ➔ Select **[`mdiri-ai/SoduWork`](https://github.com/mdiri-ai/SoduWork) (`★ 10,267`, `1,024 forks`, `MIT`)**.
   - **Plain-English Mechanism**: A self-hosted multi-harness hub (`Pi`, `OpenCode`, `DeepSeek Harness`, `Qwen Code`, `Kimi Code`, `Codex`) where every request carries explicit acceptance criteria, an independent AI harness/model reviews the output before human sign-off, and successful chats can be promoted into governed team plugins.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Azure AI Foundry Multi-Agent + Logic Apps, Path B), and Static Hand-Coded DAGs + Single-Model Review (Path A)?

- **Four-Layer Open-Source Cross-Harness Delivery, Queen-Colony Runtime, Browser Bridge & Office/Terminal MCP Stack (Path C)**:
  1. **Acceptance-Criteria Dispatch & Cross-Harness Review Layer ➔ `mdiri-ai/SoduWork`**: Assigns work to an execution harness, enforces independent review by a second harness/model, and captures human sign-off.
  2. **Queen-First Skill Distillation & SQLite Colony Layer ➔ `aden-hive/hive`**: Executes sample #1 via the Queen Agent to lock down the skill before fanning out parallel workers backed by a disk SQLite tracker.
  3. **Borrow-and-Return Logged-In Browser Layer ➔ `Tencent/BrowserSkill`**: Connects workers to Chrome/Edge via `bsk` CLI/MCP in a separate Agent Window with pause-and-reconcile support.
  4. **Paginated Terminal & Native Office Deliverable Layer ➔ `wonderwhy-er/DesktopCommanderMCP`**: Manages long-running processes with paginated logs and compiles SQLite results into native `.xlsx`, `.docx`, and `.pdf` deliverables.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry Multi-Agent Service + Azure Logic Apps** when your organization requires serverless cloud workflow orchestration with zero local runner management (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **existing coding-subscription reuse, Queen-verified parallel worker colonies, independent cross-harness review, and native local Excel/DOCX/PDF generation**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Request Intake & Acceptance Criteria (`mdiri-ai/SoduWork`)**:
   - File a team request in `SoduWork`; the system generates explicit acceptance criteria and dispatches execution to the designated worker harness.
2. **Stage 2 — Queen-Led Sample Verification & Colony Fan-Out (`aden-hive/hive` + `Tencent/BrowserSkill`)**:
   - For multi-target research or operations, `OpenHive`'s Queen Agent runs the first target over `BrowserSkill` (`bsk`), saves the verified skill, fans out parallel workers to the shared SQLite tracker, and audits every row.
3. **Stage 3 — Native Office Packaging & Independent Harness Review (`DesktopCommanderMCP` + `SoduWork`)**:
   - `DesktopCommanderMCP` formats the audited SQLite data into native `.xlsx` / `.docx` / `.pdf` files; `SoduWork` then invokes a separate review harness on a different model to verify every acceptance criterion before human sign-off.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Use `./quickstart.sh` or `.\quickstart.ps1` for `aden-hive/hive` (Never Root `pip install -e .`)**: Because `aden-hive/hive` is a multi-package `uv` workspace, running `pip install -e .` at the repository root installs a non-functional placeholder; always bootstrap via the official quickstart script and launch with `hive open`.
  2. **Wrap `DesktopCommanderMCP` in a Container/MicroVM for Unattended Runs**: As stated in `DesktopCommanderMCP`'s `SECURITY.md`, its symlink-traversal and command-blocklist checks are safety guardrails, **not an OS sandbox**; pair unattended runs with container/MicroVM isolation and audit `get_recent_tool_calls` logs.
  3. **Enforce Model-Family Diversity Between Execution and Review in `SoduWork`**: Always configure `SoduWork` so the reviewing harness uses a different model family than the executing harness to eliminate correlated self-review blind spots.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 9 (R1073) OpenHive + Tencent BrowserSkill + DesktopCommanderMCP + SoduWork Architecture](../../../assets/github-ai-radar-2026-12-07-r9-r1073-hive-browserskill-desktopcommander-soduwork.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agent Colony, Browser Bridge, Office/Terminal MCP & Cross-Harness Review Selection"] --> B{"What is your primary workflow bottleneck?"}
    B -- "Serverless cloud connectors & managed agent graphs with zero runner ops" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry Multi-Agent + Logic Apps)"]
    B -- "Parallel workers hallucinate without a proven method & overflow context windows" --> D["Select aden-hive/hive (OpenHive)<br/>(Apache-2.0 · ★11,207 · Queen Proves #1 + Disk SQLite Tracker + Row Audit)"]
    B -- "11+ coding harnesses need to borrow & return logged-in Chrome/Edge tabs safely" --> E["Select Tencent/BrowserSkill<br/>(MIT · ★10,968 · Separate Agent Window + Tab Borrow/Return + Pause Reconcile)"]
    B -- "Long terminal logs overflow context & agents need native Excel/Word/PDF editing" --> F["Select wonderwhy-er/DesktopCommanderMCP<br/>(MIT · ★10,560 · Paginated/Tail Logs + Native .xlsx/.docx/.pdf + Audit Log)"]
    B -- "Agents grade their own work without independent review or human sign-off" --> G["Select mdiri-ai/SoduWork<br/>(MIT · ★10,267 · Harness A Works + Harness B Reviews + Requester Sign-Off)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Delivery["1. Cross-Harness Review & Sign-Off Hub"]
        SODU["mdiri-ai/SoduWork (MIT · ★10.2k)<br/>Harness A Executes · Harness B Reviews · Human Sign-Off"]
    end

    subgraph Colony["2. Queen-Colony SQLite Runtime"]
        SODU --> HIVE["aden-hive/hive (Apache-2.0 · ★11.2k)<br/>Queen Proves Item #1 · Parallel Workers · Disk SQLite Tracker"]
    end

    subgraph Browser["3. Borrow-and-Return Browser Bridge"]
        HIVE --> BSK["Tencent/BrowserSkill (MIT · ★10.9k)<br/>bsk CLI &amp; MCP · Agent Window · Pause-and-Reconcile"]
    end

    subgraph OfficeMCP["4. Paginated Terminal &amp; Native Office MCP"]
        HIVE --> DCM["DesktopCommanderMCP (MIT · ★10.5k)<br/>Native Excel/DOCX/PDF · Paginated PTY Logs · Audit History"]
    end
```

### 3.3 End-to-End Queen Skill Distillation, Parallel Colony Execution, Office Packaging & Cross-Harness Review Sequence

```mermaid
sequenceDiagram
    participant Req as Requester / Architect
    participant Sodu as mdiri-ai/SoduWork (Dispatch & Review Hub)
    participant Queen as aden-hive/hive (Queen + Worker Colony)
    participant Bsk as Tencent/BrowserSkill (Agent Window)
    participant Dcm as DesktopCommanderMCP (Excel/DOCX/Terminal)

    Req->>Sodu: 1. Submit multi-target research & report request with explicit acceptance criteria
    Sodu->>Queen: 2. Dispatch to Queen Agent; Queen executes target #1 herself & saves reusable skill
    Queen->>Bsk: 3. Fan out parallel workers using bsk to borrow & return logged-in browser tabs
    Bsk-->>Queen: 4. Write worker results to on-disk SQLite tracker; Queen audits & cleans invalid rows
    Queen->>Dcm: 5. Generate formatted native .xlsx workbook & .docx briefing via DesktopCommanderMCP
    Dcm-->>Sodu: 6. Run independent review on a second harness/model before final human sign-off
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `aden-hive/hive` (`★ 11,207`) | `Tencent/BrowserSkill` (`★ 10,968`) | `wonderwhy-er/DesktopCommanderMCP` (`★ 10,560`) | `mdiri-ai/SoduWork` (`★ 10,267`) | Cloud Managed PaaS (`Azure AI Foundry + Logic Apps`) | Static Hand-Coded DAGs + Single-Model Review (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Queen-led agent colony runtime with disk SQLite tracker & row audit | Cross-harness Chrome/Edge bridge with Agent Window & tab borrowing | Paginated terminal, in-memory code & native Excel/DOCX/PDF MCP | Multi-harness team engine with independent AI review & sign-off | Managed cloud multi-agent workflows & enterprise connectors | Pre-wired static DAGs + unreviewed single-model outputs |
| **Key Quantified Metric** | **`★ 11,207` (`5,628 forks`); Queen skill proof + SQLite tracker** | **`★ 10,968`; 11+ harnesses + tab borrow/return + pause reconcile** | **`★ 10,560`; offset/tail log pagination + native `.xlsx/.docx/.pdf`** | **`★ 10,267`; 7+ harnesses + cross-model review + plugin promotion** | 99.9% SLA, Entra ID RBAC, zero local runner ops | High parallel hallucination rate, log token overflow, self-review bias |
| **Best-Fit Scenario** | Parallel market/technical research, batch data verification & ops | Co-editing logged-in web workflows across Chrome & Microsoft Edge | Automated Excel/Word/PDF report generation & long-running PTY control | Team request tracking, cross-model QA & reusable workflow plugins | Enterprises standardized on serverless Azure cloud workflows | Simple single-turn scripts without formal acceptance gates |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary / SaaS |
| **Monthly TCO (45-Eng Team)** | **`$300.00/mo` combined stack** (`$60.00` runner/storage + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,400.00` SaaS/tokens + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`aden-hive/hive` `★ 11,207`, `Tencent/BrowserSkill` `★ 10,968`, `wonderwhy-er/DesktopCommanderMCP` `★ 10,560`, and `mdiri-ai/SoduWork` `★ 10,267`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Architectural Specifications (`anonymized_reported`, `independently_reproduced=false`)**: `aden-hive/hive`'s Queen-first skill distillation and SQLite tracker audit, `Tencent/BrowserSkill`'s 11+ harness support and tab borrowing/reconciliation, `wonderwhy-er/DesktopCommanderMCP`'s paginated terminal control and native Excel/DOCX/PDF manipulation, and `mdiri-ai/SoduWork`'s cross-harness review workflow are cited directly from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise multi-agent operations and software delivery team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Multi-Agent/Office SaaS & Token Spend | Monthly Worker Hallucination Cleanup, Log Overflow & Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Static Hand-Coded DAGs + Commercial SaaS + Single-Model Review** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + Logic Apps`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`OpenHive` + `BrowserSkill` + `DesktopCommander` + `SoduWork`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`OpenHive` `uv` Workspace Quickstart & Queen Audit]** Bootstrap `aden-hive/hive` using `./quickstart.sh` or `.\quickstart.ps1` (never root `pip install -e .`) and verify that Queen row-level SQLite auditing runs before final report generation.
- [ ] **[`SoduWork` Cross-Model Review Separation]** Configure `mdiri-ai/SoduWork` so the reviewing harness runs on an independent model family from the executing harness before human requester sign-off.
- [ ] **[`DesktopCommanderMCP` Container Isolation & Audit Rotation]** Run `DesktopCommanderMCP` inside a container/MicroVM when executing unattended terminal commands, and inspect rotated tool-call audit logs via `get_recent_tool_calls`.
- [ ] **[`Tencent/BrowserSkill` Explicit Tab Borrow & Return]** Enforce Agent Window separation in `Tencent/BrowserSkill` (`bsk`) so borrowed user tabs are cleanly returned upon task completion.
