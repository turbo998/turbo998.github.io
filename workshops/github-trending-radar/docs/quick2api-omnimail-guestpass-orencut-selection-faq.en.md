# Dual-Protocol AI Gateway, Local-First AI Mailbox Workbench, Zero-Install Agent Guest Tunnel & Editable Remotion Motion Skill Selection Guide: `aws-quick2api` vs `OmniMail-APP` vs `guestpass` vs `orencut` vs Azure APIM & M365 Copilot (2026-12-01 Night Round 13 · R957)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid architecture diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`kuk-888/aws-quick2api` (Single-Process OpenAI & Anthropic Dual-Protocol API Gateway for AWS Quick), `mibgb65-cloud/OmniMail-APP` (Local-First Zero-Cloud-Upload Desktop Mail & AI Agent Mailbox Workbench), `fengyiqicoder/guestpass` (Zero-Install Browser Guest Link for Live AI Coding Agent Sessions), and `OrenFang/orencut` (33 Editable Silent Remotion Motion Components with Studio & Codex Skill)** alongside Azure managed alternatives.

![2026-12-01 R13 R957 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r13-r957-quick2api-omnimail-guestpass-orencut.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When you need a single-process lab protocol adapter that exposes OpenAI (`/v1/chat/completions`, `/v1/responses`) and Anthropic (`/v1/messages`) endpoints over your own authorized AWS Quick account for Claude Code, Cursor, or Dify testing**: Choose **`kuk-888/aws-quick2api`** (`75★` in 8 days, `9★/d`, `MIT`, TypeScript). It provides clientless OAuth PKCE login, seamless WebSocket/EventStream hot token renewal, custom Agent binding, per-account proxy pools, and a built-in `aws-quick-admin` web console—but **never use it for commercial multi-tenant proxying or upstream ToS circumvention**. For enterprise production, standardize on **Azure API Management (APIM) AI Gateway + Microsoft Foundry**.
2. **When global operators, developers, or executives need a lightweight desktop mail client aggregating 18+ email and community providers (Gmail, Outlook, Linux.do, Meta Muse, WorkBuddy) with zero cloud body upload, key-free high-fidelity translation, and BYOK AI triage**: Choose **`mibgb65-cloud/OmniMail-APP`** (`69★` in 4 days, `17★/d`, `MIT`, Go 1.26 + Wails v3.1 + React 19, `~7.4 MB` CGO-free installer). For enterprise compliance auditing, sensitivity labels, and organization-wide DLP, choose **Microsoft 365 Copilot for Outlook + Microsoft Purview**.
3. **When an engineer running a live Claude Code, Codex, or Gemini CLI session wants a product manager, client, or executive to talk to that exact in-memory session from a phone or laptop browser with zero installation and no account login**: Choose **`fengyiqicoder/guestpass`** (`74★` in 13 days, `6★/d`, `MIT`, `npx guestpass start --password <pwd>`). It opens a password-protected ephemeral Cloudflare quick tunnel (`*.trycloudflare.com/r/...`). For persistent enterprise external collaboration, use **Azure App Service + Microsoft Entra External ID (B2B Guest)**.
4. **When technical marketing and product teams want coding agents to generate deterministic silent B-Roll motion graphics (rolling counters, ring progress charts, chapter title reveals, spatial callouts, and animated checklists) as crisp MP4s**: Choose **`OrenFang/orencut`** (`69★` in 6 days, `12★/d`, `MIT`, TypeScript). It ships 33 editable Remotion scenes, a browser-based `studio.html` with local WebCodecs MP4 export, a machine-readable `catalog.json`, and a drop-in `.agents/skills/orencut/SKILL.md`.
5. **Closed-Form FinOps Verdict (10,000 monthly protocol-routing, inbox-triage, live guest-review, and motion-rendering workflows = 100 batches)**:
   - **Path A (Commercial Multi-Protocol Gateway SaaS + Cloud AI Email Seats + Hosted Preview Env + Commercial Motion Video SaaS)**: `$4,920.00/mo` fixed base + `$3,980.00/mo` usage = **`$8,900.00/mo`**;
   - **Path B (Azure APIM AI Gateway + M365 Copilot for Outlook + Entra B2B Guest Portal + Azure Container Apps Render Jobs)**: `$2,160.00/mo` base + `$1,140.00/mo` usage = **`$3,300.00/mo`** (**62.92% savings** vs Path A with enterprise SLA, Entra Conditional Access, and Purview DLP);
   - **Path C (Self-Hosted Open-Source Stack: `aws-quick2api` + `OmniMail-APP` + `guestpass` + `orencut`)**: `$60.00/mo` shared container/tunnel infra + `$220.00/mo` BYOK token & local compute usage = **`$280.00/mo`** (saving **`$8,620.00/mo`** or **96.85%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: What concrete business pain points do these four projects solve, and when should we buy Azure / M365 managed services vs self-hosting this open-source stack?
- **Plain-Spoken Breakdown**:
  - **`aws-quick2api` (Dual-Protocol Adapter)**: Most coding agents and orchestration tools expect standard OpenAI `/v1/chat/completions` or Anthropic `/v1/messages` payloads. `aws-quick2api` translates AWS Quick's WebSocket/EventStream protocol into both standard APIs inside a single process with clientless OAuth PKCE and hot token renewal. **Compliance Guardrail**: Restrict strictly to personal/sandbox R&D with your own authorized account; production workloads require **Azure APIM AI Gateway**.
  - **`OmniMail-APP` (Zero-Cloud-Upload AI Desktop Inbox)**: Many commercial "AI email apps" sync your IMAP credentials and full email bodies to their own cloud servers for indexing—an immediate blocker for security teams. `OmniMail-APP` compiles Go 1.26, Wails v3.1, and React 19 into a `~7.4 MB` CGO-free desktop client that connects directly to 18+ mail/community providers with zero cloud upload, built-in key-free translation, and BYOK AI triage.
  - **`guestpass` (Instant Browser Pass to a Live Local Agent Session)**: Sharing a screenshot or static transcript of a Claude Code session doesn't let a product manager ask follow-up questions, while asking them to install CLI tools and clone the repo is a non-starter. `guestpass` runs locally and opens a password-protected Cloudflare quick tunnel so a stakeholder can chat with your live, context-loaded agent session from any mobile or desktop browser.
  - **`orencut` (33 Parameterized Motion Scenes as an Agent Skill)**: Asking an LLM to write raw Remotion or CSS keyframes from scratch often yields broken layouts. `orencut` packages 33 battle-tested silent motion scenes (numbered `01` to `33`) with a JSON catalog and `SKILL.md` so an agent simply picks a scene ID, injects the target numbers/titles, and exports a clean MP4 locally.

### Q2: How do we integrate this stack into an enterprise production architecture without creating security holes?
- **End-to-End Integration Architecture**:
  1. **Unified API Governance Layer**: Route production LLM traffic through **Azure API Management (APIM)** for Entra ID authentication, token rate limiting, and audit logging; keep `aws-quick2api` strictly in isolated developer sandboxes for protocol interoperability experiments.
  2. **Local-First Privacy Inbox Layer**: Deploy `OmniMail-APP` on encrypted corporate endpoints (BitLocker/FileVault) for multi-provider inbox triage, pointing its BYOK endpoint to your internal Azure OpenAI / Foundry gateway.
  3. **Controlled Live-Session Collaboration Layer**: Run `guestpass` only during active interactive review windows with strong one-time passwords and local agent tool execution locked to read-only / human-approval mode, tearing down the tunnel immediately after sign-off.
  4. **Deterministic Motion Synthesis Layer**: Equip marketing and reporting agents with `orencut`'s `SKILL.md` and `catalog.json` to render data-driven silent B-Roll MP4s locally via headless Chromium WebCodecs.

### Q3: What are the operational edge cases and failure modes architects must watch out for?
1. **Upstream ToS & Protocol Drift in `aws-quick2api`**: As documented in its README disclaimer, `aws-quick2api` is an independent protocol-research tool with no AWS endorsement and must never be used for commercial resale or multi-user pooling.
2. **Command-Execution Exposure via `guestpass`**: Because a guest browser talks directly to the live local coding agent session, running the local agent in `--dangerously-skip-permissions` mode would allow an external guest prompt to trigger local shell execution. Always enforce read-only or local-confirmation mode before starting `guestpass`.
3. **Silent-Only Scope & WebCodecs Dependency in `orencut`**: `orencut` intentionally produces silent motion components without TTS narration or subtitle tracks, and customized local MP4 encoding requires a modern desktop Chromium/Edge environment with WebCodecs support.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise AI Gateway, Privacy Inbox, Live Session Sharing & Motion Skill Selection"] --> B{"Primary Architectural Layer?"}
    B -->|"1. Cross-Protocol LLM API Gateway"| C{"Production Multi-Tenant / SLA Required?"}
    C -->|"Yes: Quota Governance, Audit & Official SLA"| C1["Azure APIM AI Gateway + Microsoft Foundry"]
    C -->|"No: Personal/Sandbox AWS Quick Protocol Adapter"| C2["kuk-888/aws-quick2api (OpenAI + Anthropic Dual API)"]

    B -->|"2. Multi-Provider Inbox + AI Translation/Triage"| D{"Data Residency & Org Compliance Scope?"}
    D -->|"Org-Wide Purview DLP + Exchange Native"| D1["Microsoft 365 Copilot for Outlook"]
    D -->|"18+ Mail/Community Providers + Zero Cloud Upload"| D2["mibgb65-cloud/OmniMail-APP (Wails v3 + BYOK)"]

    B -->|"3. Stakeholder Access to Live Local Agent Session"| E{"Security Boundary & Persistence?"}
    E -->|"Persistent Enterprise Customer Portal"| E1["Azure App Service + Entra External ID (B2B)"]
    E -->|"60-Second Zero-Install Browser Pair Review"| E2["fengyiqicoder/guestpass (Cloudflare Password Tunnel)"]

    B -->|"4. Data-Driven Video Motion Graphics"| F{"Deterministic B-Roll Components Needed?"}
    F -->|"Yes: 33 Counters/Charts/Chapters + Agent Skill"| F1["OrenFang/orencut (Studio + SKILL.md)"]
    F -->|"No: Full Avatar Narration & Multi-Language TTS"| F2["Azure AI Speech Avatar + Container Render Pipeline"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph ClientLayer["Endpoint & Stakeholder Collaboration Layer"]
        OM["OmniMail-APP Desktop<br/>(18+ Providers · Zero Cloud Upload)"]
        GP["guestpass Guest Browser<br/>(Mobile/Desktop Zero-Install Link)"]
        OC["orencut Studio / Codex Skill<br/>(33 Silent Remotion Scenes)"]
    end

    subgraph AgentRuntime["Controlled Local Agent & Render Runtime"]
        CLI["Claude Code / Codex / Gemini CLI<br/>(Locked to Read-Only / Approval Mode)"]
        TUN["guestpass Local Daemon<br/>(Cloudflare Quick Tunnel)"]
        REM["Remotion / WebCodecs Renderer<br/>(catalog.json -> MP4)"]
    end

    subgraph GatewayLayer["API Protocol Gateway & Governance Layer"]
        APIM["Azure API Management<br/>(Production: Entra Auth / Token Quotas)"]
        Q2A["aws-quick2api Sandbox Gateway<br/>(Lab Only: OpenAI/Anthropic Dual API + PKCE)"]
    end

    subgraph BackendLayer["Foundation Models & Compliance Backbone"]
        AOAI["Microsoft Foundry / Azure OpenAI"]
        PUR["Microsoft Purview / Key Vault"]
    end

    OM -->|"BYOK HTTPS Requests"| APIM
    GP <-->|"Encrypted Ephemeral Tunnel"| TUN
    TUN <-->|"Shared In-Memory Context"| CLI
    CLI -->|"Invokes $orencut SKILL.md"| OC
    OC --> REM
    CLI -->|"OpenAI / Anthropic Protocol"| APIM
    CLI -.->|"Personal/Sandbox R&D Only"| Q2A
    APIM --> AOAI
    APIM --> PUR
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Ops as Global Operator / Architect
    participant OM as OmniMail-APP (Local Desktop)
    participant APIM as Azure APIM / aws-quick2api
    participant Agent as Local Claude Code / Codex
    participant GP as guestpass Password Tunnel
    actor PM as Remote Product Manager (Mobile Browser)
    participant OC as orencut (33 Motion Scenes)

    Ops->>OM: Syncs 18+ mail & community inboxes locally (zero cloud upload)
    OM->>APIM: Sends redacted summary request (OpenAI / Anthropic protocol)
    APIM-->>OM: Returns high-fidelity translation & quarterly KPI delta (+256%)
    Ops->>Agent: Starts quarterly review deck & visual metric task in local session
    Ops->>GP: Runs npx guestpass start --password <strong-passcode>
    GP-->>PM: Shares ephemeral trycloudflare.com guest link
    PM->>GP: Enters passcode on phone browser & asks: "Roll counter #27 to 256 with our title"
    GP->>Agent: Injects prompt into the exact live in-memory agent session
    Agent->>OC: Reads SKILL.md & catalog.json (Scene #27 vertical counter)
    OC-->>Ops: Exports crisp silent MP4 locally & Ops closes ephemeral tunnel
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `kuk-888/aws-quick2api` | `mibgb65-cloud/OmniMail-APP` | `fengyiqicoder/guestpass` | `OrenFang/orencut` | Open-Source Peers (LiteLLM / Thunderbird / tmate / Raw Remotion) | Managed Cloud / Commercial PaaS (Azure APIM + M365 Copilot + Entra B2B + Video SaaS) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Single-process OpenAI & Anthropic dual-protocol gateway for AWS Quick | Local-first, zero-cloud-upload 18+ provider desktop mail & AI workbench | Single-command zero-install browser guest link for live local agent sessions | 33 editable silent Remotion motion components + Studio + Agent Skill | Generic gateway / legacy mail client / terminal sharer / raw React video framework | Enterprise-governed API gateway, Office productivity Copilot & cloud video studio |
| **Best-Fit Scenario** | Personal/sandbox R&D connecting an authorized AWS Quick account to Claude Code/Cursor | Cross-border operators & devs managing 18+ inboxes with local privacy & BYOK triage | Engineers letting remote PMs/clients query a live local coding session from a phone browser | Automated generation of rolling counters, ring charts, chapter cards & checklists | Teams wanting low-level primitives and willing to write custom glue code | Regulated enterprises requiring 99.99% SLA, org-wide DLP, and unified identity |
| **Key Differentiator** | Clientless OAuth PKCE, hot stream renewal, custom Agent binding & `aws-quick-admin` UI | `~7.4 MB` CGO-free binary, native Linux.do/Meta Muse/WorkBuddy adapters, key-free translation | Guests talk to the live context-loaded session without installing CLI or signing up | Numbered catalog (`01–33`), browser WebCodecs MP4 export, and ready-to-use `SKILL.md` | Broad community adoption but high assembly overhead for vertical workflows | Entra Conditional Access, Purview sensitivity labels, and commercial indemnification |
| **Integration Effort** | Very Low (Single container or Node/TS process) | Very Low (Install `~7.4 MB` Windows 10/11 desktop package) | Very Low (`npx guestpass start --password` one-liner) | Very Low (Copy to `.agents/skills/orencut/` or open `studio.html`) | Medium–High (Custom protocol adapters, UI plugins, or scene choreography) | Low–Medium (Standard Azure/M365 tenant policy configuration) |
| **Ops Complexity** | Low (Built-in web console, though subject to upstream protocol changes) | Very Low (Local-only storage, zero server fleet) | Very Low (Ephemeral tunnel terminated via `Ctrl+C`) | Very Low (Static browser studio + local WebCodecs export) | Medium (Ongoing maintenance of custom templates and scripts) | Very Low (Fully managed cloud services) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` (see repo notes for bundled fonts/original assets) | `MIT` / `MPL-2.0` / `Remotion License` | Commercial subscription / consumption billing |
| **Monthly TCO (10k workflows)** | Included in **`$280.00/mo`** stack | Included in **`$280.00/mo`** stack | Included in **`$280.00/mo`** stack | Included in **`$280.00/mo`** stack | `~$450.00–$900.00/mo` (including self-managed cloud VMs & engineering upkeep) | **Path A: `$8,900.00/mo`** / **Path B (Azure): `$3,300.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 45-person cross-functional product and solution architecture organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning dual-protocol LLM API calls, multi-inbox translation and triage, live stakeholder agent session reviews, and silent B-Roll motion MP4 exports.
- **Provenance & Honesty Guardrail**: All repository star counts, creation dates, velocities, and architectural capabilities are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Commercial SaaS Bundle (Gateway SaaS + Cloud AI Inbox Seats + Cloud Preview + Motion Video SaaS) | Path B: Azure Governed Production Stack (Azure APIM + M365 Copilot Outlook + Entra B2B + ACA Render) | Path C: Self-Hosted Open-Source Workbench (`aws-quick2api` + `OmniMail-APP` + `guestpass` + `orencut`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$4,920.00 / mo`** (`$1,450` gateway + 45 seats × `$30` inbox + `$920` preview + `$1,200` video SaaS) | **`$2,160.00 / mo`** (APIM Standard v2 + M365 Copilot seat mix + ACA base pool) | **`$60.00 / mo`** (Shared lightweight container host + tunnel daemon) |
| **Marginal Cost per 100 Workflows** | **`$39.80 / 100 runs`** (Commercial API markup + cloud mail indexing & render credits) | **`$11.40 / 100 runs`** (Azure OpenAI batch tokens + per-second ACA render jobs) | **`$2.20 / 100 runs`** (BYOK token pass-through + zero cloud render fee via local WebCodecs) |
| **Variable Cost for 10,000 Workflows (100 Batches)** | **`$3,980.00 / mo`** (`100 × $39.80`) | **`$1,140.00 / mo`** (`100 × $11.40`) | **`$220.00 / mo`** (`100 × $2.20`) |
| **Total Monthly TCO** | **`$8,900.00 / mo`** (Baseline) | **`$3,300.00 / mo`** (Saves `$5,600.00/mo`, **-62.92%** vs Path A) | **`$280.00 / mo`** (Saves **`$8,620.00/mo`**, **-96.85%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Compliance Boundary] Restrict `aws-quick2api` to Personal/Sandbox R&D Only**: Verify that `aws-quick2api` is used solely with authorized individual accounts for non-production OpenAI/Anthropic protocol testing, and route all production multi-user traffic through **Azure API Management (APIM) AI Gateway**.
- [ ] **[Endpoint Privacy] Enforce Encrypted Local Disk & Internal BYOK Routing for `OmniMail-APP`**: Confirm `OmniMail-APP` stores local mail caches on BitLocker/FileVault encrypted volumes and routes BYOK AI summarization requests exclusively to internal Azure OpenAI endpoints.
- [ ] **[Session Security] Lock Local Coding Agents to Read-Only / Approval Mode Before Running `guestpass`**: Before launching `npx guestpass start --password <strong-passcode>`, verify that the underlying Claude Code, Codex, or Gemini CLI session is not running with `--dangerously-skip-permissions`, and terminate the Cloudflare quick tunnel immediately after the review session concludes.
- [ ] **[Brand & Asset Licensing] Replace Demo Fonts & Media in `orencut` Exports**: Ensure automated agent renders via `.agents/skills/orencut/SKILL.md` or manual exports from `studio.html` substitute corporate-licensed typography and approved visual assets before external publication.
