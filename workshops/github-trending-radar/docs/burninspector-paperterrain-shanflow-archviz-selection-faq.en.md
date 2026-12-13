# AI Image/Video Generation Burn Cleanser (`yzrkbys/burn-inspector`), 3D Historical Map Explorer Skill (`alexanderchen/paper-terrain`), Multi-Agent Calm Desktop Workspace (`thebigseadev/shanflow`) & AI Architectural Visualization Directory (`QuantGeekDev/awesome-ai-archviz`) Selection & Architecture FAQ (2026-12-13 Night Round 34 · R1159)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), AIGC Video Post-Production Leads, Architectural Visualization (`ArchViz`) Directors, and Multi-Agent Engineering Managers, this guide evaluates four breakout repositories from the 2026-12-13 GitHub radar spanning **local WebGPU generation-burn/banding cleansing, 3D historical terrain storytelling, calm multi-engine desktop workspaces, and license-audited AI ArchViz toolchains**:
> 1. **`yzrkbys/burn-inspector`** (`★ 141`, `11 forks`, `14★/day`, `MIT`, `JavaScript`): A 100% local-first (`WebGPU` + `Electron`) inspector and cleanser for **subtle horizontal chromatic stripes (chroma banding) and generation burn in AI images and videos (`.mp4`/`.webm`/`.mov`)**—removing banding while preserving line art, typography, and facial details, and exporting H.264 MP4s via `WebCodecs`;
> 2. **`alexanderchen/paper-terrain`** (`★ 137`, `17 forks`, `12★/day`, `MIT`, `JavaScript`): An open-source 3D historical map explorer, browser MP4 video renderer, and reusable Agent Skill (`skills/paper-terrain/`) built from public elevation and historical map data;
> 3. **`thebigseadev/shanflow`** (`★ 136`, `28 forks`, `12★/day`, `NOASSERTION`, `TypeScript`): `ShanFlow`—a calm desktop workspace for macOS, Windows, and Linux that runs **Claude Code, Codex, and Google Antigravity side-by-side in one sidebar** using your own sign-in;
> 4. **`QuantGeekDev/awesome-ai-archviz`** (`★ 142`, `4 forks`, `12★/day`, `CC0-1.0`, `Markdown`): A curated directory of open-source and source-available AI tools for architectural visualization structured along the real project lifecycle (**`photo -> plan -> 3D -> furnish -> site -> render -> walkthrough`**) with explicit repository-audited license tags.

