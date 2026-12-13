# Local-First AI UGC Ad Studio (`machina-exm/machinas-ugc-studio`), Reference-Guided Video Scoring & Mixing Skill (`bmz404/ReelCue`), Cinematic Three.js Scene Skill (`michaelheina/threejs-cinematic-skill-for-agents`) & Blender-Free `/3d` Character Workspace (`lurkar/just-add-z`) Selection & Architecture FAQ (2026-12-13 Night Round 23 · R1148)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Performance Marketing & Game UA Leads, Interactive Creative Directors, and WebGL/3D Engineers, this guide evaluates four **`MIT`-licensed** repositories from the 2026-12-13 GitHub radar spanning **local-first 9:16 UGC ad production, reference-guided video scoring/SFX mixing, cinematic Three.js 4K trailer synthesis, and Blender-free chat-driven 3D character rigging**:
> 1. **`machina-exm/machinas-ugc-studio`** (`★ 254`, `61 forks`, `42★/day`, `MIT`, `TypeScript`): An open-source local-first AI UGC production studio + 4 agent skills (`teardown`, `ref-to-prompt`, `scriptwriter`, `montage`) that scrapes winning ads, tears down what converts, locks `@audio` clip consistency, and cuts organic `9:16` vertical ads;
> 2. **`bmz404/ReelCue`** (`★ 243`, `36 forks`, `24★/day`, `MIT`, `Python`): An AI agent skill (`README.zh-CN.md` included) for **reference-guided video scoring, action-synchronized sound effects (`SFX`), and dialogue-aware mixing**, preserving original picture, duration, and frame rate by default;
> 3. **`michaelheina/threejs-cinematic-skill-for-agents`** (`★ 287`, `36 forks`, `32★/day`, `MIT`, `JavaScript`): An open skill for Claude, Codex, and Cursor that turns a reference image into a real-time cinematic `Three.js` scene with a film-lens post-processing chain, golden-hour atmosphere, volumetric clouds/god rays, weathered materials, camera language cut to music, and frame-by-frame 4K rendering;
> 4. **`lurkar/just-add-z`** (`★ 235`, `38 forks`, `39★/day`, `MIT`, `JavaScript`): A `/3d` plugin and local 3D workspace that Claude drives from chat—turning flat 2D pictures into rigged 3D characters with bones, animations, skill effects, and game-ready exports **with no Blender required**.

