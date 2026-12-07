# Outbound Secret-Attaching Agent Vault (`onecli/onecli`), 10-App Telemetry-Free Google Workspace MCP & Code Mode (`taylorwilsdon/google_workspace_mcp`), Multi-CLI Skill Syncer with Security Audit (`runkids/skillshare`) & Multi-Engine SERP & Web Crawler (`any4ai/AnyCrawl`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 23 / Cumulative Round `R1087`)
> **Covered Repositories**: [`onecli/onecli`](https://github.com/onecli/onecli) (**`★ 3,674`**, `280 forks`, `Apache-2.0`, TypeScript, SOC 2 Type II certified: open-source secret vault and outbound gateway for AI agents [`Claude Code`, `Codex`, `Hermes`, `OpenClaw` across E2B, Daytona, Docker, or local machines]—agents send keyless requests and **the OneCLI gateway attaches the encrypted API/LLM key on the way out** so the agent never sees, prints, logs, or leaks the secret, with per-host `always allowed` vs. `needs approval` policies) · [`taylorwilsdon/google_workspace_mcp`](https://github.com/taylorwilsdon/google_workspace_mcp) (**`★ 3,640`**, `1,152 forks`, `MIT`, Python 3.11+: self-hostable, telemetry-free **Google Workspace MCP Server, CLI & Code Mode** covering **10 Google Workspace apps** [`Calendar`, `Drive`, `Gmail`, `Docs`, `Sheets`, `Slides`, `Forms`, `Tasks`, `Contacts`, and `Chat`/`Spaces`] with native **OAuth 2.1**, stateless multi-user deployment, and external auth gateway passthrough) · [`runkids/skillshare`](https://github.com/runkids/skillshare) (**`★ 3,628`**, `313 forks`, `MIT`, Go, `v0.37.1`: cross-platform CLI, TUI, and Desktop App managing **skills, agents, rules, MCP connections, and hooks** in `.skillshare/` and syncing them across `Claude Code`, `Codex`, `Pi`, `Oh My Pi [omp]`, and `OpenCode` with built-in **`skillshare audit` security scanning** and atomic download-before-remove plugin updates) · [`any4ai/AnyCrawl`](https://github.com/any4ai/AnyCrawl) (**`★ 3,625`**, `379 forks`, `MIT`, TypeScript: high-performance multi-threaded and multi-process Node.js/TypeScript web crawler, site crawler, and **multi-engine SERP extractor** backed by Redis batch queues that converts web pages and search results into structured, LLM-ready data)
> **Core Enterprise Scenarios**: Enterprise security, productivity, and data engineering teams scaling AI agents face four recurring bottlenecks: **(1) pasting GitHub, Stripe, Linear, and LLM API keys into `.env` files across developer laptops and cloud sandboxes (`E2B`, `Daytona`, `Docker`) makes key rotation impossible and leaves secrets one prompt injection away from exfiltration; (2) built-in vendor connectors for Google Workspace cannot be self-hosted without telemetry and lack fine-grained editing over Docs, Sheets, Slides, Forms, and Chat Spaces; (3) teams mixing `Claude Code`, `Codex`, `Pi`, and `OpenCode` manually copy skills from chat without pre-use security auditing; and (4) commercial scraping and SERP SaaS APIs charge steep per-page fees at scale**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To eliminate `.env` secret sprawl and prompt-injected key leaks by storing API/LLM keys in an encrypted vault and attaching them at the outbound gateway (`always allowed` or `needs approval`)** ➔ Select **[`onecli/onecli`](https://github.com/onecli/onecli) (`★ 3,674`, `280 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Agents in `E2B`, `Daytona`, `Docker`, or local terminals connect via `onecli connect` and make standard API calls without holding the secret; the OneCLI gateway injects the credential on the way out so the agent can never print, log, or exfiltrate it.
2. **To self-host telemetry-free, OAuth 2.1 multi-user control across all 10 Google Workspace apps (`Gmail`, `Calendar`, `Drive`, `Docs`, `Sheets`, `Slides`, `Forms`, `Tasks`, `Contacts`, `Chat/Spaces`) via MCP, CLI, and Code Mode** ➔ Select **[`taylorwilsdon/google_workspace_mcp`](https://github.com/taylorwilsdon/google_workspace_mcp) (`★ 3,640`, `1,152 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Combines a stateless OAuth 2.1 MCP server (supporting external auth server & gateway passthrough) with a full CLI and **Code Mode** tailored for `Claude Code` and `Codex`.
3. **To version team skills, rules, agents, MCP configs, and hooks inside `.skillshare/`, scan them with `skillshare audit`, and sync them to `Claude Code`, `Codex`, `Pi`, `Oh My Pi`, and `OpenCode`** ➔ Select **[`runkids/skillshare`](https://github.com/runkids/skillshare) (`★ 3,628`, `313 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Go CLI, TUI, and Desktop App (`v0.37.1`) that edits once, filters what each tool receives, audits skills before execution, and performs atomic download-before-remove plugin upgrades.
4. **To run high-throughput multi-threaded/multi-process web crawling, full-site crawling, and multi-engine SERP extraction with Redis batch queues** ➔ Select **[`any4ai/AnyCrawl`](https://github.com/any4ai/AnyCrawl) (`★ 3,625`, `379 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Node.js + TypeScript + Redis crawler that turns complex websites and multi-engine search results into clean, LLM-ready Markdown and structured JSON without per-page SaaS markups.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Key Vault Proxy + Managed Google Workspace AI + Cloud Search API, Path B), and `.env` Key Sprawl + Per-Seat Workspace Add-Ons + Commercial Scraping APIs (Path A)?

- **Four-Layer Open-Source Multi-CLI Skill Audit, Outbound Key Vault Gateway, 10-App Google Workspace MCP & Multi-Engine SERP Crawler Stack (Path C)**:
  1. **Team Skill Sync & Security Audit Layer ➔ `runkids/skillshare`**: Syncs audited `.skillshare/` skills, rules, hooks, and MCP configs across `Claude Code`, `Codex`, `Pi`, and `OpenCode`.
  2. **Zero-Leak Outbound Key Vault Layer ➔ `onecli/onecli`**: Stores all GitHub, Stripe, Linear, Sentry, and LLM API keys inside encrypted vaults and attaches them at the outbound gateway with host-level approval gates.
  3. **Stateless OAuth 2.1 Google Workspace Layer ➔ `taylorwilsdon/google_workspace_mcp`**: Drives all 10 Google Workspace apps via MCP, CLI, and Code Mode with zero telemetry.
  4. **Multi-Threaded Web & SERP Ingestion Layer ➔ `any4ai/AnyCrawl`**: Executes batch site crawls and multi-engine SERP extraction over Redis queues.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Key Vault Proxy + Managed Google Workspace Gemini + Cloud Search API** when your team already pays for enterprise Workspace AI seats and runs low-volume web search queries (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **zero-exposure outbound key injection for sandboxed agents, audited `.skillshare/` multi-CLI onboarding, self-hosted 10-app Google Workspace Code Mode, and high-volume self-hosted SERP/web crawling**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Audited Team Onboarding (`runkids/skillshare`)**:
   - Store shared team skills, review checklists, and MCP definitions in `.skillshare/`, run `skillshare audit` in CI, and sync to each engineer's preferred CLI (`Claude Code`, `Codex`, `Pi`, `OpenCode`).
2. **Stage 2 — Keyless Agent Execution (`onecli/onecli`)**:
   - Connect local and sandboxed agents (`E2B`, `Daytona`, `Docker`) to `OneCLI` via `onecli connect` so outbound requests to GitHub, LLM providers, and internal APIs have credentials attached at the gateway.
3. **Stage 3 — Automated Web Research to Google Workspace Deliverables (`AnyCrawl` + `google_workspace_mcp`)**:
   - Dispatch batch SERP and site crawls through `AnyCrawl`'s Redis workers and synthesize the findings directly into Google Docs, Sheets, Slides, and Chat Spaces via `google_workspace_mcp` (OAuth 2.1).

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Configure `needs approval` on State-Mutating Hosts in `onecli/onecli` and Keep the Manager Agent Separate**: In `OneCLI`, your primary coding agent acts as the manager that connects sandboxed worker agents without altering its own local settings; always mark payment, production deployment, and destructive API hosts as `needs approval` in the vault policy.
  2. **Deploy `taylorwilsdon/google_workspace_mcp` in Stateless OAuth 2.1 Mode with Gateway Passthrough**: For multi-user enterprise deployments, use native OAuth 2.1 and external auth gateway passthrough rather than sharing a single static token across users.
  3. **Run `skillshare audit` Before Syncing Third-Party Skills and Leverage `v0.37.1` Branch Safety**: Always audit new skills with `skillshare audit` before syncing to developer CLIs, and rely on `skillshare v0.37.1`'s branch-check guard so `update` never overwrites a tracked repository checked out on a feature branch.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 23 (R1087) OneCLI + Google Workspace MCP + skillshare + AnyCrawl Architecture](../../../assets/github-ai-radar-2026-12-07-r23-r1087-onecli-googleworkspacemcp-skillshare-anycrawl.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Outbound Agent Key Vault, 10-App Google Workspace MCP, Multi-CLI Skill Sync & SERP Crawler Selection"] --> B{"What is your primary security & automation requirement?"}
    B -- "Low-volume cloud search & pre-purchased Google Workspace AI seats" --> C["Select Cloud Managed PaaS<br/>(Cloud Key Proxy + Managed Workspace AI + Cloud Search API)"]
    B -- "Attach API/LLM keys at the outbound gateway so agents never see or leak secrets" --> D["Select onecli/onecli<br/>(Apache-2.0 · ★3,674 · SOC 2 Type II · Outbound Key Vault & Approval Gates)"]
    B -- "Self-hosted OAuth 2.1 control of 10 Google Workspace apps via MCP, CLI & Code Mode" --> E["Select taylorwilsdon/google_workspace_mcp<br/>(MIT · ★3,640 · Gmail/Cal/Drive/Docs/Sheets/Slides/Forms/Tasks/Chat)"]
    B -- "Sync & security-audit .skillshare/ resources across Claude Code, Codex, Pi & OpenCode" --> F["Select runkids/skillshare<br/>(MIT · ★3,628 · Go CLI/TUI/Desktop v0.37.1 + skillshare audit)"]
    B -- "Multi-threaded/multi-process web crawling & multi-engine SERP extraction via Redis" --> G["Select any4ai/AnyCrawl<br/>(MIT · ★3,625 · Node.js/TS + Redis Batch Queues + LLM-Ready Output)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph SkillSync["1. Multi-CLI Skill Sync &amp; Audit"]
        SKSH["runkids/skillshare (MIT · ★3.6k)<br/>.skillshare/ Repo Sync · skillshare audit · CC/Codex/Pi/OMP"]
    end

    subgraph KeyVault["2. Outbound Agent Key Vault"]
        SKSH --> OCLI["onecli/onecli (Apache-2.0 · ★3.6k)<br/>Encrypted Vault · Outbound Key Injection · Per-Host Approvals"]
    end

    subgraph DataCrawl["3. Multi-Engine SERP &amp; Web Crawler"]
        OCLI --> ACRAWL["any4ai/AnyCrawl (MIT · ★3.6k)<br/>Multi-Thread/Process Crawler · SERP · Redis Batch Queues"]
    end

    subgraph Workspace["4. 10-App Google Workspace MCP"]
        OCLI --> GWMCP["taylorwilsdon/google_workspace_mcp (MIT · ★3.6k)<br/>Stateless OAuth 2.1 · 10 Apps · MCP + CLI + Code Mode"]
    end
```

### 3.3 End-to-End `.skillshare/` Audit, `OneCLI` Outbound Key Injection, `AnyCrawl` Batch SERP Crawl & `google_workspace_mcp` Delivery Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineering Team (Claude Code / Codex / Pi)
    participant Sks as runkids/skillshare (.skillshare/ & audit)
    participant One as onecli/onecli (Outbound Key Gateway)
    participant Any as any4ai/AnyCrawl (Multi-Engine SERP & Crawler)
    participant Gws as taylorwilsdon/google_workspace_mcp (OAuth 2.1 MCP/CLI)

    Eng->>Sks: 1. Run skillshare audit & sync project .skillshare/ skills/hooks across developer CLIs
    Eng->>One: 2. Sandboxed agent sends keyless request; OneCLI gateway injects API/LLM keys per host policy
    One->>Any: 3. Dispatch multi-engine SERP & full-site crawl jobs via AnyCrawl Redis batch workers
    One->>Gws: 4. Populate Google Sheets/Slides & notify Google Chat Spaces via OAuth 2.1 Code Mode
    Gws-->>Eng: 5. Complete end-to-end workflow with zero plaintext API keys ever entering agent context
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `onecli/onecli` (`★ 3,674`) | `google_workspace_mcp` (`★ 3,640`) | `runkids/skillshare` (`★ 3,628`) | `any4ai/AnyCrawl` (`★ 3,625`) | Cloud Managed PaaS (`Cloud KMS + Workspace AI`) | `.env` Key Sprawl + Per-Seat Add-Ons + Scraping SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Outbound key-injecting secret vault for sandboxed & local AI agents | Stateless OAuth 2.1 MCP server, CLI & Code Mode for 10 Google apps | Cross-CLI `.skillshare/` manager with `skillshare audit` & Desktop UI | Multi-threaded/multi-process Node.js/TS web & multi-engine SERP crawler | Cloud KMS proxy, vendor office add-ons & metered search APIs | Plaintext `.env` files, limited built-in connectors & per-page scraping SaaS |
| **Key Quantified Metric** | **`★ 3,674`; SOC 2 Type II + `0` plaintext keys exposed to agents** | **`★ 3,640` (`1,152 forks`); `10` Google Workspace apps + OAuth 2.1** | **`★ 3,628`; `v0.37.1` atomic updates + `skillshare audit`** | **`★ 3,625`; multi-thread/process + Redis batch + multi-SERP** | 99.9% SLA, managed cloud infrastructure | Prompt-injection secret leaks, manual skill drift, high per-page crawl fees |
| **Best-Fit Scenario** | Protecting GitHub, Stripe & LLM keys across E2B, Daytona, Docker & local | Telemetry-free enterprise automation of Gmail, Drive, Docs, Sheets, Slides | Syncing audited team skills & rules across Claude Code, Codex, Pi, OMP | High-volume web scraping & structured multi-engine SERP ingestion | Low-volume cloud search & standard single-user office prompts | Teams pasting keys into `.env` files and paying per-page scraper markups |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` self-hosted pods + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` SaaS/APIs + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`onecli/onecli` `★ 3,674`, `taylorwilsdon/google_workspace_mcp` `★ 3,640`, `runkids/skillshare` `★ 3,628`, and `any4ai/AnyCrawl` `★ 3,625`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `onecli/onecli`'s outbound key-injection vault architecture and SOC 2 Type II status, `taylorwilsdon/google_workspace_mcp`'s 10-app coverage with OAuth 2.1 and Code Mode, `runkids/skillshare` `v0.37.1`'s atomic plugin updates and `skillshare audit`, and `any4ai/AnyCrawl`'s multi-threaded/multi-process Redis crawling architecture are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise secret security, Google Workspace automation, multi-CLI governance, and data ingestion team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Scraping SaaS & Workspace Add-On Spend | Monthly Secret Incident Rotation, Skill Sync & Scraper Maintenance Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: `.env` Key Sprawl + Workspace Add-Ons + Commercial Scraping APIs** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Key Proxy + Workspace AI + Search API`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`onecli` + `google_workspace_mcp` + `skillshare` + `AnyCrawl`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`onecli/onecli` Outbound Key Injection & Per-Host Approval Policy]** Replace plaintext `.env` credentials in local and sandboxed agents (`E2B`, `Daytona`, `Docker`) with `OneCLI` vaults, setting mutating/payment hosts to `needs approval`.
- [ ] **[`google_workspace_mcp` Stateless OAuth 2.1 & Code Mode]** Deploy `taylorwilsdon/google_workspace_mcp` in stateless OAuth 2.1 mode with external auth gateway passthrough, and use CLI/Code Mode for `Claude Code` and `Codex`.
- [ ] **[`runkids/skillshare` `.skillshare/` Repo Onboarding & `skillshare audit`]** Version shared skills, rules, and hooks in `.skillshare/` and require `skillshare audit` to pass before syncing to developer CLIs.
- [ ] **[`any4ai/AnyCrawl` Redis Batch Queue Concurrency & Rate Governance]** Configure Redis queue concurrency limits and domain politeness policies when running batch web crawls and multi-engine SERP jobs in `AnyCrawl`.
