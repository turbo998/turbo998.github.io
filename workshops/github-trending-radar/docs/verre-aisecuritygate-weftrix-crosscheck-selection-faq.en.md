# 14MB Native Rust 22-Agent Window, 5-Scanner Zero-Dep Security Gate MCP, Self-Hosted DeepSeek Harness Platform & Agent PR Auto-Repair Pipeline Selection Guide: `verre` vs `ai-security-gate` vs `Weftrix` vs `crosscheck` vs GitHub Advanced Security (2026-12-01 Night Round 27 · R971)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`EveningStudy/verre` (`~14 MB` Native Rust Window for 22 Built-In Coding Agents + Any ACP with Mobile Remote), `McFlurry76/ai-security-gate` (Zero-Dependency CLI & MCP Server Orchestrating Opengrep, Gitleaks, Trivy, OSV-Scanner & OWASP ZAP Across 23 AI Clients), `suwtyunwei/Weftrix` (Self-Hosted Enterprise DeepSeek Harness Platform with Vue 3 Workspaces, Knowledge Base, RBAC & Audit Logs), and `Atribyra/crosscheck` (AI Code Review Pipeline Turning Agent-Written PRs into Merge-Ready Patches)** alongside GitHub Advanced Security and Copilot Autofix.

![2026-12-01 R27 R971 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r27-r971-verre-aisecuritygate-weftrix-crosscheck.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When developers want one fast, clean `~14 MB` native Rust desktop window that unifies 22 built-in coding agents (Claude Code, Codex, Cursor, Antigravity, Gemini, etc.) plus any Agent Client Protocol (ACP) server—with zero binary injection, zero background footprint, 8-language localization, and mobile remote access**: Choose **`EveningStudy/verre` (Verre)** (`42★` in 8 days, `5★/d`, `5 forks`, `MIT`, Rust).
2. **When AppSec and DevSecOps engineers want a zero-npm-dependency local CLI and MCP server (`v1.1.0`, Node.js `>=20`, 23 AI clients supported) that orchestrates five industry-standard scanners—`Opengrep` (with 45 custom MIT static rules), `Gitleaks`, `Trivy`, `OSV-Scanner`, and `OWASP ZAP`—into a single pre-commit gate and remediation workflow**: Choose **`McFlurry76/ai-security-gate` (AiSG)** (`42★` in 3 days, `14★/d`, `MIT`, JavaScript). For organization-wide cloud secret push protection, CodeQL, and compliance dashboards, pair it with **GitHub Advanced Security (GHAS)**.
3. **When platform teams want to turn DeepSeek's open-source `DeepSeek Harness (DSH)` runtime (`@deepseek-ai/dsh@0.2.2-rc.5`) into a self-hosted, multi-user enterprise product—complete with a Vue 3 workspace, FastAPI backend, enterprise RAG knowledge base, RBAC identity/permissions, MCP tool governance, audit trails, and SQLite/MySQL persistence via `docker compose up --build`**: Choose **`suwtyunwei/Weftrix`** (`42★` in 2 days, `21★/d`, `16 forks`, `Apache-2.0`, Python/Vue 3).
4. **When engineering teams need an automated PR review pipeline that catches subtle business-logic regressions in agent-written PRs (such as dropped ownership/tenant filters), issues a deterministic `BLOCK`, generates an auto-fix patch, and re-verifies the repair until merge-ready**: Choose **`Atribyra/crosscheck` (`@humanbased/crosscheck`)** (`41★` in 12 days, `3★/d`, `MIT`, TypeScript).
5. **Closed-Form FinOps Verdict (10,000 monthly 22-agent desktop/remote sessions, 5-scanner DevSecOps gate runs, governed DSH workspace tasks, and automated PR block-to-approve repairs = 100 batches)**:
   - **Path A (Heavy Electron Multi-Client Fleet + Commercial AppSec Seat Licenses + Commercial Multi-Tenant Agent SaaS + Manual Senior PR Remediation)**: `$5,280.00/mo` fixed base + `$4,320.00/mo` usage = **`$9,600.00/mo`**;
   - **Path B (Azure Dev Box + GitHub Advanced Security + Microsoft Foundry Agent Service + GitHub Copilot Autofix)**: `$2,360.00/mo` base + `$1,210.00/mo` usage = **`$3,570.00/mo`** (**62.81% savings** vs Path A with org-wide cloud push protection and SLA);
   - **Path C (Self-Hosted Open-Source Stack: `verre` + `ai-security-gate` + `Weftrix` + `crosscheck`)**: `$64.00/mo` `Weftrix` Docker/MySQL host & CI runner base + `$236.00/mo` local zero-dep scanning & auto-repair token usage = **`$300.00/mo`** (saving **`$9,300.00/mo`** or **96.88%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: How do these four tools transform ad-hoc "Vibe Coding" into a governed, production-ready enterprise engineering pipeline?
- **Plain-Spoken Breakdown**:
  - **Layer 1: Eliminating Electron Bloat Across 22 Coding Agents (`verre`)**: Running separate Electron wrappers for half a dozen coding agents eats gigabytes of RAM. `verre` packages a `~14 MB` native Rust desktop window that connects to 22 built-in coding agents and any standard ACP server with zero binary injection, 8-language UI support, and mobile remote control.
  - **Layer 2: Turning Raw DSH Agents into a Multi-User Governed Product (`Weftrix`)**: While `DeepSeek Harness (DSH)` is a powerful agent runtime, enterprise teams need shared workspaces, knowledge bases, RBAC permissions, and audit trails. `Weftrix` wraps `dsh@0.2.2-rc.5` in a self-hosted Vue 3 + FastAPI platform (`docker compose up --build`), starting on zero-config SQLite and scaling cleanly to MySQL.
  - **Layer 3: Shift-Left 5-Engine DevSecOps Gate with Zero npm Dependencies (`ai-security-gate`)**: Coding agents frequently introduce hardcoded secrets, vulnerable dependencies, or insecure patterns. `ai-security-gate` (`v1.1.0`) has **zero npm runtime dependencies** of its own, ships 45 custom MIT static rules, and orchestrates `Opengrep` (SAST), `Gitleaks` (Secrets), `Trivy` (Containers/IaC), `OSV-Scanner` (SCA), and `OWASP ZAP` (DAST) as an MCP server across 23 AI coding clients so agents fix vulnerabilities locally before committing.
  - **Layer 4: Automated `BLOCK ➔ Auto-Fix ➔ Approve` for Agent PRs (`crosscheck`)**: Static scanners rarely catch semantic regressions like an agent accidentally dropping an ownership filter (`WHERE user_id = ?`) during a refactor. `crosscheck` reviews agent-authored PRs, blocks on semantic bugs, synthesizes the repair patch automatically, and re-evaluates the repaired diff to produce merge-ready code.

### Q2: How should teams combine local `ai-security-gate` with cloud GitHub Advanced Security (GHAS) and `crosscheck`?
- **Defense-in-Depth Architecture**:
  - **Workstation Shift-Left (`ai-security-gate` MCP)**: Attach `ai-security-gate` to `verre` and `Weftrix` agent workspaces so every generated file is scanned by `Opengrep`, `Gitleaks`, `Trivy`, and `OSV-Scanner` in seconds on the developer's machine at zero cloud CI cost.
  - **Pull-Request Semantic & Cloud Gate (`crosscheck` + GHAS)**: When the PR opens, `crosscheck` verifies business-logic invariants and auto-repairs dropped filters, while GHAS enforces org-wide CodeQL and Secret Push Protection on the main branch.

### Q3: What operational and security guardrails must architects enforce?
1. **Immediate Default Credential Rotation in `Weftrix`**: Because `Weftrix`'s quickstart Docker image initializes with `admin / admin123` for local evaluation, production deployments must rotate the admin password immediately on first boot, switch to an external MySQL database for multi-user concurrency, and place the web console behind corporate SSO/VPN.
2. **Scoped DAST Target Whitelisting in `ai-security-gate`**: Restrict the `OWASP ZAP` dynamic scanning module inside `ai-security-gate` strictly to local dev containers (`localhost` / `127.0.0.1`) or authorized staging URLs.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 22-Agent Rust UI, 5-Scanner Security Gate, Governed DSH Platform & PR Auto-Repair Selection"] --> B{"Target Engineering Layer?"}
    B -->|"1. Unified Desktop Window for 20+ Coding Agents & ACP Servers"| C{"Want ~14 MB Native Rust + Zero Injection + Mobile Remote?"}
    C -->|"Yes: 22 Built-In Agents + Any ACP + 8 Languages"| C1["EveningStudy/verre (MIT)"]
    C -->|"No: 2-Pane Desktop + iOS App Store Client for 4 Harnesses"| C2["lxe/superharness"]

    B -->|"2. Self-Hosting DeepSeek Harness (DSH) for Multi-User Teams"| D{"Need Workspaces, RAG Knowledge Base, RBAC & Audit Logs?"}
    D -->|"Yes: Vue 3 + FastAPI + SQLite/MySQL Docker Stack"| D1["suwtyunwei/Weftrix (Apache-2.0 · Bundles dsh 0.2.2-rc.5)"]
    D -->|"No: Developer Squad Kanban Plugin Inside DSH Web"| D2["renjiegod/godbot"]

    B -->|"3. Orchestrating SAST, Secrets, SCA, IaC & DAST for Coding Agents"| E{"Enforcement Plane?"}
    E -->|"Local Pre-Commit MCP Across 23 AI Clients (Opengrep/Gitleaks/Trivy/OSV/ZAP)"| E1["McFlurry76/ai-security-gate (0 npm Deps + 45 MIT Rules)"]
    E -->|"Cloud Org-Wide Secret Push Protection & CodeQL"| E2["GitHub Advanced Security (GHAS)"]

    B -->|"4. Turning Buggy Agent PRs into Merge-Ready Patches"| F{"Want Automated BLOCK ➔ Auto-Fix ➔ Re-Verify Loops?"}
    F -->|"Yes: Catches Dropped Ownership Filters & Verifies Repair Patch"| F1["Atribyra/crosscheck (@humanbased/crosscheck · MIT)"]
    F -->|"No: Managed Cloud PR Comments & Autofix"| F2["GitHub Copilot Code Review"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph ClientSurface["1. Ultra-Light Developer & Team Workspaces"]
        VER["EveningStudy/verre (~14 MB Rust)<br/>(22 Built-In Coding Agents + Any ACP + Mobile Remote)"]
        WEF["suwtyunwei/Weftrix (Vue 3 + FastAPI)<br/>(DSH Team Workspace · Knowledge Base · RBAC & Audit)"]
    end

    subgraph ShiftLeftSec["2. Zero-Dep 5-Scanner Local Gate (ai-security-gate)"]
        AISG["McFlurry76/ai-security-gate MCP<br/>(Opengrep 45 Rules · Gitleaks · Trivy · OSV · OWASP ZAP)"]
    end

    subgraph PRGate["3. Semantic PR Review & Auto-Repair (crosscheck)"]
        CHK["Atribyra/crosscheck<br/>(BLOCKs Logic/Auth Bugs ➔ Auto-Fixes Patch ➔ Re-Verifies APPROVE)"]
    end

    VER -->|"Pre-Commit Local MCP Scan"| AISG
    WEF -->|"Workspace Deliverable Scan"| AISG
    AISG -->|"Clean Diff Opens Pull Request"| CHK
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Enterprise Full-Stack Engineer
    participant Verre as verre (~14MB 22-Agent UI)
    participant Weft as Weftrix (DSH Enterprise Platform)
    participant Gate as ai-security-gate (5-Scanner MCP)
    participant Cross as crosscheck (PR Auto-Repair)

    Dev->>Weft: Queries enterprise RAG knowledge base in Weftrix & defines multi-tenant billing API spec
    Dev->>Verre: Dispatches implementation to coding agent inside ~14 MB Verre window
    Verre->>Gate: Invokes ai-security-gate MCP before committing
    Gate->>Gate: Runs Opengrep (45 rules), Gitleaks, Trivy & OSV-Scanner locally; agent remediates findings
    Verre->>Cross: Opens Pull Request triggering @humanbased/crosscheck
    Cross->>Cross: Detects dropped ownership filter -> issues BLOCK -> generates repair patch -> re-verifies APPROVE
    Cross-->>Dev: Delivers merge-ready, security-verified PR
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `EveningStudy/verre` | `McFlurry76/ai-security-gate` (`v1.1.0`) | `suwtyunwei/Weftrix` | `Atribyra/crosscheck` | Open-Source Peers (Heavy Electron Wrappers / Standalone Scanners / Raw DSH CLI / Comment-Only PR Bots) | Managed Cloud / Commercial PaaS (Cloud IDEs + Snyk/Checkmarx + Copilot Studio + GHAS) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | `~14 MB` native Rust desktop UI for 22 coding agents + any ACP | Zero-dependency 5-scanner CLI & MCP server for 23 AI clients | Self-hosted enterprise DSH platform with Vue 3, FastAPI, RBAC & RAG | AI code review pipeline that auto-fixes blocked agent PRs | Multi-GB Electron shells, fragmented scanner scripts, or single-user CLIs | Commercial cloud IDEs, enterprise AppSec suites & managed agent PaaS |
| **Best-Fit Scenario** | Operating 22+ coding agents and ACP servers from one lightweight window or phone | Running SAST, secrets, container/IaC, SCA & DAST locally via MCP before commit | Deploying DSH agents for a team with knowledge bases, permissions & audit logs | Catching and auto-repairing dropped auth/ownership filters in agent-written PRs | Casual single-agent tinkering without security gates | Global enterprises requiring centralized cloud compliance and 99.9% SLA |
| **Key Differentiator** | `~14 MB` binary, zero injection, supports 22 agents + ACP & 8 languages | **0 npm dependencies**, 45 custom MIT rules, unifies 5 top open-source scanners | Turnkey `docker compose up --build` bundling Node 24 + `dsh@0.2.2-rc.5` + SQLite/MySQL | Proven `BLOCK ➔ Auto-Fix ➔ Approve` loop on real fixture PRs | High memory footprint, complex scanner glue code, or PR bots that complain without fixing | Turnkey cloud dashboards and vendor SLAs, at high per-committer seat prices |
| **Integration Effort** | Very Low (Native `~14 MB` installer) | Very Low (Node 20+ zero-dep setup for 23 AI clients) | Very Low (`docker compose up --build` on port `8080`) | Low (`npm i @humanbased/crosscheck` in CI/PR pipeline) | Medium–High | Low (Standard enterprise cloud licensing) |
| **Ops Complexity** | Very Low (Zero background daemons) | Very Low (Local deterministic CLI/MCP) | Low (Single Docker stack or external MySQL) | Low (Stateless PR pipeline) | Medium–High | Very Low (Fully managed cloud services) |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | `MIT` / `GPL-3.0` / `Apache-2.0` | Commercial subscription / per-seat billing |
| **Monthly TCO (10k workflows)** | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | `~$620.00–$1,300.00/mo` (including cloud CI failure loops & manual PR bug fixing) | **Path A: `$9,600.00/mo`** / **Path B (Azure/GitHub): `$3,570.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 45-person enterprise full-stack engineering, DevSecOps, and AI platform organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning multi-agent desktop/remote sessions, 5-scanner pre-commit security gates, governed DSH team workspace tasks, and automated PR block-to-approve repairs.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Heavy IDE Fleet + Commercial AppSec Suite + Hosted Agent SaaS + Manual PR Fixes | Path B: Azure / GitHub Governed Stack (Azure Dev Box + GitHub Advanced Security + Foundry + Copilot Autofix) | Path C: Self-Hosted Open-Source Stack (`verre` + `ai-security-gate` + `Weftrix` + `crosscheck`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,280.00 / mo`** (`$2,180` commercial SAST/SCA/DAST seats + `$1,700` multi-tenant agent SaaS + `$1,400` manual security triage) | **`$2,360.00 / mo`** (GHAS org seats + Microsoft Foundry base + Copilot Enterprise) | **`$64.00 / mo`** (`Weftrix` private Docker/MySQL host & CI runner amortization) |
| **Marginal Cost per 100 Workflows** | **`$43.20 / 100 runs`** (Commercial scan credits + cloud CI failure reruns + manual PR repair time) | **`$12.10 / 100 runs`** (GitHub Actions minutes + Copilot Autofix / Foundry batch tokens) | **`$2.36 / 100 runs`** (Zero-fee local 5-scanner MCP gate + automated `crosscheck` patch synthesis) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,320.00 / mo`** (`100 × $43.20`) | **`$1,210.00 / mo`** (`100 × $12.10`) | **`$236.00 / mo`** (`100 × $2.36`) |
| **Total Monthly TCO** | **`$9,600.00 / mo`** (Baseline) | **`$3,570.00 / mo`** (Saves `$6,030.00/mo`, **-62.81%** vs Path A) | **`$300.00 / mo`** (Saves **`$9,300.00/mo`**, **-96.88%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Encrypted Remote Access] Gate `verre` Mobile Remote Sessions Behind Corporate VPN/Tailscale**: Follow `docs/remote.md` over encrypted private networks rather than exposing local agent control ports publicly.
- [ ] **[Pre-Commit 5-Scanner Gate] Configure `ai-security-gate` Across All 23 Supported AI Clients**: Require local `Opengrep` (45 rules), `Gitleaks`, `Trivy`, and `OSV-Scanner` checks to pass before agents open pull requests, and restrict `OWASP ZAP` to local/staging targets.
- [ ] **[Credential Rotation & MySQL Backend in `Weftrix`] Rotate Default `admin / admin123` Credentials on First Boot**: Immediately replace the default bootstrap password, configure external MySQL for multi-user concurrency, and enable full workspace audit logging.
- [ ] **[Semantic Ownership-Filter Gate] Run `crosscheck` on All Agent-Authored Pull Requests**: Enforce automated `BLOCK ➔ Auto-Fix ➔ Re-Verify` checks on PRs touching database queries, authorization middleware, or multi-tenant API routes.
