# [🏆 R1070 Milestone] AI-Native Business System Core (`nocobase/nocobase`), Structure-First On-Demand Layout Rust Browser (`lexmount/moli`), YC Multiplayer Team Agent Harness (`yc-software/qm`) & 18-Source to 22-Target Skill Compiler (`yusufkaraaslan/Skill_Seekers`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 6 / Cumulative Round `R1070` Milestone)
> **Covered Repositories**: [`nocobase/nocobase`](https://github.com/nocobase/nocobase) (**`★ 25,161`**, `2,974 forks`, NocoBase License, TypeScript: **NocoBase Core** [Node.js 24+], the open-source application foundation for AI business system development that initializes every app with **30+ production-verified building blocks** [RBAC permissions, authentication, workflow engines, approvals, file storage], synchronized `AGENTS.md` architecture rules, versioned development skills, and built-in 24/7 business agents operating under owner permissions and audit logs) · [`lexmount/moli`](https://github.com/lexmount/moli) (**`★ 24,969`**, `736 forks`, `Apache-2.0`, Rust: Product Hunt `#1` **"Structure first. Pixels on demand."** headless browser for AI agents supporting CLI, CDP, WebDriver Classic, and WebDriver BiDi across Linux, macOS, and Windows; extracts `--dump markdown` or `--dump semantic_tree_text` without pixel layout overhead by default and enables `--layout` on demand for PNG/PDF rendering) · [`yc-software/qm`](https://github.com/yc-software/qm) (**`★ 16,482`**, `2,038 forks`, `MIT`, TypeScript: Y Combinator's open-source multiplayer agent harness for teams in **Slack and on the Web** [`@yc-software/qm`, Node 24.15+, Postgres-backed sessions/memory/queue, `Pi` multi-provider agent loop], giving every user and channel an isolated durable sandbox, scoped memory, keychain view, scheduled crons, webhooks, and admin-gated org skill promotion) · [`yusufkaraaslan/Skill_Seekers`](https://github.com/yusufkaraaslan/Skill_Seekers) (**`★ 15,426`**, `1,582 forks`, `MIT`, Python: `v3.9.0` AI data layer and skill compiler with **40 MCP tools** and **3,900+ passing tests** that ingests **18 source types** [docs websites, GitHub repos, local codebases via `skill-seekers scan`, PDF, Word, PowerPoint, EPUB, Jupyter, OpenAPI, video, wikis] and exports to **22 AI & RAG targets**)
> **Core Enterprise Scenarios**: Enterprise engineering and digital transformation teams scaling AI-built business applications and team-wide agents face four major bottlenecks: **(1) letting coding agents generate authentication, RBAC permissions, and approval workflows from scratch on every project causes severe architecture drift and security edge cases; (2) running full pixel layout and rasterization on every scraped web page wastes CPU/RAM when agents only need structured semantic trees; (3) single-player coding CLIs and vendor-hosted bots lack per-user and per-channel sandbox/keychain isolation inside corporate VPCs; and (4) manually converting internal docs, OpenAPI specs, PDFs, and codebases into format-specific skills across 20+ AI tools and RAG pipelines creates massive maintenance overhead**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To prevent coding agents from reinventing brittle auth/RBAC/workflow code and eliminate multi-session architecture drift when building enterprise business systems** ➔ Select **[`nocobase/nocobase`](https://github.com/nocobase/nocobase) (`★ 25,161`, `2,974 forks`, NocoBase License)**.
   - **Plain-English Mechanism**: **NocoBase Core** provides 30+ battle-tested foundational modules, a single project structure governed by `AGENTS.md`, versioned development skills, and in-app 24/7 business agents that execute operational work inside the application's permission and audit boundaries.
2. **To run a Rust headless browser that extracts Markdown and semantic trees with zero pixel-layout overhead by default, enabling pixel rendering (`--layout`) only when screenshots or PDFs are needed** ➔ Select **[`lexmount/moli`](https://github.com/lexmount/moli) (`★ 24,969`, `736 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Built around *"Structure first. Pixels on demand."* `moli fetch --dump semantic_tree_text` returns a compact model-ready semantic tree without paying full layout/raster costs, while `--layout --dump screenshot` or `pdf` activates full geometry rendering on demand via CLI, CDP, WebDriver Classic, or BiDi.
3. **To deploy an always-on, self-hosted multiplayer agent harness across Slack and the Web where every user and channel gets an isolated durable sandbox, scoped memory, and keychain** ➔ Select **[`yc-software/qm`](https://github.com/yc-software/qm) (`★ 16,482`, `2,038 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Powered by Postgres and the multi-provider `Pi` agent loop, `QM` lets individuals customize personal agents while collaborating in shared Slack channels, complete with per-scope durable sandboxes, scheduled crons, inbound webhooks, and admin-gated skill promotion.
4. **To automatically scan codebases and compile 18 enterprise knowledge formats (Docs, Git, PDF, DOCX, PPTX, OpenAPI, Video) into ready-to-use packages for 22 AI & RAG platforms** ➔ Select **[`yusufkaraaslan/Skill_Seekers`](https://github.com/yusufkaraaslan/Skill_Seekers) (`★ 15,426`, `1,582 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `Skill Seekers v3.9.0` provides `skill-seekers scan` (AI-driven framework/codebase detection) and **40 MCP tools** (`3,900+` passing tests) to ingest 18 source types once and package them for 22 targets (Claude, Gemini, OpenAI, Cursor, Windsurf, Cline, LangChain, LlamaIndex, Pinecone).

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Copilot Studio + Power Platform + ACA, Path B), and Custom Boilerplate + Per-Seat Vendor Team Bots (Path A)?

- **Four-Layer Open-Source Business Core, Multiplayer Harness, Skill Compiler & On-Demand Browser Stack (Path C)**:
  1. **18-Source Knowledge & Codebase Skill Compiler Layer ➔ `yusufkaraaslan/Skill_Seekers`**: Scans internal repositories, OpenAPI specs, and enterprise documents to emit validated multi-target skill packages.
  2. **Multiplayer Slack/Web Team Harness Layer ➔ `yc-software/qm`**: Hosts always-on team agents in Slack and on the Web with per-user/per-room sandboxes and admin-promoted skills.
  3. **Structure-First On-Demand Browser Layer ➔ `lexmount/moli`**: Provides `moli-webfetch` (`semantic_tree_text` / `markdown`) and on-demand `--layout` visual capture over CLI/CDP/BiDi.
  4. **30+ Block AI Business System Foundation Layer ➔ `nocobase/nocobase`**: Runs core business applications where coding agents extend 30+ pre-built RBAC/workflow blocks under `AGENTS.md` governance.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Microsoft Copilot Studio + Power Platform + Azure Container Apps** when your organization is standardized on M365/Dataverse and prefers zero-ops managed SaaS/PaaS (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you require **full source control over internal business applications, VPC-hosted multi-model Slack/Web team agents, automated 18-source skill compilation, and low-footprint structure-first browser automation**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Automated Project Scan & Skill Packaging (`yusufkaraaslan/Skill_Seekers`)**:
   - Run `skill-seekers scan` on internal repositories and `skill-seekers create` on OpenAPI/PDF/Confluence sources to generate standardized skill bundles.
2. **Stage 2 — Org-Governed Multiplayer Agent Deployment (`yc-software/qm` + `lexmount/moli`)**:
   - Deploy `yc-software/qm` backed by internal Postgres, promote verified skills to the organization scope, and equip per-scope sandboxes with `lexmount/moli` for fast structure-first web extraction.
3. **Stage 3 — Governed Business System Delivery (`nocobase/nocobase`)**:
   - Coding agents build and evolve business workflows on top of `NocoBase Core`'s 30+ modules and `AGENTS.md` rules, while in-app business agents execute 24/7 tasks under RBAC audit trails.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Review the Custom `NocoBase License` Before Commercial White-Labeling**: While `nocobase/nocobase` is open-source for internal enterprise applications, it uses the custom **NocoBase License** (`NOASSERTION` in GitHub SPDX); verify commercial licensing terms before removing branding or offering multi-tenant commercial resale.
  2. **Enforce Scope-Level Keychain Isolation in `yc-software/qm`**: Keep personal API keys and high-privilege credentials in individual or restricted project scopes rather than public Slack channel scopes, and require admin approval before promoting user-created skills org-wide.
  3. **Use `moli fetch --dump semantic_tree_text` by Default**: Reserve `--layout` in `lexmount/moli` strictly for tasks that require visual PNG screenshots, full-page captures, or paginated PDFs so text/DOM tasks run without layout overhead.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 6 (R1070 Milestone) NocoBase + Moli + YC QM + Skill Seekers Architecture](../../../assets/github-ai-radar-2026-12-07-r6-r1070-nocobase-moli-qm-skillseekers.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Business System Core, Multiplayer Team Harness, Rust Browser & Skill Compiler Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Turnkey M365/Dataverse low-code apps & bots with zero server ops" --> C["Select Cloud Managed PaaS<br/>(Copilot Studio + Power Platform + ACA)"]
    B -- "30+ pre-built RBAC/workflow blocks + AGENTS.md rules to stop AI architecture drift" --> D["Select nocobase/nocobase<br/>(NocoBase Lic · ★25,161 · NocoBase Core + In-App 24/7 Business Agents)"]
    B -- "Structure-first Rust headless browser with on-demand --layout pixel rendering" --> E["Select lexmount/moli<br/>(Apache-2.0 · ★24,969 · semantic_tree_text + CLI/CDP/WebDriver BiDi)"]
    B -- "Self-hosted multiplayer Slack & Web agent harness with per-scope sandboxes" --> F["Select yc-software/qm<br/>(MIT · ★16,482 · Postgres + Pi Loop + Scoped Memory/Keychain/Crons)"]
    B -- "Compile 18 doc/code/video source types into skills for 22 AI & RAG targets" --> G["Select yusufkaraaslan/Skill_Seekers<br/>(MIT · ★15,426 · v3.9.0 · 40 MCP Tools + 3,900+ Tests)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Compiler["1. 18-Source Skill Compiler Layer"]
        SS["yusufkaraaslan/Skill_Seekers (MIT · ★15.4k)<br/>18 Source Types · skill-seekers scan · 40 MCP Tools · 22 Targets"]
    end

    subgraph TeamHarness["2. Multiplayer Slack/Web Harness Layer"]
        SS --> QM["yc-software/qm (MIT · ★16.4k)<br/>Postgres + Pi Loop · Per-Scope Sandboxes · Admin Skill Promotion"]
    end

    subgraph Browser["3. Structure-First Rust Browser Layer"]
        QM --> MOLI["lexmount/moli (Apache-2.0 · ★24.9k)<br/>semantic_tree_text Default · On-Demand --layout PNG/PDF"]
    end

    subgraph BizCore["4. 30+ Block Business System Layer"]
        QM --> NB["nocobase/nocobase (★25.1k · Node 24+)<br/>30+ RBAC/Workflow Blocks · AGENTS.md Rules · In-App Agents"]
        MOLI --> NB
    end
```

### 3.3 End-to-End Skill Compilation, Multiplayer Channel Execution & Business App Delivery Sequence

```mermaid
sequenceDiagram
    participant Team as Engineering & Ops Team (Slack / Web)
    participant Seek as yusufkaraaslan/Skill_Seekers (v3.9.0)
    participant Qm as yc-software/qm (Multiplayer Harness)
    participant Moli as lexmount/moli (Rust Browser)
    participant Noco as nocobase/nocobase (NocoBase Core)

    Team->>Seek: 1. Run skill-seekers scan & create across 18 internal doc/code/OpenAPI sources
    Seek-->>Qm: 2. Package validated skills & promote to org scope via QM admin gate
    Team->>Qm: 3. Collaborate with QM agent in shared Slack channel & isolated sandbox
    Qm->>Moli: 4. Fetch external/internal web state via moli fetch --dump semantic_tree_text
    Qm->>Noco: 5. Build & update business logic on NocoBase Core's 30+ RBAC/workflow blocks
    Noco-->>Team: 6. Run released business system with 24/7 in-app agents under owner ACLs
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `nocobase/nocobase` (`★ 25,161`) | `lexmount/moli` (`★ 24,969`) | `yc-software/qm` (`★ 16,482`) | `yusufkaraaslan/Skill_Seekers` (`★ 15,426`) | Cloud Managed PaaS (`Copilot Studio + Power Platform`) | Custom AI Boilerplate + Vendor Team Bot SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | AI-native business app foundation with 30+ RBAC/workflow blocks | Structure-first, on-demand pixel layout Rust headless browser | Multiplayer Slack & Web team agent harness with scoped sandboxes | 18-source to 22-target AI skill & RAG data compiler (`v3.9.0`) | Managed low-code business apps & enterprise chat bots | Scratch-generated auth/workflow code + per-seat cloud bots |
| **Key Quantified Metric** | **`★ 25,161`; `30+` building blocks + synced `AGENTS.md` skills** | **`★ 24,969`; zero-layout semantic trees + CLI/CDP/BiDi** | **`★ 16,482` (`2,038 forks`); Postgres + `Pi` loop + per-room sandboxes** | **`★ 15,426`; `18` sources ➔ `22` targets + `40` MCP tools + `3,900+` tests** | 99.9% SLA, native M365/Entra integration, zero host ops | Severe architecture drift, high pixel-render RAM, steep seat fees |
| **Best-Fit Scenario** | Building maintainable CRM/ERP/approval systems with coding agents | High-speed Markdown/semantic-tree web extraction & on-demand PDFs | VPC-hosted multiplayer team agents across Slack channels & Web | Compiling docs, repos, PDFs, PPTs & videos into cross-agent skills | Enterprises standardized on Microsoft Power Platform & Teams | Ad-hoc teams regenerating boilerplate per project |
| **License** | `NocoBase License` | `Apache-2.0` | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Eng Team)** | **`$300.00/mo` combined stack** (`$60.00` Postgres/infra + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,500.00` SaaS/VM + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`nocobase/nocobase` `★ 25,161`, `lexmount/moli` `★ 24,969`, `yc-software/qm` `★ 16,482`, and `yusufkaraaslan/Skill_Seekers` `★ 15,426`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `nocobase/nocobase`'s `30+` building blocks, `lexmount/moli`'s on-demand `--layout` architecture, `yc-software/qm`'s Postgres + `Pi` per-scope sandbox model, and `yusufkaraaslan/Skill_Seekers` (`v3.9.0`)'s `18` source types, `22` export targets, `40` MCP tools, and `3,900+` passing tests are cited from upstream documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise AI business systems and team collaboration organization** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Vendor Bot SaaS & Browser VM Spend | Monthly Architecture Drift Rework, Manual Skill Packaging & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Scratch-Generated Boilerplate + Per-Seat Vendor Team Bots** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Copilot Studio + Power Platform`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`nocobase` + `moli` + `yc-software/qm` + `Skill_Seekers`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`NocoBase Core` License & 30+ Block Governance]** Verify compliance with the `NocoBase License` for internal vs. external commercial deployments, and enforce `AGENTS.md` rules so coding agents reuse the 30+ built-in RBAC/workflow modules.
- [ ] **[`Moli` Structure-First Default Policy]** Configure agent web-fetch tools to use `moli fetch --dump semantic_tree_text` or `--dump markdown` by default, enabling `--layout` only when visual PNGs or PDFs are explicitly required.
- [ ] **[`YC QM` Scope Keychain & Skill Promotion Gates]** Isolate secrets inside personal or project-scoped keychains in `yc-software/qm`, and require administrator sign-off before promoting shared skills to the organization scope.
- [ ] **[`Skill_Seekers` Automated CI Skill Packaging]** Run `skill-seekers scan` and `skill-seekers package` in CI so updates to internal repos, OpenAPI specs, and docs automatically refresh skill bundles across all 22 supported targets.