![2026-12-13 Night Round 23 R1148 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r23-r1148-ugcstudio-reelcue-threejscinematic-justaddz.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Local-First 9:16 AI UGC Ad Production vs. `$20/Video` Commercial UGC SaaS**:
   - **Choose `machina-exm/machinas-ugc-studio` (`MIT`)** to internalize performance ad creation. Its 4-skill pipeline (`teardown` -> `ref-to-prompt` -> `scriptwriter` -> `montage`) deconstructs winning hooks, locks `@audio` vocal consistency, and cuts `9:16` vertical ads locally on your machine.
2. **Reference-Guided Video Scoring, Synced SFX & Dialogue Ducking**:
   - **Choose `bmz404/ReelCue` (`MIT`)** to solve the "silent/unmixed AI video" problem. Feed it a reference video whose musical vibe you like plus your edited footage; it composes a build-matched score, times sound effects to key visual actions, and automatically ducks background music under spoken dialogue without altering frame rate or duration.
3. **Film-Lens Cinematic `Three.js` Trailers vs. Flat WebGL Scenes**:
   - **Choose `michaelheina/threejs-cinematic-skill-for-agents` (`MIT`)** when coding agents need to produce `Three.js` scenes that look filmed through a cinema lens (volumetric clouds, god rays, golden-hour scattering, film-lens post chain, and deterministic 4K frame export) rather than a bare-bones game engine preview.
4. **Blender-Free `/3d` Rigged Game Characters vs. Heavy DCC Pipelines**:
   - **Choose `lurkar/just-add-z` (`MIT`)** when frontend or indie game developers want to type `/3d` in Claude Code, convert a 2D picture into a 3D character, add bones, animations, and particle skill effects, and export game-engine-ready files using free local PC engines (with optional Tripo cloud support).
5. **FinOps 40-Person Team Quantitative ROI (`R1148`)**:
   - Replacing **Path A (`$9,500.00/mo`: per-video commercial AI UGC SaaS fees + outsourced audio mixing + manual Blender character rigging for playable ads)** with **Path C (`$290.00/mo`: `machinas-ugc-studio` + `ReelCue` + `threejs-cinematic-skill` + `just-add-z`)** saves **`$9,210.00/mo` (`-96.95%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: How do `machinas-ugc-studio` and `bmz404/ReelCue` combine into an end-to-end 9:16 performance ad factory?

- **Stage 1 — Ad Teardown, Scripting & `@audio`-Locked Montage (`machinas-ugc-studio`, `★ 254`, `MIT`)**:
  - Instead of guessing what converts on TikTok, Reels, or Shorts, the `teardown` skill analyzes winning ads, `ref-to-prompt` synthesizes consistent creator personas, `scriptwriter` drafts direct-response hooks, and `montage` locks `@audio` clip consistency across cuts.
- **Stage 2 — Reference-Guided Score, Synced SFX & Dialogue Ducking (`ReelCue`, `★ 243`, `MIT`)**:
  - Raw AI video cuts sound flat without dynamic audio post-production. `ReelCue` takes a reference track/video for musical style and times musical builds, transitions, and synchronized sound effects (`SFX`) to your cut points while preserving spoken dialogue clarity—leaving picture, duration, and frame rate untouched.

### Q2: What makes `michaelheina/threejs-cinematic-skill-for-agents` look like a cinema trailer rather than standard LLM-generated `Three.js` code?

- **The "Plastic WebGL" Problem**:
  - Standard coding-agent prompts produce flat directional lighting, unweathered primitives, and static cameras.
- **Six Cinematic Engineering Layers (`★ 287`, `MIT`)**:
  - Enforces a complete **film-lens post-processing chain**, **golden-hour atmospheric scattering**, **volumetric clouds and god rays**, **weathered hero materials**, **intentional camera language cut to music**, and a **deterministic frame-by-frame 4K offline renderer** (demonstrated in two full open-source trailers: *Last Autumn on Earth* and *Last Harbor*).

### Q3: How should architects choose between `lurkar/just-add-z` (`R23`), `anomalyco/baku` (`R17`), and `xikhar/playbanana3` (`R17`)?

- **Choose `lurkar/just-add-z` (`★ 235`, `MIT`)** when you want **zero Blender dependency**: type `/3d` in Claude Code to open a dedicated local 3D workspace that turns a 2D picture into a rigged 3D character with bones, animations, and skill effects ready for game engines.
- **Choose `anomalyco/baku` (`R17`)** when you need headless Blender's full `bpy` geometry/shader API inside a warm daemon with `Psychoscript` sandboxing and exact rollback.
- **Choose `xikhar/playbanana3` (`R17`)** when you want a zero-server browser viewer that reconstructs a relightable 3D scene from a single photo + Nano Banana 3 depth/normal maps.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise 9:16 UGC Ads, Video Scoring, Cinematic WebGL & 3D Rigging"] --> Q1{"What is the primary creative/engineering goal?"}
    Q1 -->|"Deconstruct winning ads & cut 9:16 direct-response UGC"| UGCNode["Adopt machina-exm/machinas-ugc-studio (MIT)<br/>Local studio + teardown / ref-to-prompt / scriptwriter / montage"]
    Q1 -->|"Score video, sync SFX to actions & duck under dialogue"| AudioNode["Adopt bmz404/ReelCue (MIT)<br/>Reference-guided scoring + synced SFX + dialogue-aware mixing"]

    Q1 -->|"Turn reference image into cinematic Three.js 4K trailer"| CineNode["Adopt michaelheina/threejs-cinematic-skill-for-agents (MIT)<br/>Film-lens post chain + volumetric god rays + 4K export"]
    Q1 -->|"Turn 2D character image into rigged 3D game asset"| ZNode["Do you want to operate Blender?"}
    ZNode -->|"No Blender! Drive /3d workspace directly from Claude chat"| PickJustZ["✅ lurkar/just-add-z (MIT)<br/>2D-to-3D + bones + animations + skill effects"]
    ZNode -->|"Need headless Blender bpy daemon"| PickBaku["🔧 anomalyco/baku (Night R17)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph AdEngine["① Ad Teardown & 9:16 Montage Plane"]
        WinAd["Winning Reference Ads"] --> UGC["machinas-ugc-studio (MIT)<br/>teardown / scriptwriter / montage (@audio lock)"]
    end

    subgraph Scene3D["② Blender-Free 3D Rigging & Cinematic WebGL"]
        Concept["2D Character / Concept Art"] --> JustZ["lurkar/just-add-z (MIT)<br/>/3d Studio · Bones, Animations & Skill FX"]
        Concept --> Cine3JS["threejs-cinematic-skill (MIT)<br/>Film-Lens Post + Volumetric God Rays + 4K"]
        JustZ --> Cine3JS
    end

    subgraph AudioMix["③ Reference-Guided Scoring & Dialogue Mixing"]
        ReelCue["bmz404/ReelCue (MIT)<br/>Reference Score + Synced SFX + Dialogue Ducking"]
    end

    subgraph Output["④ Commercial UA & Interactive Web Delivery"]
        Final["9:16 Scored UGC Ads + 4K Cinematic WebGL Trailers<br/>100% MIT Licensed · Local-First Zero Per-Clip Fees"]
    end

    AdEngine --> AudioMix
    Scene3D --> AudioMix
    AudioMix --> Output
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Dir as Solution Architect / Creative Director
    participant UGC as machinas-ugc-studio
    participant JAZ as lurkar/just-add-z (/3d)
    participant C3J as threejs-cinematic-skill
    participant RC as bmz404/ReelCue

    Dir->>UGC: 1. Run teardown on top-performing ads & generate script + @audio dialogue track
    Dir->>JAZ: 2. Type /3d in Claude Code to convert 2D mascot into rigged 3D character with skill effects
    JAZ->>C3J: 3. Apply threejs-cinematic-skill (golden-hour god rays, film-lens post) & render 4K shots
    C3J->>UGC: 4. Assemble 9:16 vertical cut in montage skill with locked @audio consistency
    UGC->>RC: 5. Pass edited video + reference audio to ReelCue for synced SFX & dialogue-aware scoring
    RC-->>Dir: 6. Export frame-accurate, broadcast-mixed commercial video
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `machinas-ugc-studio` (★ 254) | `bmz404/ReelCue` (★ 243) | `threejs-cinematic-skill` (★ 287) | `lurkar/just-add-z` (★ 235) | Peer OSS (Raw FFmpeg / `AudioCraft` / Boilerplate `Three.js`) | Commercial SaaS (Arcads / Epidemic Sound / Tripo Cloud) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Local-first AI UGC production studio + 4 ad agent skills | Reference-guided video scoring, synced SFX & dialogue-aware mixing skill | Picture-to-cinematic `Three.js` scene & 4K trailer skill for coding agents | Chat-driven `/3d` workspace for 2D-to-3D rigging, animation & skill effects | Manual CLI cutting / standalone audio gen / basic WebGL templates | Per-video AI UGC SaaS / stock music subscriptions / cloud 3D SaaS |
| **Best-Fit Scenario** | High-volume `9:16` direct-response ad testing & competitor teardown | Adding dynamic scores, action SFX & clean dialogue ducking to video edits | Interactive hero trailers, game teasers & frame-accurate 4K WebGL renders | Rapidly turning 2D character art into rigged, animated game assets without Blender | Basic video trimming / non-synced background music | Non-technical marketing teams with high per-clip budgets |
| **Key Differentiator** | Combines ad `teardown`, `ref-to-prompt`, `@audio` lock & `9:16` `montage` | Preserves original picture/duration/FPS while syncing music & SFX to cuts | Film-lens post chain, volumetric clouds/god rays & weathered PBR materials | `/3d` window in Claude Code covering mesh, bones, animations & particle FX | Fragmented primitives without end-to-end creative workflows | Turnkey cloud rendering |
| **Integration Effort** | Low (local TypeScript studio + 4 drop-in skills) | Very Low (single-entry lightweight skill, bilingual docs) | Very Low (drop-in JavaScript skill for Claude, Codex & Cursor) | Low (Claude Code plugin running free local PC engines; Tripo optional) | Medium to High | Low (billed at `$10–$30/clip` or high monthly tiers) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `machina-exm/machinas-ugc-studio` (`★ 254`, `61 forks`, `42★/d`, `MIT`, `stars_today=not_measured`), `bmz404/ReelCue` (`★ 243`, `36 forks`, `24★/d`, `MIT`, `stars_today=not_measured`), `michaelheina/threejs-cinematic-skill-for-agents` (`★ 287`, `36 forks`, `32★/d`, `MIT`, `stars_today=not_measured`), and `lurkar/just-add-z` (`★ 235`, `38 forks`, `39★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **40-person performance marketing, game UA, and creative engineering team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / UGC SaaS / Outsourcing Spend | Monthly Editing, Mixing & Rigging Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Commercial per-clip AI UGC SaaS + outsourced audio mixing + manual Blender character rigging)** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | — (Baseline) |
| **Path B (Cloud 3D generation subscriptions + manual DAW/NLE audio keyframing)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | Saves `$7,120.00/mo` (`-74.95%`) |
| **Path C (100% `MIT` OSS Stack: `machinas-ugc-studio` + `ReelCue` + `threejs-cinematic-skill` + `just-add-z`)** | `$58.00` | `2.32h` | `$232.00` | **`$290.00`** | `$3,480.00` | **Saves `$9,210.00/mo` (`-96.95%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Commercial UGC & Manual Mix", "category": "SaaS & Outsourcing", "cost": 5300 },
      { "path": "Path A: Commercial UGC & Manual Mix", "category": "Engineering Labor", "cost": 4200 },
      { "path": "Path B: Cloud 3D & Manual DAW Mix", "category": "SaaS & Outsourcing", "cost": 1620 },
      { "path": "Path B: Cloud 3D & Manual DAW Mix", "category": "Engineering Labor", "cost": 760 },
      { "path": "Path C: Open-Source Stack (R1148)", "category": "SaaS & Outsourcing", "cost": 58 },
      { "path": "Path C: Open-Source Stack (R1148)", "category": "Engineering Labor", "cost": 232 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 40-engineer UGC ad, scoring & 3D TCO by 96.95% ($9,500 to $290)",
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

- [ ] **Synthetic Creator Disclosure & IP Hygiene (`machinas-ugc-studio`)**: Use `machina-exm/machinas-ugc-studio` (`MIT`) `teardown` strictly to extract structural pacing/hook patterns from reference ads, synthesize original creator personas, and attach platform-required AI disclosure labels on `9:16` paid social placements.
- [ ] **Frame-Locked Dialogue-Aware Mixing (`ReelCue`)**: Run `bmz404/ReelCue` (`MIT`) as the final audio post-processing step on programmatic and UGC videos, verifying that dialogue ducking preserves speech intelligibility and output frame counts match the source video exactly.
- [ ] **Progressive LOD for Cinematic WebGL (`threejs-cinematic-skill`)**: Use `michaelheina/threejs-cinematic-skill-for-agents` (`MIT`) to render deterministic 4K video fallbacks for mobile devices while serving live interactive volumetric `Three.js` scenes on desktop GPUs.
- [ ] **Local-First 3D Rigging (`just-add-z`)**: Configure `lurkar/just-add-z` (`MIT`) `/3d` workspace to default to local PC 3D engines for unreleased game/brand IP, enabling optional cloud Tripo calls only for non-confidential prototyping.
