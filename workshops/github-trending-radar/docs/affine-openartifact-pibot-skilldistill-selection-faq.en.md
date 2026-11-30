# Local-First Hyper-Fused Knowledge Base (`toeverything/AFFiNE`), 9-Type Plain-File Editable Artifacts (`JimLiu/open-artifact`), Desktop Multi-Agent Team (`w01fb0ss/PiBot`) & Teacher-Student Session Distillation (`sybil-solutions/skill-distill`) Enterprise Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & End-to-End Integration Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)  
> **Coverage Date & Round**: 2026-11-30 Night Round 5 (Cumulative Round **930** `R930`)  
> **Primary Covered Repositories**:
> - **`toeverything/AFFiNE`**: **`+535 ★ today` (Trending `#12`)** · `★ 80,678` · `6,024 forks` · `TypeScript` (Privacy-focused, local-first open-source Notion + Miro alternative merging structured docs, edgeless canvas whiteboards, and multi-view databases)
> - **`JimLiu/open-artifact`**: `★ 834` · **`64 ★/d` (13-Day Breakout `#22`)** · `82 forks` · `Apache-2.0` · `TypeScript` (Open, agent- and model-agnostic local plain-file artifacts across 9 deliverable types with browser editing, inline commenting, and `"Send to agent"` round-trip feedback)
> - **`w01fb0ss/PiBot`**: `★ 759` · **`84 ★/d` (9-Day Breakout `#23`)** · `111 forks` · `Apache-2.0` · `TypeScript` (Local-first desktop and Android multi-agent team built on `pi` featuring coordinator group chats, `@anthropic-ai/sandbox-runtime` policy gating, audit logs, and automated routines)
> - **`sybil-solutions/skill-distill`**: `★ 1,083` · **`120 ★/d` (9-Day Breakout `#17`)** · `101 forks` · `MIT` · `Python` (Teacher-Student session distillation engine that turns a successful frontier Claude Code / Codex session into a reusable `SKILL.md` verified across 3 clean `tmux` trials for open-weight models)  
> **Reading Time**: ~8 minutes | **Target Audience**: Enterprise Knowledge & Collaboration Architects, AI Productivity Platform Leads, Developer Experience & Automation Directors, CISOs, FinOps Architects

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

In plain language, before diving into CRDT storage blocks or `tmux` trial harnesses, here is what these four projects do, what enterprise problems they solve, and how to choose between them and commercial SaaS suites:

