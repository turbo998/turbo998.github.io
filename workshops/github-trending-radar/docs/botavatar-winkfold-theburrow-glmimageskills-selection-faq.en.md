# Grok-Style 2.5D Cursor-Tracking Avatar (`Jaciezyt/bot-avatar`), Zero-Dependency Deterministic SVG Avatars (`AdityaKodez/winkfold`), Local-First 1080p Command Wall (`theNetworkChuck/the-burrow`) & VLM Visual Style Distillation Skills (`liangdabiao/glm-image-skills`) Selection & Architecture FAQ (2026-12-13 Night Round 26 · R1151)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Frontend Design System Leads, Creative Operations Teams, and Agile Engineering Managers, this guide evaluates four breakout repositories from the 2026-12-13 GitHub velocity leaderboard spanning **tiered AI avatar rendering (2.5D WebGL + zero-dep SVG), local-first 1080p wall dashboards, and VLM-judged / script-rendered visual style distillation**:
> 1. **`Jaciezyt/bot-avatar`** (`★ 437`, `20 forks`, **`109★/day` breakout**, `MIT`, `JavaScript`): A `<bot-avatar>` WebGL custom element (with Vue 3 and React TypeScript wrappers + online Avatar Maker) that recreates the Grok / X chat list head-turning avatar—making a flat character turn its head and eyes smoothly toward the cursor in 2.5D;
> 2. **`AdityaKodez/winkfold`** (`★ 335`, `12 forks`, `48★/day`, `MIT`, `TypeScript`): `@winkfold/avatars`—animated, interactive, deterministic zero-dependency SVG avatars for React, React Server Components (`RSC`), and Web Components, built as a modern replacement for `boring-avatars`;
> 3. **`theNetworkChuck/the-burrow`** (`★ 433`, `112 forks`, `36★/day`, `MIT`, `TypeScript`): NetworkChuck's local-first portal (`/`) and `1920×1080` wall dashboard (`/panel`) powered by **Bun + TypeScript + React + SQLite**, starting in 30 seconds via Docker and designed to be shaped with AI coding agents;
> 4. **`liangdabiao/glm-image-skills`** (`★ 242`, `43 forks`, `30★/day`, `NOASSERTION`, `Python`): A three-skill visual pipeline (`photo-visual-id`, `image-style-distill`, `style-video-episode`) built on the architectural separation: *"The VLM inspects and judges; deterministic Python scripts measure, typeset 16:9 boards, and render episodes—guaranteeing zero garbled text."*

