# Portable Team Agent Cloud (`kody-hq/kody`), Knowledge-Intensive AI Skill Runtime (`LazyAGI/LazyMind`), Quota-Failover Multi-Vendor Agent Squad (`sno-ai/sno-station`) & Local-First Dual-Review Teammate Workspace (`ling-stack-org/ling-stack`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 40 / Cumulative Round `R1104`)
> **Covered Repositories**: [`kody-hq/kody`](https://github.com/kody-hq/kody) (**`★ 1,062`**, `105 forks`, TypeScript: portable cloud for team agents built on Cloudflare Workers, TanStack Start, D1, KV, and Durable Objects—saving agent memory, credentials, code packages, and automations over a 2-tool MCP interface [`search` + `execute`]) · [`LazyAGI/LazyMind`](https://github.com/LazyAGI/LazyMind) (**`★ 1,036`**, `95 forks`, `Apache-2.0`, Go: local-first **AI Skill Runtime** for knowledge-intensive work turning reusable knowledge, executable Skills, observable workflows, and editable versioned artifacts into recoverable tasks—usable in **Desktop Mode** [macOS arm64 / Windows x64 for Solution Architects, PMs, FDEs, operators] or as a native plugin for `Codex`, `Cursor`, `WorkBuddy`, and **DeepSeek Harness [`integrations/dsh-workflow`]**) · [`sno-ai/sno-station`](https://github.com/sno-ai/sno-station) (**`★ 1,031`**, `373 forks`, `Apache-2.0`, TypeScript: multi-vendor agent squad uniting `Claude Code`, `Codex`, `Cursor`, `Gemini`, `Hermes Agent`, and `OpenClaw` on one shared memory—**when `Claude Code` hits its usage limit, `Codex` automatically picks up the task from the exact same memory**, while `sno reach pair` runs one builder + one challenger/reviewer and scheduled tasks wake in the background) · [`ling-stack-org/ling-stack`](https://github.com/ling-stack-org/ling-stack) (**`★ 985`**, `113 forks`, `MIT`, TypeScript: local-first Bring-Your-Own-Model [BYOM] AI teammate workspace keeping **Requirements Reviewer + Acceptance Reviewer + Ling Agent decision summaries**, tool approvals, and execution results together in one channel)
> **Core Enterprise Scenarios**: Enterprise engineering, solution architecture, and Forward Deployed Engineering (FDE) teams face four recurring bottlenecks: **(1) when `Claude Code` hits its 5-hour usage cap mid-feature, developers stall or manually copy-paste half-finished context into `Codex`; (2) agent memory, credentials, and custom code automations are trapped inside one client instead of portable across every MCP host; (3) Solution Architects and PMs doing knowledge-intensive research or proposal writing get brittle one-shot chat answers instead of observable workflows and editable versioned documents; and (4) coding tasks start without structured requirements and acceptance criteria reviews in the same workspace**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To give every agent in your team portable memory, credentials, code packages, and automations over a 2-tool (`search` + `execute`) MCP cloud** ➔ Select **[`kody-hq/kody`](https://github.com/kody-hq/kody) (`★ 1,062`, `105 forks`, TypeScript)**.
   - **Plain-English Mechanism**: Runs on Cloudflare Workers, D1, KV, and Durable Objects (`npx create-epicflare`) so any connected MCP host can discover and execute governed team packages without reconfiguring credentials.
2. **To equip Solution Architects, PMs, and FDEs with a local-first AI Skill Runtime (`Desktop Mode` or `Codex`/`DeepSeek Harness` plugin) that turns knowledge bases and workflows into editable, versioned reports** ➔ Select **[`LazyAGI/LazyMind`](https://github.com/LazyAGI/LazyMind) (`★ 1,036`, `95 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Executes observable multi-step knowledge pipelines (`search -> retrieve -> compare -> draft -> review`) with intermediate checkpoints and carries accepted feedback into future runs.
3. **To unite `Claude Code`, `Codex`, `Cursor`, `Gemini`, `Hermes Agent`, and `OpenClaw` on one shared memory so another agent seamlessly takes over when a usage limit hits (`sno reach pair`)** ➔ Select **[`sno-ai/sno-station`](https://github.com/sno-ai/sno-station) (`★ 1,031`, `373 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Runs locally with zero extra API keys—one agent builds, another challenges/reviews, scheduled tasks wake with the tab closed, and today's human correction becomes tomorrow's shared squad rule.
4. **To run structured project channels where a Requirements Reviewer, Acceptance Reviewer, and Ling Agent align specifications and tool approvals before coding begins** ➔ Select **[`ling-stack-org/ling-stack`](https://github.com/ling-stack-org/ling-stack) (`★ 985`, `113 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Local-first BYOM workspace that keeps multi-reviewer discussions, tool approvals, and verification plans in one auditable project channel.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Enterprise Copilot + Hosted Workflow Cloud + Managed Secret Store, Path B), and Quota-Blocked Idle Waits + Siloed Credentials + One-Shot Unreviewed Docs (Path A)?

- **Four-Layer Open-Source Dual-Review Teammate Workspace, Knowledge Skill Runtime, Quota-Failover Agent Squad & Portable MCP Cloud Stack (Path C)**:
  1. **Pre-Implementation Requirements & Acceptance Review Layer ➔ `ling-stack-org/ling-stack`**: Aligns deliverables and verification checks via Requirements Reviewer + Acceptance Reviewer channels.
  2. **Knowledge-Intensive Skill & Workflow Runtime Layer ➔ `LazyAGI/LazyMind`**: Produces cited, editable, versioned architecture and research artifacts in Desktop Mode or via `integrations/dsh-workflow`.
  3. **Multi-Vendor Shared Memory & Quota-Failover Squad Layer ➔ `sno-ai/sno-station`**: Pairs `Claude Code`, `Codex`, `Cursor`, `Gemini`, `Hermes`, and `OpenClaw` (`sno reach pair`) and automatically fails over across usage limits.
  4. **Portable Memory, Credentials & Automation Package Layer ➔ `kody-hq/kody`**: Exposes team credentials and code automations across all agents via `search` + `execute` MCP tools.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Enterprise Copilot + Hosted Workflow Cloud + Managed Secret Store** when all users are standardized on a single cloud vendor's hosted assistant without multi-CLI quota handoffs (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **automatic `Claude Code -> Codex` shared-memory quota failover (`Sno Station`), observable knowledge workflows for SAs/FDEs (`LazyMind`), portable `search + execute` MCP packages (`Kody`), and dual-reviewer project channels (`Ling Stack`)**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate into an enterprise solution delivery and engineering workflow?

1. **Stage 1 — Knowledge Synthesis & Dual-Reviewer Alignment (`LazyAGI/LazyMind` + `ling-stack-org/ling-stack`)**:
   - Solution Architects generate traceable technical specs in `LazyMind` and review them inside a `Ling Stack` channel with the Requirements Reviewer and Acceptance Reviewer.
2. **Stage 2 — Builder/Challenger Pairing & Quota-Resilient Execution (`sno-ai/sno-station`)**:
   - Run `sno reach pair "Implement verified spec"` so one CLI builds and another reviews; if `Claude Code` hits its rate limit, `Codex` resumes immediately from the shared memory.
3. **Stage 3 — Portable Package & Credential Execution (`kody-hq/kody`)**:
   - Whichever agent is active calls `Kody`'s `search` and `execute` MCP tools to run shared deployment and verification automations using centrally stored credentials.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Explicitly Scope Upload Consent During `sno skills onboard` in `sno-ai/sno-station`**: By default, `sno` installs locally and uploads no conversations or skills; during the two-question `sno skills onboard` prompt, explicitly select only approved team skills for synchronization.
  2. **Inject Model Keys via GitHub Actions Secrets for Hosted `LazyAGI/LazyMind` CI Runs**: Follow `scripts/agent_e2e_hosted.md` to keep provider keys inside repository secrets rather than workflow YAML files.
  3. **Enforce the `Choose -> Test -> Publish` Lifecycle in `kody-hq/kody`**: Validate every automation package in local dev (`port 3742`) before publishing to your team's Worker/Durable Object fleet.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 40 (R1104) Kody + LazyMind + Sno Station + Ling Stack Architecture](../../../assets/github-ai-radar-2026-12-07-r40-r1104-kody-lazymind-snostation-lingstack.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Portable MCP Cloud, Knowledge Skill Runtime, Quota-Failover Squad & Local Teammate Workspace Selection"] --> B{"What is your primary team collaboration & continuity bottleneck?"}
    B -- "Single-vendor cloud assistant without multi-CLI quota failover or local BYOM" --> C["Select Cloud Managed PaaS<br/>(Cloud Enterprise Copilot + Hosted Workflow Cloud + Managed Secrets)"]
    B -- "Portable agent memory, credentials, code & automations via search+execute MCP" --> D["Select kody-hq/kody<br/>(TypeScript · ★1,062 · Cloudflare Workers, D1, KV & Durable Objects)"]
    B -- "Knowledge-intensive AI Skill Runtime for SAs/PMs/FDEs + Codex/DSH plugin" --> E["Select LazyAGI/LazyMind<br/>(Apache-2.0 · ★1,036 · Go Local-First Desktop & Editable Artifacts)"]
    B -- "Auto-resume on Codex when Claude Code hits usage limit + sno reach pair review" --> F["Select sno-ai/sno-station<br/>(Apache-2.0 · ★1,031 · 373 forks · CC/Codex/Cursor/Gemini/Hermes/OpenClaw)"]
    B -- "Unify Requirements Reviewer, Acceptance Reviewer & tool approvals in one local channel" --> G["Select ling-stack-org/ling-stack<br/>(MIT · ★985 · Local-First BYOM Workspace & Cross-Device Fabric)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Review["1. Ling Stack Dual-Reviewer Channel"]
        LING["ling-stack-org/ling-stack (MIT · ★985)<br/>Requirements + Acceptance Reviewers · Tool Approvals"]
    end

    subgraph Knowledge["2. LazyMind Knowledge Skill Runtime"]
        LING --> LAZY["LazyAGI/LazyMind (Apache-2.0 · ★1.0k)<br/>Knowledge + Skills + Observable Workflows · DSH/Codex Plugin"]
    end

    subgraph Squad["3. Sno Station Quota-Failover Squad"]
        LAZY --> SNO["sno-ai/sno-station (Apache-2.0 · ★1.0k)<br/>CC Limit ➔ Codex Resumes Memory · sno reach pair Review"]
    end

    subgraph CloudMCP["4. Kody Portable Agent Cloud MCP"]
        SNO --> KODY["kody-hq/kody (★1.0k)<br/>search + execute MCP · Portable Memory, Creds &amp; Automations"]
    end
```

### 3.3 End-to-End Dual Review, `LazyMind` Spec Generation, `Sno Station` Quota Failover & `Kody` Execution Sequence

```mermaid
sequenceDiagram
    participant SA as Solution Architect / Lead
    participant Ling as ling-stack (Requirements & Acceptance Review)
    participant Lazy as LazyAGI/LazyMind (Skill & Workflow Runtime)
    participant Sno as sno-ai/sno-station (CC + Codex Shared Squad)
    participant Kody as kody-hq/kody (Portable MCP Cloud)

    SA->>Ling: 1. Open project brief; Requirements & Acceptance Reviewers define fields & verification checks
    Ling->>Lazy: 2. Execute LazyMind knowledge workflow to produce versioned spec & sync to DSH/Codex
    Lazy->>Sno: 3. Run sno reach pair; when Claude Code hits quota limit, Codex resumes from shared memory
    Sno->>Kody: 4. Active agent invokes Kody MCP (search + execute) to run shared deployment automation
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `kody-hq/kody` (`★ 1,062`) | `LazyAGI/LazyMind` (`★ 1,036`) | `sno-ai/sno-station` (`★ 1,031`) | `ling-stack-org/ling-stack` (`★ 985`) | Cloud Managed PaaS (`Cloud Copilot + Workflow Cloud`) | Quota Waits + Siloed Creds + One-Shot Docs (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Portable MCP cloud for agent memory, credentials, code & automations | Local-first Go AI Skill Runtime for knowledge-intensive work & DSH plugin | Shared-memory multi-vendor agent squad with automatic quota failover | Local-first BYOM workspace with Requirements & Acceptance reviewers | Single-vendor cloud copilot & managed secret/workflow suite | Idle waits during CLI rate limits, duplicated credentials & uneditable chat dumps |
| **Key Quantified Metric** | **`★ 1,062`; `2`-tool (`search`+`execute`) MCP over Durable Objects** | **`★ 1,036`; Desktop Mode + native `Codex/Cursor/DSH` plugin** | **`★ 1,031` (`373 forks`); `6` coding agents sharing 1 failover memory** | **`★ 985`; `3`-role review channel + cross-device approval fabric** | 99.9% SLA, cloud-hosted console | 30+ min context rebuilding on every 5-hour quota reset |
| **Best-Fit Scenario** | Sharing governed credentials & code automations across every agent | Solution Architects, PMs & FDEs producing traceable reports & proposals | Teams running Claude Code + Codex + Cursor who want zero quota downtime | Pre-coding requirements/acceptance review & local BYOM tool governance | Single-vendor cloud-only teams | Teams stalling on usage caps and manually re-entering context/credentials |
| **License** | Open-Source / Source-Available | `Apache-2.0` | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` worker/service node + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` SaaS/overages + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`kody-hq/kody` `★ 1,062`, `LazyAGI/LazyMind` `★ 1,036`, `sno-ai/sno-station` `★ 1,031`, and `ling-stack-org/ling-stack` `★ 985`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `kody-hq/kody`'s `search` + `execute` MCP cloud on Cloudflare Workers/D1/KV/Durable Objects, `LazyAGI/LazyMind`'s Go Desktop Mode and `Codex`/`DeepSeek Harness` plugin (`integrations/dsh-workflow`), `sno-ai/sno-station`'s shared-memory quota failover across `Claude Code`, `Codex`, `Cursor`, `Gemini`, `Hermes Agent`, and `OpenClaw` (`sno reach pair`), and `ling-stack-org/ling-stack`'s Requirements + Acceptance reviewer channels are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise portable MCP, knowledge skill runtime, and multi-agent squad team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Seat Overages, Automation SaaS & Knowledge Tooling Spend | Monthly Quota Waits, Credential Duplication & Report Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Quota-Blocked Waits + Siloed Credentials + One-Shot Unreviewed Docs** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Enterprise Copilot + Workflow Cloud + Secrets`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`kody` + `LazyMind` + `sno-station` + `ling-stack`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`kody-hq/kody` `search` + `execute` Portable Package Governance]** Package reusable team automations and credentials in `Kody` with `Choose -> Test -> Publish` lifecycle checks.
- [ ] **[`LazyAGI/LazyMind` Observable Knowledge Workflows & DSH Plugin Integration]** Deploy `LazyMind` in Desktop Mode for SAs/PMs/FDEs and connect `integrations/dsh-workflow` to `Codex` and `DeepSeek Harness`.
- [ ] **[`sno-ai/sno-station` Shared-Memory Quota Failover & `sno reach pair` Peer Challenge]** Connect `Claude Code`, `Codex`, and `Cursor` to `Sno Station` for automatic quota-limit handoffs and builder/challenger pairing.
- [ ] **[`ling-stack-org/ling-stack` Pre-Implementation Requirements & Acceptance Review]** Run new project briefs through `Ling Stack`'s Requirements Reviewer and Acceptance Reviewer before launching coding runs.
