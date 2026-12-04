# 22 B2B GTM & CRM Skills (`Firmable/firmable-mcp-gtm-skills`), Self-Hosted Cloudflare Agent Mailbox (`cloudmail-hq/cloudmail`), 7-Chief Approval-Gated AI Ops Hub (`matheusmongarde/central`) & Team AI Spend-to-OKR Ledger (`yaojingang/boss-ai`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-04 Night Round 6 / Cumulative Round 994)
> **Covered Repositories**: [`Firmable/firmable-mcp-gtm-skills`](https://github.com/Firmable/firmable-mcp-gtm-skills) (`created: 2026-11-24`, `10d`, **`★ 161`**, **`16 ★/d`**, `2 forks`, `MIT`, JavaScript: official Firmable marketplace bundle of **22 B2B Go-To-Market (GTM) skills** for Claude Code, Claude.ai, Cowork, and MCP clients—orchestrating account briefs, lookalike prospect discovery, CRM readiness checks, and market sizing on top of the Firmable MCP and 4 CRM-connected workflows) · [`cloudmail-hq/cloudmail`](https://github.com/cloudmail-hq/cloudmail) (`created: 2026-11-25`, `9d`, **`★ 108`**, **`12 ★/d`**, `15 forks`, TypeScript: self-hosted business webmail and agent mailbox platform deployed directly into your own **Cloudflare account** via Cloudflare Email Routing, per-mailbox private D1 databases, R2 attachment buckets, and Workers AI—eliminating per-seat Google Workspace / Outlook fees for humans and AI agents) · [`matheusmongarde/central`](https://github.com/matheusmongarde/central) (`created: 2026-11-25`, `9d`, **`★ 140`**, **`16 ★/d`**, `49 forks`, `MIT`, TypeScript: self-hosted **7-Chief / 38-Skill multi-agent enterprise operations center** covering local presence auditing (`Inspetor Rastro`), social media calendars (`Editora Pauta`), sales, strategy, and operations—where every agent deliverable routes into a centralized human **Decisions (`Decisões`)** approval inbox before execution) · [`yaojingang/boss-ai`](https://github.com/yaojingang/boss-ai) (`created: 2026-12-01`, `3d`, **`★ 52`**, **`17 ★/d`**, `4 forks`, `Apache-2.0`, TypeScript: **BOSS AI (`v0.1.0`)** team AI work ledger and quarterly OKR management system that collects local **Codex and Claude Code** logs by `Session × Model × Hour`, links token spend to GitHub/Gitee commit and PR evidence, assigns human owners to every registered Skill and Agent, and tracks KR progress on Gantt charts)
> **Core Enterprise Scenario**: Solving four enterprise adoption bottlenecks when expanding AI agents across GTM, operations, and engineering management—**lack of structured B2B account-research and CRM-hygiene MCP skills, prohibitive per-seat Workspace email licensing for dozens of AI agents, unapproved external marketing/sales actions by autonomous bots, and inability to attribute monthly Codex/Claude token spend to concrete PR deliverables and quarterly OKRs**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need 22 standardized B2B Go-To-Market workflows that teach Claude Code, Cowork, and MCP clients how to generate account briefs, lookalike lists, market sizing, and CRM readiness audits** ➔ Choose **[`Firmable/firmable-mcp-gtm-skills`](https://github.com/Firmable/firmable-mcp-gtm-skills) (`★ 161`, `16 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Packages 22 repeatable RevOps workflows on top of the Firmable MCP (with 4 skills integrating directly with your CRM) so sales engineers and GTM agents follow deterministic tool-call sequences and output formats rather than hallucinating prospect data.
2. **Need dedicated custom-domain mailboxes for both employees and dozens of AI agents inside your own Cloudflare account (D1 + R2 + Workers AI) with zero recurring per-seat fees** ➔ Choose **[`cloudmail-hq/cloudmail`](https://github.com/cloudmail-hq/cloudmail) (`★ 108`, `12 ★/d`, TypeScript)**.
   - **Plain-English Mechanism**: Routes inbound domain mail via Cloudflare Email Routing into isolated per-mailbox D1 databases and R2 buckets in your own Cloudflare account, providing built-in Workers AI triage, drafted replies, "Ask your inbox", and agent API access without paying monthly Google Workspace or M365 seat taxes.
3. **Need a self-hosted 7-Chief, 38-Skill AI operations team (social, sales, local presence, strategy) where every agent action is held in a centralized human `Decisões` approval queue** ➔ Choose **[`matheusmongarde/central`](https://github.com/matheusmongarde/central) (`★ 140`, `16 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Organizes 38 operational skills under 7 domain chiefs that prepare campaigns, scripts, and competitive audits in the background—while enforcing a strict rule that nothing leaves the company until a human approves, adjusts, or skips the item in `Decisões`.
4. **Need an Apache-2.0 team AI work ledger that aggregates local Codex and Claude Code token usage (`Session × Model × Hour`) and links spend directly to GitHub/Gitee PR evidence and quarterly OKR Gantt charts** ➔ Choose **[`yaojingang/boss-ai`](https://github.com/yaojingang/boss-ai) (`★ 52`, `17 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Bridges engineering AI telemetry and business reporting by collecting local CLI logs and Skill/API reports, assigning a human owner to every Agent/Skill, and mapping token costs to verified deliverables, daily standup logs, and quarterly OKRs.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-repo stack compare against Managed Cloud PaaS (Microsoft Copilot for Sales + Exchange Online + Viva Goals) and Commercial SaaS?

- **Four-Layer Open-Source B2B GTM, Agentic Email, Approval-Gated Ops & AI OKR Attribution Stack (Path C)**:
  1. **B2B Account & CRM Intelligence Plane ➔ `Firmable/firmable-mcp-gtm-skills`**: Orchestrates 22 GTM and CRM-hygiene skills over MCP.
  2. **Approval-Gated Multi-Department Ops Plane ➔ `matheusmongarde/central`**: Runs 7 domain chiefs and 38 skills behind the human `Decisões` approval inbox.
  3. **Self-Hosted Cloudflare Agent Email Plane ➔ `cloudmail-hq/cloudmail`**: Provisions zero-seat-fee human and agent mailboxes on Cloudflare Email Routing, D1, R2, and Workers AI.
  4. **AI Spend-to-OKR Attribution Plane ➔ `yaojingang/boss-ai`**: Connects `Session × Model × Hour` Codex/Claude logs and Skill outputs to Git PRs and quarterly OKRs.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **Microsoft Copilot for Sales + Exchange Online + Microsoft Purview** when your enterprise mandates global legal-hold eDiscovery archiving across corporate email and native Dynamics 365 / Salesforce cloud sync.
  - Choose **Self-Hosted Stack (Path C)** when you need **dozens of zero-seat-fee agent mailboxes on your own Cloudflare account**, **human-gated multi-agent GTM operations**, and **granular Codex/Claude token-to-OKR attribution**—saving **96.88%** in monthly TCO.

### Q2: How do we integrate these four projects into an enterprise GTM and engineering governance workflow?

1. **GTM Prospecting & Approval-Gated Campaign Preparation (`firmable-mcp-gtm-skills` + `central`)**:
   - GTM agents execute `Firmable/firmable-mcp-gtm-skills` to build account briefs and lookalike lists; `matheusmongarde/central`'s 7 chiefs draft outreach and social assets into the `Decisões` queue for human sign-off.
2. **Agentic Email Execution & OKR Attribution (`cloudmail` + `boss-ai`)**:
   - Approved outreach and inbound customer triage run through dedicated agent mailboxes on `cloudmail-hq/cloudmail` (inside the enterprise's Cloudflare account), while `yaojingang/boss-ai` ingests both engineering CLI logs (`Codex` / `Claude Code`) and operational Skill runs into the quarterly OKR and ROI dashboard.

### Q3: What are the key licensing and operational guardrails?

- **Architect Redlines**:
  1. **Account for `cloudmail-hq/cloudmail`'s BYOC One-Time License Check-In**: While `cloudmail` keeps 100% of mail, D1 databases, and R2 attachments inside your own Cloudflare account, note that its repository has `NOASSERTION` licensing and requires a one-time license purchase ($9/$29) after the 7-day trial.
  2. **Validate `yaojingang/boss-ai` (`v0.1.0`) Collectors in a Staging Instance First**: As recommended upstream, verify collector permissions, project-name redaction, and API key allowlists on a dedicated staging instance before rolling out across production teams.
  3. **Never Bypass the Human `Decisões` Gate in `matheusmongarde/central`**: Keep human approval mandatory for all external customer communications and social publishing.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 6 (R994) firmable-mcp-gtm-skills + cloudmail + central + boss-ai Architecture](../../../assets/github-ai-radar-2026-12-04-r6-r994-firmable-cloudmail-central-bossai.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise B2B GTM Skills, Agent Mailboxes, Approval Ops Hub & AI OKR Ledger Selection"] --> B{"Primary Bottleneck in Scaling Business & Engineering Agents?"}
    B -- "Mandated Exchange Online legal-hold eDiscovery & native Dynamics 365" --> C["Managed Cloud PaaS<br/>(Copilot for Sales + Exchange Online + Viva Goals)"]
    B -- "Need structured B2B account briefs, lookalikes & CRM readiness over MCP" --> D["Firmable/firmable-mcp-gtm-skills<br/>(MIT · ★161 · 22 GTM Skills + 4 CRM-Connected Workflows)"]
    B -- "Per-seat Workspace fees are too expensive for dozens of AI agent mailboxes" --> E["cloudmail-hq/cloudmail<br/>(Cloudflare BYOC · ★108 · Email Routing + D1 + R2 + Workers AI)"]
    B -- "Need multi-agent marketing/ops prep with strict human approval gating" --> F["matheusmongarde/central<br/>(MIT · ★140 · 7 Domain Chiefs + 38 Skills + Decisões Approval Inbox)"]
    B -- "Cannot link monthly Codex/Claude token bills to PRs & quarterly OKRs" --> G["yaojingang/boss-ai<br/>(Apache-2.0 · ★52 · Session×Model×Hour Ledger + PR Proof + OKR Gantt)"]
```

### 3.2 End-to-End Enterprise Production Reference Architecture

```mermaid
flowchart LR
    subgraph GTM["1. B2B GTM & CRM Skill Plane"]
        FIRM["Firmable/firmable-mcp-gtm-skills (MIT)<br/>22 GTM Skills · Account Briefs / Lookalikes / CRM Checks"]
    end

    subgraph Ops["2. Approval-Gated AI Department Plane"]
        FIRM --> CENT["matheusmongarde/central (MIT)<br/>7 Domain Chiefs + 38 Skills · Human Decisões Gate"]
    end

    subgraph Mail["3. Self-Hosted Cloudflare Agent Email Plane"]
        CENT --> CMAIL["cloudmail-hq/cloudmail (Cloudflare D1/R2)<br/>Email Routing · Workers AI Triage & Drafts · Zero Seat Tax"]
    end

    subgraph Ledger["4. AI Spend-to-OKR Attribution Plane"]
        CMAIL --> BOSS["yaojingang/boss-ai (Apache-2.0 · v0.1.0)<br/>Codex/Claude Log Collector · PR Evidence · OKR Gantt"]
    end
```

### 3.3 End-to-End Account Brief, Chief Preparation, Human Approval, Agent Email & OKR Attribution Sequence

```mermaid
sequenceDiagram
    participant Lead as Business Owner / CTO
    participant GTM as firmable-mcp-gtm-skills (22 Skills)
    participant Cent as matheusmongarde/central (7 Chiefs)
    participant Mail as cloudmail-hq/cloudmail (CF Workers/D1/R2)
    participant Boss as yaojingang/boss-ai (AI & OKR Ledger)

    Lead->>GTM: 1. Run Firmable MCP skills to build target account briefs & CRM readiness report
    GTM->>Cent: 2. 7 AI chiefs prepare campaign assets & route to Decisões approval inbox
    Lead->>Cent: 3. Review and approve outreach actions in Decisões
    Cent->>Mail: 4. Dispatch & triage replies via Cloudflare-hosted agent mailboxes
    Mail->>Boss: 5. Aggregate Skill outputs + Codex/Claude token logs into quarterly OKR dashboard
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `Firmable/firmable-mcp-gtm-skills` (`★ 161`) | `cloudmail-hq/cloudmail` (`★ 108`) | `matheusmongarde/central` (`★ 140`) | `yaojingang/boss-ai` (`★ 52`) | Managed Cloud PaaS (Copilot for Sales + M365 + Viva) | Commercial GTM, Email & BI SaaS Stack (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | 22 B2B GTM & CRM readiness skills for Claude/MCP | Self-hosted Cloudflare webmail & agent mailbox platform | 7-Chief, 38-Skill AI ops hub with `Decisões` approval gate | Team AI token ledger, PR evidence & quarterly OKR system | Cloud sales copilot, enterprise mail & OKR suite | Per-seat sales intelligence, Workspace mail & BI SaaS |
| **Key Differentiator** | **22 structured B2B prospecting & CRM-hygiene workflows** | **100% in your Cloudflare D1/R2 with zero per-seat fees** | **7 specialized chiefs; nothing ships without human approval** | **`Session × Model × Hour` CLI logs linked to PRs & OKRs** | Turnkey Purview compliance & M365 integration | Expensive per-seat meters for every human and agent |
| **License** | `MIT` | BYOC source-available (one-time license) | `MIT` | `Apache-2.0` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$300.00/mo` combined** (`$60.00` CF/server infra + `2.4h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | `~$2,680.00/mo` (M365 + Sales Copilot seats) | **`$9,600.00/mo`** (`$5,300.00` SaaS seats + `43.0h` manual reporting) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person GTM, Operations & Engineering Management Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial B2B Sales Intelligence Seats + Per-Seat Workspace Email Accounts for Humans & Agents + Commercial Marketing Tools + Manual CRM Enrichment, Email Triage & Weekly AI Spend/OKR Spreadsheet Compilation Labor)**: **`$5,300.00`** monthly SaaS subscriptions + **`43.0h × $100.00/h = $4,300.00`** manual enrichment and reporting labor = **`$9,600.00/mo`**.
>   - **Path C (Self-Hosted `Firmable/firmable-mcp-gtm-skills` + `cloudmail-hq/cloudmail` + `matheusmongarde/central` + `yaojingang/boss-ai` Stack)**: **`$60.00`** Cloudflare Workers/D1/R2 and internal server compute + **`2.4h × $100.00/h = $240.00`** maintenance = **`$300.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,300.00/mo`** (**`96.88%`** TCO reduction).

| Evaluation Path | GTM, Email & Reporting SaaS / Infra Cost | CRM Enrichment, Email Triage & OKR Reporting Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Per-Seat Sales/Email SaaS + Manual AI Spend & OKR Spreadsheets** | `$5,300.00` | `43.0h` (`$4,300.00`) | **`$9,600.00`** | Baseline | Every agent mailbox costs a seat license; token spend unlinked to OKRs |
| **Path B: Ad-Hoc Prompt Templates + Self-Hosted Postfix + Manual Weekly Reports** | `$1,380.00` | `18.8h` (`$1,880.00`) | **`$3,260.00`** | `-$6,340.00` (`-66.04%`) | High mail-server maintenance; no automated Codex/Claude log attribution |
| **Path C: `firmable-gtm` + `cloudmail` + `central` + `boss-ai` Stack** | **`$60.00`** | **`2.4h` (`$240.00`)** | **`$300.00`** | **`-$9,300.00` (`-96.88%`)** | **22 GTM skills + 0-seat-fee CF mail + 7-chief gate + OKR ledger** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Connect Firmable MCP & Scope CRM Permissions for `firmable-mcp-gtm-skills`**: Start with read-only account briefs and CRM readiness checks before enabling automated CRM field writes.
- [ ] **Deploy `cloudmail-hq/cloudmail` in a Dedicated Enterprise Cloudflare Account**: Isolate agent mailboxes in per-mailbox D1 databases and R2 buckets with Workers AI summarization.
- [ ] **Enforce Mandatory Human Sign-Off in `matheusmongarde/central`'s `Decisões` Queue**: Assign domain owners to review and approve all external outputs from the 7 AI chiefs.
- [ ] **Pilot `yaojingang/boss-ai` (`v0.1.0`) in Staging & Assign Human Owners to Every Agent**: Verify `Session × Model × Hour` log collection privacy rules and bind every registered Skill and Agent to an accountable human owner.