![2026-12-13 Night Round 26 R1151 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r26-r1151-botavatar-winkfold-theburrow-glmimageskills.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Two-Tier Avatar Architecture for Multi-Agent UIs (`2.5D WebGL` + `Zero-Dep SVG`)**:
   - **Use `Jaciezyt/bot-avatar` (`MIT`, `109★/day`)** for your **1–3 primary orchestrator Copilot avatars** so their head and eyes track the user's cursor in 2.5D WebGL (just like Grok on X).
   - **Use `AdityaKodez/winkfold` (`MIT`)** for **dozens or hundreds of worker subagents and user directory rows**—its zero-dependency deterministic SVG avatars support React Server Components (`RSC`) and avoid browser WebGL context exhaustion.
2. **"Model Judges, Script Draws" Visual Style Distillation vs. Garbled Diffusion Boards**:
   - **Adopt the `liangdabiao/glm-image-skills` pattern** when generating `16:9` photography breakdowns (`photo-visual-id`) or reusable style prompt sheets (`image-style-distill`). Letting the VLM extract structured semantics while deterministic Python scripts measure hex palettes and typeset typography eliminates diffusion text hallucinations completely.
3. **Local-First `1920×1080` Command Wall (`Bun + SQLite`) vs. Locked-Down Signage SaaS**:
   - **Choose `theNetworkChuck/the-burrow` (`MIT`)** to run a 30-second containerized portal (`/`) and `1920×1080` wall display (`/panel`) on any mini-PC, NAS, or tablet, customizing widgets effortlessly with Claude Code or Cursor.
4. **FinOps 45-Person Team Quantitative ROI (`R1151`)**:
   - Replacing **Path A (`$9,700.00/mo`: proprietary wall-screen SaaS subscriptions + manual designer color/style spec boards + custom avatar UI contracting)** with **Path C (`$300.00/mo`: `bot-avatar` + `winkfold` + `the-burrow` + `glm-image-skills`)** yields **`$9,400.00/mo` in net savings (`-96.91%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: How should frontend architects combine `Jaciezyt/bot-avatar` and `AdityaKodez/winkfold` without hitting browser WebGL limits?

- **The Browser WebGL Context Trap**:
  - Browsers typically cap active WebGL contexts at 8–16 per tab. If a multi-agent dashboard renders 50 rows using a heavy WebGL canvas per row, older contexts get forcefully lost (`webglcontextlost`).
- **The Two-Tier Solution**:
  1. **Hero Orchestrator (`Jaciezyt/bot-avatar`, `★ 437`, `MIT`)**: Mount `<bot-avatar>` (or its Vue 3 / React wrapper) on the active lead agent header. It uses a single lightweight 2.5D WebGL shader to turn a flat character's head and eyes toward the cursor.
  2. **High-Density Worker Grid (`AdityaKodez/winkfold`, `★ 335`, `MIT`)**: Render all task rows, subagent badges, and user profiles with `@winkfold/avatars`—producing deterministic, animated, zero-dependency inline SVGs that work natively in React Server Components (`RSC`).

### Q2: Why is `liangdabiao/glm-image-skills`'s motto—*"The model looks and judges; the script measures and draws the board"*—a crucial architectural pattern for enterprise AIGC?

- **The Failure Mode of End-to-End Image Generators on Spec Boards**:
  - Asking an image diffusion model to directly generate a `16:9` brand style guide with hex codes, composition grids, and Chinese/English annotations produces illegible text and fabricated color swatches.
- **How `glm-image-skills` (`★ 242`) Separates Cognition from Typesetting**:
  - **VLM Cognition**: Vision-language models (`GLM-4V`, `Claude`, `GPT-4o`) analyze lighting, camera angle, and style descriptors.
  - **Deterministic Script Rendering**: Python scripts extract exact pixel color distributions, overlay geometric composition guides, and typeset crisp fonts into publication-grade `16:9` boards (`photo-visual-id` & `image-style-distill`), before chaining into `style-video-episode`.

### Q3: Why is `theNetworkChuck/the-burrow` (`Bun + TypeScript + React + SQLite`) an ideal foundation for AI-shaped team dashboards?

- **Zero-Cloud-Lock-In Simplicity (`★ 433`, `MIT`)**:
  - Spins up in 30 seconds via `bun start` or `docker compose up -d`, separating the interactive admin portal (`/`) from a dedicated `1920×1080` kiosk wall view (`/panel`). Because the entire stack is clean TypeScript + React + SQLite, coding agents can add custom sprint telemetry, CI health cards, or agent leaderboards in minutes.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise AI Avatar UI, Visual Style Distillation & 1080p Command Wall"] --> Q1{"What is the primary UI / workflow requirement?"}
    Q1 -->|"Interactive avatars for AI chat & multi-agent lists"| AvatarNode["How many instances render simultaneously?"}
    AvatarNode -->|"1–4 hero Copilot avatars (2.5D cursor-tracking head/eyes)"| PickBot["✅ Jaciezyt/bot-avatar (MIT)<br/>&lt;bot-avatar&gt; WebGL element + Vue3/React wrappers"]
    AvatarNode -->|"10–1,000+ subagent or user rows (RSC / zero-dependency)"| PickWink["✅ AdityaKodez/winkfold (MIT)<br/>@winkfold/avatars deterministic animated SVG library"]

    Q1 -->|"Local-first 1920×1080 wall dashboard shaped by AI"| BurrowNode["Adopt theNetworkChuck/the-burrow (MIT)<br/>Bun + React + SQLite · 30s Docker deploy (/ & /panel)"]
    Q1 -->|"16:9 photo analysis boards & reusable style distillation"| GLMNode["Adopt liangdabiao/glm-image-skills<br/>VLM semantic critique + deterministic Python board layout"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph VisionDistill["① VLM Style Distillation & Board Layout"]
        RefImg["Reference Photo / Brand Key Art"] --> GLMSkill["liangdabiao/glm-image-skills<br/>VLM Critique + Deterministic Python Typesetter"]
        GLMSkill --> Board169["16:9 Visual ID Board & Style Prompt Profile"]
    end

    subgraph AvatarUI["② Two-Tier Interactive Avatar Plane"]
        BotAv["Jaciezyt/bot-avatar (MIT)<br/>Hero Copilot 2.5D WebGL Cursor Tracking"]
        WinkAv["AdityaKodez/winkfold (MIT)<br/>Worker Fleet Zero-Dep Animated SVGs"]
    end

    subgraph WallDashboard["③ Local-First 1080p Wall Command Center"]
        Burrow["theNetworkChuck/the-burrow (MIT)<br/>Bun + TS + React + SQLite Container"]
        Panel["/panel 1920×1080 Wall Display<br/>Live Agent Status, Chores/Sprints & Visual Boards"]
        Burrow --> Panel
    end

    VisionDistill --> WallDashboard
    AvatarUI --> WallDashboard
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Lead as Solution Architect / Design Lead
    participant GLM as glm-image-skills (VLM+Script)
    participant Bot as bot-avatar (2.5D WebGL)
    participant Wink as winkfold (Zero-Dep SVG)
    participant Bur as the-burrow (/panel 1080p)

    Lead->>GLM: 1. Submit reference image to photo-visual-id & image-style-distill skills
    GLM-->>Lead: VLM extracts style attributes; Python script renders crisp 16:9 analysis board
    Lead->>Bot: 2. Configure lead AI assistant with <bot-avatar> 2.5D cursor-tracking component
    Lead->>Wink: 3. Render 50+ concurrent worker subagent badges via @winkfold/avatars in RSC
    Lead->>Bur: 4. Publish sprint metrics, avatar states & 16:9 visual boards to the-burrow SQLite store
    Bur-->>Lead: 5. Display live 1920×1080 command wall on office /panel screens with zero SaaS fees
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `Jaciezyt/bot-avatar` (★ 437) | `AdityaKodez/winkfold` (★ 335) | `theNetworkChuck/the-burrow` (★ 433) | `glm-image-skills` (★ 242) | Peer OSS (`boring-avatars` / `MagicMirror²` / Raw Diffusion) | Commercial SaaS (Skylight / Paid Figma Plugins / Cloud Avatars) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Grok-style 2.5D WebGL avatar turning head & eyes toward cursor | Zero-dependency animated deterministic SVG avatar library | Local-first Bun+React+SQLite portal (`/`) & 1080p wall dashboard (`/panel`) | VLM-judged, script-rendered `16:9` photo analysis & style distillation skills | Static geometric SVGs / legacy Electron mirror / garbled text images | Locked hardware signage SaaS / paid design plugins |
| **Best-Fit Scenario** | Hero AI chat assistant headers & floating Copilot launchers | High-density multi-agent lists, RSC user tables & comment threads | Office sprint wallboards, local command centers & AI-customizable kiosks | Extracting brand style guides, color palettes & `16:9` critique boards | Basic static placeholders / hobby home mirrors | Non-technical consumers buying locked hardware |
| **Key Differentiator** | `<bot-avatar>` Web Component + Vue 3/React wrappers + online Maker | Zero dependencies, React Server Components support & interactive SVG animations | Starts in 30s on Bun + SQLite; built specifically to be shaped by coding agents | Decouples VLM judgment from Python script layout for 100% legible Chinese/English text | Lacks 2.5D cursor tracking, RSC support, or deterministic typography | Turnkey cloud sync with recurring monthly fees |
| **Integration Effort** | Very Low (drop-in custom element or React/Vue component) | Very Low (`npm i @winkfold/avatars`, zero transitive deps) | Very Low (`bun start` or `docker compose up -d`) | Low (drop into `.agents/skills/` directory) | Low to Medium | Low (recurring per-device/per-seat subscription) |
| **License** | `MIT` | `MIT` | `MIT` | `NOASSERTION` (verify before redistribution) | `MIT` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `Jaciezyt/bot-avatar` (`★ 437`, `20 forks`, `109★/d`, `MIT`, `stars_today=not_measured`), `AdityaKodez/winkfold` (`★ 335`, `12 forks`, `48★/d`, `MIT`, `stars_today=not_measured`), `theNetworkChuck/the-burrow` (`★ 433`, `112 forks`, `36★/d`, `MIT`, `stars_today=not_measured`), and `liangdabiao/glm-image-skills` (`★ 242`, `43 forks`, `30★/d`, `NOASSERTION`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **45-person AI frontend, visual design system, and agile operations team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / Signage SaaS / Design Spend | Monthly Layout, UI & Ops Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Commercial wall-screen SaaS subscriptions + manual designer `16:9` style boards + custom 2.5D avatar contracting)** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | — (Baseline) |
| **Path B (Cloud BI TV rotation seats + manual Photoshop retouching of garbled AI-generated spec boards)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | Saves `$7,250.00/mo` (`-74.74%`) |
| **Path C (Hybrid OSS: `bot-avatar` + `winkfold` + `the-burrow` + `glm-image-skills` script boards)** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **Saves `$9,400.00/mo` (`-96.91%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Commercial Signage & Manual Boards", "category": "SaaS & Outsourcing", "cost": 5400 },
      { "path": "Path A: Commercial Signage & Manual Boards", "category": "Engineering Labor", "cost": 4300 },
      { "path": "Path B: Cloud BI & Manual PS Retouching", "category": "SaaS & Outsourcing", "cost": 1680 },
      { "path": "Path B: Cloud BI & Manual PS Retouching", "category": "Engineering Labor", "cost": 770 },
      { "path": "Path C: Open-Source Stack (R1151)", "category": "SaaS & Outsourcing", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1151)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer avatar UI, dashboard & visual board TCO by 96.91% ($9,700 to $300)",
    "subtitle": "Monthly FinOps TCO breakdown in USD (synthetic benchmark, $100/h engineering rate)",
    "encodings": {
      "x": "path",
      "y": "cost",
      "color": "category"
    }
  }
}
```

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **WebGL Context Budgeting (`bot-avatar` + `winkfold`)**: Cap `Jaciezyt/bot-avatar` (`MIT`) 2.5D WebGL instances at 1–4 per page for lead orchestrator agents, and render all list-level subagent/user avatars using zero-dependency `AdityaKodez/winkfold` (`MIT`) SVGs.
- [ ] **Internal VLAN & Kiosk Hardening (`the-burrow`)**: Deploy `theNetworkChuck/the-burrow` (`MIT`) `/panel` views on isolated internal VLAN displays backed by automated daily SQLite backups.
- [ ] **Decoupled VLM-Critique / Script-Layout Pipeline (`glm-image-skills`)**: Adopt the `liangdabiao/glm-image-skills` architecture (VLM semantic extraction + deterministic Python board typesetting) for internal brand style sheets, and verify repository licensing terms (`NOASSERTION`) before external commercial redistribution.
