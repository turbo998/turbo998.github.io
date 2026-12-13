# 3DGS Controllable Video Skill (`michaelrubloff/splat-walkthrough`), Multi-Engine AI MV Director (`chanlyccc/VibeFilming`), 1.1MB WebGPU 3D Character Pipeline (`bakboem/ai-3d-character-pipeline`) & Oxlint Design-System Rules (`iduuck/systomic`) Selection & Architecture FAQ (2026-12-13 Night Round 32 · R1157)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Spatial Video & Digital Twin Leads, WebGPU/3D Asset Architects, and Frontend Design System Engineers, this guide evaluates four permissive open-source repositories (`MIT` and `Apache-2.0`) from the 2026-12-13 GitHub radar spanning **controllable 3D Gaussian Splat walkthrough videos, frame-accurate multi-engine music video directing, 1.1MB rigged WebGPU character pipelines, and Oxlint design-system enforcement**:
> 1. **`michaelrubloff/splat-walkthrough`** (`★ 163`, `22 forks`, `16★/day`, `Apache-2.0`, `TypeScript`): A free skill for Claude Code and AI coding agents (by Radiance Fields founder Michael Rubloff) that turns a **Gaussian Splat (`3DGS`) scan of a real place into a completely controllable handheld-style walkthrough video**, rendering via **`Remotion`, `HyperFrames`, or `PlayCanvas`**;
> 2. **`chanlyccc/VibeFilming`** (`★ 123`, `0 forks`, `18★/day`, `MIT`, `Python`): `VibeFilming 2.0 · AI Music Video Director` (`README.en.md` + interactive 24fps web timeline studio)—routing shots across **`Seedance`, `Blender`, `Three.js`, and `WebGL`** for frame-exact beat-synced edits and diegetic lyric captions composed locally with `FFmpeg`;
> 3. **`bakboem/ai-3d-character-pipeline`** (`★ 122`, `28 forks`, `9★/day`, `MIT`, `Python`): `charpipe`—an agent-agnostic pipeline turning text prompts into **60fps WebGPU-ready rigged & animated 3D characters (`~1.1 MB Meshopt GLB`)** via 4-view concept art -> `Tripo Studio MCP (Nexus v2)` -> `Blender` rig/weight refinement -> `Mixamo` T-to-A baking -> **19 motion repair tools**;
> 4. **`iduuck/systomic`** (`★ 140`, `5 forks`, `13★/day`, `MIT`, `TypeScript`): **Oxlint rules (JS plugin)** that compile your UI design system into deterministic static linter rules (`npm i systomic`).