1. **The End-to-End Enterprise Value Chain They Solve**:
   - When enterprises roll out AI-powered knowledge work and team automation (**Knowledge Capture → Interactive Deliverable Generation → Multi-Agent Task Execution → Cost-Effective Skill Reuse**), four structural bottlenecks inflate costs and slow adoption:
     1. **Fragmented Docs vs. Whiteboards & High Per-Seat SaaS Bills**: Teams pay separate per-user subscriptions for Notion (structured docs/tables) and Miro (infinite whiteboards), manually copying context between them while storing sensitive architecture and strategy docs in third-party clouds;
     2. **One-Way, Uneditable Agent Outputs**: When a coding agent generates a slide deck, dashboard, spreadsheet, or UI mockup, business stakeholders cannot easily tweak a cell formula, drag a sticky note, or pin a comment to a specific chart element and send that feedback directly back into the agent's session;
     3. **Single-Agent Silos Without Desktop Sandboxing or Mobile Approvals**: Real workflows require named specialist bots (researcher, analyst, developer, writer) collaborating in a group chat under a coordinator plan, with every shell command and outbound request gated by a local sandbox and approvable from desktop or mobile;
     4. **Burning Frontier Model Quota on Repeated Tasks**: After a senior engineer uses a frontier model (Claude Opus / Codex) to solve a complex workflow once, repeating that workflow daily still burns frontier token budgets because the procedural know-how was never distilled into a verified skill for a 10x cheaper open-weight model.
   - Tonight's Round 5 (`R930`) cohort forms a complete **Local-First Knowledge + Bidirectional Plain-File Artifacts + Sandboxed Multi-Agent Team + Frontier-to-Open-Weight Skill Distillation** stack:
     - **Unify Docs, Whiteboards & Databases Locally with `toeverything/AFFiNE`**: An `80.6K+ Star` local-first open-source workspace where rich-text documents, multi-view tables, mind maps, and presentation slides coexist on a single edgeless canvas backed by local disk persistence and optional self-hosted sync.
     - **Turn Agent Outputs into 9 Bidirectional Editable Deliverables with `JimLiu/open-artifact`**: Rebuilt from `baoyu-design` as an open Apache-2.0 standard across **9 artifact types** (`Slides`, `Design`, `Design System`, `Whiteboard`, `Sheets`, `Data`, `Docs`, `Motion`, `Page`). Any agent (Claude Code, Codex, Cursor, Copilot, or custom apps via `@open-artifact/harness-kit` / `--stdio`) writes plain local files (`project/deck.json`, `sheet/sheet.json`, `db/dash/meta.json`); a local daemon renders an interactive browser editor where users edit, comment, export (`PDF/PPTX/XLSX/MP4`), and click **`"Send to agent"`** to route structured comments straight back into the active agent session.
     - **Orchestrate a Sandboxed Desktop & Mobile Bot Team with `w01fb0ss/PiBot`**: An Apache-2.0 local-first desktop (macOS/Windows/Linux) and Android app built on the `pi` agent kernel. Users create named Bots with distinct roles, models, and folder permissions, collaborate in coordinator-led group chats, gate every tool call through a unified policy engine and **`@anthropic-ai/sandbox-runtime`** with full outbound audit logging, and run scheduled or folder-triggered routines with zero vendor telemetry.
     - **Distill Frontier Sessions into Verified Open-Weight Skills with `sybil-solutions/skill-distill`**: At the end of a successful Claude Code or Codex (**Teacher**) session, `skill-distill` extracts the clean reference trajectory, writes a specialized `SKILL.md` for a target **Student** harness and open-weight model (e.g., `omp` with DeepSeek-V4.1-Flash), and runs **3 independent trials per version** in isolated `tmux` sandboxes (with Student global context disabled), automatically fixing the first divergence point until the student reproduces the reference across all 3 trials.
2. **One-Sentence Selection Verdict**:
   - **Choose Commercial Cloud Suites (Microsoft 365 Copilot + Loop + Copilot Studio or Notion Business + Miro Enterprise)** when your organization is 100% cloud-standardized on M365/SaaS seats, requires zero local daemon or sandbox management, and accepts recurring per-seat licensing;
   - **Choose the Local-First Hybrid Stack (`AFFiNE` + `open-artifact` + `PiBot` + `skill-distill`)** for **20–200+ person product engineering, strategy, data analytics, and AI operations teams**, cutting monthly TCO for a 40-person organization from **$9,000.00/mo to $300.00/mo (net savings of -$8,700.00/mo or -96.67%)** while achieving 100% local plain-file ownership, bidirectional browser-to-agent artifact editing, sandboxed multi-agent execution, and 3-trial verified open-weight skill distillation.

---

## ② 🎯 Customer & Solution Architect Deep-Dive Q&A (Scenarios, Architecture & Trade-offs)

### Q1: [Business Scenarios & Selection Boundaries] What concrete enterprise bottlenecks do these four projects solve, and when should an architect deploy them vs. buying commercial SaaS or managed cloud services?

**A: Evaluate the selection boundary across four operational layers:**

1. **Layer 1: Unified Knowledge Base & Visual Architecture Planning (`toeverything/AFFiNE` vs. Notion + Miro SaaS vs. Microsoft Loop)**
   - **Enterprise Pain Point**: Maintaining architecture diagrams in Miro and specs/databases in Notion doubles per-seat SaaS costs and creates constant synchronization drift, while storing pre-announcement product specs on multi-tenant SaaS clouds triggers enterprise data-sovereignty reviews.
   - **When to Choose `AFFiNE`**: When teams want **docs, edgeless whiteboards, and multi-view tables fused into a single local-first CRDT workspace** where any canvas block turns into a structured page or slide deck and all primary data lives on local disk or a self-hosted sync server.
   - **When to Choose Microsoft Loop / SharePoint**: When governance relies strictly on Microsoft Purview sensitivity labels and native Teams channel co-authoring without edgeless whiteboard needs.

