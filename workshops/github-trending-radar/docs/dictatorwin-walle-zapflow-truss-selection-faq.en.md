# Windows Hermes Agent with Deep Memory Graph (`sarvarbekabdupattoyev/dictator-win`), Local Coding-Agent Exhaust Cleaner (`sidharthrajaram/walle`), Self-Hosted WhatsApp Multi-Model AI CRM (`matheusmongarde/zapflow`) & Contract-Verified Agent Programming Language (`finiteloop/truss`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Decision Guide (GitHub Trending AI Radar `2026-12-13` Night Round 6 / Cumulative Round `R1131`)
> **Covered Projects**: [`sarvarbekabdupattoyev/dictator-win`](https://github.com/sarvarbekabdupattoyev/dictator-win) (Track B Breakout **`83 ★/d`**, **`★ 828`**, `8 forks`, `Apache-2.0`, `stars_today: not_measured`, Python: open-source Hermes AI agent for Windows that controls desktop apps, Chrome, and files, runs inside an isolated Docker environment, accepts scheduled tasks via Telegram, and visualizes knowledge in an interactive **Deep Memory graph**) · [`sidharthrajaram/walle`](https://github.com/sidharthrajaram/walle) (Track B Breakout **`52 ★/d`**, **`★ 628`**, `57 forks`, `MIT`, `stars_today: not_measured`, Swift: 100% local utility, Agent Skill, and menu-bar extension that cleans up "agent exhaust"—bloated folder undo snapshots, orphaned worktrees, and half-built artifacts left behind by Claude Code and Codex) · [`matheusmongarde/zapflow`](https://github.com/matheusmongarde/zapflow) (Track B Breakout **`45 ★/d`**, **`★ 535`**, `165 forks`, `MIT`, `stars_today: not_measured`, JavaScript: self-hosted open-source WhatsApp CRM combining a Kanban sales funnel, scheduling, payment tracking, and multi-model AI agents across Claude, GPT, and Gemini on your own PC or VPS) · [`finiteloop/truss`](https://github.com/finiteloop/truss) (Track B Breakout **`70 ★/d`**, **`★ 915`**, `63 forks`, `Apache-2.0`, `stars_today: not_measured`, Rust: created by Bret Taylor—a programming language designed specifically for AI-agent-written software where every package separates a formal **Contract** (`*.truss` specifying return values, memory access bounds, and state mutations) from multiple **Providers** backed by machine-checked **Proofs**)
> **Core Enterprise Scenarios**: Enterprise engineering and operations teams encounter four practical bottlenecks when scaling desktop agents, conversational CRM, and agent-authored code: **(1) Windows-heavy back-office workflows lack a Docker-sandboxed Hermes agent with visual memory graphs; (2) heavy daily use of Claude Code and Codex silently fills workstation SSDs with tens of gigabytes of hidden undo snapshots and orphaned artifacts; (3) commercial WhatsApp CRM platforms charge steep per-seat fees while locking customer chat histories in third-party clouds; and (4) AI-generated core libraries lack formal memory and state-mutation proofs that allow safe drop-in replacement**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-layer integration architecture, peer comparison matrix, and closed-form FinOps TCO evaluation for a 40-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdicts)

