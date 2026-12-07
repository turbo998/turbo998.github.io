# 98-Token 3-Way Zotero Research MCP (`54yyyu/zotero-mcp`), NetEase Youdao DSH Office & 7-IM Desktop Agent (`netease-youdao/LobsterAI`), Official DSH Context & Fleet Insights (`bowenliang123/dsh-context`) & 10-Platform Mobile/TV Device Layer (`callstack/agent-device`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 14 / Cumulative Round `R1078`)
> **Covered Repositories**: [`54yyyu/zotero-mcp`](https://github.com/54yyyu/zotero-mcp) (**`★ 6,326`**, `506 forks`, `MIT`, Python: `zotero-mcp-server` shipping three routes into Zotero—**MCP server** for shell-less chat apps, **`zotero-cli` + agent skill** consuming only **`98` tokens in context vs. `~8k` tokens** [`-98.8%`] for shell-capable coding agents, and an in-Zotero **`.xpi` Zotero Agent plugin** where clicking a citation flashes the exact PDF sentence—with page-image fallback for garbled equations/tables and word/area-box PDF annotations) · [`netease-youdao/LobsterAI`](https://github.com/netease-youdao/LobsterAI) (**`★ 6,253`**, `995 forks`, `MIT`, TypeScript: NetEase Youdao's local-first desktop AI agent powered by a bundled **DeepSeek Harness [DSH]** runtime with disabled upstream telemetry, featuring **native in-app live editing of Word [`.docx`], Excel [`.xlsx`], and PowerPoint [`.pptx`]** alongside the agent, a built-in SQLite recurring job scheduler, role-based Kits/DSH plugins, and remote mobile control across **7 IM channels** [`WeChat`, `WeCom`, `Feishu/Lark`, `DingTalk`, `QQ`, `Telegram`, `Discord`]) · [`bowenliang123/dsh-context`](https://github.com/bowenliang123/dsh-context) (**`★ 5,698`**, `272 forks`, `Apache-2.0`, TypeScript: **officially recommended by DeepSeek Harness**, providing full context lifecycle management via a top-level **Context Insights** sidebar panel [7-day Token/cost KPI charts, activity heatmaps, composition donuts], a **Fleet Tab** rendering parent and child sub-agents as live cards, and the `/context` slash command) · [`callstack/agent-device`](https://github.com/callstack/agent-device) (**`★ 5,655`**, `447 forks`, `MIT`, TypeScript: Callstack's open-source device control layer [CLI, MCP server, and typed Node.js API] letting coding agents inspect, control, debug, and verify running apps across **10+ platforms**—**iOS, Android, HarmonyOS** [simulators & real devices], **tvOS, Android TV, Fire TV, Amazon Vega OS TV, web, macOS, and Linux**—via token-efficient accessibility snapshots and parallel worktree device locking)
> **Core Enterprise Scenarios**: Enterprise R&D, business operations, and cross-platform mobile/TV engineering teams face four recurring bottlenecks: **(1) mounting full research-library MCP schemas inside coding agents burns `~8,000` context tokens on every turn while plain PDF text extraction garbles equations and tables; (2) employees want to trigger local Office report generation from enterprise IM apps (`WeCom`/`Feishu`/`DingTalk`) without exposing corporate files to third-party SaaS clouds; (3) multi-agent DeepSeek Harness sessions lack visibility into which child sub-agent is exhausting the token budget; and (4) coding agents modifying mobile or smart-TV apps cannot verify their changes on live iOS, Android, HarmonyOS, or Fire/Vega TV simulators without colliding across parallel Git worktrees**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To connect Zotero research libraries to coding agents using only `98` idle context tokens (instead of `~8k` MCP schema tokens) with equation page-image fallback and exact PDF highlight annotations** ➔ Select **[`54yyyu/zotero-mcp`](https://github.com/54yyyu/zotero-mcp) (`★ 6,326`, `506 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Ships three tailored interfaces in `zotero-mcp-server`: use `zotero-mcp install-skill` (`zotero-cli` + skill, **`98` tokens in context vs. `~8k`**) for shell-capable coding agents (`Claude Code`, `Codex`, `Cursor`, `Gemini CLI`, `OpenCode`); use `zotero-mcp setup` (MCP) for shell-less chat apps; and install the `.xpi` plugin inside Zotero for click-to-flash PDF page citations.
2. **To deploy a local-first, telemetry-disabled DeepSeek Harness desktop agent with live side-by-side Word/Excel/PPT editing, SQLite cron jobs, and 7-channel IM remote control** ➔ Select **[`netease-youdao/LobsterAI`](https://github.com/netease-youdao/LobsterAI) (`★ 6,253`, `995 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Built by NetEase Youdao on a bundled DSH runtime (upstream telemetry disabled), `LobsterAI` opens `.docx`, `.xlsx`, and `.pptx` files in a live side panel for human+agent co-editing and lets you dispatch or receive scheduled jobs from `WeChat`, `WeCom`, `Feishu/Lark`, `DingTalk`, `QQ`, `Telegram`, and `Discord`.
3. **To gain 7-day Token/cost KPI dashboards, context composition donuts, and live parent/child sub-agent Fleet cards inside DeepSeek Harness** ➔ Select **[`bowenliang123/dsh-context`](https://github.com/bowenliang123/dsh-context) (`★ 5,698`, `272 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Officially recommended by the DeepSeek Harness team, `dsh-context` adds a top-level **Context Insights** view, a **Fleet Tab** visualizing parent and child sub-agents as live cards, a right-sidebar Context network panel, and the `/context` slash command.
4. **To let coding agents inspect, control, and verify running apps across iOS, Android, HarmonyOS, tvOS, Android TV, Fire TV, Vega OS TV, web, macOS, and Linux via accessibility snapshots** ➔ Select **[`callstack/agent-device`](https://github.com/callstack/agent-device) (`★ 5,655`, `447 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Replaces slow screenshot guessing with structured accessibility snapshots, ref/selector actions, and parallel Git worktree device coordination across 10+ mobile, TV, web, and desktop targets.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (M365 Copilot + Cloud Managed App Testing, Path B), and Commercial Device Clouds + Per-Seat Office/Literature SaaS (Path A)?

- **Four-Layer Open-Source DSH Office Desktop, Context FinOps Insights, `98-Token` Research Library & 10-Platform Device Verification Stack (Path C)**:
  1. **DSH Live Office Co-Editing & 7-IM Remote Desktop Layer ➔ `netease-youdao/LobsterAI`**: Serves as the local-first desktop workbench with native `.docx/.xlsx/.pptx` co-editing and IM remote dispatch.
  2. **DSH Context Lifecycle & Fleet Observability Layer ➔ `bowenliang123/dsh-context`**: Tracks 7-day Token/cost KPIs, context composition, and parent/child sub-agent Fleet cards.
  3. **`98-Token` Research Citation & PDF Annotation Layer ➔ `54yyyu/zotero-mcp`**: Connects Zotero libraries via `zotero-cli + skill` (`98` tokens) with page-image fallback for math/tables.
  4. **10-Platform Mobile/HarmonyOS/TV Verification Layer ➔ `callstack/agent-device`**: Drives iOS, Android, HarmonyOS, and smart-TV simulators/devices over structured accessibility snapshots with worktree locking.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **M365 Copilot + Cloud Managed App Testing** when your organization is 100% cloud-hosted on SharePoint/OneDrive and only tests standard cloud iOS/Android builds (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **telemetry-disabled local DeepSeek Harness Office automation, WeCom/Feishu/DingTalk mobile dispatch, `98-token` Zotero integration, Fleet context FinOps, and 10-platform mobile/HarmonyOS/TV verification**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — DSH Desktop & Context Governance Setup (`LobsterAI` + `dsh-context`)**:
   - Install `LobsterAI` on macOS/Windows workstations, add the `dsh-context` plugin to monitor 7-day token KPIs and child sub-agent Fleet cards, and link approved enterprise IM bots (`Feishu`/`WeCom`/`DingTalk`).
2. **Stage 2 — Token-Lean Research & Office Authoring (`zotero-mcp` + `LobsterAI`)**:
   - Register `54yyyu/zotero-mcp` via `zotero-mcp install-skill` (`98` tokens) so DSH agents pull exact citations and equation page images from Zotero and synthesize live editable `.docx` / `.xlsx` / `.pptx` reports inside `LobsterAI`.
3. **Stage 3 — Cross-Platform App Verification (`callstack/agent-device`)**:
   - Connect coding agents to `agent-device` (CLI or MCP) so parallel worktree agents verify UI changes across iOS, Android, HarmonyOS, and TV targets via accessibility snapshots.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Use `zotero-mcp install-skill` (`98` Tokens) Instead of Full MCP (`~8k` Tokens) for Shell-Capable Coding Agents**: Follow `54yyyu/zotero-mcp`'s official routing matrix—reserve the full MCP server for shell-less chat apps (`Claude Desktop`, `ChatGPT`) and always use `zotero-cli` + skill in coding agents (`Claude Code`, `Codex`, `Cursor`, `DSH`) to save `~7,900` context tokens per session.
  2. **Enforce Permission Presets on `LobsterAI` Remote IM Triggers**: When enabling remote task assignment from `WeChat`, `WeCom`, `Feishu`, or `DingTalk`, configure directory-scoped permission presets and interactive approval gates for state-mutating operations.
  3. **Coordinate Parallel Simulators via `callstack/agent-device` Worktree Locks**: Always route multi-agent mobile/TV test runs through `agent-device`'s worktree coordinator so concurrent coding agents never send conflicting tap events to the same simulator instance.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 14 (R1078) Zotero MCP + NetEase LobsterAI + dsh-context + Callstack agent-device Architecture](../../../assets/github-ai-radar-2026-12-07-r14-r1078-zoteromcp-lobsterai-dshcontext-agentdevice.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Research MCP, DSH Office Desktop, Context FinOps & 10-Platform Device QA Selection"] --> B{"What is your primary workflow requirement?"}
    B -- "Cloud-only SharePoint docs & standard cloud iOS/Android testing" --> C["Select Cloud Managed PaaS<br/>(M365 Copilot + Cloud Managed App Testing)"]
    B -- "Zotero research library integration at 98 tokens (vs ~8k) with PDF highlight & math images" --> D["Select 54yyyu/zotero-mcp<br/>(MIT · ★6,326 · 98-Token CLI Skill + MCP + In-Zotero .xpi Plugin)"]
    B -- "Telemetry-off DSH desktop agent with live Word/Excel/PPT editing & 7-IM remote control" --> E["Select netease-youdao/LobsterAI<br/>(MIT · ★6,253 · Live Office Co-Edit + SQLite Cron + WeCom/Feishu/DingTalk)"]
    B -- "7-day Token/cost KPIs, context composition donuts & child sub-agent Fleet cards for DSH" --> F["Select bowenliang123/dsh-context<br/>(Apache-2.0 · ★5,698 · Officially Recommended by DeepSeek Harness)"]
    B -- "A11y-snapshot app verification across iOS, Android, HarmonyOS & 4 Smart-TV OSes" --> G["Select callstack/agent-device<br/>(MIT · ★5,655 · 10+ Platforms + Parallel Worktree Device Locking)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Desktop["1. DSH Desktop &amp; 7-IM Hub"]
        LOB["netease-youdao/LobsterAI (MIT · ★6.2k)<br/>Bundled DSH (Telemetry Off) · Live Word/Excel/PPT · 7 IMs"]
    end

    subgraph Observability["2. DSH Context &amp; Fleet Insights"]
        LOB --> DSHC["bowenliang123/dsh-context (Apache-2.0 · ★5.6k)<br/>Official DSH Recommended · 7-Day Cost KPIs · Fleet Cards"]
    end

    subgraph Research["3. 98-Token Research Library"]
        LOB --> ZOT["54yyyu/zotero-mcp (MIT · ★6.3k)<br/>98-Token CLI Skill (-98.8%) · Math Page Images · PDF Annotations"]
    end

    subgraph DeviceQA["4. 10-Platform Device Verification"]
        DSHC --> ADEV["callstack/agent-device (MIT · ★5.6k)<br/>iOS/Android/HarmonyOS/TV/Web · A11y Snapshots + Worktree Locks"]
    end
```

### 3.3 End-to-End Mobile IM Dispatch, `98-Token` Zotero Citation, Live Office Co-Editing & 10-Platform Device Verification Sequence

```mermaid
sequenceDiagram
    participant User as R&D / Product Lead (Mobile IM or Desktop)
    participant Lob as netease-youdao/LobsterAI (DSH Desktop)
    participant Ctx as bowenliang123/dsh-context (Fleet & Token Monitor)
    participant Zot as 54yyyu/zotero-mcp (98-Token CLI Skill)
    participant Dev as callstack/agent-device (iOS/Android/HarmonyOS/TV)

    User->>Lob: 1. Dispatch research & cross-device app verification task from Feishu/WeCom
    Lob->>Zot: 2. Query Zotero via 98-token CLI skill, extract equation images & write PDF highlights
    Lob->>Lob: 3. Co-edit live .docx/.xlsx/.pptx deliverables in LobsterAI side panel
    Lob->>Dev: 4. Acquire worktree device lock & verify running app across iOS/Android/HarmonyOS/TV
    Dev-->>Ctx: 5. Record parent/child Fleet cards & 7-day token KPIs in dsh-context
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `54yyyu/zotero-mcp` (`★ 6,326`) | `netease-youdao/LobsterAI` (`★ 6,253`) | `bowenliang123/dsh-context` (`★ 5,698`) | `callstack/agent-device` (`★ 5,655`) | Cloud Managed PaaS (`M365 Copilot + Cloud Test`) | Commercial Device Cloud + Seat SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | 3-route Zotero library integration (`MCP`, `98-token` CLI skill, `.xpi`) | Local-first DSH desktop agent with live Office editing & 7 IMs | Official DSH context lifecycle, cost KPI & Fleet observability plugin | 10-platform mobile/HarmonyOS/TV/desktop accessibility control layer | Managed cloud Office assistant & cloud mobile device farm | Per-seat literature/Office SaaS + metered cloud device farms |
| **Key Quantified Metric** | **`★ 6,326`; `98` tokens in context vs. `~8k` (`-98.8%`)** | **`★ 6,253` (`995 forks`); live `.docx/.xlsx/.pptx` + `7` IMs** | **`★ 5,698`; 7-day Token/cost KPIs + live Fleet agent cards** | **`★ 5,655`; `10+` platforms (incl. HarmonyOS & 4 TV OSes)** | 99.9% SLA, SharePoint integration, elastic cloud devices | `~8k` schema token waste, no local HarmonyOS/Vega TV, high seat fees |
| **Best-Fit Scenario** | Technical literature review, equation extraction & PDF annotation | Local file/Office automation, SQLite crons & mobile IM dispatch | Auditing DSH context composition & child sub-agent token burn | Automated coding-agent verification on mobile, TV, web & desktop | Enterprises standardized on M365 cloud documents | Teams paying per-minute cloud device rates and manual QA |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` local power/storage + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/cloud + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`54yyyu/zotero-mcp` `★ 6,326`, `netease-youdao/LobsterAI` `★ 6,253`, `bowenliang123/dsh-context` `★ 5,698`, and `callstack/agent-device` `★ 5,655`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `54yyyu/zotero-mcp`'s `98` tokens vs. `~8k` tokens context footprint, `netease-youdao/LobsterAI`'s bundled telemetry-disabled DSH runtime and 7 IM integrations, `bowenliang123/dsh-context`'s official DeepSeek Harness recommendation and Fleet views, and `callstack/agent-device`'s 10+ platform coverage are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise R&D, Office workflow, and cross-device QA team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Device Cloud & Per-Seat SaaS Spend | Monthly Context Bloat, Manual Mobile/TV QA & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Device Cloud + Seat SaaS + Unmonitored Context** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`M365 Copilot + Cloud App Testing`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`zotero-mcp` + `LobsterAI` + `dsh-context` + `agent-device`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`zotero-mcp` `98-Token` CLI Skill Route for Coding Agents]** Install `54yyyu/zotero-mcp` via `zotero-mcp install-skill` (`98` tokens) on shell-capable coding agents rather than loading the `~8k`-token MCP schema into every session.
- [ ] **[`LobsterAI` Telemetry Verification & IM Permission Presets]** Confirm that bundled DeepSeek Harness upstream telemetry remains disabled in `netease-youdao/LobsterAI` and enforce interactive approval presets on remote IM channels.
- [ ] **[`dsh-context` Fleet & 7-Day Cost Auditing]** Enable `bowenliang123/dsh-context` across all DeepSeek Harness instances to track 7-day token spend and child sub-agent Fleet cards.
- [ ] **[`agent-device` Parallel Worktree Device Locking]** Use `callstack/agent-device` to coordinate simulator/device access across parallel Git worktrees during automated mobile and TV verification runs.
