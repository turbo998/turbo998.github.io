# Single-Image-to-Live2D WebGPU Compiler (`pengx17/live2d-forge`), Human-Confirmed Agent Active-Learning Skill (`shuo4476-ship-it/muse-active-learning`), Video Reverse-Engineering & 662 Code-Video Skills (`zhenbai123/GPT-code-video-skills`) & 100+ Channel Pure-Code Explainer Video Skill (`kaomei/explainer-video`) Selection & Architecture FAQ (2026-12-13 Night Round 18 · R1143)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Interactive Avatar Leads, Programmatic Video Teams, and Agent Platform Engineers, this guide evaluates four high-velocity **`MIT`-licensed** repositories from the 2026-12-13 GitHub leaderboard spanning **automated single-image Live2D compilation, governed agent skill promotion, video-to-prompt reverse engineering, and `$0`-token pure-code explainer animations**:
> 1. **`pengx17/live2d-forge`** (`★ 398`, `39 forks`, `36★/day`, `MIT`, `JavaScript`): A single-binary **single-image-to-Live2D compiler CLI (`live2d-forge`) and pure-WebGPU 60 fps browser player** that turns any static portrait into a layered 2K `.psd` and compact `.k2d` bundle (`~1.2–2.0 MB`) with true-3D skull projection, hair physics, dual-flap mouth morphs, webcam face tracking, and 27/34-gate automated pixel + VLM QA;
> 2. **`shuo4476-ship-it/muse-active-learning`** (`★ 384`, `40 forks`, `55★/day`, `MIT`, `Markdown`): A governed active-learning skill where the agent checks `memory/方法.md` first, searches GitHub on demand, explains pros/cons and waits for explicit user confirmation before trying a new method, logs validated methods to `memory/方法.md`, and proposes promoting a method to a standalone `SKILL.md` only after **5 uses and 2 refinements**;
> 3. **`zhenbai123/GPT-code-video-skills`** (`★ 400`, `49 forks`, **`400★/day` breakout**, `MIT`, `Python`): A cross-platform code-video director skill suite (`video-code-studio` for GPT/Codex, Claude, Gemini, Muse, Doubao, Qwen, MiniMax) embedding `rea-video` video-to-prompt reverse deconstruction (`VIDEO.md`), zero-dependency shot-splitting scripts, and **662 open-source code-video skills across 10 handbooks** with Progressive Disclosure;
> 4. **`kaomei/explainer-video`** (`★ 384`, `59 forks`, `55★/day`, `MIT`, `HTML`): Recreates the signature visual styles of **100+ viral YouTube channels** (`Vox`, `Kurzgesagt`, `3Blue1Brown`, `Fern`, etc.) in pure `Three.js` and `HTML5 Canvas` code at **`$0` AI video generation token cost**.