2. **Layer 2: Interactive Human-in-the-Loop Agent Deliverables (`JimLiu/open-artifact` vs. Closed Web Artifacts vs. Static File Dumps)**
   - **Enterprise Pain Point**: Web-based chat artifacts are locked inside a single vendor's browser tab and only render basic single-file HTML/React previews, whereas local CLI agents dump raw files on disk without giving non-technical stakeholders a visual editor to tweak formulas, adjust slide layouts, or pin frame-accurate review comments.
   - **When to Choose `open-artifact`**: Whenever teams need **agent-agnostic, model-agnostic local deliverables across 9 rich formats** (`Slides` with PPTX/PDF export, `Sheets` with full formula engine & XLSX/CSV export, `Data` dashboards with explicit `Sources` lineage, `Design`, `Design System`, `Whiteboard`, `Docs`, `Motion`, and `Page`) where human edits and inline comments round-trip back into Claude Code, Codex, Cursor, or Copilot via `"Send to agent"`.
   - **When to Choose Enterprise BI (Power BI / Fabric)**: For governed enterprise-wide financial reporting requiring centralized semantic models and row-level security (RLS).

3. **Layer 3: Multi-Agent Desktop Collaboration & Sandboxed Execution (`w01fb0ss/PiBot` vs. Single-Agent CLI vs. Cloud-Only Agent Builders)**
   - **Enterprise Pain Point**: Single-agent CLIs lack multi-role group coordination and mobile approval workflows, while cloud-only bots cannot safely inspect local folders, drive authenticated local browser tabs, or enforce OS-level command sandboxing.
   - **When to Choose `PiBot`**: When deploying a **local-first team of named Bots** (developer, researcher, analyst, writer) that collaborate in coordinator-planned group chats, execute commands inside **`@anthropic-ai/sandbox-runtime`** with a unified policy engine and full outbound audit log, surface background progress via Desktop Live Island, and allow remote approvals from Android via a self-hostable Cloudflare Worker relay (`apps/relay`).
   - **When to Choose Microsoft Copilot Studio**: For cloud-hosted enterprise IT/HR helpdesk bots embedded inside Microsoft Teams that only call REST connectors and never touch local workstations.

4. **Layer 4: Frontier-to-Open-Weight Procedural Distillation (`sybil-solutions/skill-distill` vs. Repeated Frontier API Calls vs. Weight Fine-Tuning)**
   - **Enterprise Pain Point**: Fine-tuning model weights requires hundreds of curated trajectories and GPU training pipelines that break whenever tools change; conversely, running frontier models for every routine task burns thousands of dollars per month.
   - **When to Choose `skill-distill`**: Whenever a frontier **Teacher** (Claude Code or Codex) completes a high-value task and you want to automatically distill its decision logic, traps, and verification checks into a zero-weight-training `SKILL.md` for an open-weight **Student** (e.g., `omp`, `pi`, or `opencode` running DeepSeek-V4.1-Flash), validated across **3 clean `tmux` trials per skill version** before human sign-off (`accept`).

---

### Q2: [End-to-End Integration Architecture] How do `AFFiNE`, `open-artifact`, `PiBot`, and `skill-distill` integrate into a unified enterprise knowledge, deliverable, and agent operations platform?

**A: Implement a 4-Layer Local-First Enterprise Knowledge, Artifact & Skill Evolution Architecture:**

1. **Layer 1: Local-First Hyper-Fused Knowledge & Context Plane (`toeverything/AFFiNE`)**
   - Store product specs, architecture whiteboards, and structured backlog tables in `AFFiNE`, mounting synchronized local workspace folders as read-only knowledge libraries inside `PiBot` and IDE coding agents.

2. **Layer 2: Sandboxed Multi-Agent Group Orchestration Plane (`w01fb0ss/PiBot` + `@anthropic-ai/sandbox-runtime`)**
   - Configure role-specific Bots in `PiBot` (`Researcher`, `Analyst`, `Designer`, `Builder`) with scoped working folders and model bindings.
   - **Coordinator Plan & Policy Gate**: Group chat tasks are decomposed by the group coordinator and presented for human confirmation; every shell command, file write, browser tab interaction, and outbound request passes through the unified policy engine and `@anthropic-ai/sandbox-runtime` sandbox, logging every action to the local audit trail and routing high-risk approvals to Desktop Live Island or the Android companion app.