![2026-12-13 Night Round 32 R1157 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r32-r1157-splatwalkthrough-vibefilming-charpipe-systomic.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Controllable Handheld 3DGS Walkthrough Videos (`Remotion`/`HyperFrames`/`PlayCanvas`)**:
   - **Choose `michaelrubloff/splat-walkthrough` (`Apache-2.0`)** to turn static 3D Gaussian Splat scans of real estate, retail stores, or industrial facilities into natural handheld-camera walkthrough videos directed by Claude Code.
2. **Production `~1.1 MB` 60fps WebGPU Rigged Characters (`19 Motion Repair Tools`)**:
   - **Choose `bakboem/ai-3d-character-pipeline` (`charpipe`, `MIT`)** when raw AI 3D character generators produce bloated 50MB meshes with twisted Mixamo armpits. `charpipe` automates 4-view concept art -> `Tripo Studio MCP` -> `Blender` weight refinement -> `Mixamo` T-to-A baking -> **19 motion repair tools** -> `~1.1 MB Meshopt GLB`.
3. **Frame-Exact Multi-Engine MV Directing (`Seedance` + `Blender` + `Three.js` + `FFmpeg`)**:
   - **Choose `chanlyccc/VibeFilming` (`VibeFilming 2.0`, `MIT`)** as a commercial-safe `MIT` director studio that routes shots across `Seedance`, `Blender`, `Three.js`, and `WebGL` with 24fps single-frame beat/lyric synchronization.
4. **Millisecond Design-System Enforcement via `Oxlint` (`systomic`)**:
   - **Choose `iduuck/systomic` (`MIT`)** to turn your design system tokens and component constraints into fast `Oxlint` rules—catching coding-agent style drift in milliseconds (pairing naturally with Night R19's `ScreenBench`).
5. **FinOps 40-Person Team Quantitative ROI (`R1157`)**:
   - Replacing **Path A (`$9,600.00/mo`: manual Mixamo weight/clipping repair + physical camera reshoots + manual design-system PR policing)** with **Path C (`$290.00/mo`: `splat-walkthrough` + `VibeFilming 2.0` + `charpipe` + `systomic`)** saves **`$9,310.00/mo` (`-96.98%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: How does `bakboem/ai-3d-character-pipeline` (`charpipe`) solve the three hardest production blockers of AI-generated 3D characters (file bloat, T-to-A pose tearing, and motion glitches)?

- **The Production Gap in Raw 3D Generators**:
  - Exporting a mesh directly from a 3D generator into a web app yields 30–60MB files, severe shoulder deformation when applying Mixamo T-pose animations to A-pose meshes, and foot sliding.
- **How `charpipe` (`★ 122`, `MIT`) Automates the Fix**:
  - Orchestrates **4-View Concept Art -> `Tripo Studio MCP (Nexus v2)` -> `Blender` Rig/Weight Refine & `Meshopt` GLB -> `Mixamo` T-to-A Baking -> 19 Motion Repair Tools**, delivering a **`~1.1 MB` GLB** that runs at 60fps in WebGPU across any MCP host (`Codex CLI`, `Claude Code`, `Antigravity`, `Cursor`).

### Q2: How do `michaelrubloff/splat-walkthrough` and `chanlyccc/VibeFilming 2.0` bring deterministic director control to spatial and musical video?

- **Natural Handheld Camera Physics on 3DGS (`splat-walkthrough`, `★ 163`, `Apache-2.0`)**:
  - Hand-keyframing a virtual camera through a Gaussian Splat scan looks robotic and floaty. `splat-walkthrough` gives coding agents procedural camera paths that emulate someone walking through the real space holding a phone, rendered via `Remotion`, `HyperFrames`, or `PlayCanvas`.
- **Single-Frame Beat & Diegetic Lyric Precision (`VibeFilming 2.0`, `★ 123`, `MIT`)**:
  - Rather than forcing a single video diffusion model to render everything, `VibeFilming 2.0` routes shots across `Seedance`, `Blender`, `Three.js`, and `WebGL`—allowing directors to dim an in-scene station sign for exactly 2 frames (`frame 539` to `541` at 24fps) before punching the camera and 3D letters forward on the vocal downbeat.

### Q3: Why is `iduuck/systomic` (`Oxlint` JS plugin) the missing enforcement layer for AI-assisted frontend teams?

- **Prompts Suggest; Linters Enforce (`★ 140`, `MIT`)**:
  - Even with MCP design workbenches like `ScreenBench` (Night R19), coding agents occasionally hallucinate raw hex colors or off-scale margins. `systomic` compiles your design system into deterministic `Oxlint` rules so non-compliant agent edits fail in milliseconds and self-correct automatically.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise 3DGS Walkthroughs, Multi-Engine MV, 1.1MB 3D Characters & UI Linting"] --> Q1{"What is the primary engineering requirement?"}
    Q1 -->|"Turn a 3D Gaussian Splat scan into a handheld walkthrough video"| SplatNode["Adopt michaelrubloff/splat-walkthrough (Apache-2.0)<br/>Render controllable 3DGS paths via Remotion / HyperFrames / PlayCanvas"]
    Q1 -->|"Direct beat-synced music videos across Seedance, Blender & Three.js"| VibeNode["Adopt chanlyccc/VibeFilming 2.0 (MIT)<br/>24fps frame-exact timeline + diegetic lyrics + FFmpeg compose"]

    Q1 -->|"Generate ~1.1MB 60fps WebGPU rigged characters with motion repair"| CharNode["Adopt bakboem/ai-3d-character-pipeline (MIT)<br/>Tripo MCP + Blender weights + Mixamo T-to-A + 19 repair tools"]
    Q1 -->|"Enforce UI design system rules at Oxlint speed"| LintNode["Adopt iduuck/systomic (MIT)<br/>Oxlint JS plugin turning design tokens into fixed rules"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph CharPipeline["① 1.1MB Rigged Character Pipeline"]
        Prompt4V["4-View Art + Tripo MCP"] --> CharPipe["ai-3d-character-pipeline (MIT)<br/>Blender Weights + Mixamo T-to-A + 19 Repairs"]
        CharPipe --> GLB1M["~1.1 MB Meshopt GLB (60fps)"]
    end

    subgraph SplatPlane["② Controllable 3DGS Walkthrough"]
        SplatFile["3D Gaussian Splat Scan"] --> SplatWalk["splat-walkthrough (Apache-2.0)<br/>Remotion / HyperFrames / PlayCanvas"]
    end

    subgraph MVDirector["③ Multi-Engine 24fps MV Director"]
        Vibe2["chanlyccc/VibeFilming 2.0 (MIT)<br/>Seedance + Blender + Three.js + FFmpeg"]
    end

    subgraph LintGate["④ Oxlint Design-System Gate"]
        Systomic["iduuck/systomic (MIT)<br/>Millisecond Design-System Linter"]
    end

    CharPipeline --> MVDirector
    SplatPlane --> MVDirector
    MVDirector --> LintGate
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Arch as Solution Architect / Creative Technologist
    participant CP as ai-3d-character-pipeline
    participant SW as splat-walkthrough
    participant VF as VibeFilming 2.0 (24fps)
    participant SYS as iduuck/systomic (Oxlint)

    Arch->>CP: 1. Generate 4-view character -> Tripo MCP -> Blender T-to-A bake & 19 motion repairs -> 1.1MB GLB
    Arch->>SW: 2. Direct handheld camera walkthrough through venue 3DGS scan via Remotion/HyperFrames
    Arch->>VF: 3. Route shots across Seedance, Blender & Three.js in VibeFilming 2.0 with 24fps beat/lyric sync
    Arch->>SYS: 4. Embed 1.1MB WebGPU character & video into web app; verify 100% design-system compliance via systomic
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `splat-walkthrough` (★ 163) | `VibeFilming 2.0` (★ 123) | `ai-3d-character-pipeline` (★ 122) | `iduuck/systomic` (★ 140) | Peer OSS (Manual Splats / Single-Model MV / Raw GLB / ESLint) | Commercial SaaS (Luma Studio / 3D Outsourcing / Chromatic) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Agent skill turning 3DGS scans into handheld walkthrough videos | 24fps beat-synced MV director routing Seedance, Blender & Three.js | Text-to-`~1.1MB` 60fps rigged character pipeline with 19 motion repairs | `Oxlint` JS plugin turning design systems into fixed lint rules | Manual camera keyframes / diffusion-only clips / 50MB GLBs / slow AST lint | Cloud splat editors / manual rigging agencies / visual QA SaaS |
| **Best-Fit Scenario** | Real estate, museum & industrial 3DGS virtual tour videos | Brand music videos requiring exact beat cuts & diegetic 3D lyrics | WebGPU games & interactive avatars needing compact `~1.1MB` GLBs | Blocking coding-agent design-system drift in CI and pre-commit hooks | Hobby 3D previews / unrigged static meshes | High-budget studio productions |
| **Key Differentiator** | Built by Radiance Fields; renders via Remotion, HyperFrames & PlayCanvas | Hybrid routing (`Seedance` + `Blender` + `Three.js`) with single-frame waveform UI | Mixamo T-to-A baking + 19 motion repair tools + `Meshopt` `~1.1MB` compression | Runs on Rust-powered `Oxlint` to enforce design tokens deterministically | Lacks natural handheld gait, T-to-A repair, or millisecond lint speed | Turnkey cloud UI at high recurring cost |
| **Integration Effort** | Low (TypeScript skill for Claude Code & coding agents) | Low (interactive web timeline + local Python/FFmpeg composer) | Low (agent-agnostic `AGENTS.md` preset for Codex, Claude, Cursor) | Very Low (`npm i systomic` + `Oxlint` config) | Medium to High | Low (per-seat or per-asset agency billing) |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | `MIT` / `NOASSERTION` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `michaelrubloff/splat-walkthrough` (`★ 163`, `22 forks`, `16★/d`, `Apache-2.0`, `stars_today=not_measured`), `chanlyccc/VibeFilming` (`★ 123`, `0 forks`, `18★/d`, `MIT`, `stars_today=not_measured`), `bakboem/ai-3d-character-pipeline` (`★ 122`, `28 forks`, `9★/d`, `MIT`, `stars_today=not_measured`), and `iduuck/systomic` (`★ 140`, `5 forks`, `13★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **40-person spatial video, WebGPU character asset, and frontend design-system team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / CDN / Outsourcing Spend | Monthly Rigging, Keyframing & Review Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Outsourced Mixamo weight/clipping fixes + physical walkthrough reshoots + manual UI token PR reviews)** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | — (Baseline) |
| **Path B (Serving uncompressed 50MB GLBs over CDN + manual PlayCanvas/NLE beat keyframing)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | Saves `$7,200.00/mo` (`-75.00%`) |
| **Path C (100% `MIT`/`Apache-2.0` Stack: `splat-walkthrough` + `VibeFilming 2.0` + `charpipe` + `systomic`)** | `$58.00` | `2.32h` | `$232.00` | **`$290.00`** | `$3,480.00` | **Saves `$9,310.00/mo` (`-96.98%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Manual Rigging & Reshoots", "category": "CDN & Outsourcing", "cost": 5350 },
      { "path": "Path A: Manual Rigging & Reshoots", "category": "Engineering Labor", "cost": 4250 },
      { "path": "Path B: Uncompressed GLB & Manual Keyframes", "category": "CDN & Outsourcing", "cost": 1640 },
      { "path": "Path B: Uncompressed GLB & Manual Keyframes", "category": "Engineering Labor", "cost": 760 },
      { "path": "Path C: Open-Source Stack (R1157)", "category": "CDN & Outsourcing", "cost": 58 },
      { "path": "Path C: Open-Source Stack (R1157)", "category": "Engineering Labor", "cost": 232 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 40-engineer 3DGS video, character GLB & UI lint TCO by 96.98% ($9,600 to $290)",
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

- [ ] **Automated 3DGS Walkthrough Rendering (`splat-walkthrough`)**: Connect `michaelrubloff/splat-walkthrough` (`Apache-2.0`) to `Remotion` or `HyperFrames` to render repeatable handheld walkthrough videos from facility/product Gaussian Splat scans.
- [ ] **`1.5 MB` Meshopt GLB Budget & 19-Tool Motion QA (`charpipe`)**: Enforce `bakboem/ai-3d-character-pipeline` (`MIT`) in 3D asset CI so every character undergoes Mixamo T-to-A baking, 19 motion-repair passes, and `Meshopt` compression to `~1.1 MB`.
- [ ] **Hybrid Diffusion + 3D Beat Routing (`VibeFilming 2.0`)**: Use `chanlyccc/VibeFilming` (`MIT`) to route typography-heavy or beat-critical shots to `Three.js`/`Blender` while reserving `Seedance` for atmospheric B-roll.
- [ ] **Pre-Commit Oxlint Design-System Gate (`systomic`)**: Enable `iduuck/systomic` (`MIT`) in pre-commit and CI hooks so coding agents cannot merge hardcoded styles that violate your design system.
