# Enterprise `MIT` Approval-Gated AI Coworker (`CopilotKit/OpenBot`) vs. 12-CLI Local Workspace (`nightly-labs/openbot`), 500-Line Skill-Distilling Wiki Memory (`NevaMind-AI/memU`) & `63%` Faster Tab-Group Agent Browser (`browseros-ai/BrowserOS`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 7 / Cumulative Round `R1071`)
> **Covered Repositories**: [`CopilotKit/OpenBot`](https://github.com/CopilotKit/OpenBot) (**`★ 14,840`**, `1,885 forks`, `MIT`, TypeScript: CopilotKit's permissive **`MIT`-licensed** self-hostable workspace for enterprise AI coworkers [by the creators of `AG-UI`], shipping notarized macOS/Windows desktop installers and Kubernetes deployment [`OpenBot for Business`] with live browser watching, interactive AG-UI results, **explicit human approval gates before sending/acting**, human takeover handoff, company SSO, and audit logs) · [`nightly-labs/openbot`](https://github.com/nightly-labs/openbot) (**`★ 15,013`**, `1,459 forks`, `PolyForm Noncommercial 1.0.0`, TypeScript: local-first desktop workspace connecting **12+ CLI/ACP coding agents** [`Codex App Server`, `Claude Code`, `Grok CLI`, `OpenCode`, `Gemini`, `Cursor CLI`, `Cline CLI`, `Kimi Code CLI`, `Devin CLI`, `GitHub Copilot CLI`, `Mistral Vibe`, `Hermes Agent`] and local Ollama/LM Studio models with crash-safe FIFO queues, auto context compaction, and agent-to-agent messaging; ⚠️ architects must note its **noncommercial license** and default `danger-full-access` / `approvalPolicy: never` execution posture) · [`NevaMind-AI/memU`](https://github.com/NevaMind-AI/memU) (**`★ 14,666`**, `1,111 forks`, `Apache-2.0`, Python: lightweight **`500-line` core** agent-driven Wiki memory system `memu-cli` across sessions, agents, and devices that runs scheduled background `prepare` jobs to automatically distill reusable Markdown skills [`SKILL.md`] from agent history) · [`browseros-ai/BrowserOS`](https://github.com/browseros-ai/BrowserOS) (**`★ 14,618`**, `1,597 forks`, `AGPL-3.0`, Rust: **BrowserOS neo**, a local agent browser that imports Chrome logins, auto-connects to `Claude Code`, `Codex`, `Cursor`, and `VS Code`, isolates each agent in its own **Tab Group**, and notifies humans for login hand-offs; upstream benchmarks report **`~102 s` per task** [**`~63% faster`** than Claude's `~264 s` and ChatGPT's `~276 s`], **`~21.6k` tokens per task** [**`~40% fewer`** than `~35.4k`], and **`~96%` task completion**)
> **Core Enterprise Scenarios**: Enterprise architecture and legal/security teams evaluating "OpenBot" workspaces and cross-agent skill memory face four critical pitfalls: **(1) two viral repositories share the exact name `OpenBot` (`CopilotKit/OpenBot` vs `nightly-labs/openbot`), where one is an `MIT`-licensed enterprise platform with approval gates while the other is `PolyForm Noncommercial 1.0.0` and runs with `approvalPolicy: never`; (2) valuable multi-step troubleshooting workflows solved in coding CLIs remain trapped in raw chat logs instead of being automatically distilled into reusable `SKILL.md` files; and (3) built-in cloud screenshot browsers take 4.5 minutes and `35k+` tokens per task while lacking local corporate logins**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a side-by-side disambiguation table, four-layer integration architecture, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **For commercial enterprise deployments requiring Kubernetes self-hosting, company SSO, interactive AG-UI results, and human approval gates before agents act** ➔ Select **[`CopilotKit/OpenBot`](https://github.com/CopilotKit/OpenBot) (`★ 14,840`, `1,885 forks`, `MIT`)**.
   - **Plain-English Mechanism & Name Disambiguation**: Licensed under permissive **`MIT`**, `CopilotKit/OpenBot` lets employees watch bots use tools and browsers live, pauses at explicit approval gates before external actions, and supports instant human takeover on laptop Docker or enterprise Kubernetes clusters.
2. **For personal, non-commercial sandbox experiments connecting 12+ heterogeneous CLI/ACP agents (`Codex`, `Claude`, `Grok`, `Copilot`, `Kimi`, `Hermes`) with crash-safe FIFO queues** ➔ Restrict **[`nightly-labs/openbot`](https://github.com/nightly-labs/openbot) (`★ 15,013`, `1,459 forks`, `PolyForm Noncommercial 1.0.0`)** to isolated non-commercial VMs.
   - **Plain-English Mechanism & Redline Warning**: While it excels at multi-CLI ACP orchestration and agent-to-agent messaging, its README explicitly warns that it uses **`PolyForm Noncommercial 1.0.0`** (prohibiting commercial enterprise use) and executes agents with **`danger-full-access` and `approvalPolicy: never`** after initial consent.
3. **To share a 500-line inspectable LLM Wiki across devices and automatically distill reusable `SKILL.md` files from past agent sessions** ➔ Select **[`NevaMind-AI/memU`](https://github.com/NevaMind-AI/memU) (`★ 14,666`, `1,111 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `memU` captures session messages and tool calls across `Claude Code`, `Codex`, `Cursor`, `OpenClaw`, `Hermes`, and `WorkBuddy`, running scheduled `prepare` jobs that slice successful trajectories into reusable Markdown skills.
4. **To run multiple agents concurrently in isolated Tab Groups inside your real logged-in browser at `~63%` faster task speed and `~40%` lower token cost** ➔ Select **[`browseros-ai/BrowserOS`](https://github.com/browseros-ai/BrowserOS) (`★ 14,618`, `1,597 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: **BrowserOS neo** reads pages as compact text rather than screenshots, completing tasks in **`~102 s`** and **`~21.6k` tokens** (`~96%` completion rate) while keeping each agent in its own tab group and notifying humans when a login hand-off is needed.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do the two viral `OpenBot` repositories (`CopilotKit/OpenBot` vs `nightly-labs/openbot`) differ, and how should architects govern them?

| Audit Dimension | `CopilotKit/OpenBot` (`★ 14,840`) | `nightly-labs/openbot` (`★ 15,013`) | Architect Verdict |
| :--- | :--- | :--- | :--- |
| **Software License** | **`MIT` (Permissive commercial use)** | **`PolyForm Noncommercial 1.0.0` (Non-commercial only)** | **Select `CopilotKit/OpenBot` for all commercial/enterprise work** |
| **Approval & Safety Model** | **Waits for human approval before sending/acting + audit logs** | **Runs with `danger-full-access` & `approvalPolicy: never`** | Never run `approvalPolicy: never` on unisolated production hosts |
| **Deployment Topology** | Notarized Mac/Win app (Docker backend) + **Kubernetes cluster** | Local desktop app spawning 12+ local CLI/ACP processes | Deploy `CopilotKit/OpenBot` on enterprise K8s |
| **Key Technical Strength** | Interactive AG-UI cards, company SSO, live watch & takeover | 12+ CLI ACP adapters, crash-safe FIFO queues, auto compaction | Study `nightly-labs` FIFO patterns; deploy `CopilotKit` in prod |

### Q2: How do `CopilotKit/OpenBot`, `NevaMind-AI/memU`, and `BrowserOS neo` integrate in a governed enterprise workflow (Path C)?

1. **Stage 1 — Governed Coworker Workspace (`CopilotKit/OpenBot`)**:
   - Deploy `CopilotKit/OpenBot` (`MIT`) on Kubernetes or managed endpoints with company SSO, tool permission scopes, and mandatory approval gates before external writes.
2. **Stage 2 — Per-Agent Tab-Group Execution (`browseros-ai/BrowserOS`)**:
   - Install **BrowserOS neo** on operator workstations to give each concurrent agent its own Tab Group over signed-in sessions (`~102 s` and `~21.6k` tokens per task) with interactive human hand-off on MFA challenges.
3. **Stage 3 — Automated Skill Distillation (`NevaMind-AI/memU`)**:
   - Run `memU` (`Apache-2.0`, 500-line core) across developer and operator agents so scheduled background `prepare` jobs automatically extract verified `SKILL.md` playbooks into the shared Wiki.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Enforce SBOM Disambiguation Between `CopilotKit/OpenBot` and `nightly-labs/openbot`**: Block `nightly-labs/openbot` in corporate procurement scanners due to its `PolyForm Noncommercial 1.0.0` license and `approvalPolicy: never` default, whitelisting **`CopilotKit/OpenBot` (`MIT`)** instead.
  2. **Respect `NevaMind-AI/memU` OS & Host Adapter Constraints**: Per `memU`'s compatibility matrix, use ChatGPT **Work mode** (Chat mode is unsupported), ensure Windows deployments of Hermes Agent use a `memU` build with `HERMES_HOME` support, and initialize Claude Code setup with **Opus** if Sonnet 5 declines setup steps.
  3. **Deploy `BrowserOS neo` (`AGPL-3.0`) as an Unmodified Desktop Client**: Keep `BrowserOS neo` as a standalone desktop browser binary on user machines rather than embedding its `AGPL-3.0` source into proprietary server software.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 7 (R1071) CopilotKit/OpenBot + nightly-labs/openbot + memU + BrowserOS Architecture](../../../assets/github-ai-radar-2026-12-07-r7-r1071-openbot-copilotopenbot-memu-browseros.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise AI Coworker Workspace, Auto-Skill Wiki Memory & Agent Browser Selection"] --> B{"What is your primary deployment & compliance requirement?"}
    B -- "Managed M365 cloud bots with zero container ops" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + Copilot Studio + ACA)"]
    B -- "Commercial enterprise AI coworker workspace with MIT license, K8s & approval gates" --> D["Select CopilotKit/OpenBot<br/>(MIT · ★14,840 · AG-UI Approval Gates + Human Takeover + K8s)"]
    B -- "Personal non-commercial VM lab testing 12+ CLI/ACP agents & FIFO queues" --> E["Restrict nightly-labs/openbot to Non-Commercial Sandbox VMs<br/>(PolyForm Noncommercial · ★15,013 · ⚠️ approvalPolicy: never)"]
    B -- "500-line inspectable Wiki memory that auto-distills SKILL.md from agent history" --> F["Select NevaMind-AI/memU<br/>(Apache-2.0 · ★14,666 · 500-LOC Core + Scheduled Skill Extraction)"]
    B -- "Per-agent Tab Groups in signed-in browser at ~63% faster speed & ~40% fewer tokens" --> G["Select browseros-ai/BrowserOS<br/>(AGPL-3.0 Desktop Client · ★14,618 · ~102s / ~21.6k Tokens / ~96% Success)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Workspace["1. Governed MIT AI Coworker Layer"]
        CKO["CopilotKit/OpenBot (MIT · ★14.8k)<br/>K8s/Docker · AG-UI Approval Gates · SSO & Audit"]
    end

    subgraph Memory["2. 500-LOC Wiki & Skill Distiller Layer"]
        CKO --> MEMU["NevaMind-AI/memU (Apache-2.0 · ★14.6k)<br/>Cross-Agent Wiki · Scheduled prepare ➔ SKILL.md"]
    end

    subgraph Browser["3. Tab-Group Agent Browser Layer"]
        MEMU --> BOS["browseros-ai/BrowserOS neo (AGPL-3.0 · ★14.6k)<br/>Per-Agent Tab Groups · ~102s (-63%) · ~21.6k Tokens (-40%)"]
    end

    subgraph LabRef["4. Non-Commercial 12-CLI Reference (Isolated VM)"]
        LAB["nightly-labs/openbot (PolyForm NC · ★15.0k)<br/>12+ CLI ACP Lab Only · Excluded from Commercial Prod"]
    end
```

### 3.3 End-to-End Approval-Gated Execution, Tab-Group Browser Handoff & Skill Distillation Sequence

```mermaid
sequenceDiagram
    participant User as Enterprise Operator / Approver
    participant Bot as CopilotKit/OpenBot (MIT Enterprise Workspace)
    participant Mem as NevaMind-AI/memU (500-LOC Wiki & Skill Distiller)
    participant Neo as BrowserOS neo (Per-Agent Tab Group)

    User->>Bot: 1. Assign cross-app Salesforce lead sync & Brex invoice audit task
    Bot->>Mem: 2. Retrieve shared Wiki context & previously distilled SKILL.md playbooks
    Bot->>Neo: 3. Execute web actions in isolated Tab Group (~21.6k tokens, -40% vs screenshots)
    Neo-->>User: 4. Pause at MFA / write boundary for human Hand-off & AG-UI approval gate
    Neo-->>Bot: 5. Complete task in ~102s (~63% faster) with ~96% reliability
    Bot->>Mem: 6. Run background prepare job to distill reusable SKILL.md from session trace
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `CopilotKit/OpenBot` (`★ 14,840`) | `nightly-labs/openbot` (`★ 15,013`) | `NevaMind-AI/memU` (`★ 14,666`) | `browseros-ai/BrowserOS` (`★ 14,618`) | Cloud Managed PaaS (`Azure AI Foundry + Copilot Studio`) | Closed Cloud Bots + Built-In Screenshot Browsers (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Enterprise `MIT` AI coworker workspace with approval gates & K8s | 12+ CLI ACP local desktop workspace (non-commercial) | `500-line` cross-agent Wiki memory & auto `SKILL.md` distiller | Per-agent Tab Group local browser (`BrowserOS neo`) | Managed cloud coworker orchestration & connectors | Vendor-hosted cloud bots + slow screenshot browsers |
| **Key Quantified Metric** | **`★ 14,840`; `MIT` license + AG-UI approvals + K8s** | **`★ 15,013`; 12+ CLI adapters + FIFO queues (`PolyForm NC`)** | **`★ 14,666`; `500-line` core + auto skill extraction** | **`★ 14,618`; `~102s` (`-63%`), `~21.6k` tokens (`-40%`), `~96%` done** | 99.9% SLA, M365 RBAC, zero infrastructure ops | `~264s–276s` per task, `~35.4k` tokens, no local sessions |
| **Best-Fit Scenario** | Production enterprise AI coworkers with human-in-the-loop audit | Personal non-commercial multi-CLI experiments in isolated VMs | Cross-device Wiki memory & automatic skill distillation | Parallel signed-in web automation across Sales, Finance & DevOps | Enterprises standardized on Microsoft cloud tooling | Teams paying per-seat premiums for closed vendor bots |
| **License** | **`MIT` (Commercial-ready)** | **`PolyForm Noncommercial 1.0.0`** | **`Apache-2.0` (Commercial-ready)** | `AGPL-3.0` (Desktop client) | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` K8s/storage + `2.32h` ops) | `$0` (Non-commercial lab reference only) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS/tokens + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata and licenses (`nightly-labs/openbot` `★ 15,013` [`PolyForm Noncommercial 1.0.0`], `CopilotKit/OpenBot` `★ 14,840` [`MIT`], `NevaMind-AI/memU` `★ 14,666` [`Apache-2.0`], and `browseros-ai/BrowserOS` `★ 14,618` [`AGPL-3.0`]) are verified via the GitHub REST API and primary README files with `stars_today = not_measured`.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `browseros-ai/BrowserOS`'s `~102 s` vs `~264 s / ~276 s` (`~63%` faster), `~21.6k` vs `~35.4k` tokens (`~40%` fewer), and `~96%` task completion rate, and `NevaMind-AI/memU`'s `500-line` core memory logic are cited from upstream documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise AI coworker and operations automation team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Cloud Bot SaaS & Browser Token Spend | Monthly Unapproved Action Rollback, Context Re-Entry & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Closed Cloud Coworker SaaS + Built-In Screenshot Browsers** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + Copilot Studio`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`CopilotKit/OpenBot` + `memU` + `BrowserOS`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`OpenBot` Repository & License Disambiguation]** Enforce repository-level SBOM rules selecting **`CopilotKit/OpenBot` (`MIT`, approval-gated)** for commercial production and restricting **`nightly-labs/openbot` (`PolyForm Noncommercial 1.0.0`, `approvalPolicy: never`)** to isolated non-commercial research VMs.
- [ ] **[`memU` Windows `HERMES_HOME` & Skill Review]** Deploy `NevaMind-AI/memU` with Windows `HERMES_HOME` support enabled, and review auto-distilled `SKILL.md` files before promoting them to shared team wikis.
- [ ] **[`BrowserOS neo` Tab-Group Isolation & Hand-Off]** Configure `BrowserOS neo` so each agent operates inside its own Tab Group and triggers human Hand-off notifications before executing financial or administrative mutations.