3. **Layer 3: 9-Type Plain-File Interactive Deliverable & Feedback Bus (`JimLiu/open-artifact`)**
   - Agents emit standardized plain-file artifact folders (`project/deck.json`, `sheet/sheet.json`, `db/dash/meta.json`, `project/design-system.json`) via the `/open-artifact` skill or `@open-artifact/harness-kit` (`open-artifact harness --stdio`).
   - The local daemon serves interactive editors at `http://127.0.0.1:<port>/a/<id>` (with `Sources` lineage verification on `Data` dashboards). Stakeholders edit content directly, pin contextual comments, click **`"Send to agent"`** to trigger targeted agent revisions, and export final assets to `PPTX`, `PDF`, `XLSX`, or `MP4`.

4. **Layer 4: Teacher-Student 3-Trial Skill Distillation & Routine Automation Plane (`sybil-solutions/skill-distill`)**
   - Once a complex workflow succeeds in a frontier session, invoke `skill-distill`:
     1. `extract_session.py` strips system prompts and local machine paths to build a clean reference trace;
     2. The Teacher drafts a candidate `SKILL.md` for the target Student harness and open-weight model;
     3. `distill.py` launches the Student in `tmux` on a fresh copy of the starting state (with global context/skills disabled) across **3 trials per version**, using `capture_web.py` (headless Chromium) to verify UI screenshots and console errors;
     4. After passing all 3 trials and human side-by-side `accept`, the produced `SKILL.md` is registered into `PiBot` Routines for low-cost recurring execution.

---

### Q3: [Core Mechanics & Production Guardrails] What technical edge cases, anti-cheating rules, and security boundaries must architects enforce in production?

**A: Enforce four production guardrails across the stack:**

1. **Enforcing `skill-distill`'s Anti-Cheating & 3-Trial Reproducibility Rules**:
   - **Mechanism**: A naive teacher model might try to "cheat" by pasting the reference's finished output directly into the skill file, or passing a flaky skill that succeeded once by luck.
   - **Guardrail**: Enforce `skill-distill`'s three built-in invariants: (a) the produced `SKILL.md` must teach reusable steps, decisions, traps, and checks—never the hardcoded reference output; (b) every skill version must pass **3 independent trials** from a clean starting state with the student harness's global skills disabled; (c) every automated check must pass on the Reference first, and raw session logs in `runs/` must remain `.gitignore`-excluded to prevent leaking machine paths.

2. **Scoping Connector & Model Permissions in `open-artifact` Interactive Pages**:
   - **Mechanism**: `open-artifact` allows `Sheets`, `Data` dashboards, and freeform `Page` artifacts to invoke LLMs or MCP connector tools interactively from the browser editor.
   - **Guardrail**: Configure explicit per-connector allowlists in `open-artifact config` (`docs/settings.md#models-permissions-and-connectors`) so interactive dashboards can execute read-only analytical queries without gaining unapproved write access to production databases.

3. **Hardening `PiBot` Sandbox Policy & Self-Hosting the Mobile/Runner Relay**:
   - **Mechanism**: `PiBot` decouples its `pi`-based agent brain (`packages/*`) from Electron (`apps/desktop`) and provides `apps/relay` (a Cloudflare Worker) for Android phone approvals and remote headless runners (`apps/runner`).
   - **Guardrail**: Always self-host `apps/relay` under the enterprise's own Cloudflare or internal gateway account when enabling mobile approvals or remote runners, and run `pnpm check` / policy-matrix validation to ensure `@anthropic-ai/sandbox-runtime` blocks unauthorized filesystem or network egress.

4. **Backing Up Local-First CRDT Workspaces in `AFFiNE`**:
   - **Mechanism**: `AFFiNE` persists workspace blocks and edgeless canvases locally first before syncing.
   - **Guardrail**: Pair local-first client deployments with a self-hosted `AFFiNE` sync server or automated encrypted directory backups so critical architecture canvases are protected against workstation hardware failure.

---

