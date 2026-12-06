# Modular Plugin AI Desktop (`vastsa/PI-Desktop`), Character-Consistent AI Video Workbench (`ArcReel/ArcReel`), Tauri+Rust Multi-Account Failover Desktop (`edison7009/EchoBird`) & Qwen Audio 3.1 Realtime Presence Runtime (`QwenAudio/qwen-audio-agent`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 7 / Cumulative Round `R1027`)
> **Covered Repositories**: [`vastsa/PI-Desktop`](https://github.com/vastsa/PI-Desktop) (**`★ 8,454`**, `847 forks`, `LGPL-3.0`, TypeScript/Rust, release `0.25.x`: modular, local-first, model-agnostic desktop workspace for AI agents on macOS, Windows, and Linux built on Electron + Rust host core + `pi` Agent Harness, extensible via plugins for custom panels, views, widgets, MCP servers, and background services) · [`ArcReel/ArcReel`](https://github.com/ArcReel/ArcReel) (**`★ 7,205`**, `1,427 forks`, `AGPL-3.0`, Python, Docker `arcreel/arcreel`: self-hosted AI video production workbench turning novels, scripts, and product assets into character/scene/prop libraries, storyboards, cross-shot consistent videos, and editable CapCut/Jianying drafts with multi-provider routing and granular cost tracking) · [`edison7009/EchoBird`](https://github.com/edison7009/EchoBird) (**`★ 3,610`**, `410 forks`, `MIT`, TypeScript/Tauri + Rust: lightweight **Tauri + Rust** all-in-one desktop workbench offering one-click install for Claude Code, Codex CLI, DeepSeek, and local LLMs, account/quota management, smart model routing with auto-failover, and voice input) · [`QwenAudio/qwen-audio-agent`](https://github.com/QwenAudio/qwen-audio-agent) (**`★ 3,341`**, `364 forks`, `Apache-2.0`, JavaScript/Node.js `>= 22.22.2`, `arXiv:2609.25195`, **`v2.2.0` released `2026-12-06`**: real-time **Agent Presence** voice runtime keeping agents talking, listening, and present while background agents execute tools; `v2.2.0` adds `GPT Live` and `Qwen Audio 3.1 Live` native backend task delegation, a 4-zone smart cockpit simulator, and dual-connection digital-human voice synthesis)
> **Core Enterprise Scenarios**: Enterprise digital marketing, smart-cockpit/voice-assistant, and developer-experience teams face four production bottlenecks: **(1) black-box commercial video generators suffering from character drift across shots and lacking editable CapCut/Jianying timeline exports; (2) voice agents freezing in awkward silence whenever they invoke backend tools or database queries; (3) high setup friction and rate-limit downtime when managing Claude Code, Codex CLI, and local models across employee laptops; and (4) IDE-locked agent extensions that cannot host custom business panels, widgets, and background MCP services**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To provide an IDE-independent, plugin-extensible desktop workspace (`v0.25.x`) where custom panels, widgets, MCP servers, and background services run on a local Rust host core** ➔ Select **[`vastsa/PI-Desktop`](https://github.com/vastsa/PI-Desktop) (`★ 8,454`, `847 forks`, `LGPL-3.0`)**.
   - **Plain-English Mechanism**: Gives AI agents a dedicated desktop environment across macOS, Windows, and Linux where plugins extend not just agent tools, but full UI panels, review views, widgets, and background services.
2. **To run a self-hosted AI video production pipeline that locks character/scene/prop consistency across shots, tracks per-shot API costs, and exports editable CapCut/Jianying timeline drafts** ➔ Select **[`ArcReel/ArcReel`](https://github.com/ArcReel/ArcReel) (`★ 7,205`, `1,427 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Converts scripts or product briefs into structured character, scene, and prop assets before rendering storyboards across cloud video APIs (e.g., MiniMax H3) or local ComfyUI nodes, exporting a ready-to-edit CapCut/Jianying project draft.
3. **To equip employee workstations with a lightweight Tauri + Rust app that installs Claude Code, Codex CLI, and DeepSeek in one click with multi-account quota monitoring and smart auto-failover** ➔ Select **[`edison7009/EchoBird`](https://github.com/edison7009/EchoBird) (`★ 3,610`, `410 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Eliminates CLI onboarding friction on Windows, macOS, and Linux while automatically routing around provider rate limits or outages via multi-account smart failover.
4. **To keep voice and digital-human agents naturally conversing, listening, and updating tasks in real time while background agents execute long-running tool calls** ➔ Select **[`QwenAudio/qwen-audio-agent`](https://github.com/QwenAudio/qwen-audio-agent) (`★ 3,341`, `364 forks`, `Apache-2.0`, `v2.2.0`)**.
   - **Plain-English Mechanism**: Implements the **Agent Presence** architecture (`arXiv:2609.25195`) with `Qwen Audio 3.1 Live` and `GPT Live` (`v2.2.0`), decoupling the real-time conversational voice loop from asynchronous backend task agents—supporting live mid-task updates, 4-zone automotive cockpit routing, and dual-connection digital humans.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component multimodal & desktop stack (Path C), Cloud Managed Multimodal PaaS (Azure AI Speech Realtime + Azure OpenAI Realtime + Azure Media Pipeline, Path B), and commercial per-minute video/voice SaaS (Path A)?

- **Four-Layer Open-Source Multimodal Production, Presence Voice & Desktop Workbench Stack (Path C)**:
  1. **Lightweight CLI Provisioning & Smart Failover Layer ➔ `edison7009/EchoBird`**: Provisions Claude Code, Codex CLI, and local LLMs in a Tauri + Rust desktop client with multi-account quota tracking and auto-failover.
  2. **Modular Plugin Workspace Layer ➔ `vastsa/PI-Desktop`**: Hosts custom review panels, MCP servers, and background services in an IDE-independent desktop workspace.
  3. **Real-Time Agent Presence Voice Layer ➔ `QwenAudio/qwen-audio-agent` (`v2.2.0`)**: Maintains uninterrupted conversational presence (`Qwen Audio 3.1 Live` / `GPT Live`) while delegating long-running workflows to backend agents.
  4. **Character-Consistent Video & Draft Export Layer ➔ `ArcReel/ArcReel`**: Orchestrates script-to-storyboard asset locking, multi-provider cost tracking, and CapCut/Jianying draft generation.
- **When to choose Cloud Managed Multimodal PaaS (Path B)?**
  - Choose **Azure AI Speech Realtime + Azure OpenAI Realtime API** when your organization serves high-concurrency public PSTN/WebRTC contact centers requiring global carrier SLAs (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your team needs **character-consistent video storyboards with editable CapCut/Jianying drafts, zero-silence tool-calling voice presence (`v2.2.0`), and a plugin-extensible desktop workbench with multi-account auto-failover**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four systems integrate end-to-end in an enterprise workflow?

1. **Stage 1 — Workstation Onboarding & Failover Routing (`EchoBird` + `PI-Desktop`)**:
   - Install `EchoBird` to provision coding/workflow CLIs and configure auto-failover across model providers; launch `PI-Desktop` with custom enterprise review panels and MCP plugins.
2. **Stage 2 — Real-Time Voice Delegation (`qwen-audio-agent v2.2.0`)**:
   - Connect `qwen-audio-agent` (`Qwen Audio 3.1 Live` / `GPT Live`) so users or smart-cockpit occupants can converse naturally without dead air while background agents execute complex tasks and accept live mid-flight parameter updates.
3. **Stage 3 — Asset-Locked Video Production & NLE Handoff (`ArcReel`)**:
   - Dispatch approved scripts to self-hosted `ArcReel` (`arcreel/arcreel`), lock character/scene/prop reference cards, render shots via cost-tracked providers or local ComfyUI, and export the final CapCut/Jianying draft for human polish.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **License Tiering (`MIT` / `Apache-2.0` / `LGPL-3.0` / `AGPL-3.0`)**: `edison7009/EchoBird` (`MIT`) and `QwenAudio/qwen-audio-agent` (`Apache-2.0`) are permissive; `vastsa/PI-Desktop` (`LGPL-3.0`) allows proprietary external plugins; `ArcReel/ArcReel` (`AGPL-3.0`) should be run as an internal self-hosted production workbench rather than offered as a proprietary commercial SaaS website.
  2. **Idempotent Task Cancellation for `qwen-audio-agent` Mid-Flight Updates**: Because `qwen-audio-agent v2.2.0` allows users to modify or redirect running background tasks mid-conversation, ensure backend tool handlers support idempotent cancellation and rollback.
  3. **Storyboard Approval Gate Before Video Rendering in `ArcReel`**: Require human or automated visual check on static storyboard frames in `ArcReel` before triggering per-second video generation APIs.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 7 (R1027) PI-Desktop + ArcReel + EchoBird + Qwen-Audio-Agent Architecture](../../../assets/github-ai-radar-2026-12-06-r7-r1027-pidesktop-arcreel-echobird-qwenaudio.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Modular Agent Desktop, Character-Consistent Video Studio, Failover Client & Presence Voice Selection"] --> B{"What is your primary multimodal or desktop architecture bottleneck?"}
    B -- "Global PSTN telephony contact center with cloud carrier SLA" --> C["Select Cloud Managed Multimodal<br/>(Azure AI Speech Realtime + Azure OpenAI Realtime)"]
    B -- "Need an IDE-independent desktop workspace extensible with custom UI panels & MCP plugins" --> D["Select vastsa/PI-Desktop<br/>(LGPL-3.0 · ★8,454 · v0.25.x Electron+Rust+pi Plugin Workspace)"]
    B -- "AI video shots lose character consistency & lack editable CapCut/Jianying exports" --> E["Select ArcReel/ArcReel<br/>(AGPL-3.0 · ★7,205 · 1,427 Forks · Asset Lock + Cost Tracker + Draft Export)"]
    B -- "Need lightweight Tauri+Rust 1-click CLI setup with multi-account auto-failover" --> F["Select edison7009/EchoBird<br/>(MIT · ★3,610 · Tauri+Rust 1-Click Installer + Quota Auto-Failover)"]
    B -- "Voice agents freeze in silence during tool calls; need continuous Agent Presence" --> G["Select QwenAudio/qwen-audio-agent<br/>(Apache-2.0 · ★3,341 · v2.2.0 Qwen Audio 3.1/GPT Live Presence Runtime)"]
```

### 3.2 End-to-End Enterprise Multimodal & Desktop Workbench Architecture

```mermaid
flowchart LR
    subgraph Desktop["1. Failover Routing & Plugin Desktop Layer"]
        EB["edison7009/EchoBird (MIT · ★3.6k)<br/>Tauri+Rust 1-Click CLI Setup · Quota & Auto-Failover"]
        PI["vastsa/PI-Desktop (LGPL-3.0 · ★8.4k)<br/>Rust Host + pi Harness · Custom Panels/Widgets/MCP"]
    end

    subgraph Voice["2. Real-Time Agent Presence Voice Layer"]
        EB --> QA["QwenAudio/qwen-audio-agent (Apache-2.0 · ★3.3k)<br/>v2.2.0 Qwen Audio 3.1 / GPT Live · 4-Zone Cockpit & Presence"]
        PI --> QA
    end

    subgraph Video["3. Asset-Locked Video & NLE Draft Layer"]
        PI --> AR["ArcReel/ArcReel (AGPL-3.0 · ★7.2k · 1.4k Forks)<br/>Character/Scene/Prop Lock · Cost Tracking · CapCut/Jianying Draft"]
        QA --> AR
    end
```

### 3.3 Continuous Voice Presence, Live Task Update & ArcReel Video Draft Delivery Sequence

```mermaid
sequenceDiagram
    participant User as Creative Lead / Cockpit User (Voice / PI-Desktop)
    participant Audio as QwenAudio/qwen-audio-agent (v2.2.0 Presence Runtime)
    participant Echo as edison7009/EchoBird (Auto-Failover Router)
    participant Reel as ArcReel/ArcReel (Self-Hosted Video Workbench)
    participant NLE as CapCut/Jianying Draft & Review Panel (PI-Desktop)

    User->>Audio: 1. Issue voice request for multi-shot product video (zero dead-air response)
    Audio->>Echo: 2. Delegate background task via EchoBird auto-failover model router
    Echo->>Reel: 3. Extract script into locked character/scene/prop cards & static storyboards
    User->>Audio: 4. Mid-conversation voice update: "Switch shot 3 lighting to night mode"
    Audio->>Reel: 5. Dynamically update running task parameters & track per-shot API cost
    Reel-->>NLE: 6. Export editable CapCut/Jianying draft; Audio naturally announces "It's ready."
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `vastsa/PI-Desktop` (`★ 8,454`) | `ArcReel/ArcReel` (`★ 7,205`) | `edison7009/EchoBird` (`★ 3,610`) | `QwenAudio/qwen-audio-agent` (`★ 3,341`) | Cloud Managed Multimodal (`Azure Speech + OpenAI Realtime`) | Commercial Video SaaS + Fragmented CLIs (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Modular plugin-powered desktop workspace (Electron + Rust + `pi`) | Self-hosted AI video production workbench with NLE draft export | Tauri + Rust all-in-one CLI installer, quota monitor & failover router | Real-time voice runtime keeping agents present during tool execution | Cloud-hosted realtime voice APIs & managed media pipelines | Per-minute commercial video SaaS + manual desktop CLI setup |
| **Key Quantified Metric** | **`847 forks`, `v0.25.x`; plugins for panels, views, MCP & services** | **`1,427 forks`; cross-shot character lock + cost tracker + NLE draft** | **`Tauri + Rust`; 1-click CLI setup + smart auto-failover routing** | **`v2.2.0` (`2026-12-06`); `Qwen Audio 3.1 / GPT Live` + 4-zone cockpit** | Global PSTN/WebRTC POPs & enterprise cloud SLAs | Severe cross-shot character drift, silent tool waits & high SaaS fees |
| **Best-Fit Scenario** | Custom enterprise agent desktops with domain review panels & MCP | Episodic shorts, e-commerce product videos & CapCut/Jianying handoff | Standardizing Claude Code/Codex/local LLMs across employee laptops | Smart cockpits, digital-human concierges & non-blocking voice agents | High-volume cloud telephony contact centers | Occasional one-off promotional clips |
| **License** | `LGPL-3.0` | `AGPL-3.0` (Self-hosted internal use) | `MIT` (`v5.0.0–v6.4.9`) | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` Docker/storage + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/APIs + `42.5h` reshoot/setup rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `vastsa/PI-Desktop` (`★ 8,454`, `847 forks`, `LGPL-3.0`), `ArcReel/ArcReel` (`★ 7,205`, `1,427 forks`, `AGPL-3.0`), `edison7009/EchoBird` (`★ 3,610`, `410 forks`, `MIT`), and `QwenAudio/qwen-audio-agent` (`★ 3,341`, `364 forks`, `Apache-2.0`, `v2.2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise multimodal video/voice and desktop AI productivity team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Video/Voice SaaS Seats & Per-Minute APIs | Monthly Character Reshoot, Voice Latency Debug & CLI Setup Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Video SaaS + Blocking Voice APIs + Manual CLI Setup** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed Multimodal (`Azure Speech + OpenAI Realtime`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`PI-Desktop` + `ArcReel` + `EchoBird` + `qwen-audio-agent`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Storyboard Gate Before Video API Spend in `ArcReel`]** Require approval of locked character/scene/prop reference sheets and static storyboard frames in `ArcReel/ArcReel` before invoking per-second video rendering APIs.
- [ ] **[Idempotent Mid-Flight Task Updates in `qwen-audio-agent`]** Verify that backend agents delegated via `QwenAudio/qwen-audio-agent v2.2.0` safely cancel or update in-progress jobs when users issue live voice corrections.
- [ ] **[Multi-Account Auto-Failover Testing in `EchoBird`]** Test automatic provider failover in `edison7009/EchoBird` under simulated HTTP 429 rate limits and endpoint timeouts.
- [ ] **[Plugin Sandbox Boundaries in `PI-Desktop`]** Isolate third-party panels and background services in `vastsa/PI-Desktop` (`v0.25.x`) with least-privilege filesystem and network scopes.
- [ ] **[License Governance (`LGPL-3.0` & `AGPL-3.0`)]** Keep `ArcReel` (`AGPL-3.0`) as an internal production workbench and load proprietary enterprise extensions into `PI-Desktop` (`LGPL-3.0`) as external plugins.
