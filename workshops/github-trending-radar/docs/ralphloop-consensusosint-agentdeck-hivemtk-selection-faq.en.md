# [🏆 R1045 Milestone] Multi-Day Docker-Sandboxed Coding Loop (`PageAI-Pro/ralph-loop`), 19-Project `12,600+` Rule Unified OSINT Engine (`OSINT-Experts-Society/Consensus-OSINT`), Physical Stream Deck/E-Ink/ESP32 Agent Dashboard (`puritysb/AgentDeck`) & 94-Module Zero-Egress Self-Hosted AI Marketing SCRM (`xiaofang142/hivemtk`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 25 / **🏆 Cumulative Milestone Round `R1045`**)
> **Covered Repositories**: [`PageAI-Pro/ralph-loop`](https://github.com/PageAI-Pro/ralph-loop) (**`★ 354`**, `49 forks`, `MIT`, Shell / npm `@pageai/ralph-loop`, `ralphloop.sh`: production-ready **Ralph Wiggum long-running AI agent loop** that works iteratively through a **PRD + task list** inside **Docker Sandboxes** [supporting Claude Code and multiple agentic CLIs] with **Promise Tags**, exit codes, Skills, and Playwright/Vitest verification so AI can code autonomously for days) · [`OSINT-Experts-Society/Consensus-OSINT`](https://github.com/OSINT-Experts-Society/Consensus-OSINT) (**`★ 349`**, `41 forks`, `GPL-3.0`, Python, `osint.ngo`: unified username, email, and phone-number OSINT lookup tool combining **`12,600+` modules and site rules from 19 open-source projects** with profile enrichment, bulk searches, evidence graphs, and a weekly expert-review target) · [`puritysb/AgentDeck`](https://github.com/puritysb/AgentDeck) (**`★ 310`**, `66 forks`, `MIT`, TypeScript, `@agentdeck/setup`: local dashboards and physical desktop controls for AI coding agents—published on the **Apple App Store [Mac/iPhone/iPad], Google Play, Elgato Stream Deck Marketplace, Ulanzi Studio, and Vobot Mini Dock [`v0.3.0`]**, plus **e-ink, ESP32, LED displays, and a native 3D aquarium** showing working/waiting/finished agents and usage limits) · [`xiaofang142/hivemtk`](https://github.com/xiaofang142/hivemtk) (**`★ 257`**, `86 forks`, `AGPL-3.0`, Go `1.26` + Vue 3 + PostgreSQL `15+` / `pgvector`: self-hosted AI Marketing & SCRM OS uniting **94 business modules [SCRM + AI + CDP + automation]**, **10+ outreach channels** into a Unified Inbox, **ReAct autonomous agents with 45 atomic tools**, and **100% zero data egress** via `1024-dim pgvector + bge-m3 + bge-reranker-v2-m3 + llama.cpp`)
> **Core Enterprise Scenarios**: Engineering, security/KYC, and growth-marketing teams face four persistent bottlenecks: **(1) unattended coding loops stalling after 20 minutes or escaping host boundaries without Docker Sandboxes and PRD/Playwright completion gates; (2) developers running 5–10 concurrent coding agents with no ambient physical visibility (Stream Deck/ESP32/tablet) into which agent is blocked on approval or hitting quota limits; (3) threat-intel and fraud analysts manually running 19 separate OSINT tools with stale site rules; and (4) commercial omnichannel SCRM platforms charging steep per-seat fees while exfiltrating sensitive customer conversations to external clouds**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run multi-day autonomous software development loops where Claude Code (or any agentic CLI) iteratively completes a PRD + task list inside isolated Docker Sandboxes verified by Playwright, Vitest, and Promise Tags** ➔ Select **[`PageAI-Pro/ralph-loop`](https://github.com/PageAI-Pro/ralph-loop) (`★ 354`, `49 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Install `@pageai/ralph-loop`, define a structured PRD and task list, and launch Ralph inside Docker Sandboxes; the loop steers the agent item by item, checking Promise Tags, exit codes, and automated tests until the entire backlog is done.
2. **To monitor and control all your local AI coding agents at a glance across a 3D desktop aquarium, iPhone/iPad/Android, Elgato Stream Deck, Ulanzi Studio, Vobot Mini Dock, e-ink, ESP32, and LED displays** ➔ Select **[`puritysb/AgentDeck`](https://github.com/puritysb/AgentDeck) (`★ 310`, `66 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Unifies multi-project agent telemetry into one local dashboard and physical desk hardware so you immediately see which agents are working, waiting for input, or approaching usage limits without alt-tabbing through terminals.
3. **To replace 19 fragmented OSINT scripts with one expert-reviewed engine executing `12,600+` lookup modules and site rules across usernames, emails, and phone numbers with evidence graphs** ➔ Select **[`OSINT-Experts-Society/Consensus-OSINT`](https://github.com/OSINT-Experts-Society/Consensus-OSINT) (`★ 349`, `41 forks`, `GPL-3.0`)**.
   - **Plain-English Mechanism**: Maintained by the OSINT Experts Society (`osint.ngo`) with a weekly review target, combining 19 open-source OSINT projects into a single cross-platform tool with bulk lookups, profile enrichment, and visual evidence graphs.
4. **To self-host an all-in-one, zero-data-egress AI Marketing & SCRM OS (`Go 1.26 + Vue 3 + PostgreSQL 15+ pgvector`) with 94 modules, a 10+ channel Unified Inbox, and a 45-tool ReAct agent** ➔ Select **[`xiaofang142/hivemtk`](https://github.com/xiaofang142/hivemtk) (`★ 257`, `86 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Deploys in 5 minutes via Docker, connecting 10+ social and messaging channels (TikTok, Xiaohongshu, Douyin, WeCom, WhatsApp, Telegram, Feishu, DingTalk, Email, SMS) to a 45-tool ReAct agent and `1024-dim pgvector + bge-m3 + bge-reranker-v2-m3` hybrid RAG with zero external data leakage.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component Docker Ralph Loop, physical AgentDeck, 12.6k-rule Consensus-OSINT & 94-module HiveMtk SCRM stack (Path C), Cloud Managed CRM & CI PaaS (Dynamics 365 Customer Insights + Azure Communication Services + GitHub Actions, Path B), and commercial SCRM + OSINT credit SaaS (Path A)?

- **Four-Layer Open-Source Multi-Day Sandbox Loop, Physical Fleet Desk, 19-Project OSINT & Zero-Egress SCRM Stack (Path C)**:
  1. **Multi-Day Docker-Sandboxed PRD Coding Loop Layer ➔ `PageAI-Pro/ralph-loop`**: Iterates through PRD task lists in Docker Sandboxes with Promise Tags and Playwright/Vitest verification.
  2. **Physical & Cross-Device Agent Observability Layer ➔ `puritysb/AgentDeck`**: Projects live agent status, timelines, and quota limits onto Stream Deck, Ulanzi, Vobot, ESP32, e-ink, mobile apps, and a 3D aquarium.
  3. **19-Project `12,600+` Rule OSINT & Fraud Verification Layer ➔ `OSINT-Experts-Society/Consensus-OSINT`**: Enriches and cross-verifies usernames, emails, and phone numbers into evidence graphs.
  4. **94-Module Zero-Egress ReAct AI Marketing SCRM Layer ➔ `xiaofang142/hivemtk`**: Runs omnichannel Customer 360, hybrid `bge-m3` RAG, and 45-tool ReAct sales/marketing agents entirely on-premise.
- **When to choose Cloud Managed CRM & CI PaaS (Path B)?**
  - Choose **Dynamics 365 Customer Insights + Azure Communication Services + GitHub Actions** when your enterprise relies exclusively on cloud-hosted email/SMS marketing and standard short-lived CI jobs (`$2,550.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your organization needs **multi-day Docker-sandboxed autonomous coding loops (`ralph-loop`), physical Stream Deck/ESP32 agent status surfaces (`AgentDeck`), `12,600+` expert-maintained OSINT lookup rules (`Consensus-OSINT`), and a 100% on-premise 94-module ReAct SCRM across 10+ channels (`hivemtk`)**—reducing monthly TCO for a 40-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four tools integrate into an enterprise engineering, fraud-prevention, and growth pipeline?

1. **Stage 1 — Multi-Day Sandboxed Feature Delivery & Physical Monitoring (`ralph-loop` + `AgentDeck`)**:
   - Feed approved PRDs and task lists into `@pageai/ralph-loop` running Claude Code inside Docker Sandboxes with Playwright/Vitest gates, while monitoring working/waiting/quota states across all sandboxes on an Elgato Stream Deck or Vobot Mini Dock via `AgentDeck`.
2. **Stage 2 — Automated Lead & Threat OSINT Enrichment (`Consensus-OSINT`)**:
   - Run `Consensus-OSINT` across its `12,600+` rules (spanning 19 open-source OSINT projects) to verify external accounts, emails, and phone numbers and generate evidence graphs for KYC and security investigations.
3. **Stage 3 — On-Premise 10-Channel ReAct Conversion (`HiveMtk`)**:
   - Route verified leads into self-hosted `HiveMtk` (`Go 1.26 + PostgreSQL 15+ pgvector`), where the 45-tool ReAct agent and `bge-m3` hybrid RAG handle customer conversations across 10+ channels with zero data egress.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Always Run `ralph-loop` Inside Docker Sandboxes with Iteration & Budget Caps**: Multi-day autonomous loops (`@pageai/ralph-loop`) must never run directly on the host filesystem; keep them inside Docker Sandboxes with explicit max-iteration caps and deterministic Playwright/Vitest exit gates.
  2. **Enforce Rate Limits & Human Escalation on `HiveMtk` Browser-Bridged Channels**: In `xiaofang142/hivemtk`, distinguish between direct protocol integrations (WeCom, WhatsApp, Telegram, Feishu, DingTalk, Email, SMS) and Chrome-extension-bridged web channels (TikTok, Douyin, Xiaohongshu, Xianyu), applying strict rate limits to avoid platform account bans.
  3. **Respect Authorized OSINT Scope & License Boundaries (`MIT` vs. `GPL-3.0` / `AGPL-3.0`)**: `ralph-loop` and `AgentDeck` are **`MIT`-licensed**; `Consensus-OSINT` (`GPL-3.0`) must be used strictly for authorized security/KYC investigations, and `HiveMtk` (`AGPL-3.0`) is free for internal self-hosted SCRM deployments.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 25 (R1045 Milestone) ralph-loop + Consensus-OSINT + AgentDeck + HiveMtk Architecture](../../../assets/github-ai-radar-2026-12-06-r25-r1045-ralphloop-consensusosint-agentdeck-hivemtk.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Multi-Day Docker Coding Loop, 12.6k-Rule OSINT, Physical AgentDeck & 94-Module Zero-Egress SCRM Selection (🏆 R1045)"] --> B{"What is your primary autonomous dev, security OSINT or growth-marketing bottleneck?"}
    B -- "Cloud-only email/SMS campaigns & short CI jobs" --> C["Select Cloud Managed PaaS<br/>(Dynamics 365 Customer Insights + GitHub Actions)"]
    B -- "Need multi-day autonomous coding over a PRD + task list in Docker Sandboxes with Playwright/Vitest gates" --> D["Select PageAI-Pro/ralph-loop<br/>(MIT · ★354 · @pageai/ralph-loop · Docker Sandboxes + Promise Tags)"]
    B -- "Need 12,600+ username/email/phone OSINT rules from 19 projects with evidence graphs & weekly review" --> E["Select OSINT-Experts-Society/Consensus-OSINT<br/>(GPL-3.0 · ★349 · 19 Projects Combined · 12,600+ Modules)"]
    B -- "Need ambient physical & mobile dashboards (Stream Deck, Ulanzi, Vobot, ESP32, e-ink, 3D aquarium) for agents" --> F["Select puritysb/AgentDeck<br/>(MIT · ★310 · 66 Forks · Apple/Google/Elgato/Ulanzi/Vobot Stores)"]
    B -- "Need a self-hosted 94-module, 10+ channel, 45-tool ReAct AI Marketing SCRM with zero data egress" --> G["Select xiaofang142/hivemtk<br/>(AGPL-3.0 · ★257 · 86 Forks · Go 1.26 + Vue 3 + pgvector bge-m3)"]
```

### 3.2 End-to-End Enterprise Multi-Day Sandbox Loop, Physical Desk, OSINT & Zero-Egress SCRM Architecture

```mermaid
flowchart LR
    subgraph DevLoop["1. Multi-Day Docker Loop & Physical Desk Layer"]
        RL["PageAI-Pro/ralph-loop (MIT · ★354)<br/>PRD + Task List · Docker Sandboxes · Promise Tags + Playwright/Vitest"]
        AD["puritysb/AgentDeck (MIT · ★310 · 66 Forks)<br/>3D Aquarium + Stream Deck / Ulanzi / Vobot / ESP32 / E-Ink"]
        RL --> AD
    end

    subgraph RiskOSINT["2. 19-Project 12,600+ Rule OSINT Layer"]
        AD --> CO["OSINT-Experts-Society/Consensus-OSINT (GPL-3.0 · ★349)<br/>19 Projects · 12,600+ Modules & Rules · Bulk Enrichment & Evidence Graphs"]
    end

    subgraph PrivateSCRM["3. 94-Module Zero-Egress AI SCRM Layer"]
        CO --> HM["xiaofang142/hivemtk (AGPL-3.0 · ★257 · Go 1.26 + Vue 3)<br/>10+ Channel Unified Inbox · 45-Tool ReAct Agent · pgvector bge-m3"]
    end
```

### 3.3 Multi-Day PRD Sandbox Execution, Physical Stream Deck Alerting, OSINT Enrichment & Zero-Egress SCRM Sequence

```mermaid
sequenceDiagram
    participant Team as Architect / Security / Growth Lead
    participant Ralph as PageAI-Pro/ralph-loop (Docker Sandboxes)
    participant Deck as puritysb/AgentDeck (Stream Deck / 3D Aquarium)
    participant OSINT as Consensus-OSINT (12,600+ Rule Engine)
    participant Hive as xiaofang142/hivemtk (94-Module Zero-Egress SCRM)

    Team->>Ralph: 1. Launch PRD + task list loop inside Docker Sandboxes with Playwright/Vitest gates
    Ralph->>Deck: 2. Stream working/waiting/quota states to Stream Deck, Vobot Dock & 3D aquarium
    Team->>OSINT: 3. Run 12,600+ lookup checks across 19 OSINT projects to build verified evidence graphs
    OSINT->>Hive: 4. Engage verified leads across 10+ channels via 45-tool ReAct agent with 0 data egress
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `PageAI-Pro/ralph-loop` (`★ 354`) | `Consensus-OSINT` (`★ 349`) | `puritysb/AgentDeck` (`★ 310`) | `xiaofang142/hivemtk` (`★ 257`) | Cloud Managed PaaS (`Dynamics 365 + Actions`) | Commercial Omnichannel SCRM + OSINT Credits (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Multi-day AI coding loop over PRD task lists in Docker Sandboxes | Unified username/email/phone OSINT tool combining 19 projects | Local 3D dashboard & physical Stream Deck/ESP32/e-ink agent controller | Self-hosted 94-module, 10+ channel ReAct AI Marketing SCRM | Cloud CRM & hosted CI runners | Per-seat commercial SCRM + per-query OSINT credits + manual babysitting |
| **Key Quantified Metric** | **`@pageai/ralph-loop`; Docker Sandboxes + Promise Tags + Playwright/Vitest** | **`12,600+` modules/rules from `19` projects; weekly expert review** | **`66 forks`; live on Apple, Google Play, Elgato, Ulanzi & Vobot stores** | **`86 forks`; Go `1.26`; `94` modules, `10+` channels, `45` tools, `0` egress** | Managed cloud SLAs & enterprise IAM | High per-seat SCRM fees, cloud data exposure & fragmented OSINT scripts |
| **Best-Fit Scenario** | Unattended multi-day feature implementation & test-verified backlog clearing | Authorized KYC, fraud investigation & threat-intel profile enrichment | Ambient desk monitoring of concurrent coding agents & quota limits | Privacy-strict omnichannel private-domain marketing & Customer 360 | Standard cloud email/SMS marketing | Legacy manual social inbox triage |
| **License** | `MIT` | `GPL-3.0` | `MIT` | `AGPL-3.0` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` sandbox/PG node + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,450.00` SaaS/credits + `43.5h` manual ops) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `PageAI-Pro/ralph-loop` (`★ 354`, `49 forks`, `MIT`), `OSINT-Experts-Society/Consensus-OSINT` (`★ 349`, `41 forks`, `GPL-3.0`), `puritysb/AgentDeck` (`★ 310`, `66 forks`, `MIT`), and `xiaofang142/hivemtk` (`★ 257`, `86 forks`, `AGPL-3.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise autonomous engineering, security/KYC investigation, and omnichannel growth team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Omnichannel SCRM Seats, OSINT Lookup Credits & Sandbox Spend | Monthly Overnight Agent Babysitting, 19-Tool OSINT & Inbox Triage Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Omnichannel SCRM + Per-Query OSINT + Manual Agent Babysitting** | `$5,450.00` | `43.5h` | `$4,350.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Dynamics 365 + ACS + GitHub Actions`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`ralph-loop` + `Consensus-OSINT` + `AgentDeck` + `hivemtk`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Docker Sandbox Isolation & Promise Tag Gates in `ralph-loop`]** Always run `@pageai/ralph-loop` inside Docker Sandboxes with explicit max-iteration budgets and Playwright/Vitest verification gates.
- [ ] **[Redacted Status Displays on Physical `AgentDeck` Surfaces]** Configure `puritysb/AgentDeck` hardware surfaces (Stream Deck, Ulanzi, Vobot, e-ink, ESP32) to display agent state and quota gauges without exposing confidential source snippets on shared office desks.
- [ ] **[Authorized Investigation Scope for `Consensus-OSINT`]** Restrict `OSINT-Experts-Society/Consensus-OSINT` (`12,600+` modules) to authorized threat-intelligence and KYC workflows with audit logging.
- [ ] **[Zero-Egress Network Policy & Channel Rate Limits in `HiveMtk`]** Verify that `xiaofang142/hivemtk` runs with local `pgvector + bge-m3` embeddings and enforce rate limits on browser-bridged social channels.
- [ ] **[License Governance (`MIT` vs. `GPL-3.0` / `AGPL-3.0`)]** Keep `GPL-3.0` (`Consensus-OSINT`) and `AGPL-3.0` (`HiveMtk`) scoped to internal self-hosted deployments while using `MIT` (`ralph-loop`, `AgentDeck`) permissively.