## ③ 🧭 Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Enterprise Knowledge, Interactive Artifact, Multi-Agent Team & Skill Distillation Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Knowledge, Deliverable & Multi-Agent Operations Selection"] --> Q1{"What is the primary operational requirement?"}

    Q1 -->|"1. Unified Docs, Whiteboards & Structured Tables"| KnowCheck{"Data sovereignty & ecosystem requirements?"}
    KnowCheck -->|"100% cloud M365 / Teams channel docs only"| MS365["Use Microsoft Loop / SharePoint"]
    KnowCheck -->|"Need Notion+Miro fused canvas + Local-First ownership"| AFFiNE["✅ Deploy toeverything/AFFiNE (★80.6K)<br/>• Docs + Edgeless Canvas + Multi-View Tables<br/>• Local-First CRDT disk persistence + self-hosted sync"]

    Q1 -->|"2. Human-Editable Agent Slides, Sheets, Dashboards & Designs"| ArtCheck{"Need bidirectional browser edit & comment round-trip?"}
    ArtCheck -->|"One-off static Markdown or read-only PDF"| PlainFile["Standard static file output"]
    ArtCheck -->|"Stakeholders edit, pin comments & send back to Agent"| OpenArtifact["✅ Adopt JimLiu/open-artifact (Apache-2.0)<br/>• 9 plain-file artifact types (Slides/Design/Sheets/Data/Docs/Motion)<br/>• Local editor daemon + 'Send to agent' comment round-trip<br/>• Export to PPTX / PDF / XLSX / MP4"]

    Q1 -->|"3. Multi-Role Desktop/Mobile Bot Team & Sandboxed Execution"| BotCheck{"Execution environment & governance model?"}
    BotCheck -->|"Cloud-only IT/HR Q&A bot inside Teams"| CopilotStudio["Use Microsoft Copilot Studio"]
    BotCheck -->|"Local desktop/browser automation + group chat + sandbox"| PiBot["✅ Deploy w01fb0ss/PiBot (Apache-2.0)<br/>• Named role Bots in Coordinator-planned group chats<br/>• @anthropic-ai/sandbox-runtime + outbound audit log<br/>• Desktop Live Island + Android approvals + Routines"]

    Q1 -->|"4. Cost-Effective Reuse of Successful Frontier Agent Sessions"| DistillCheck{"How to scale recurring complex tasks?"}
    DistillCheck -->|"Every task is unique / one-off"| FrontierDirect["Keep direct frontier model calls"]
    DistillCheck -->|"Recurring workflows ready for open-weight cost reduction"| SkillDistill["✅ Adopt sybil-solutions/skill-distill (MIT)<br/>• Teacher (Claude Code/Codex) distills session into SKILL.md<br/>• 3 clean tmux trials per version + first-error patching<br/>• Student open-weight model reproduces task at ~1/10th cost"]
```

---

### 3.2 End-to-End Enterprise Reference Architecture Diagram

```mermaid
flowchart TB
    subgraph KnowledgeLayer["📚 Layer 1: Local-First Hyper-Fused Knowledge Plane (toeverything/AFFiNE)"]
        EdgelessCanvas["AFFiNE Edgeless Canvas & Structured Docs<br/>Docs + Whiteboard + Multi-View Databases"]
        LocalCRDT["Local-First CRDT Disk Store & Self-Hosted Sync<br/>Mounted as Read-Only Knowledge Folders"]
    end

    subgraph TeamLayer["🤖 Layer 2: Multi-Agent Desktop/Mobile Team & Sandbox Plane (w01fb0ss/PiBot)"]
        GroupChat["Coordinator Group Chat & Named Role Bots<br/>Developer · Researcher · Analyst · Writer · Live Island"]
        PolicySandbox["Unified Policy Engine & Sandbox (@anthropic-ai/sandbox-runtime)<br/>Scoped Working Folders · Outbound Audit Log · Self-Hosted Android Relay"]
        RoutineEngine["Automated Routines Engine<br/>Scheduled · Folder-Triggered · Connection-Triggered"]
    end

    subgraph ArtifactLayer["🎨 Layer 3: 9-Type Plain-File Deliverable & Feedback Bus (JimLiu/open-artifact)"]
        PlainFiles["9 Git-Friendly Plain-File Artifact Formats<br/>Slides (deck.json) · Sheets (sheet.json) · Data (dash/meta.json)<br/>Design · Design System · Whiteboard · Docs · Motion · Page"]
        LocalDaemon["Local Visual Editor Daemon (127.0.0.1:<port>/a/<id>)<br/>Sources Data Lineage Panel · Export PPTX/PDF/XLSX/MP4"]
        SendToAgent["'Send to agent' Bidirectional Bridge (@open-artifact/harness-kit / --stdio)<br/>Routes Inline Edits & Pinned Comments Back to Active Agent Session"]
    end

    subgraph DistillLayer["🧪 Layer 4: Teacher-Student 3-Trial Skill Distillation Plane (sybil-solutions/skill-distill)"]
        SessionExtract["extract_session.py Trajectory Sanitizer<br/>Strips System Prompts & Machine Paths"]
        TmuxTrials["Isolated tmux 3-Trial Verification Loop<br/>Student (omp/pi + Open-Weight LLM) + capture_web.py Headless Chromium"]
        ProducedSkill["Human-Accepted Produced SKILL.md<br/>Mounted into PiBot Routines for Low-Cost Recurring Execution"]
    end

    EdgelessCanvas --> LocalCRDT
    LocalCRDT --> GroupChat
    GroupChat --> PolicySandbox
    PolicySandbox --> PlainFiles
    PlainFiles --> LocalDaemon
    LocalDaemon --> SendToAgent
    SendToAgent -->|"Iterative Comment Round-Trip"| GroupChat
    GroupChat -->|"Successful Reference Session"| SessionExtract
    SessionExtract --> TmuxTrials
    TmuxTrials --> ProducedSkill
    ProducedSkill --> RoutineEngine