1. **Need an open-source Hermes AI agent on Windows that controls desktop apps and Chrome, runs untrusted tasks in Docker, accepts Telegram commands, and visualizes an interactive Deep Memory graph** ➔ Choose **[`sarvarbekabdupattoyev/dictator-win`](https://github.com/sarvarbekabdupattoyev/dictator-win) (`83 ★/d`, `★ 828`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `dictator-win` packages `NousResearch/hermes-agent` natively for Windows workstations with an isolated Docker execution mode, scheduled Telegram bot dispatch, and an interactive node-link Deep Memory explorer.
2. **Need a 100% local utility and Agent Skill to automatically sweep the tens of gigabytes of undo snapshots and orphaned artifacts left behind by Claude Code and Codex** ➔ Choose **[`sidharthrajaram/walle`](https://github.com/sidharthrajaram/walle) (`52 ★/d`, `★ 628`, `MIT`)**.
   - **Plain-English Mechanism**: Coding agents create full-directory undo snapshots and temporary caches ("agent exhaust") that rapidly exhaust local SSDs. `walle` runs locally via CLI, menu bar, or Agent Skill to reclaim disk space without touching active worktrees.
3. **Need a zero-seat-fee, MIT-licensed self-hosted WhatsApp CRM with a Kanban sales funnel, scheduling, and Claude/GPT/Gemini agents** ➔ Choose **[`matheusmongarde/zapflow`](https://github.com/matheusmongarde/zapflow) (`45 ★/d`, `★ 535`, `MIT`)**.
   - **Plain-English Mechanism**: `zapflow` turns WhatsApp into a self-hosted multi-agent CRM on any PC or Linux VPS, combining Kanban pipeline stages, appointment scheduling, and multi-model AI responders without recurring per-agent SaaS fees.
4. **Need a contract-and-proof programming paradigm (`Contract + Provider + Proof`) designed specifically for provably correct AI-written software components** ➔ Choose **[`finiteloop/truss`](https://github.com/finiteloop/truss) (`70 ★/d`, `★ 915`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Authored in Rust by Bret Taylor, `truss` assumes code is written by AI agents rather than humans: a `*.truss` contract formally specifies what a function returns, what memory it can access, and what state it can mutate, and every provider implementation (`inline_map.truss`, `sorted_map.truss`) must supply a machine-checked proof of conformance.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How should an enterprise choose between this 4-repo open-source stack (Path C), Cloud Managed PaaS (Power Automate Attended RPA + Dynamics 365 + Cloud DevBoxes, Path B), and Commercial Per-Seat RPA/CRM + Manual Disk Cleanup (Path A)?

- **4-Layer Formal Contract Verification, Agent Exhaust Hygiene, Windows Desktop Automation & Self-Hosted WhatsApp CRM Reference Architecture (Path C)**:
  1. **Contract-and-Proof Core Component Layer ➔ `finiteloop/truss`**: Defines formal `*.truss` contracts and machine-checked proofs for critical data structures and state transitions written by coding agents.
  2. **Workstation Agent-Exhaust Hygiene Layer ➔ `sidharthrajaram/walle`**: Runs as an automated post-session skill and menu-bar daemon to purge stale Claude Code / Codex undo snapshots and temp caches.
  3. **Sandboxed Windows Desktop & Deep-Memory Agent Layer ➔ `sarvarbekabdupattoyev/dictator-win`**: Automates Windows desktop apps, Chrome workflows, and scheduled Telegram tasks inside isolated Docker containers with visual Deep Memory graphs.
  4. **Self-Hosted Multi-Model WhatsApp CRM Layer ➔ `matheusmongarde/zapflow`**: Manages inbound customer conversations, Kanban deal stages, and Claude/GPT/Gemini auto-replies on a private VPS.
- **When to prefer Cloud Managed PaaS (Path B)?**
  - When the enterprise already holds Microsoft 365 E5 and Power Automate Attended RPA licenses with certified SAP/Dynamics connectors, choose **Power Automate + Dynamics 365** (`$2,400.00/mo` for a 40-person team).
- **When to choose this open-source 4-repo stack (Path C)?**
  - When the team needs **automated local disk hygiene for coding agents, Docker-isolated Windows desktop automation with visual memory, a self-hosted MIT WhatsApp CRM, and formal contract verification for agent-written code**, Path C cuts monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (saving **`$9,310.00/mo`** or **`96.98%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Pilot `truss` contracts on high-risk modules and attach `walle` to coding-agent hooks**:
   - Use `truss` to specify formal memory/state contracts for agent-authored algorithmic modules, and configure `walle` to sweep stale undo snapshots after each merged PR.
2. **Step 2: Deploy `dictator-win` in Docker-isolated mode on Windows operations machines**:
   - Route back-office Chrome and file-processing tasks through `dictator-win`'s Docker sandbox while auditing retained entities in its Deep Memory graph.
3. **Step 3: Host `zapflow` on a private VPS connected to enterprise LLM keys**:
   - Run `zapflow` to handle WhatsApp lead qualification and Kanban progression, handing off approved back-office fulfillment tasks to `dictator-win`.

### Q3: What are the key engineering and governance guardrails?

- **Architect Guardrails**:
  1. **Position `finiteloop/truss` appropriately as an R&D verification target**: As noted by Bret Taylor, `truss` is an early prototype designed to pioneer formal contracts and proofs for agent-written software—use it for high-assurance algorithmic components and architectural R&D rather than replacing production web frameworks today.
  2. **Configure retention windows in `sidharthrajaram/walle`**: Keep undo snapshots for active unmerged branches intact so developers can still roll back in-flight coding sessions before `walle` sweeps completed tasks.
  3. **Enforce Docker isolation and Telegram sender allowlists in `dictator-win`**: Never allow unauthenticated Telegram accounts to trigger host-level Windows shell commands outside the Docker sandbox.

---

## 3. 🧭 Visual Architecture & Selection Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 6 (R1131) dictator-win + walle + zapflow + truss Architecture](../../../assets/github-ai-radar-2026-12-13-r6-r1131-dictatorwin-walle-zapflow-truss.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Windows Hermes Agent, Agent Exhaust Cleaner, WhatsApp CRM & Formal Contract Language"] --> B{"What is your primary engineering & operations bottleneck?"}
    B -- "Standardized on Microsoft Power Automate RPA & Dynamics 365 cloud licenses" --> C["Choose Cloud Managed PaaS<br/>(Power Automate Attended RPA + D365 + Cloud DevBox)"]
    B -- "Need an open-source Hermes agent on Windows with Docker isolation & Deep Memory graph" --> D["Choose sarvarbekabdupattoyev/dictator-win<br/>(Apache-2.0 · 83★/d · ★828 · Windows Hermes Agent + Deep Memory)"]
    B -- "Claude Code & Codex undo snapshots and temp caches are filling up developer SSDs" --> E["Choose sidharthrajaram/walle<br/>(MIT · 52★/d · ★628 · Local Agent Exhaust Cleaner CLI/Skill/Menu Bar)"]
    B -- "Need a free, self-hosted WhatsApp CRM with Kanban funnel & Claude/GPT/Gemini agents" --> F["Choose matheusmongarde/zapflow<br/>(MIT · 45★/d · ★535 · Self-Hosted WhatsApp AI CRM & Kanban)"]
    B -- "Want AI agents to write software against formal contracts with machine-checked proofs" --> G["Choose finiteloop/truss<br/>(Apache-2.0 · 70★/d · ★915 · Contract + Provider + Proof Language)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph Contract["1. Formal Contract & Proof Layer"]
        TRUSS["finiteloop/truss (Apache-2.0 · ★915)<br/>*.truss Contracts · Multiple Providers · Memory/State Proofs"]
    end

    subgraph Cleaner["2. Agent Exhaust Hygiene Layer"]
        TRUSS --> WALLE["sidharthrajaram/walle (MIT · ★628)<br/>Sweeps Stale Claude/Codex Undo Snapshots & Temp Artifacts"]
    end

    subgraph WinAgent["3. Windows Docker-Sandboxed Agent Layer"]
        WALLE --> DICT["sarvarbekabdupattoyev/dictator-win (Apache-2.0 · ★828)<br/>Windows App/Chrome Control · Docker Sandbox · Deep Memory Graph"]
    end

    subgraph WhatsAppCRM["4. Self-Hosted WhatsApp AI CRM Layer"]
        DICT --> ZAP["matheusmongarde/zapflow (MIT · ★535)<br/>Kanban Funnel · Scheduling · Claude/GPT/Gemini Lead Triage"]
    end
```

### 3.3 End-to-End Contract Verification, Exhaust Cleanup, Windows Sandboxed Execution & WhatsApp CRM Sequence

```mermaid
sequenceDiagram
    participant Team as Engineer / Operations Specialist
    participant Truss as finiteloop/truss (Contract Verifier)
    participant Walle as sidharthrajaram/walle (Exhaust Cleaner)
    participant Dict as sarvarbekabdupattoyev/dictator-win (Windows Hermes)
    participant Zap as matheusmongarde/zapflow (WhatsApp AI CRM)

    Team->>Truss: 1. Define *.truss contract; coding agent generates Provider implementation & formal Proof
    Truss-->>Team: 2. Verify memory access bounds and state mutation invariants at compile time
    Team->>Walle: 3. Invoke walle skill to sweep gigabytes of stale Claude/Codex undo snapshots
    Team->>Zap: 4. Inbound WhatsApp lead arrives; ZapFlow runs Claude/GPT/Gemini triage & updates Kanban
    Zap->>Dict: 5. Hand off fulfillment task to dictator-win running inside Windows Docker sandbox with Deep Memory
```

---

## 4. 📊 Peer Open-Source vs. Commercial Cloud Service Selection Matrix

| Dimension | `sarvarbekabdupattoyev/dictator-win` (`★ 828`) | `sidharthrajaram/walle` (`★ 628`) | `matheusmongarde/zapflow` (`★ 535`) | `finiteloop/truss` (`★ 915`) | Cloud Managed PaaS (`Power Automate RPA + D365`) | Commercial Per-Seat RPA/CRM + Manual Disk Cleanup (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Architectural Role** | Open-source Hermes AI agent for Windows with Docker & Deep Memory graph | Local CLI, Skill & menu-bar utility cleaning coding-agent exhaust | Self-hosted WhatsApp CRM with Kanban funnel & multi-model AI agents | Contract-and-proof programming language for agent-written software | Managed cloud attended RPA, enterprise CRM & cloud devboxes | Expensive per-seat RPA/WhatsApp SaaS + manual SSD cache cleanup |
| **Key Quantitative Metric** | **`83 ★/d`; Windows desktop/Chrome + Docker isolation + Telegram bot** | **`52 ★/d`; 100% local zero-telemetry cleanup of undo snapshots** | **`45 ★/d`; `MIT` Kanban CRM + Claude/GPT/Gemini + Pix/scheduling** | **`70 ★/d`; formal `*.truss` contracts proving memory & state bounds** | 99.9% SLA, certified ERP connectors, Entra ID governance | Steep per-seat SaaS bills, frequent workstation disk-full stalls & subtle bugs |
| **Best-Fit Scenario** | Automating Windows desktop/Chrome tasks with visual memory graphs | Preventing SSD exhaustion on heavy Claude Code & Codex workstations | SMB & growth teams self-hosting WhatsApp lead funnels and AI bots | High-assurance algorithmic modules & formal contract R&D for agents | Enterprises standardized on Microsoft Power Platform & D365 | Legacy teams paying per-seat SaaS fees and debugging unverified scripts |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS (per bot / per seat / per month) | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` private VPS/Docker + `2.32h` ops) | Same (`MIT` free local utility reclaiming workstation SSD space) | Same (`MIT` self-hosted CRM replacing per-seat SaaS subscriptions) | Same (`Apache-2.0` compile-time proof checking) | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/storage + `42.5h` cleanup/rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Evidence (`measured`)**: All four primary repositories in this round are verified in today's sealed GitHub Search API snapshot [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json) (LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`), with `stars_today` strictly recorded as **`not_measured`**: `sarvarbekabdupattoyev/dictator-win` (`★ 828`, `8 forks`, `83 ★/d`, `Apache-2.0`), `sidharthrajaram/walle` (`★ 628`, `57 forks`, `52 ★/d`, `MIT`), `matheusmongarde/zapflow` (`★ 535`, `165 forks`, `45 ★/d`, `MIT`), and `finiteloop/truss` (`★ 915`, `63 forks`, `70 ★/d`, `Apache-2.0`).
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: Architectural descriptions (such as `dictator-win`'s Hermes integration and `truss`'s contract/provider/proof model) are cited from their official READMEs.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: The closed-form monthly TCO comparison below models a **40-person enterprise engineering and digital operations team** (`$100.00/h` loaded engineering rate) and is deterministically verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Per-Seat RPA / WhatsApp CRM SaaS & Storage Expansion Spend | Monthly SSD Exhaust Triage, Manual CRM Sync & State-Bug Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Per-Seat RPA/CRM SaaS + Workstation Disk Exhaustion + Unverified Code** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Power Automate RPA + D365 + DevBox`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`dictator-win` + `walle` + `zapflow` + `truss`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Windows Agent Docker Sandboxing]**: Is `sarvarbekabdupattoyev/dictator-win` (`Apache-2.0`) configured to run untrusted file/browser tasks inside its isolated Docker container with an allowlist on Telegram bot senders?
- [ ] **[Automated Agent Exhaust Sweeping]**: Have you installed `sidharthrajaram/walle` (`MIT`) on developer machines with a safe retention window so active undo checkpoints are preserved while completed session exhaust is purged?
- [ ] **[Self-Hosted WhatsApp CRM Governance]**: Is `matheusmongarde/zapflow` (`MIT`) deployed on a private VPS with encrypted database backups and outbound rate-limit pacing?
- [ ] **[Formal Contract R&D Pilot]**: Have you evaluated `finiteloop/truss` (`Apache-2.0`) for specifying formal memory and state-mutation contracts on high-assurance algorithmic modules authored by coding agents?