![2026-12-13 Night Round 34 R1159 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r34-r1159-burninspector-paperterrain-shanflow-archviz.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Pre-I2V Generation Burn & Chroma Banding Cleansing (`Burn Inspector`)**:
   - **Choose `yzrkbys/burn-inspector` (`MIT`)** as a mandatory pre-flight and post-production step for AI image and video pipelines. Subtle horizontal chromatic stripes in reference images get severely amplified by Image-to-Video (`I2V`) models; `Burn Inspector` visualizes and cleanses them locally on WebGPU across both static images and full `.mp4`/`.mov` timelines without blurring edges or text.
2. **License-Audited AI Architectural Visualization (`awesome-ai-archviz`)**:
   - **Use `QuantGeekDev/awesome-ai-archviz` (`CC0-1.0`)** to select models and MCP servers across the `photo -> plan -> 3D -> render -> walkthrough` lifecycle while filtering out `non-commercial` and `no license` traps before commercial deployment.
3. **3D Historical Map Relief Videos (`paper-terrain`) & Calm Multi-Engine Desktop (`ShanFlow`)**:
   - **Choose `alexanderchen/paper-terrain` (`MIT`)** (`skills/paper-terrain/`) to turn public elevation data and historical map editions into 3D paper-relief flythrough MP4 videos directly in the browser.
   - **Evaluate `thebigseadev/shanflow`** when developers want a calm, low-noise desktop sidebar running Claude Code, Codex, and Antigravity side-by-side with their existing subscriptions.
4. **FinOps 40-Person Team Quantitative ROI (`R1159`)**:
   - Replacing **Path A (`$9,500.00/mo`: wasted I2V video generations ruined by amplified reference-image banding + outsourced 3D GIS historical map animations + commercial ArchViz SaaS seats)** with **Path C (`$290.00/mo`: `burn-inspector` + `paper-terrain` + `ShanFlow` + `awesome-ai-archviz`)** saves **`$9,210.00/mo` (`-96.95%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: Why do barely visible horizontal stripes in AI reference images ruin downstream Image-to-Video (`I2V`) renders, and how does `yzrkbys/burn-inspector` remove them without blurring details?

- **The Cascading I2V Banding Problem**:
  - Image generators frequently leave faint horizontal chroma banding ("generation burn") from VAE tiling or high-CFG sampling. When fed into an I2V model (`Kling`, `Veo`, `Wan`, `Seedance`), temporal attention locks onto those faint horizontal bands and amplifies them into distracting venetian-blind artifacts across the entire video.
- **How `Burn Inspector` (`★ 141`, `MIT`) Fixes Both Images and Videos Locally**:
  1. **Frame-Accurate Diagnostic Visualization**: Exposes hidden horizontal chroma bleeding on static images (`PNG`/`WebP`/`JPEG`) or any video frame (`-10f`/`-1f`/`+1f`/`+10f` stepping) and exports side-by-side evidence panels.
  2. **Structure-Preserving WebGPU Cleansing**: Separates Chroma and Luma smoothing radii ($\sigma$) across iterative WebGPU passes to strip horizontal banding while keeping line art, typography, and facial features razor-sharp—exporting cleaned H.264 `.mp4` videos via `WebCodecs` with lossless audio passthrough.

### Q2: How do `QuantGeekDev/awesome-ai-archviz` and `alexanderchen/paper-terrain` accelerate architectural and spatial storytelling?

- **Lifecycle-Indexed & License-Verified ArchViz (`awesome-ai-archviz`, `★ 142`, `CC0-1.0`)**:
  - Maps AI models, CAD/Blender MCP servers, and skills directly to the architectural workflow (**capture space -> draw plan -> model & furnish -> add site -> render -> walk through**), explicitly flagging `non-commercial`, `custom license`, and `no license` repositories so enterprise studios stay compliant.
- **Zero-GIS 3D Historical Terrain Flythroughs (`paper-terrain`, `★ 137`, `MIT`)**:
  - Combines public elevation datasets with centuries of historic maps into interactive 3D paper-relief scenes, complete with guided camera flights, generative sound, browser MP4 export, and a reusable coding-agent skill (`skills/paper-terrain/`).

### Q3: When should developers choose `thebigseadev/shanflow` over terminal multiplexers like `freemux` (Night R30)?

- **Calm Native GUI vs. Terminal TUI**:
  - Choose `adam0307a/freemux` (`R30`, `MIT`) when you want a `~12 MB` Rust CLI/TUI and MCP bus across 10 terminal agents.
  - Choose `thebigseadev/shanflow` (`★ 136`) when you prefer a calm, distraction-free desktop GUI (`ink` and `paper` themes on macOS/Windows/Linux) that places **Claude Code, Codex, and Google Antigravity** side-by-side in one sidebar using your own native logins. *(Verify license before redistributing modified binaries due to `NOASSERTION`).*

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise AIGC De-Banding, 3D Historical Maps, ArchViz & Calm Agent UI"] --> Q1{"What is the primary workflow requirement?"}
    Q1 -->|"Detect & remove horizontal chroma banding / burn in AI images & MP4s"| BurnNode["Adopt yzrkbys/burn-inspector (MIT)<br/>Local WebGPU frame cleanser + WebCodecs H.264 export"]
    Q1 -->|"Render 3D historical map flythroughs & MP4s from public data"| MapNode["Adopt alexanderchen/paper-terrain (MIT)<br/>3D paper relief viewer + browser MP4 export + Agent Skill"]

    Q1 -->|"Run Claude Code, Codex & Antigravity side-by-side in a calm desktop app"| ShanNode["Evaluate thebigseadev/shanflow<br/>Calm ink/paper desktop workspace (verify license)"]
    Q1 -->|"Select commercial-safe AI tools across the ArchViz lifecycle"| ArchNode["Adopt QuantGeekDev/awesome-ai-archviz (CC0-1.0)<br/>Photo➔Plan➔3D➔Render➔Walkthrough with license audit tags"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph Workspace["① Multi-Engine Calm Workspace"]
        Shan["thebigseadev/shanflow<br/>Claude Code + Codex + Antigravity Sidebar"]
    end

    subgraph SpatialArch["② ArchViz & 3D Terrain Synthesis"]
        ArchViz["awesome-ai-archviz (CC0-1.0)<br/>License-Verified Photo➔Plan➔3D➔Render Stack"]
        PaperMap["paper-terrain (MIT)<br/>3D Historical Map Relief & Guided Flights"]
    end

    subgraph BurnQC["③ Local WebGPU De-Banding Gate"]
        BurnInsp["yzrkbys/burn-inspector (MIT)<br/>Pre-I2V Reference Cleanse & Video Frame Export"]
    end

    Workspace --> SpatialArch
    SpatialArch --> BurnQC
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Arch as Solution Architect / ArchViz Director
    participant SF as thebigseadev/shanflow
    participant AV as awesome-ai-archviz (CC0)
    participant PT as paper-terrain (MIT Skill)
    participant BI as yzrkbys/burn-inspector (WebGPU)

    Arch->>SF: 1. Coordinate parallel Claude Code, Codex & Antigravity sessions in ShanFlow
    Arch->>AV: 2. Select permissive MIT/Apache-2.0 floorplan-to-3D & rendering MCP tools from awesome-ai-archviz
    Arch->>PT: 3. Invoke paper-terrain skill to generate 3D historical site relief & guided flight MP4
    Arch->>BI: 4. Pass AI concept renders & video clips through Burn Inspector local WebGPU pipeline
    BI-->>Arch: 5. Strip horizontal chroma banding while preserving sharp architectural lines & export H.264 MP4
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `yzrkbys/burn-inspector` (★ 141) | `paper-terrain` (★ 137) | `thebigseadev/shanflow` (★ 136) | `awesome-ai-archviz` (★ 142) | Peer OSS (FFmpeg `hqdn3d` / Manual QGIS / Raw Terminals) | Commercial SaaS (Topaz Video AI / ArcGIS Pro / Commercial ArchViz SaaS) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Local WebGPU inspector & cleanser for AI generation burn / chroma stripes | 3D historical map explorer, MP4 exporter & coding-agent skill | Calm desktop workspace running Claude Code, Codex & Antigravity | Lifecycle-ordered, license-audited AI ArchViz tool & MCP directory | Generic spatial blur / heavy desktop GIS / scattered terminal tabs | Commercial video restoration / enterprise GIS / cloud ArchViz SaaS |
| **Best-Fit Scenario** | Pre-cleansing I2V reference images & de-banding generated MP4s locally | Documentary map flythroughs, urban history exhibits & site context | Focused parallel supervision of 3 coding agents in one desktop window | Architecting commercial-safe `photo -> plan -> 3D -> render` pipelines | Basic webcam denoising / surveyor GIS workflows | High-budget post-production houses |
| **Key Differentiator** | Targets horizontal AI chroma banding without blurring text, eyes, or line art | Browser-native 3D paper relief + guided flight audio + agent skill | Low-noise ink/paper UI using your own direct agent sign-ins | Explicit `non-commercial` / `no license` warnings verified per repo (`CC0-1.0`) | Blurs fine edges or lacks license-compliance curation | Turnkey support at steep per-seat licensing |
| **Integration Effort** | Very Low (local browser WebGPU or Electron app) | Very Low (web export UI + drop-in `skills/paper-terrain/`) | Very Low (native macOS/Windows installer or Linux build) | Very Low (`CC0-1.0` structured Markdown reference) | Medium to High | Low (high recurring seat cost) |
| **License** | `MIT` | `MIT` | `NOASSERTION` (verify before redistribution) | `CC0-1.0` (Public Domain) | `MIT` / `GPL-3.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `yzrkbys/burn-inspector` (`★ 141`, `11 forks`, `14★/d`, `MIT`, `stars_today=not_measured`), `alexanderchen/paper-terrain` (`★ 137`, `17 forks`, `12★/d`, `MIT`, `stars_today=not_measured`), `thebigseadev/shanflow` (`★ 136`, `28 forks`, `12★/d`, `NOASSERTION`, `stars_today=not_measured`), and `QuantGeekDev/awesome-ai-archviz` (`★ 142`, `4 forks`, `12★/d`, `CC0-1.0`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **40-person Architectural Visualization (`ArchViz`), digital heritage, and AIGC video post-production team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / I2V Re-Gen / SaaS Spend | Monthly De-Banding & 3D Map Authoring Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Wasted I2V video credits from banded reference images + outsourced 3D historical maps + commercial ArchViz SaaS)** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | — (Baseline) |
| **Path B (Manual DaVinci/AE frequency-band masking + manual QGIS/Blender historical map alignment)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | Saves `$7,120.00/mo` (`-74.95%`) |
| **Path C (Hybrid OSS: `burn-inspector` + `paper-terrain` + `ShanFlow` + `awesome-ai-archviz`)** | `$58.00` | `2.32h` | `$232.00` | **`$290.00`** | `$3,480.00` | **Saves `$9,210.00/mo` (`-96.95%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: I2V Reshoots & GIS Outsourcing", "category": "Compute & SaaS Spend", "cost": 5300 },
      { "path": "Path A: I2V Reshoots & GIS Outsourcing", "category": "Engineering Labor", "cost": 4200 },
      { "path": "Path B: Manual DaVinci De-Banding & QGIS", "category": "Compute & SaaS Spend", "cost": 1620 },
      { "path": "Path B: Manual DaVinci De-Banding & QGIS", "category": "Engineering Labor", "cost": 760 },
      { "path": "Path C: Open-Source Stack (R1159)", "category": "Compute & SaaS Spend", "cost": 58 },
      { "path": "Path C: Open-Source Stack (R1159)", "category": "Engineering Labor", "cost": 232 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 40-engineer AIGC de-banding, 3D maps & ArchViz TCO by 96.95% ($9,500 to $290)",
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

- [ ] **Mandatory Pre-I2V Reference Cleansing (`burn-inspector`)**: Run `yzrkbys/burn-inspector` (`MIT`) locally on every AI-generated keyframe before submitting it to commercial Image-to-Video APIs so hidden horizontal chroma banding is removed before temporal amplification.
- [ ] **ArchViz License Gate (`awesome-ai-archviz`)**: Cross-check candidate 3D reconstruction and rendering models against `QuantGeekDev/awesome-ai-archviz` (`CC0-1.0`) license tags, blocking `non-commercial` weights from client-billable pipelines.
- [ ] **Public-Domain Map Verification (`paper-terrain`)**: Use `alexanderchen/paper-terrain` (`MIT`) to generate 3D terrain flythroughs and verify public-domain attribution for historical map overlays.
- [ ] **Desktop Client License Check (`shanflow`)**: Confirm repository licensing terms (`NOASSERTION`) before redistributing custom enterprise builds of `thebigseadev/shanflow`.