```

---

### 3.3 End-to-End Sequence Diagram (Knowledge Read → Multi-Agent Execution → Interactive Artifact Review → 3-Trial Skill Distillation)

```mermaid
sequenceDiagram
    autonumber
    actor User as Product Lead / Architect
    participant AFF as toeverything/AFFiNE (Local Workspace)
    participant Pi as w01fb0ss/PiBot (Sandboxed Bot Team)
    participant OA as JimLiu/open-artifact (Local Daemon)
    participant Dist as sybil-solutions/skill-distill (Distiller)

    User->>AFF: 1. Organize quarterly product roadmap on Edgeless Canvas & KPI tables
    User->>Pi: 2. Prompt group chat: "Build an interactive KPI dashboard & 6-slide executive deck"
    Pi->>User: 3. Coordinator proposes multi-bot plan & requests approval on Desktop/Android
    User-->>Pi: 4. Approve plan (commands execute inside @anthropic-ai/sandbox-runtime)
    Pi->>OA: 5. Invoke /open-artifact to write db/dash/meta.json & project/deck.json
    OA-->>User: 6. Open interactive editor at http://127.0.0.1:<port>/a/<id> with Sources lineage
    User->>OA: 7. Edit Slide 2 title inline & pin comment on Slide 4 chart: "Add YoY margin split"
    OA->>Pi: 8. Click "Send to agent" to deliver structured comment back into active session
    Pi->>OA: 9. Update plain files in place; user verifies & exports PPTX / PDF / XLSX
    User->>Dist: 10. Run "distill this session into a skill for omp with deepseek-v4.1-flash"
    Dist->>Dist: 11. Extract clean reference -> draft SKILL.md -> run 3 clean tmux trials & patch first error
    Dist-->>User: 12. Present side-by-side Reference vs. Student evidence for human accept
    Dist->>Pi: 13. Bind accepted SKILL.md to weekly PiBot Routine running on open-weight model
