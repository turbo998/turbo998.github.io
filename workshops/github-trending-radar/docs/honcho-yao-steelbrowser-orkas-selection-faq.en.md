# [🏆 R1075 Milestone] Peer-Centric Reasoning Memory (`plastic-labs/honcho`), Cross-Device Jev & DeepSeek-Harness Hub (`YaoApp/yao`), Self-Hosted Stealth Browser API (`steel-dev/steel-browser`) & 16-Specialist Desktop Commander (`Orkas-AI/Orkas`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 11 / Cumulative Round `R1075` Milestone)
> **Covered Repositories**: [`plastic-labs/honcho`](https://github.com/plastic-labs/honcho) (**`★ 8,416`**, `1,025 forks`, `AGPL-3.0`, Python: Plastic Labs' `v3.8.0` reasoning-first memory infrastructure [`honcho-ai`, `@honcho-ai/sdk`, `honcho-cli` with `honcho start --setup` & `honcho doctor`] that models users, agents, groups, projects, and ideas as evolving peers via a background `Store -> Reason -> Query` loop and multi-peer theory-of-mind perspective) · [`YaoApp/yao`](https://github.com/YaoApp/yao) (**`★ 8,380`**, `743 forks`, Go: **Yao Agents `v2.0`**, a self-hosted cross-device agent and workspace platform spanning Desktop, Android, Browser, and Open API [`SSE + WebSocket`] with native **DeepSeek Harness** integration and **Jev** [TypeSafe AI's System One model returning typed decisions with confidence]; ⚠️ `v2.0` is not backward compatible with `v1.0` per `BREAKING.md`) · [`steel-dev/steel-browser`](https://github.com/steel-dev/steel-browser) (**`★ 8,075`**, `1,027 forks`, `Apache-2.0`, TypeScript: batteries-included open-source Browser API and Docker sandbox `ghcr.io/steel-dev/steel-browser` providing Puppeteer/Playwright/Selenium CDP control, session/cookie persistence, proxy-chain IP rotation, custom Chrome extensions, anti-detection stealth plugins, live session watching/replay UI, and 1-call Markdown/Readability/PDF/screenshot endpoints) · [`Orkas-AI/Orkas`](https://github.com/Orkas-AI/Orkas) (**`★ 7,702`**, `509 forks`, `MIT`, JavaScript: local-first multi-agent desktop app where a **Commander** coordinates **16 built-in specialist agents** [`DeepResearcher`, `SeoGeoAgent`, `StockAnalyser`, `VideoStudio`, `VoiceStudio`, `ImageStudio`, `OfficeWorker`, `PptMaker`, plus 5 e-commerce agents] alongside `Claude Code`, `Codex`, `OpenCode`, `OpenClaw`, and `Hermes-Agent` with **Auto-advance** To-dos and scheduled automations)
> **Core Enterprise Scenarios**: Enterprise AI product, e-commerce, and digital operations teams face four major bottlenecks: **(1) flat vector RAG matches text chunks without reasoning about how users, agents, and projects evolve over time or what one agent knows about another; (2) agent workspaces are stranded on single machines without a unified Kanban task board or fast System-1 typed confidence routing (`Jev`); (3) commercial cloud browser APIs charge high per-minute rates while raw DIY Puppeteer containers lack stealth fingerprinting, proxy rotation, and live replay UIs; and (4) complex cross-functional deliverables (research -> SEO/GEO audit -> Excel/PPT -> promo video) require manual copy-pasting across a dozen disconnected tools**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To equip stateful agents with background reasoning memory that models evolving users, groups, and multi-peer theory-of-mind perspectives (`Store -> Reason -> Query`)** ➔ Select **[`plastic-labs/honcho`](https://github.com/plastic-labs/honcho) (`★ 8,416`, `1,025 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Instead of returning raw vector chunks, `Honcho v3.8.0` processes session messages and tool traces in a background reasoning queue to update structured peer representations, supporting local startup via `honcho start --setup`, health checks via `honcho doctor`, and native integrations for Claude Code, Cursor, OpenCode, Hermes, and MCP.
2. **To unify agent workspaces across Desktop, Android, Web, and SSE/WebSocket Open APIs with built-in DeepSeek Harness and `Jev` System-1 typed confidence decisions** ➔ Select **[`YaoApp/yao`](https://github.com/YaoApp/yao) (`★ 8,380`, `743 forks`, Go)**.
   - **Plain-English Mechanism**: Turns every added machine into an isolated workspace node managed from a central Kanban Task Board, pairing **DeepSeek Harness** for execution with **Jev** (TypeSafe AI's System One model) to output fast, typed routing decisions with confidence scores instead of verbose free-text tokens.
3. **To self-host a full-featured cloud browser API with persistent sessions, proxy rotation, stealth anti-detection, live session replay UI, and 1-call Markdown/PDF extraction** ➔ Select **[`steel-dev/steel-browser`](https://github.com/steel-dev/steel-browser) (`★ 8,075`, `1,027 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Deploys as a single Docker image (`ghcr.io/steel-dev/steel-browser`, Swagger UI at `:3000/documentation`) compatible with Puppeteer, Playwright, and Selenium over CDP, handling browser lifecycle cleanup, Chrome extensions, and readability/Markdown conversion out of the box.
4. **To orchestrate 16 built-in domain specialists (Research, SEO/GEO, Stock Analysis, Video/Voice/Image, Office, E-Commerce) plus local coding CLIs under a desktop Commander with Auto-advance To-dos** ➔ Select **[`Orkas-AI/Orkas`](https://github.com/Orkas-AI/Orkas) (`★ 7,702`, `509 forks`, `MIT`)**.
   - **Plain-English Mechanism**: The **Commander** splits multi-disciplinary goals into project To-dos, delegates steps across its 16 built-in specialists and your installed coding agents (`Claude Code`, `Codex`, `OpenCode`, `OpenClaw`, `Hermes-Agent`), advances through tasks automatically, and runs recurring schedules.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Azure AI Foundry + ACA Browser Pool + Cosmos DB, Path B), and Metered Cloud Browser APIs + Departmental SaaS Bots (Path A)?

- **Four-Layer Open-Source Desktop Commander, Cross-Device Jev Hub, Reasoning Memory & Self-Hosted Browser API Stack (Path C)**:
  1. **16-Specialist Commander & Auto-Advance Layer ➔ `Orkas-AI/Orkas`**: Decomposes business goals into multi-specialist project To-dos and scheduled automations.
  2. **Cross-Device Task Board & `Jev` Typed Decision Layer ➔ `YaoApp/yao` (`v2.0`)**: Coordinates workspaces across desktop/mobile/server nodes using `Jev` confidence-scored routing and built-in `DeepSeek Harness`.
  3. **Peer-Centric Asynchronous Reasoning Memory Layer ➔ `plastic-labs/honcho` (`v3.8.0`)**: Continuously updates user, customer, and agent peer representations in the background.
  4. **Self-Hosted Stealth Browser API & Replay Sandbox Layer ➔ `steel-dev/steel-browser`**: Serves authenticated, proxy-rotated CDP browser sessions and Markdown/PDF extraction to all research and e-commerce agents.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry + ACA + Azure Cosmos DB** when your organization requires globally distributed managed database SLAs and zero-ops cloud container scaling (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **zero per-minute browser API charges, multi-peer reasoning memory, fast `Jev` typed routing decisions, and a 16-specialist desktop team**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Browser Sandbox & Reasoning Memory Provisioning (`steel-browser` + `honcho`)**:
   - Deploy `ghcr.io/steel-dev/steel-browser` for self-hosted CDP/Markdown web extraction and start `plastic-labs/honcho` (`honcho start --setup` + `honcho doctor`) to persist multi-peer session representations.
2. **Stage 2 — Cross-Device Workspace & `Jev` Gating (`YaoApp/yao` `v2.0`)**:
   - Connect workstation and server nodes to `Yao Agents v2.0`, using `Jev` to evaluate task confidence thresholds before dispatching long-running jobs to `DeepSeek Harness`.
3. **Stage 3 — Multi-Specialist Deliverable Execution (`Orkas-AI/Orkas`)**:
   - Use `Orkas` Commander to chain `DeepResearcher`, `SeoGeoAgent`, `StockAnalyser`, `OfficeWorker`, and `VideoStudio` over `Steel Browser` and `Honcho` memory, delivering finished reports, slide decks, and videos for human sign-off.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Never Perform an In-Place Upgrade from `Yao 1.0` to `Yao 2.0`**: As explicitly warned in `YaoApp/yao`'s README (`BREAKING.md`) and canonical agent guide (Issue `#1595`), **Yao 2.0 is not backward compatible with 1.0**; provision `v2.0` as a clean side-by-side environment and migrate workflows explicitly.
  2. **Isolate `plastic-labs/honcho` (`AGPL-3.0`) Behind Its Python/TypeScript SDKs**: While `honcho-ai` and `@honcho-ai/sdk` connect cleanly from application code, the core FastAPI server is licensed under **`AGPL-3.0`**; run the server as an unmodified internal memory microservice.
  3. **Gate `steel-dev/steel-browser`'s `:3000` API and Live Viewer Behind Internal Auth**: Because `steel-browser` exposes full CDP control and live session replay on port `3000`, place it behind an authenticated internal gateway and enforce automatic session idle timeouts.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 11 (R1075 Milestone) Honcho + Yao v2.0 + Steel Browser + Orkas Architecture](../../../assets/github-ai-radar-2026-12-07-r11-r1075-honcho-yao-steelbrowser-orkas.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Reasoning Memory, Cross-Device Jev Hub, Browser API & 16-Specialist Team Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Globally replicated cloud NoSQL & managed container pools" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + ACA + Cosmos DB)"]
    B -- "Reasoning-first memory modeling evolving users/agents & multi-peer perspectives" --> D["Select plastic-labs/honcho v3.8.0<br/>(AGPL-3.0 Service · ★8,416 · Store-Reason-Query + honcho doctor)"]
    B -- "Cross-device Kanban workspaces with built-in DeepSeek Harness & Jev typed decisions" --> E["Select YaoApp/yao v2.0<br/>(Go · ★8,380 · Jev System-1 Confidence Routing + DSH · ⚠️ v2.0 Breaking)"]
    B -- "Self-hosted browser API with stealth, proxy rotation, live replay UI & Markdown API" --> F["Select steel-dev/steel-browser<br/>(Apache-2.0 · ★8,075 · Docker API+UI + Playwright/Puppeteer CDP)"]
    B -- "Desktop Commander coordinating 16 built-in specialists & local coding CLIs" --> G["Select Orkas-AI/Orkas<br/>(MIT · ★7,702 · Commander + 16 Specialists + Auto-Advance To-Dos)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph DesktopTeam["1. 16-Specialist Desktop Commander"]
        ORK["Orkas-AI/Orkas (MIT · ★7.7k)<br/>Commander + 16 Specialists · Auto-Advance To-Dos · Schedules"]
    end

    subgraph ControlHub["2. Cross-Device Jev &amp; DSH Hub"]
        ORK --> YAO["YaoApp/yao v2.0 (Go · ★8.3k)<br/>Isolated Node Workspaces · Jev Typed Decisions · DeepSeek Harness"]
    end

    subgraph Memory["3. Peer-Centric Reasoning Memory"]
        YAO --> HON["plastic-labs/honcho v3.8.0 (AGPL-3.0 · ★8.4k)<br/>Store → Reason → Query · Multi-Peer Representations"]
    end

    subgraph BrowserAPI["4. Self-Hosted Stealth Browser API"]
        YAO --> STL["steel-dev/steel-browser (Apache-2.0 · ★8.0k)<br/>CDP/Playwright · Proxy/Stealth · Markdown/PDF + Replay UI"]
        HON --> STL
    end
```

### 3.3 End-to-End Commander Goal Decomposition, `Jev` Confidence Routing, Steel Web Extraction & Honcho Reasoning Sequence

```mermaid
sequenceDiagram
    participant Biz as Business Lead / Architect
    participant Ork as Orkas Commander (16 Specialists)
    participant Yao as Yao Agents v2.0 (Jev + DSH Hub)
    participant Stl as steel-dev/steel-browser (Browser API)
    participant Hon as plastic-labs/honcho (Reasoning Memory)

    Biz->>Ork: 1. Submit composite goal (Market Research + SEO/GEO Audit + Slide Deck + Promo Video)
    Ork->>Yao: 2. Create Auto-advance To-dos; Yao Jev model returns typed confidence routing decisions
    Yao->>Stl: 3. Dispatch SeoGeoAgent & E-Commerce specialists to scrape via Steel Browser API
    Stl-->>Ork: 4. Return clean Markdown/PDFs; OfficeWorker, PptMaker & VideoStudio build deliverables
    Ork->>Hon: 5. Store session trace in Honcho; background Reason queue updates peer representations
    Hon-->>Biz: 6. Deliver verified reports, PPTX & live Steel replay links on Yao Task Board
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `plastic-labs/honcho` (`★ 8,416`) | `YaoApp/yao` (`★ 8,380`) | `steel-dev/steel-browser` (`★ 8,075`) | `Orkas-AI/Orkas` (`★ 7,702`) | Cloud Managed PaaS (`Foundry + ACA + Cosmos DB`) | Metered Browser Cloud + Departmental SaaS Bots (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Reasoning-first, peer-centric memory infrastructure (`v3.8.0`) | Cross-device agent workspace hub with `Jev` & DeepSeek Harness | Self-hosted browser API, stealth sandbox & live replay UI | Local-first desktop Commander with 16 built-in specialist agents | Managed cloud agent orchestration, NoSQL & container pools | Per-minute cloud browser APIs + siloed SaaS bots |
| **Key Quantified Metric** | **`★ 8,416`; `Store-Reason-Query` + multi-peer theory of mind** | **`★ 8,380`; Desktop/Android/Web + `Jev` typed confidence** | **`★ 8,075` (`1,027 forks`); Docker API+UI + stealth/proxies** | **`★ 7,702`; `1` Commander + `16` built-in specialists + `30+` hub** | 99.9% SLA, global multi-region DB, Entra ID RBAC | High metered browser bills, lost session state, manual glue |
| **Best-Fit Scenario** | Long-horizon user/agent modeling & cross-CLI reasoning memory | Managing isolated workspaces across devices with typed routing | High-volume authenticated web scraping, PDF/MD extraction & replay | End-to-end research, SEO/GEO, finance, e-commerce & media deliverables | Enterprises standardized on Azure managed cloud infrastructure | Small teams running low-volume ad-hoc web tasks |
| **License** | `AGPL-3.0` (Server) / Open SDKs | Custom Open Source (`YaoApp`) | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` nodes/storage + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,500.00` SaaS/API + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`plastic-labs/honcho` `★ 8,416`, `YaoApp/yao` `★ 8,380`, `steel-dev/steel-browser` `★ 8,075`, and `Orkas-AI/Orkas` `★ 7,702`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Architectural Specifications (`anonymized_reported`, `independently_reproduced=false`)**: `plastic-labs/honcho` (`v3.8.0`)'s `Store -> Reason -> Query` loop and multi-peer perspective modeling, `YaoApp/yao` (`v2.0`)'s DeepSeek Harness and `Jev` System-1 typed confidence integration (`BREAKING.md`), `steel-dev/steel-browser`'s CDP/stealth/proxy/replay architecture, and `Orkas-AI/Orkas`'s Commander + 16 specialist roster are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise AI product, e-commerce, and web automation team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Metered Browser API & Bot SaaS Spend | Monthly Anti-Bot Debugging, State Loss & Manual Handoff Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Metered Cloud Browser APIs + Memory & Departmental Bot SaaS** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + ACA + Cosmos DB`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`Honcho` + `Yao v2.0` + `Steel Browser` + `Orkas`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`Yao v2.0` Side-by-Side Migration & `Jev` Thresholds]** Review `BREAKING.md` and Issue `#1595` before deploying `YaoApp/yao` `v2.0` (never upgrade `v1.0` in place), and configure `Jev` confidence thresholds for automated task board routing.
- [ ] **[`Steel Browser` Gateway Auth & Lifecycle Cleanup]** Protect `steel-dev/steel-browser`'s `:3000` API and live session viewer behind internal authentication and enable automatic idle session cleanup.
- [ ] **[`Honcho v3.8.0` `honcho doctor` & `AGPL-3.0` Boundary]** Validate local or self-hosted `plastic-labs/honcho` deployments with `honcho doctor` and keep the `AGPL-3.0` FastAPI server isolated as an internal memory service accessed via the Python/TS SDKs.
- [ ] **[`Orkas` Auto-Advance Review Checkpoints]** Configure `Orkas-AI/Orkas` projects so Auto-advance To-dos pause for human review before publishing external e-commerce catalog mutations or customer-facing reports.