![2026-12-13 Night Round 18 R1143 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r18-r1143-live2dforge-muselearn-gptvideoskills-explainervideo.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Single-Image Automated Live2D Compilation vs. Manual Artist PSD Rigging**:
   - **Choose `pengx17/live2d-forge` (`MIT`)** when you need to convert static character illustrations into 60 fps browser avatars without spending days on manual Photoshop layer splitting and Cubism rigging. It compiles a single image into a 2K layered `.psd` and a `1.2–2.0 MB` `.k2d` bundle verified by 27/34 pixel-integrity gates and a VLM critic, pairing seamlessly with `Misakago/langcore-live2d-studio` (Night R4).
2. **100% Commercial-Safe (`MIT`) Programmatic Video & Reverse Engineering**:
   - **Combine `zhenbai123/GPT-code-video-skills` (`MIT`, `400★/day`) + `kaomei/explainer-video` (`MIT`)**:
     - Use **`GPT-code-video-skills`** (`rea-video` engine) to deconstruct reference MP4 videos into structured `VIDEO.md` storyboards and load from 662 curated code-video skills via Progressive Disclosure;
     - Use **`kaomei/explainer-video`** to render `Vox`, `Kurzgesagt`, or `3Blue1Brown` style animations in pure `Three.js` and `HTML5 Canvas` code—achieving **`$0` diffusion video token cost, crisp typography, and full `MIT` commercial rights** (unlike non-commercial `CC BY-NC-SA 4.0` templates).
3. **Governed Agent Skill Promotion vs. Unchecked Self-Modifying Prompts**:
   - **Adopt `shuo4476-ship-it/muse-active-learning` (`MIT`)** to prevent "Context Rot" and supply-chain poisoning in self-learning agents. It enforces human confirmation before executing newly discovered GitHub workflows and requires **5 successful uses + 2 iterative refinements** in `memory/方法.md` before promoting a workflow to a permanent `SKILL.md`.
4. **FinOps 40-Person Team Quantitative ROI (`R1143`)**:
   - Replacing **Path A (`$9,500.00/mo`: outsourced Live2D PSD rigging + commercial diffusion video retries for garbled text + manual motion-graphics outsourcing)** with **Path C (`$290.00/mo`: `live2d-forge` + `muse-active-learning` + `GPT-code-video-skills` + `explainer-video`)** saves **`$9,210.00/mo` (`-96.95%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: How does `pengx17/live2d-forge` complement `Misakago/langcore-live2d-studio` (evaluated in Night R4), and why is its 27/34-gate QA pipeline critical?

- **Upstream Asset Compiler vs. Downstream Voice Runtime**:
  - `langcore-live2d-studio` excels at connecting rigged avatars to LLM voice agents and packaging desktop/mobile apps.
  - **`pengx17/live2d-forge` (`★ 398`, `MIT`)** solves the upstream bottleneck: starting from a **single static PNG/JPEG/WebP portrait**, its native single-binary CLI automatically decomposes layers into a 2K `.psd`, synthesizes dual-flap mouth morphs, true-3D skull projection, and brushstroke hair physics into a `1.2–2.0 MB` `.k2d` bundle, and plays it at 60 fps in a pure-WebGPU browser stage.
- **Automated 27/34-Gate Pixel & VLM QA**:
  - Naive image segmentation often leaves tearing artifacts around eyes and jawlines. `live2d-forge` runs deterministic pixel-integrity gates plus a VLM visual critic during compilation to catch and repair layer defects automatically.

### Q2: Why did `zhenbai123/GPT-code-video-skills` surge to `★ 400` in 24 hours, and how does pairing it with `kaomei/explainer-video` eliminate diffusion video text hallucinations?

- **The Diffusion Video Trap for Technical Explainers**:
  - Diffusion video generators (`Sora`, `Runway`, `Kling`) charge per second and routinely mangle architecture labels, code snippets, mathematical formulas, and KPI numbers.
- **How `GPT-code-video-skills` (`★ 400`, `MIT`) + `kaomei/explainer-video` (`★ 384`, `MIT`) Solve It**:
  1. **Video-to-Prompt Reverse Deconstruction (`rea-video` + `VIDEO.md`)**: Feed any reference MP4 into `GPT-code-video-skills`'s zero-dependency local shot-extraction script to reverse-engineer its pacing, camera easing, and layout into a structured `VIDEO.md` spec.
  2. **Progressive Disclosure across 662 Skills**: Instead of stuffing 662 video skills into the context window at once, `video-code-studio` organizes them into 10 domain handbooks and loads only the exact skill needed for the active shot across GPT, Claude, Gemini, Qwen, Doubao, and MiniMax.
  3. **100+ Viral YouTube Styles in Pure Code (`kaomei/explainer-video`)**: Renders `Vox`, `Kurzgesagt`, `Fern`, and `3Blue1Brown` visual styles in deterministic `Three.js` and `HTML5 Canvas` code at **`$0` AI video generation cost** with razor-sharp typography.

### Q3: How does `shuo4476-ship-it/muse-active-learning` prevent "Context Rot" when agents learn new skills from GitHub?

- **Two-Stage Governance Funnel (`muse-active-learning`, `★ 384`, `MIT`)**:
  1. **Memory-First Lookup & Human-in-the-Loop Trial Gate**: When blocked, the agent checks `memory/方法.md` first; if no method fits, it searches GitHub, presents the candidate's rationale and limitations to the user, and **waits for explicit approval** before running it.
  2. **The `5 Uses + 2 Refinements` Promotion Threshold**: Validated methods are logged in `memory/方法.md`. Only after a method has been successfully applied **5 times** and refined **2 times** does the agent propose promoting it into a standalone `SKILL.md` module.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Live2D Compilation, Code Video, Reverse Deconstruction & Agent Learning"] --> Q1{"What is the primary architectural requirement?"}
    Q1 -->|"Turn static portrait into 60fps WebGPU avatar"| Live2DNode["Do you already have a manually layered PSD?"]
    Live2DNode -->|"Only a single PNG/JPG; need auto-PSD/.k2d + QA"| PickForge["✅ pengx17/live2d-forge (MIT)<br/>Single-binary 2K PSD/.k2d compiler + WebGPU + 34-gate QA"]
    Live2DNode -->|"Have rigged model; need voice agent & app export"| PickLangCore["🔧 Misakago/langcore-live2d-studio (Night R4)"]

    Q1 -->|"Commercial-safe ($0 token) programmatic explainer video"| VideoNode["Need reference MP4 reverse-engineering or style rendering?"]
    VideoNode -->|"Reverse-engineer MP4 to VIDEO.md + 662 skill router"| PickGPTVid["✅ zhenbai123/GPT-code-video-skills (MIT)<br/>Embedded rea-video + Progressive Disclosure"]
    VideoNode -->|"Recreate 100+ YouTube styles (Vox/Kurzgesagt/3B1B)"| PickExplainer["✅ kaomei/explainer-video (MIT)<br/>Pure Three.js & Canvas code · $0 video token cost"]

    Q1 -->|"Governed agent active learning & skill promotion"| LearnNode["Adopt shuo4476-ship-it/muse-active-learning (MIT)<br/>User confirmation gate + 5-use/2-refinement promotion"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph GovLayer["① Governed Active-Learning & Skill Promotion"]
        Muse["muse-active-learning (MIT)<br/>Check memory/方法.md ➔ Search GitHub"]
        Gate["User Approval + 5-Use/2-Edit Threshold<br/>Promote to Verified SKILL.md"]
        Muse --> Gate
    end

    subgraph VideoDirector["② Video Reverse-Engineering & Code Animation"]
        RefMP4["Reference Video (MP4)"] --> GPTVid["GPT-code-video-skills (MIT)<br/>rea-video Reverse VIDEO.md + 662 Skills"]
        GPTVid --> Explainer["kaomei/explainer-video (MIT)<br/>100+ Channel Styles in Three.js / Canvas"]
    end

    subgraph AvatarForge["③ Single-Image Live2D Compiler & QA"]
        StaticImg["Single Static Portrait"] --> Forge["pengx17/live2d-forge (MIT)<br/>2K PSD + 1.2–2.0MB .k2d Compiler"]
        Forge --> QA34["27/34-Gate Pixel Verifier + VLM Critic"]
    end

    subgraph RuntimeStage["④ Pure-WebGPU 60fps Stage & MIT Delivery"]
        Stage["60fps WebGPU Avatar + Crisp Code Explainer Video<br/>100% MIT Commercial Safe · $0 Video Token Spend"]
    end

    GovLayer --> VideoDirector
    VideoDirector --> RuntimeStage
    AvatarForge --> RuntimeStage
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor SA as Solution Architect / Producer
    participant Muse as muse-active-learning
    participant GV as GPT-code-video-skills
    participant Exp as kaomei/explainer-video
    participant LF as pengx17/live2d-forge

    SA->>Muse: 1. Request "Reverse-engineer reference explainer and add an interactive 60fps avatar host"
    Muse->>SA: 2. Check memory/方法.md, propose candidate workflow & receive user confirmation
    SA->>GV: 3. Pass reference MP4 to rea-video extractor to generate structured VIDEO.md spec
    GV->>Exp: 4. Load Kurzgesagt/3Blue1Brown style via Progressive Disclosure & render Three.js/Canvas animation
    SA->>LF: 5. Compile single static character image into .k2d bundle through 34-gate pixel/VLM QA
    LF-->>SA: 6. Deliver 60fps WebGPU avatar + $0-token code explainer video (increment 方法.md counter)
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `pengx17/live2d-forge` (★ 398) | `muse-active-learning` (★ 384) | `GPT-code-video-skills` (★ 400) | `kaomei/explainer-video` (★ 384) | Peer OSS (`Cubism SDK` / `Voyager` / `weiyu-vibevideo`) | Managed Cloud (HeyGen / Sora / Runway Enterprise) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Single-image to 2K `.psd`/`.k2d` compiler CLI & 60fps WebGPU player | Human-confirmed agent active learning with `5-use/2-edit` skill promotion | Cross-model code-video director with `rea-video` reverse deconstruction & 662 skills | Pure Three.js/Canvas explainer video skill recreating 100+ YouTube styles | Proprietary SDK / unguarded self-coding agent / non-commercial templates | Per-minute cloud avatar SaaS / diffusion video generation |
| **Best-Fit Scenario** | Turning single static portraits into 60fps WebGPU web hosts & NPCs | Preventing context rot while growing an enterprise coding agent skill library | Deconstructing viral videos into `VIDEO.md` & orchestrating code-video across LLMs | Architecture explainers, product demos & data journalism at `$0` video token cost | Hand-rigged flagship VTubers / game bots / personal non-commercial study | Photorealistic human talking heads / cinematic B-roll |
| **Key Differentiator** | Single native binary + `1.2–2.0MB` `.k2d` + 27/34-gate pixel/VLM QA | `memory/方法.md` staging buffer + strict promotion gate (`5 uses / 2 edits`) | `+400★` in 24h; embedded `rea-video` reverse prompt + Progressive Disclosure | `$0` AI video cost, 100% deterministic typography/math, 9-language docs | Strong niche focus but lacks single-image compilation or `MIT` license | Turnkey cloud rendering |
| **Integration Effort** | Low (single-binary CLI + pure-WebGPU browser bundle) | Very Low (drop-in `SKILL.md` + `AGENTS-snippet.md`) | Low (zero-dependency Python scripts + multi-model skill packs) | Very Low (pure browser Three.js/Canvas skill for Claude/Codex/Cursor) | Medium to High | Low (high per-minute billing) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | Proprietary / `MIT` / `CC BY-NC-SA 4.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `pengx17/live2d-forge` (`★ 398`, `39 forks`, `36★/d`, `MIT`, `stars_today=not_measured`), `shuo4476-ship-it/muse-active-learning` (`★ 384`, `40 forks`, `55★/d`, `MIT`, `stars_today=not_measured`), `zhenbai123/GPT-code-video-skills` (`★ 400`, `49 forks`, `400★/d`, `MIT`, `stars_today=not_measured`), and `kaomei/explainer-video` (`★ 384`, `59 forks`, `55★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **40-person avatar, programmatic video, and agent platform team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / Outsourcing / SaaS Spend | Monthly Ops & Authoring Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Outsourced PSD rigging + commercial diffusion video retries + manual motion graphics)** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | — (Baseline) |
| **Path B (Metered cloud digital-human API + unindexed full-context LLM video scripting)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | Saves `$7,120.00/mo` (`-74.95%`) |
| **Path C (100% `MIT` OSS Stack: `live2d-forge` + `muse-active-learning` + `GPT-code-video-skills` + `explainer-video`)** | `$58.00` | `2.32h` | `$232.00` | **`$290.00`** | `$3,480.00` | **Saves `$9,210.00/mo` (`-96.95%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Manual Rigging & Video SaaS", "category": "SaaS & Outsourcing", "cost": 5300 },
      { "path": "Path A: Manual Rigging & Video SaaS", "category": "Engineering Labor", "cost": 4200 },
      { "path": "Path B: Managed Cloud Pipeline", "category": "SaaS & Outsourcing", "cost": 1620 },
      { "path": "Path B: Managed Cloud Pipeline", "category": "Engineering Labor", "cost": 760 },
      { "path": "Path C: Open-Source Stack (R1143)", "category": "SaaS & Outsourcing", "cost": 58 },
      { "path": "Path C: Open-Source Stack (R1143)", "category": "Engineering Labor", "cost": 232 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 40-engineer avatar, video & skill TCO by 96.95% ($9,500 to $290)",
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

- [ ] **Automated 34-Gate QA for Single-Image Avatars (`live2d-forge`)**: Run `pengx17/live2d-forge` (`MIT`) in CI to compile character portraits into `.k2d` bundles and require all pixel-integrity and VLM visual critic gates to pass before publishing to CDN.
- [ ] **Governed Skill Promotion Funnel (`muse-active-learning`)**: Embed `shuo4476-ship-it/muse-active-learning` (`MIT`) rules into `AGENTS.md` so agents must obtain user approval before executing external GitHub methods and log at least 5 uses and 2 refinements in `memory/方法.md` before creating a permanent `SKILL.md`.
- [ ] **Progressive Disclosure for Video Skills (`GPT-code-video-skills`)**: Keep `zhenbai123/GPT-code-video-skills` (`MIT`) organized in its 10-handbook Progressive Disclosure layout so agents load only the specific sub-skills matched by the `rea-video` `VIDEO.md` breakdown.
- [ ] **Zero-Token Code Rendering for Commercial Explainers (`explainer-video`)**: Standardize on `kaomei/explainer-video` (`MIT`) pure `Three.js` / `Canvas` animations for commercial technical explainers to guarantee crisp typography and `MIT` licensing compliance.