```

---

## ④ 📊 Comparative Selection Matrix: Open-Source Stack vs. Commercial Cloud/SaaS

| Comparison Dimension | `toeverything/AFFiNE` (`+535 ★ today` `#12` · `★ 80.6K`) | `JimLiu/open-artifact` (`★ 834` · `#22` `64 ★/d`) | `w01fb0ss/PiBot` (`★ 759` · `#23` `84 ★/d`) | `sybil-solutions/skill-distill` (`★ 1,083` · `#17` `120 ★/d`) | Commercial SaaS Stack (Notion Business + Miro Enterprise + Unoptimized Frontier API) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Architectural Role** | Local-first open-source **Notion + Miro hyper-fused docs, whiteboard & database workspace** | Agent- and model-agnostic **9-type local plain-file editable deliverable & comment bus** | Local-first **desktop + Android multi-agent group chat team & sandboxed runner** | **Teacher-Student session distillation engine** (converts frontier sessions into verified open-weight skills) | Siloed cloud per-seat subscriptions + repeated frontier LLM API spend on routine tasks |
| **Best-Fit Enterprise Workload** | Unified architecture whiteboarding, PRDs, and multi-view project databases with local disk ownership | Interactive agent-generated Slides, Sheets, Data dashboards, Design Systems, Docs & Motion films | Multi-role desktop automation, browser tab orchestration, mobile approvals & scheduled routines | Distilling complex engineering/analytics sessions into `SKILL.md` for low-cost open-weight models | Cloud-only administrative teams with no local file/browser automation or token-cost constraints |
| **Quantified Technical Proof** | **`80,678` Stars**, unified CRDT block model merging edgeless canvas and structured docs | **9 artifact types**, native PPTX/PDF/XLSX/MP4 exports, `@open-artifact/harness-kit` + `--stdio` | **macOS / Win / Linux + Android**, `@anthropic-ai/sandbox-runtime`, unified policy engine & audit log | **3 clean `tmux` trials per version**, headless Chromium visual/error checks, zero hardcoded outputs | Disconnected doc/whiteboard silos, one-way uneditable chat previews, 100% frontier token burn |
| **Data Sovereignty & Security** | **Very High** (Local-first disk storage with optional self-hosted sync server) | **Very High** (Zero cloud account, zero uploads, `127.0.0.1` daemon, per-connector allowlists) | **Very High** (Zero vendor telemetry, local audit logs, self-hostable Cloudflare Worker relay) | **Very High** (`runs/` logs stay `.gitignore`-isolated; output is auditable plain-text `SKILL.md`) | **Low–Medium** (Workspace data and prompts reside in external multi-tenant SaaS clouds) |
| **License** | **Open Source (AFFiNE Community / MIT & Apache-2.0 packages)** | **Apache-2.0** | **Apache-2.0** | **MIT** | Proprietary commercial SaaS subscriptions (per-seat + metered API tokens) |
| **40-Person Team Monthly TCO** | **$0 seat license** (minimal self-hosted sync container/storage cost) | **$0 license** (runs locally on developer/analyst workstations) | **$0 license** (open-source desktop/mobile app with BYO model or local Ollama) | **$0 license** (cuts recurring task inference cost by `70%–90%` after one-time distillation) | **$9,000.00 / mo** (drops to **$300.00 / mo** with the Path C hybrid stack, saving **-96.67%**) |

---

## ⑤ 🧪 Quantified Enterprise FinOps TCO & 7-Card Benchmark Alignment

To provide engineering and operations leaders with an auditable financial model, we evaluate a **40-person Enterprise Knowledge Engineering, Interactive Deliverable & Multi-Agent Operations Team** maintaining unified product/architecture workspaces, producing 160+ interactive decks/dashboards/spreadsheets per month, and executing 80+ recurring research and reporting routines daily (fully loaded labor rate: `$100.00/hr`):

### 5.1 Closed-Form Monthly TCO Comparison Table (Provenance: `synthetic` · `independently_reproduced = false`)

| Cost Component | Path A: Commercial Notion + Miro Seats + Repeated Frontier Agent API Burn + Manual Formatting | Path B: Managed Cloud Productivity & Bot Suite (M365 Copilot + Loop + Copilot Studio) | Path C: Self-Hosted Local-First Hybrid Stack (`AFFiNE` + `open-artifact` + `PiBot` + `skill-distill`) | Net Savings (Path C vs. Path A) |
| :--- | :--- | :--- | :--- | :--- |
| **SaaS Seat Licenses, Recurring Model Inference & Sync Infra** | **$4,800.00 / mo**<br/>(40 seats of Notion Business + Miro Enterprise + unoptimized frontier LLM API spend on daily routines) | **$2,650.00 / mo**<br/>(Managed enterprise productivity seats + cloud bot message packs) | **$85.00 / mo**<br/>(Self-hosted `AFFiNE`/`PiBot` relay infra + distilled open-weight Student inference tokens, `base_hardware_capex = not_measured`) | **-$4,715.00 / mo** (`-98.23%`) |
| **Cross-Tool Copy-Paste, Deliverable Rework & SOP Authoring Labor** | **42.0 hrs / mo × $100.00/hr = $4,200.00 / mo**<br/>(`10h` doc/whiteboard sync + `18h` manual slide/sheet reformatting + `14h` manual prompt/SOP maintenance) | **9.0 hrs / mo × $100.00/hr = $900.00 / mo**<br/>(Cloud connector administration & template upkeep) | **2.15 hrs / mo × $100.00/hr = $215.00 / mo**<br/>(`open-artifact` `"Send to agent"` inline review + `skill-distill` 3-trial `accept` sign-off) | **-$3,985.00 / mo** (`-94.88%`) |
| **Total Monthly TCO** | **$9,000.00 / mo** | **$3,550.00 / mo** (`-60.56%`) | **$300.00 / mo** | **-$8,700.00 / mo (-96.67%)** |
| **Operational & Governance Outcomes** | Siloed cloud SaaS; one-way uneditable agent files; 100% frontier token burn on routine work | Good cloud integration, but lacks local desktop sandboxing and plain-file multi-type artifacts | **100% local plain-file ownership** + **9-type browser-to-agent round-trip** + **3-trial open-weight distillation** | **Data sovereignty + interactive editing + 10x lower routine token burn** |

