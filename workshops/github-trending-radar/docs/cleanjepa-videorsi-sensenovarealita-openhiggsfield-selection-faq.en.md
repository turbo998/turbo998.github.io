# Minimal PyTorch JEPA & Latent World Models (`HappyFox001/CleanJepa`), Verifiable Self-Improvement for Code-to-Video (`Steller-Chen/VideoRSI-code`), Real-Time Streaming Digital Humans (`OpenSenseNova/SenseNova-Realita`) & 240+ Model Self-Hosted Multimodal Studio (`synvia-corp/Open-Higgsfield`) Selection & Architecture FAQ (2026-12-13 Night Round 21 · R1146)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Multimodal Content Studio Leads, Digital Human Architects, and Embodied AI Researchers, this guide evaluates four high-velocity open-source repositories (all `MIT` or `Apache-2.0`) from the 2026-12-13 GitHub radar spanning **non-generative latent world models, verifiable recursive self-improvement for programmatic video, real-time streaming digital humans, and 240+ model BYOK production studios**:
> 1. **`HappyFox001/CleanJepa`** (`★ 484`, `55 forks`, `37★/day`, `MIT`, `Python`): Clean, minimal, pure-PyTorch Joint-Embedding Predictive Architecture (`JEPA`) and latent world models (`LeWM`, `LpWM`, `I-JEPA`, `V-JEPA`, `DINO-WM`) with zero framework bloat;
> 2. **`Steller-Chen/VideoRSI-code`** (`★ 344`, `6 forks`, `26★/day`, `Apache-2.0`, `Python`): Official implementation of *VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation* (`arXiv:2611.38151`), closing the verification loop for programmatic video synthesis;
> 3. **`OpenSenseNova/SenseNova-Realita`** (`★ 306`, `21 forks`, `28★/day`, `Apache-2.0`, `Python`): SenseNova's open-source **Real-Time Streaming Audio-Video Generation for Interactive Digital Humans** (`SenseNova-Realita-V1.0` weights on Hugging Face, integrated with `ModelTC/LightX2V`);
> 4. **`synvia-corp/Open-Higgsfield`** (`★ 291`, `69 forks`, `32★/day`, `MIT`, `JavaScript`): A free, open-source self-hosted alternative to Higgsfield featuring 4 production studios (including Ads and Shorts studios), CLI, and MCP server orchestrating **240+ image, video, and audio models** (`Seedance`, `Kling`, `Veo`, `FLUX`, `Wan`, `MiniMax`) via BYOK or local GPUs.

