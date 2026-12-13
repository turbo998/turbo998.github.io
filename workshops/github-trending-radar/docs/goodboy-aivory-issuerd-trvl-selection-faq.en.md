# Context-Carrying Lead Agent ADE (`akhayam99/goodboy`), Self-Hosted Team AI & Python Sandbox Workspace (`hjxwz123/Aivory`), OpenID-Certified Rust DPoP/CIBA IAM (`issuerd/issuerd`) & `98.9%`-Smaller Schema Keyless Travel MCP (`MikkoParkkola/trvl`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 32 / Cumulative Round `R1052`)
> **Covered Repositories**: [`akhayam99/goodboy`](https://github.com/akhayam99/goodboy) (**`★ 122`**, `8 forks`, TypeScript, `goodboy-ai.dev`, macOS & Linux: local-first agentic development environment turning **Linear, GitHub, and GitLab issues, PRs, Sentry errors, and Slack threads** into parallel git worktree sessions where a **Lead agent** sizes tasks, selects optimal provider/model pairs per helper, carries context across agents so nobody asks you the same thing twice, and **pushes nothing until you say so**) · [`hjxwz123/Aivory`](https://github.com/hjxwz123/Aivory) (**`★ 117`**, `16 forks`, Go, `aivorygo.com`: self-hosted AI workspace for individuals and teams uniting **multi-model conversations, Deep Research, a persistent Python sandbox, cited Knowledge libraries [RAG], deliverable generation [code, images, reports, spreadsheets, presentations], and centralized cost/quota administration**) · [`issuerd/issuerd`](https://github.com/issuerd/issuerd) (**`★ 112`**, `11 forks`, `Apache-2.0`, Rust `MSRV 1.95`, `unsafe forbidden`, `issuerd.org`: fast, **Keycloak-compatible IAM** shipped as a horizontally scalable single Rust binary, **OpenID Certified across 11 OP profiles** [`10` on `v0.1.17` + `RP-Initiated Logout` on `v0.1.19`] with native **DPoP [Demonstrating Proof-of-Possession]** and **CIBA [Client-Initiated Backchannel Authentication]**) · [`MikkoParkkola/trvl`](https://github.com/MikkoParkkola/trvl) (**`★ 99`**, `10 forks`, `PolyForm NC 1.0`, Go: single-Go-binary Travel MCP server [`MCP 2026-07-28`] and CLI querying **41 keyless travel providers** [flights, hotels, trains, cars, ferries, price alerts] via **1 smart MCP tool + 66 aliases**—shrinking `tools/list` payload size by **`98.9%`** [`anonymized_reported`, `independently_reproduced=false`])
> **Core Enterprise Scenarios**: Software engineering, enterprise IAM security, and knowledge-work teams face four operational bottlenecks: **(1) multi-agent coding workflows where downstream helper agents lose prior context and repeatedly interrupt developers with the same questions; (2) per-seat commercial AI chat subscriptions that lack private team workspaces, persistent Python sandboxes, and built-in spreadsheet/presentation export; (3) memory-heavy JVM Keycloak clusters or expensive Okta seats when deploying OpenID-certified OIDC with DPoP sender-constrained tokens and CIBA out-of-band human approvals for AI agents; and (4) MCP servers exposing 60+ individual tool schemas that consume tens of thousands of prompt tokens on every turn**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To turn Linear/GitHub/GitLab issues, Sentry errors, and Slack threads into reviewed branches across parallel git worktrees—where a Lead agent sizes the work, routes each helper to the right model, and carries context forward so you never explain anything twice** ➔ Select **[`akhayam99/goodboy`](https://github.com/akhayam99/goodboy) (`★ 122`, `8 forks`)**.
   - **Plain-English Mechanism**: Runs locally on macOS and Linux with zero vendor servers; small tasks go straight to a single helper without ceremony, while larger tasks are split by the Lead agent across worktrees under explicit permission rows and never pushed without your approval.
2. **To self-host an all-in-one Go AI workspace uniting multi-model chat, Deep Research, cited RAG libraries, a persistent Python sandbox, report/spreadsheet/presentation generation, and team quota/cost administration** ➔ Select **[`hjxwz123/Aivory`](https://github.com/hjxwz123/Aivory) (`★ 117`, `16 forks`)**.
   - **Plain-English Mechanism**: Separates private personal workspaces from shared team workspaces while giving administrators centralized control over AI providers, usage limits, activity logs, and backups.
3. **To replace heavy JVM Keycloak deployments with a single, horizontally scalable, `unsafe forbidden` Rust binary that is OpenID Certified across 11 OP profiles and natively supports DPoP and CIBA** ➔ Select **[`issuerd/issuerd`](https://github.com/issuerd/issuerd) (`★ 112`, `11 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Delivers Keycloak-compatible OIDC/OAuth2 in safe Rust (`MSRV 1.95`) with **DPoP** (cryptographically binding tokens to the calling agent so stolen tokens cannot be replayed) and **CIBA** (out-of-band backchannel human authentication for sensitive agent actions).
4. **To equip AI assistants with real-time search across 41 keyless travel providers (flights, hotels, trains, cars, ferries) using a single Go binary whose `1 smart tool + 66 aliases` architecture shrinks `tools/list` by `98.9%`** ➔ Select **[`MikkoParkkola/trvl`](https://github.com/MikkoParkkola/trvl) (`★ 99`, `10 forks`)**.
   - **Plain-English Mechanism**: Implements the `MCP 2026-07-28` specification in a `govulncheck`-verified Go binary that collapses 66 travel sub-commands into one smart MCP tool definition, saving `98.9%` of tool-schema context tokens.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component `Goodboy` Lead ADE, `Aivory` team workspace, `Issuerd` OpenID Rust IAM & `trvl` compact-schema MCP stack (Path C), Cloud Managed Identity & Team AI PaaS (Microsoft Entra ID P2 + ChatGPT Team + GitHub Copilot Workspace, Path B), and commercial IAM + JVM Keycloak + SaaS seats (Path A)?

- **Four-Layer Open-Source DPoP/CIBA Zero-Trust IAM, Self-Hosted Team AI Workspace, Lead-Routed ADE & Compact-Schema MCP Stack (Path C)**:
  1. **OpenID-Certified Rust DPoP & CIBA Identity Layer ➔ `issuerd/issuerd`**: Issues sender-constrained DPoP tokens and orchestrates CIBA backchannel human approvals from a single `Apache-2.0` Rust binary.
  2. **Self-Hosted Team AI, Deep Research & Python Sandbox Layer ➔ `hjxwz123/Aivory`**: Provides personal/team workspaces, cited RAG libraries, persistent Python execution, and deliverable exports (`xlsx`/`pptx`/reports) with admin cost controls.
  3. **Context-Carrying Lead Agent & Multi-Worktree ADE Layer ➔ `akhayam99/goodboy`**: Pulls tickets from Linear, GitHub, GitLab, Sentry, and Slack into parallel worktrees managed by a Lead agent.
  4. **Compact-Schema (`1 Tool + 66 Aliases`, `-98.9%` `tools/list`) Keyless MCP Layer ➔ `MikkoParkkola/trvl`**: Queries 41 keyless travel providers over MCP without polluting the LLM context window.
- **When to choose Cloud Managed Identity & Team AI PaaS (Path B)?**
  - Choose **Microsoft Entra ID P2 + ChatGPT Team + GitHub Copilot Workspace** when your organization mandates 100% cloud-hosted SaaS identity and chat without self-hosted OIDC or local multi-worktree orchestration (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your enterprise needs **OpenID-certified Rust IAM with DPoP/CIBA (`issuerd`), a self-hosted Go team AI workspace with persistent Python sandboxes (`Aivory`), context-carrying multi-worktree engineering (`goodboy`), and `98.9%`-smaller MCP tool schemas (`trvl`)**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four projects integrate into an enterprise architecture?

1. **Stage 1 — Zero-Trust Agent & User Identity (`Issuerd`)**:
   - Deploy `issuerd/issuerd` as your Keycloak-compatible OIDC provider, enforcing DPoP proof-of-possession on agent API tokens and CIBA backchannel push approvals for high-stakes operations.
2. **Stage 2 — Self-Hosted Team Research & Deliverable Workspace (`Aivory` + `trvl`)**:
   - Connect `Aivory` to `Issuerd` for team authentication; knowledge workers run Deep Research, execute code in the persistent Python sandbox, generate reports/spreadsheets/presentations, and invoke compact MCP servers like `trvl` (`-98.9%` `tools/list`).
3. **Stage 3 — Issue-to-Reviewed-Branch Engineering (`Goodboy`)**:
   - Developers launch `Goodboy` on macOS or Linux, select Linear/GitHub/Sentry tasks from the unified inbox, let the Lead agent size and delegate work across parallel git worktrees, and review the resulting branch before pushing.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Use `Issuerd` DPoP & CIBA to Eliminate Bearer-Token Replay in Agent Workflows**: Configure MCP and API clients to bind access tokens with DPoP keys issued by `issuerd/issuerd`, and wire destructive tool calls to CIBA out-of-band user confirmation.
  2. **Respect `PolyForm NC 1.0` Non-Commercial Terms on `MikkoParkkola/trvl`**: `trvl` is licensed under `PolyForm Noncommercial License 1.0.0`; use it directly for personal/non-commercial evaluation or adopt its `1 smart tool + N aliases` schema-compression pattern in your own commercial MCP servers.
  3. **Enforce Resource Quotas on `Aivory`'s Persistent Python Sandbox & Permission Rows in `Goodboy`**: Set per-workspace CPU/RAM limits and spend caps in `Aivory`'s admin console, and configure `Goodboy`'s permission rows so Lead and helper agents only prompt humans on high-impact decisions.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 32 (R1052) Goodboy + Aivory + Issuerd + trvl Architecture](../../../assets/github-ai-radar-2026-12-06-r32-r1052-goodboy-aivory-issuerd-trvl.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Context-Carrying Lead ADE, Self-Hosted Team AI Workspace, OpenID Rust DPoP/CIBA IAM & Compact Travel MCP Selection"] --> B{"What is your primary IAM security, team AI workspace or multi-agent dev bottleneck?"}
    B -- "Cloud-hosted SaaS identity & per-seat cloud chat only" --> C["Select Cloud Managed PaaS<br/>(Microsoft Entra ID P2 + ChatGPT Team)"]
    B -- "Tired of explaining context twice across coding agents; want Lead-routed git worktrees from Linear/GitHub/Sentry" --> D["Select akhayam99/goodboy<br/>(★122 · goodboy-ai.dev · Lead Agent Sizing/Routing + Cross-Agent Context Carry)"]
    B -- "Need a self-hosted Go team AI workspace with persistent Python sandbox, RAG, Deep Research & cost admin" --> E["Select hjxwz123/Aivory<br/>(★117 · aivorygo.com · Personal/Team Workspaces + Reports/Sheets/Decks + Quotas)"]
    B -- "Need a single-binary, unsafe-forbidden Rust IAM (Keycloak-compatible, 11 OpenID profiles) with DPoP & CIBA" --> F["Select issuerd/issuerd<br/>(Apache-2.0 · ★112 · Rust 1.95 · OpenID Certified 11 OP Profiles + DPoP/CIBA)"]
    B -- "Need keyless travel search across 41 providers with 1 smart MCP tool + 66 aliases (-98.9% tools/list)" --> G["Select MikkoParkkola/trvl<br/>(★99 · Single Go Binary · MCP 2026-07-28 + 41 Keyless Providers)"]
```

### 3.2 End-to-End Enterprise DPoP/CIBA Identity, Self-Hosted Team AI Workspace & Lead ADE Architecture

```mermaid
flowchart LR
    subgraph IdentityIAM["1. OpenID-Certified Rust DPoP/CIBA IAM Layer"]
        ISD["issuerd/issuerd (Apache-2.0 · ★112 · Rust 1.95)<br/>OpenID Certified 11 OP Profiles · Keycloak-Compatible · DPoP + CIBA"]
    end

    subgraph TeamWorkspace["2. Self-Hosted Team AI & Compact MCP Layer"]
        ISD --> AIV["hjxwz123/Aivory (★117 · Go)<br/>Multi-Model Chat · Persistent Python Sandbox · Deep Research · Cost Admin"]
        AIV --> TRV["MikkoParkkola/trvl (★99 · Go)<br/>1 Smart Tool + 66 Aliases (-98.9% tools/list) · 41 Keyless Providers"]
    end

    subgraph DevADE["3. Context-Carrying Lead & Worktree ADE Layer"]
        ISD --> GDB["akhayam99/goodboy (★122 · macOS/Linux)<br/>Linear/GitHub/GitLab/Sentry/Slack Inbox · Lead Routing · Reviewed Branches"]
    end
```

### 3.3 `Issuerd` DPoP/CIBA Auth, `Aivory`/`trvl` Low-Token Execution & `Goodboy` Lead Worktree Delivery Sequence

```mermaid
sequenceDiagram
    participant User as Engineer / Team Member
    participant IAM as issuerd/issuerd (OpenID Rust DPoP/CIBA)
    participant Aivory as hjxwz123/Aivory (Go Workspace + Python Sandbox)
    participant Trvl as MikkoParkkola/trvl (1-Tool 66-Alias MCP)
    participant Goodboy as akhayam99/goodboy (Lead + Worktree Helpers)

    User->>IAM: 1. Authenticate via OpenID Certified OIDC & bind session with DPoP proof-of-possession
    User->>Aivory: 2. Run Deep Research & persistent Python sandbox in team workspace; export sheets/presentations
    Aivory->>Trvl: 3. Invoke 1 smart MCP tool (98.9% smaller tools/list) across 41 keyless travel providers
    User->>Goodboy: 4. Start session from Linear/Sentry ticket; Lead agent routes worktree helpers & outputs reviewed branch
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `akhayam99/goodboy` (`★ 122`) | `hjxwz123/Aivory` (`★ 117`) | `issuerd/issuerd` (`★ 112`) | `MikkoParkkola/trvl` (`★ 99`) | Cloud Managed PaaS (`Entra ID P2 + ChatGPT Team`) | Commercial IAM + JVM Keycloak + SaaS Seats (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Local-first Lead-routed multi-worktree ADE carrying context across agents | Self-hosted Go AI workspace with Python sandbox, RAG & cost admin | Single-binary OpenID-certified Rust IAM with DPoP, CIBA & Keycloak compat | Keyless 41-provider travel MCP & CLI with 1 smart tool + 66 aliases | Cloud enterprise IAM & per-seat cloud team AI | Expensive IAM seats + heavy JVM Keycloak + fragmented AI SaaS |
| **Key Quantified Metric** | **5 ticket sources; Lead sizing/model selection; 0vendor servers** | **Unifies chat, Deep Research, Python sandbox, RAG & quota/cost admin** | **`Apache-2.0`; `unsafe forbidden` Rust `1.95`; `11` OpenID OP profiles; DPoP+CIBA** | **`98.9%` smaller `tools/list` (`1` tool + `66` aliases); `41` keyless providers** | Managed cloud SLAs | Repeatedly re-explaining context, JVM RAM bloat & 50k-token MCP schemas |
| **Best-Fit Scenario** | Turning Linear/GitHub/Sentry/Slack items into reviewed branches locally | Self-hosting a sovereign ChatGPT Team replacement with Python sandboxes | High-throughput OIDC/OAuth2 IAM & DPoP/CIBA agent authorization | Non-commercial travel search & reference architecture for compact MCPs | Cloud-only SaaS organizations | Legacy multi-vendor SaaS sprawl |
| **License** | Source-available (`NOASSERTION`; local-first) | Source-available (`NOASSERTION`; self-hosted) | `Apache-2.0` | `PolyForm NC 1.0` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` Go/Rust/sandbox host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS/IAM + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `akhayam99/goodboy` (`★ 122`, `8 forks`), `hjxwz123/Aivory` (`★ 117`, `16 forks`), `issuerd/issuerd` (`★ 112`, `11 forks`, `Apache-2.0`), and `MikkoParkkola/trvl` (`★ 99`, `10 forks`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Upstream Reported Benchmark (`anonymized_reported`, `independently_reproduced=false`)**: The `98.9%` reduction in `tools/list` schema size via `1 smart MCP tool + 66 aliases` is cited from `MikkoParkkola/trvl`'s upstream documentation and has not been independently re-measured in this worktree.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise IAM security, knowledge collaboration, and software engineering team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial IAM Seats, Team AI Subscriptions & Bloated MCP Token Spend | Monthly Context Re-Explanation, JVM Keycloak Tuning & Manual Research Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial IAM (Okta) + JVM Keycloak + Team AI SaaS & Context Rework** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Entra ID P2 + ChatGPT Team + Copilot`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`goodboy` + `Aivory` + `issuerd` + `trvl`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[DPoP Sender-Constrained Tokens & CIBA Approvals in `Issuerd`]** Deploy `issuerd/issuerd` (`Apache-2.0`, OpenID Certified across 11 OP profiles) with DPoP enabled for agent API tokens and CIBA configured for out-of-band human authorization.
- [ ] **[Permission Rows & Manual Push Gate in `Goodboy`]** Configure `akhayam99/goodboy` permission rows for the Lead agent and keep git push gated on human review.
- [ ] **[Workspace Quotas & Python Sandbox Isolation in `Aivory`]** Configure per-team usage caps, activity auditing, and container limits for `hjxwz123/Aivory`'s persistent Python sandbox.
- [ ] **[`PolyForm NC 1.0` Scope & 1-Tool Alias Pattern from `trvl`]** Respect `MikkoParkkola/trvl`'s non-commercial license and apply its `1 smart tool + N aliases` (`-98.9%` `tools/list`) pattern to internal enterprise MCP servers.