> **Provenance & Guardrails Notice**: All closed-form TCO figures (`Path A = $4,800.00 + 42.0h × $100.00 = $9,000.00/mo`, `Path C = $85.00 + 2.15h × $100.00 = $300.00/mo`, net savings `-$8,700.00/mo [-96.67%]`) represent a standardized 40-person enterprise architectural evaluation scenario (`provenance: synthetic`, `independently_reproduced: false`). Pre-existing workstation/server amortization is explicitly labeled `base_hardware_capex = not_measured`, and Track B single-day star deltas are labeled `track_b_stars_today = not_measured` (never coerced to zero).

---

## ⑥ 🛠️ Enterprise Architecture Review & Adoption Checklist

Before deploying `toeverything/AFFiNE`, `JimLiu/open-artifact`, `w01fb0ss/PiBot`, and `sybil-solutions/skill-distill` into production workflows, verify all 10 architecture gates:

- [ ] **1. Configure Self-Hosted Sync & Encrypted Backup for `AFFiNE` Workspaces**: Pair local-first `AFFiNE` desktop clients with a self-hosted sync instance or automated encrypted disk backups so fused edgeless canvases and databases are resilient against workstation loss.
- [ ] **2. Standardize `open-artifact` Project Storage (`./` vs. `~/OpenArtifact`)**: Configure `open-artifact config` so team-shared deliverables (`project/deck.json`, `sheet/sheet.json`, `db/dash/meta.json`) are committed inside project Git repositories while scratch explorations stay in `~/OpenArtifact`.
- [ ] **3. Mandate `Sources` Lineage Verification on `open-artifact` `Data` Dashboards**: Require all executive `Data` dashboards generated via `/open-artifact` to populate the `Sources` provenance panel linking every metric to its underlying CSV/JSON file or read-only MCP query.
- [ ] **4. Enforce Per-Connector Allowlists in `open-artifact` Settings**: Restrict interactive `Page`, `Sheets`, and `Data` artifacts in `Settings -> Models, permissions and connectors` to approved read-only MCP tools and enterprise model endpoints.
- [ ] **5. Enable `@anthropic-ai/sandbox-runtime` & Scoped Working Folders in `PiBot`**: Require every `PiBot` role bot to run shell commands inside `@anthropic-ai/sandbox-runtime` with explicit folder boundaries and automatic macOS/Git checkpoints enabled.
- [ ] **6. Self-Host `PiBot`'s `apps/relay` Worker for Mobile Approvals & Remote Runners**: Deploy `apps/relay` to an enterprise-controlled Cloudflare Worker or internal gateway before enabling Android remote approvals or cross-machine headless runners (`apps/runner`).
- [ ] **7. Block `skill-distill/runs/` Raw Session Logs from Git Commits**: Verify `.gitignore` and pre-commit hooks block `runs/` directories so raw teacher session transcripts containing local filesystem paths are never pushed to shared remotes.
- [ ] **8. Audit `skill-distill` Ledgers for 3-Trial Clean-State Pass & Zero Hardcoded Outputs**: Before running `distill.py accept`, verify the ledger shows 3 consecutive passing trials in `tmux` with student global context disabled and confirm `SKILL.md` contains no hardcoded reference outputs.
- [ ] **9. Enable `capture_web.py` Headless Chromium Checks for UI & Artifact Distillation**: For web and `open-artifact` tasks, require `capture_web.py` visual screenshot comparison and zero browser console errors on both Reference and Student trials.
- [ ] **10. Promote Accepted Student Skills into Scheduled `PiBot` Routines**: Register human-accepted `SKILL.md` packages into `PiBot`'s role library and transition recurring daily/weekly workflows from frontier models to open-weight Student models.