![2026-12-13 Night Round 21 R1146 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r21-r1146-cleanjepa-videorsi-sensenovarealita-openhiggsfield.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Latent World Models (`JEPA`) vs. Pixel-Level Video Diffusion for Planning**:
   - **Choose `HappyFox001/CleanJepa` (`MIT`)** when building embodied robotics, physical dynamics predictors, or self-supervised vision encoders. Rather than burning 90% of GPU compute predicting irrelevant pixel textures in diffusion models, `CleanJepa` provides readable, zero-bloat PyTorch implementations of `I-JEPA`, `V-JEPA`, `DINO-WM`, `LeWM`, and `LpWM` that predict future states in compact latent space.
2. **Verifiable Self-Improving Code-to-Video vs. One-Shot Blind Scripting**:
   - **Choose `Steller-Chen/VideoRSI-code` (`Apache-2.0`)** to eliminate text overlap, off-screen clipping, and timing drift in programmatic video pipelines (`Manim`, `Three.js`, `Canvas`). It automatically renders keyframes, evaluates verifiable visual/temporal assertions, and recursively refines the animation code.
3. **On-Premise Photorealistic Streaming Digital Humans vs. 2D WebGPU Avatars or Cloud SaaS**:
   - **Choose `OpenSenseNova/SenseNova-Realita` (`Apache-2.0`)** when enterprise banking, healthcare, or public-sector kiosks require photorealistic, real-time streaming audio-video digital humans running on private GPUs (accelerated by `LightX2V`). Use `pengx17/live2d-forge` (Night R18) when a lightweight 1.2MB 2D anime browser avatar suffices.
4. **Self-Hosted 240+ Model BYOK Studio (`CLI + MCP`) vs. Per-Seat Creative SaaS**:
   - **Choose `synvia-corp/Open-Higgsfield` (`MIT`)** to give creative and growth teams a unified 4-studio workspace (`Image`, `Video`, `Ads`, `Shorts`) plus CLI and MCP automation across 240+ models (`Seedance`, `Kling`, `Veo`, `FLUX`, `Wan`, `MiniMax`) paying only raw provider API token costs.
5. **FinOps 40-Person Team Quantitative ROI (`R1146`)**:
   - Replacing **Path A (`$9,600.00/mo`: stacked per-seat commercial creative SaaS subscriptions + metered cloud digital-human minutes + manual code-video layout debugging)** with **Path C (`$290.00/mo`: `CleanJepa` + `VideoRSI` + self-hosted `SenseNova-Realita` + `Open-Higgsfield` BYOK)** saves **`$9,310.00/mo` (`-96.98%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: Why is `HappyFox001/CleanJepa` a game-changer for teams exploring Joint-Embedding Predictive Architectures (`JEPA`) and latent world models?

- **The Pain of Official Research Repos**:
  - Official implementations of `I-JEPA`, `V-JEPA`, and `DINO-WM` live in separate repositories with heavy configuration frameworks, custom distributed launchers, and rigid data loaders that are difficult to adapt to custom enterprise sensors or robotics tasks.
- **How `CleanJepa` (`★ 484`, `MIT`) Solves It**:
  - Inspired by CleanRL's single-file/minimalist philosophy, `CleanJepa` unifies **`LeWM`, `LpWM`, `I-JEPA`, `V-JEPA`, and `DINO-WM`** in clean, modular pure PyTorch with zero framework bloat—making it effortless to pair with real-time robot post-training frameworks like `roboterax/Fast-RUA` (Night R14).

### Q2: How does `Steller-Chen/VideoRSI-code` (`arXiv:2611.38151`) fix the layout and timing bugs that plague LLM-generated animation code?

- **The Blind Authoring Bottleneck**:
  - When coding agents generate `Manim`, `Three.js`, or `HTML5 Canvas` animations in a single pass, they cannot "see" that two text labels overlap at `t = 3.2s` or that a diagram overflows the viewport.
- **Verifiable Recursive Self-Improvement (`VideoRSI`, `★ 344`, `Apache-2.0`)**:
  - `VideoRSI` executes the generated video code, inspects rendered frames against verifiable spatial and temporal criteria, feeds structured diagnostics back to the model, and drives recursive self-improvement loops—acting as an automated QA harness for skills like `kaomei/explainer-video` (Night R18).

### Q3: How should enterprise architects govern `OpenSenseNova/SenseNova-Realita` and `synvia-corp/Open-Higgsfield` in production?

- **Private Streaming Avatar Serving (`SenseNova-Realita`, `★ 306`, `Apache-2.0`)**:
  - Combines the open-weights `SenseNova-Realita-V1.0` checkpoint with `ModelTC/LightX2V` for low-latency joint audio-video streaming on internal GPU clusters, keeping sensitive customer video/voice interactions strictly on-premise.
- **Mandatory Content Safety Gate for `Open-Higgsfield` (`★ 291`, `MIT`)**:
  - `Open-Higgsfield` provides 4 production studios, CLI, and MCP access to 240+ models with BYOK pricing. Because the open-source studio intentionally ships with "no content filters of its own," enterprise deployments **must place an API gateway policy (`Azure AI Content Safety` + C2PA provenance watermarking) in front of the provider router** to enforce corporate brand safety and audit logging.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Multimodal Studio, Digital Humans, Code-Video QA & World Models"] --> Q1{"What is the primary architectural requirement?"}
    Q1 -->|"Embodied planning & visual representation learning"| WorldNode["Need latent state prediction or pixel rendering?"]
    WorldNode -->|"Fast latent representation prediction (I-JEPA/V-JEPA/DINO-WM)"| PickJEPA["✅ HappyFox001/CleanJepa (MIT)<br/>Zero-bloat pure-PyTorch JEPA & world models"]
    WorldNode -->|"Multi-model image/video/ads generation studio"| PickHiggs["✅ synvia-corp/Open-Higgsfield (MIT)<br/>240+ models (Seedance/Kling/Veo/Wan) + CLI + MCP"]

    Q1 -->|"Automated layout/timing self-correction for code video"| RSINode["Adopt Steller-Chen/VideoRSI-code (Apache-2.0)<br/>arXiv:2611.38151 verifiable recursive self-improvement"]

    Q1 -->|"Real-time interactive digital human avatar"| AvatarNode["Photorealistic streaming or lightweight 2D WebGPU?"]
    AvatarNode -->|"Photorealistic real-time audio-video streaming (on-prem GPU)"| PickRealita["✅ OpenSenseNova/SenseNova-Realita (Apache-2.0)<br/>Realita-V1.0 weights + LightX2V acceleration"]
    AvatarNode -->|"1.2MB 2D anime portrait in browser WebGPU"| PickLive2D["🔧 pengx17/live2d-forge (Night R18)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph StudioLayer["① Self-Hosted 240+ Model Studio & MCP"]
        Higgs["Open-Higgsfield (MIT)<br/>4 Studios (Ads/Shorts) + CLI + MCP"]
        Safety["Enterprise Safety & C2PA Gate<br/>Azure AI Content Safety"]
        Higgs --> Safety
    end

    subgraph CodeVideoLayer["② Verifiable Code-to-Video Self-Improvement"]
        VideoRSI["VideoRSI-code (Apache-2.0)<br/>Render Frames ➔ Verify Layout/Timing ➔ Recursive Fix"]
    end

    subgraph AvatarWorldLayer["③ Streaming Digital Human & Latent World Layer"]
        Realita["SenseNova-Realita (Apache-2.0)<br/>Realita-V1.0 + LightX2V Streaming Audio-Video"]
        JEPA["CleanJepa (MIT)<br/>I-JEPA / V-JEPA / DINO-WM Latent Predictor"]
    end

    StudioLayer --> CodeVideoLayer
    StudioLayer --> AvatarWorldLayer
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Team as Solution Architect / Creative & Robotics Lead
    participant OH as Open-Higgsfield (MCP/Studio)
    participant VRSI as VideoRSI-code (Verifiable RSI)
    participant SR as SenseNova-Realita (LightX2V)
    participant CJ as CleanJepa (Latent World Model)

    Team->>OH: 1. Invoke Kling/Veo/FLUX via BYOK MCP in Ads/Shorts studio (screened by Content Safety gate)
    Team->>VRSI: 2. Run VideoRSI loop on programmatic animation scripts to auto-fix overlap & timing bugs
    Team->>SR: 3. Stream interactive photorealistic digital-human audio-video via SenseNova-Realita + LightX2V
    Team->>CJ: 4. Predict next-step physical latent states in milliseconds using CleanJepa (V-JEPA/DINO-WM)
    SR-->>Team: 5. Deliver verified multimodal campaigns & low-latency interactive avatar sessions
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `HappyFox001/CleanJepa` (★ 484) | `VideoRSI-code` (★ 344) | `SenseNova-Realita` (★ 306) | `Open-Higgsfield` (★ 291) | Peer OSS (Siloed JEPA Repos / One-Shot `Manim` / `SadTalker`) | Managed Cloud (Higgsfield SaaS / HeyGen / Runway) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Zero-bloat pure-PyTorch framework for JEPA & latent world models | Verifiable recursive self-improvement (`RSI`) for code-to-video generation | Open-weights real-time streaming audio-video digital human engine | Self-hosted multimodal studio (4 studios + CLI + MCP) for 240+ models | Fragmented research code / blind single-pass scripts / offline lip-sync | Proprietary subscription studios & per-minute cloud avatar SaaS |
| **Best-Fit Scenario** | Embodied AI dynamics prediction, self-supervised vision & world modeling | Eliminating overlap/clipping in programmatic `Manim`/`Three.js`/`Canvas` videos | On-premise photorealistic VTM bank tellers, concierge avatars & live commerce | Agency & enterprise creative hub using BYOK across 240+ models | Single-paper reproduction / manual coordinate tweaking / pre-rendered clips | Individual creators / fully managed cloud talking heads |
| **Key Differentiator** | Unifies `LeWM`, `LpWM`, `I-JEPA`, `V-JEPA`, and `DINO-WM` in clean PyTorch | Closed-loop visual verification & recursive code refinement (`arXiv:2611.38151`) | Open `Realita-V1.0` weights + `LightX2V` real-time streaming acceleration | 240+ models (`Seedance`, `Kling`, `Veo`, `FLUX`, `Wan`) + Ads/Shorts studios + MCP | High citation count but heavy boilerplate or non-streaming | Zero local GPU management |
| **Integration Effort** | Low (standard modular PyTorch, zero custom C++ bloat) | Low (Python verification loop wrapping code-video generators) | Medium (requires enterprise GPU VRAM with `LightX2V` runtime) | Low (JavaScript web studio + BYOK provider keys) | Medium to High | Very Low (expensive per-seat and per-minute billing) |
| **License** | `MIT` | `Apache-2.0` | `Apache-2.0` | `MIT` | `MIT` / `Apache-2.0` / `Non-Commercial` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `HappyFox001/CleanJepa` (`★ 484`, `55 forks`, `37★/d`, `MIT`, `stars_today=not_measured`), `Steller-Chen/VideoRSI-code` (`★ 344`, `6 forks`, `26★/d`, `Apache-2.0`, `stars_today=not_measured`), `OpenSenseNova/SenseNova-Realita` (`★ 306`, `21 forks`, `28★/d`, `Apache-2.0`, `stars_today=not_measured`), and `synvia-corp/Open-Higgsfield` (`★ 291`, `69 forks`, `32★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **40-person multimodal studio, digital-human, and embodied AI team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / Seat / SaaS Spend | Monthly Rework & Ops Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Stacked commercial creative SaaS seats + metered cloud avatar minutes + manual code-video QA)** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | — (Baseline) |
| **Path B (Single commercial video API + unverified one-shot code animation pipeline)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | Saves `$7,200.00/mo` (`-75.00%`) |
| **Path C (Permissive OSS Stack: `CleanJepa` + `VideoRSI` + `SenseNova-Realita` + `Open-Higgsfield` BYOK)** | `$58.00` | `2.32h` | `$232.00` | **`$290.00`** | `$3,480.00` | **Saves `$9,310.00/mo` (`-96.98%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Multi-SaaS Seats & Manual QA", "category": "SaaS & Cloud Spend", "cost": 5350 },
      { "path": "Path A: Multi-SaaS Seats & Manual QA", "category": "Engineering Labor", "cost": 4250 },
      { "path": "Path B: Single Cloud Video Pipeline", "category": "SaaS & Cloud Spend", "cost": 1640 },
      { "path": "Path B: Single Cloud Video Pipeline", "category": "Engineering Labor", "cost": 760 },
      { "path": "Path C: Open-Source Stack (R1146)", "category": "SaaS & Cloud Spend", "cost": 58 },
      { "path": "Path C: Open-Source Stack (R1146)", "category": "Engineering Labor", "cost": 232 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 40-engineer multimodal studio & avatar TCO by 96.98% ($9,600 to $290)",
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

- [ ] **Latent World Modeling for Embodied Control (`CleanJepa`)**: Benchmark `V-JEPA` and `DINO-WM` in `HappyFox001/CleanJepa` (`MIT`) for robotics trajectory planning before committing GPU budgets to heavy pixel-diffusion world models.
- [ ] **Automated Verifiable Loop for Programmatic Video (`VideoRSI-code`)**: Wrap `Manim`, `Three.js`, and `explainer-video` generators with `Steller-Chen/VideoRSI-code` (`Apache-2.0`) so layout collisions and timing mismatches are caught and repaired automatically before human review.
- [ ] **Private GPU Streaming & Disclosure for Digital Humans (`SenseNova-Realita`)**: Deploy `OpenSenseNova/SenseNova-Realita` (`Apache-2.0`) with `ModelTC/LightX2V` inside private GPU clusters for low-latency interactive avatars, and embed visible synthetic-media disclosure badges.
- [ ] **Enterprise Content Safety Proxy for `Open-Higgsfield`**: When self-hosting `synvia-corp/Open-Higgsfield` (`MIT`) across 240+ BYOK models, enforce an upstream `Azure AI Content Safety` moderation proxy and C2PA metadata signing to compensate for the studio's unmoderated default configuration.
