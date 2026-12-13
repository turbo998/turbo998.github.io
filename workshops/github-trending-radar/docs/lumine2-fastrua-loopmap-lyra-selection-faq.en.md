# Long-Horizon 3D World Agent (`LumineResearch/Lumine2`), Real-Time Robot-Use Agent Post-Training (`roboterax/Fast-RUA`), Meta FAIR Looped Transformer SfM (`facebookresearch/loopmap`) & Single-8GB-GPU End-to-End SLM Pipeline (`luka0x12/Lyra`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Decision Guide (GitHub Trending AI Radar `2026-12-13` Night Round 14 / Cumulative Round `R1139`)
> **Covered Projects**: [`LumineResearch/Lumine2`](https://github.com/LumineResearch/Lumine2) (Track B Breakout **`163 ★/d`**, **`★ 2,123`**, `265 forks`, `Apache-2.0`, `stars_today: not_measured`, Python: the first generalist agent that completes full-length 3D AAA interactive environments, releasing open model weights `LumineResearch/Lumine2` and dataset `Lumine2-data` on Hugging Face under `Apache-2.0` for autonomous 3D game QA and digital-twin exploration) · [`roboterax/Fast-RUA`](https://github.com/roboterax/Fast-RUA) (Track B Breakout **`63 ★/d`**, **`★ 633`**, `31 forks`, `Apache-2.0`, `stars_today: not_measured`, Python: official repository for *"Fast-RUA: Post-Training a Real-Time Robot-Use Agent"* `arXiv:2612.06021` with open Hugging Face checkpoints for low-latency embodied control) · [`facebookresearch/loopmap`](https://github.com/facebookresearch/loopmap) (Track B Breakout **`71 ★/d`**, **`★ 642`**, `29 forks`, `stars_today: not_measured`, Python: Meta FAIR's *"LoopMap: Structure-from-Motion by Looping a Feedforward Transformer"* `arXiv:2612.10865`, reconstructing 3D camera poses and scene geometry by looping a feedforward Transformer instead of slow iterative bundle adjustment) · [`luka0x12/Lyra`](https://github.com/luka0x12/Lyra) (Track B Breakout **`179 ★/d`**, **`★ 1,974`**, `248 forks`, `Apache-2.0`, `stars_today: not_measured`, Python: `326M`-parameter decoder-only Transformer trained from scratch on `6.4B` tokens (`195,312` steps) using a **single 8 GB VRAM RTX 3060 Ti**, including data streaming, pretraining, SFT, and inference)
> **Core Enterprise Scenarios**: Enterprise spatial-computing, automated game/twin QA, robotics, and edge-AI teams face four major bottlenecks: **(1) testing multi-hour 3D games and industrial digital twins requires armies of manual QA testers whenever geometry changes; (2) reconstructing 3D facility maps from photos via classical COLMAP bundle adjustment takes hours; (3) off-the-shelf Vision-Language-Action (VLA) models suffer multi-second inference stalls that break real-time robot control loops; and (4) engineering teams over-spend on multi-node cloud GPU clusters to train small domain-specific edge models that easily fit on a single 8 GB GPU**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-layer integration architecture, peer comparison matrix, and closed-form FinOps TCO evaluation for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdicts)

1. **Need an open-weights (`Apache-2.0`) generalist 3D agent capable of multi-hour spatial navigation and task completion for automated 3D game and digital-twin QA** ➔ Choose **[`LumineResearch/Lumine2`](https://github.com/LumineResearch/Lumine2) (`163 ★/d`, `★ 2,123`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Short-horizon RL bots get stuck on complex multi-stage 3D objectives. `Lumine 2` provides open weights and training trajectories (`Lumine2-data`) that sustain multi-hour goal progression inside full 3D worlds—automating overnight regression testing for 3D games and virtual facilities.
2. **Need a post-training framework (`arXiv:2612.06021`) to turn high-latency VLMs into real-time, closed-loop Robot-Use Agents** ➔ Choose **[`roboterax/Fast-RUA`](https://github.com/roboterax/Fast-RUA) (`63 ★/d`, `★ 633`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `Fast-RUA` post-trains embodied foundation models specifically for real-time robot action loops, eliminating "stop-and-think" stalls on physical manipulators and inspection robots.
3. **Need to reconstruct 3D camera poses and Structure-from-Motion (SfM) geometry via a looped feedforward Transformer instead of slow iterative COLMAP optimization** ➔ Choose **[`facebookresearch/loopmap`](https://github.com/facebookresearch/loopmap) (`71 ★/d`, `★ 642`, Meta FAIR `arXiv:2612.10865`)**.
   - **Plain-English Mechanism**: `LoopMap` replaces classical iterative bundle adjustment with a looped feedforward Transformer that refines camera poses and 3D structure directly in latent space, accelerating 3DGS and digital-twin ingestion.
4. **Need a clean, reproducible `Apache-2.0` pipeline to pretrain and SFT-tune a `326M`-parameter small language model on `6.4B` tokens using a single 8 GB VRAM GPU** ➔ Choose **[`luka0x12/Lyra`](https://github.com/luka0x12/Lyra) (`179 ★/d`, `★ 1,974`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Demonstrates end-to-end data streaming, `195,312`-step pretraining (`FineWeb-Edu`), supervised fine-tuning (`Lyra-326M-Instruct`), and terminal inference on one consumer `8 GB` GPU—giving enterprises a zero-bloat blueprint for custom edge SLMs.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How should an enterprise choose between this 4-repo open-source stack (Path C), Cloud Managed PaaS (Cloud Spatial Twin PaaS + Managed Cloud GPU Fine-Tuning Clusters, Path B), and Manual 3D QA Outsourcing + Slow COLMAP + Multi-Node GPU Waste (Path A)?

- **4-Layer Fast Feedforward SfM, Long-Horizon 3D World QA, Real-Time Robot Post-Training & Single-GPU Edge SLM Reference Architecture (Path C)**:
  1. **Looped Feedforward 3D SfM Layer ➔ `facebookresearch/loopmap`**: Reconstructs 3D camera poses and scene geometry from inspection imagery to seed virtual 3D environments.
  2. **Long-Horizon 3D Simulation & Game QA Layer ➔ `LumineResearch/Lumine2`**: Runs autonomous multi-hour traversal and task-completion tests across 3D builds to catch collision bugs and progression deadlocks.
  3. **Real-Time Embodied Action Post-Training Layer ➔ `roboterax/Fast-RUA`**: Post-trains robot control policies for low-latency real-time physical execution.
  4. **Single-GPU Domain SLM Training Layer ➔ `luka0x12/Lyra`**: Trains and fine-tunes compact `326M`-class domain models on a single 8 GB GPU for edge telemetry and command parsing.
- **When to prefer Cloud Managed PaaS (Path B)?**
  - When training 70B+ frontier models or operating managed cloud IoT twin dashboards (such as Azure Digital Twins), choose **Cloud Spatial Twin + Managed GPU Cluster PaaS** (`$2,450.00/mo` for a 45-person team).
- **When to choose this open-source 4-repo stack (Path C)?**
  - When the engineering team needs **automated overnight 3D world QA, feedforward Transformer SfM, real-time robot post-training, and single-GPU edge SLM pipelines**, Path C cuts monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (saving **`$9,400.00/mo`** or **`96.91%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Reconstruct 3D inspection environments with `loopmap` and run overnight QA with `Lumine2`**:
   - Convert multi-view site photos into 3D scenes using `loopmap`, then schedule `Lumine2` agents on nightly 3D builds to verify end-to-end navigation and interaction reachability.
2. **Step 2: Post-train real-time robot policies with `Fast-RUA` and edge command SLMs with `Lyra`**:
   - Apply `Fast-RUA` (`arXiv:2612.06021`) to compress action latency on physical robots while training specialized `326M` edge command parsers on a single 8 GB workstation GPU using `Lyra`.

### Q3: What are the key licensing and safety guardrails?

- **Architect Guardrails**:
  1. **Verify `facebookresearch/loopmap` license terms before commercial SaaS redistribution**: While `Lumine2`, `Fast-RUA`, and `Lyra` are all **`Apache-2.0`**, `facebookresearch/loopmap` reports `NOASSERTION` in GitHub metadata—verify Meta FAIR's specific license file before embedding it in commercial photogrammetry products.
  2. **Enforce hardware safety interlocks beneath `roboterax/Fast-RUA`**: Always pair real-time neural robot controllers with deterministic hardware torque limits and physical emergency-stop circuits.

---

## 3. 🧭 Visual Architecture & Selection Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 14 (R1139) Lumine2 + Fast-RUA + loopmap + Lyra Architecture](../../../assets/github-ai-radar-2026-12-13-r14-r1139-lumine2-fastrua-loopmap-lyra.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 3D World QA Agent, Real-Time Robot Post-Training, Feedforward SfM & 8GB GPU SLM"] --> B{"What is your primary spatial AI, robotics & edge SLM bottleneck?"}
    B -- "70B+ frontier LLM training and managed cloud IoT twin dashboards" --> C["Choose Cloud Managed PaaS<br/>(Azure Digital Twins + Managed GPU Clusters)"]
    B -- "Manual 3D game/simulation QA takes days; need an open-weights long-horizon 3D world agent" --> D["Choose LumineResearch/Lumine2<br/>(Apache-2.0 · 163★/d · ★2,123 · Generalist Full-Length 3D World Agent)"]
    B -- "VLM robot controllers stall between actions; need real-time Robot-Use post-training" --> E["Choose roboterax/Fast-RUA<br/>(Apache-2.0 · 63★/d · ★633 · Real-Time Robot-Use Agent Post-Training)"]
    B -- "Classical COLMAP bundle adjustment is too slow; need looped feedforward Transformer SfM" --> F["Choose facebookresearch/loopmap<br/>(71★/d · ★642 · Meta FAIR Looped Feedforward Transformer SfM)"]
    B -- "Want a complete pretraining + SFT pipeline for a 326M edge SLM on a single 8GB GPU" --> G["Choose luka0x12/Lyra<br/>(Apache-2.0 · 179★/d · ★1,974 · Single-8GB-GPU 6.4B-Token SLM Stack)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph SfM["1. Feedforward Transformer SfM Layer"]
        LMAP["facebookresearch/loopmap (★642 · arXiv:2612.10865)<br/>Meta FAIR Looped Transformer · Fast 3D Camera Pose & Point Cloud"]
    end

    subgraph WorldQA["2. Long-Horizon 3D World QA Layer"]
        LMAP --> LUM2["LumineResearch/Lumine2 (Apache-2.0 · ★2.1k)<br/>Multi-Hour Spatial Memory · Automated 3D Game & Twin QA"]
    end

    subgraph RobotRT["3. Real-Time Robot Post-Training Layer"]
        LUM2 --> FRUA["roboterax/Fast-RUA (Apache-2.0 · ★633)<br/>arXiv:2612.06021 · Low-Latency Real-Time Embodied Action"]
    end

    subgraph EdgeSLM["4. Single-8GB-GPU Edge SLM Layer"]
        FRUA --> LYRA["luka0x12/Lyra (Apache-2.0 · ★1.9k)<br/>326M Params on 6.4B Tokens · Streaming Pretrain + SFT on 8GB VRAM"]
    end
```

### 3.3 End-to-End Feedforward 3D SfM, Long-Horizon Virtual QA, Real-Time Robot Post-Training & Edge SLM Sequence

```mermaid
sequenceDiagram
    participant Eng as Spatial AI / QA Architect
    participant Loop as facebookresearch/loopmap (Meta FAIR SfM)
    participant Lum as LumineResearch/Lumine2 (3D World Agent)
    participant Rua as roboterax/Fast-RUA (Real-Time Robot Agent)
    participant Lyra as luka0x12/Lyra (8GB Single-GPU SLM)

    Eng->>Loop: 1. Feed multi-view facility images into LoopMap feedforward Transformer for fast 3D SfM
    Loop-->>Lum: 2. Load 3D scene and run Lumine 2 for multi-hour autonomous navigation & collision QA
    Lum-->>Rua: 3. Post-train physical robot policies via Fast-RUA for low-latency real-time execution
    Eng->>Lyra: 4. Train and SFT-tune a 326M domain command SLM on a single 8GB GPU using Lyra
```

---

## 4. 📊 Peer Open-Source vs. Commercial Cloud Service Selection Matrix

| Dimension | `LumineResearch/Lumine2` (`★ 2,123`) | `roboterax/Fast-RUA` (`★ 633`) | `facebookresearch/loopmap` (`★ 642`) | `luka0x12/Lyra` (`★ 1,974`) | Cloud Managed PaaS (`Cloud Spatial Twin + GPU Clusters`) | Manual 3D QA + Slow COLMAP + Multi-Node Waste (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Architectural Role** | Generalist long-horizon 3D world agent (open weights & dataset) | Post-training pipeline for real-time Robot-Use Agents (`arXiv:2612.06021`) | Meta FAIR looped feedforward Transformer Structure-from-Motion | End-to-end `326M` SLM pretraining & SFT stack on one `8 GB` GPU | Managed cloud IoT twins & multi-node GPU training clusters | Outsourced manual game/twin testers, slow COLMAP BA & oversized GPU bills |
| **Key Quantitative Metric** | **`163 ★/d`; `Apache-2.0` weights completing full-length 3D worlds** | **`63 ★/d`; `Apache-2.0` real-time embodied post-training** | **`71 ★/d`; `arXiv:2612.10865` looped feedforward SfM** | **`179 ★/d`; `326M` params / `6.4B` tokens (`195,312` steps) on 8GB VRAM** | 99.9% SLA, managed RDMA clusters, cloud telemetry | Multi-day manual QA cycles, hours of CPU bundle adjustment & wasted VRAM |
| **Best-Fit Scenario** | Automated 3D game regression testing & virtual facility traversal | Low-latency warehouse, lab & inspection robot control loops | Rapid 3D camera pose estimation for 3DGS and site reconstruction | Training compact domain-specific edge SLMs on commodity workstations | 70B+ foundation model training & cloud IoT dashboards | Legacy studios relying on manual human playthroughs and slow photogrammetry |
| **License** | `Apache-2.0` | `Apache-2.0` | Research Source (`NOASSERTION`) | `Apache-2.0` | Commercial Cloud PaaS (per GPU-hour / twin node) | Outsourced QA Contracts & Cloud Compute |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` single-GPU/edge + `2.40h` ops) | Same (`Apache-2.0` post-training stack cutting robot latency) | Same (feedforward SfM replacing multi-hour iterative BA) | Same (`Apache-2.0` single-8GB-GPU training pipeline) | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,400.00` QA/GPU spend + `43.0h` manual rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Evidence (`measured`)**: All four primary repositories in this round are verified in today's sealed GitHub Search API snapshot [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json) (LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`), with `stars_today` strictly recorded as **`not_measured`**: `LumineResearch/Lumine2` (`★ 2,123`, `265 forks`, `163 ★/d`, `Apache-2.0`), `roboterax/Fast-RUA` (`★ 633`, `31 forks`, `63 ★/d`, `Apache-2.0`), `facebookresearch/loopmap` (`★ 642`, `29 forks`, `71 ★/d`), and `luka0x12/Lyra` (`★ 1,974`, `248 forks`, `179 ★/d`, `Apache-2.0`).
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `luka0x12/Lyra`'s `326M` parameter / `6.4B` token / `195,312`-step training on a single 8 GB RTX 3060 Ti, as well as `Fast-RUA` (`arXiv:2612.06021`) and `loopmap` (`arXiv:2612.10865`), are cited from their official READMEs.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: The closed-form monthly TCO comparison below models a **45-person spatial AI, simulation QA, and edge SLM engineering team** (`$100.00/h` loaded engineering rate) and is deterministically verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Outsourced 3D QA & Oversized Cloud GPU Training Spend | Monthly Manual 3D Playthrough QA, Slow SfM & Robot Latency Tuning Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Manual 3D QA Outsourcing + Slow COLMAP + Multi-Node GPU Waste** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Spatial Twin + GPU Clusters`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`Lumine2` + `Fast-RUA` + `loopmap` + `Lyra`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Automated 3D World Regression QA]**: Have you integrated `LumineResearch/Lumine2` (`Apache-2.0`) into nightly 3D game or simulation builds to detect navigation deadlocks and broken triggers automatically?
- [ ] **[Hardware Interlocks for Real-Time Robots]**: Are physical robots running `roboterax/Fast-RUA` (`Apache-2.0`) protected by independent hardware torque limiters and emergency-stop circuits?
- [ ] **[`loopmap` License Verification]**: Have you reviewed the specific repository license terms of `facebookresearch/loopmap` before deploying it in commercial 3D reconstruction services?
- [ ] **[Single-GPU Edge SLM Sizing]**: Before renting multi-node GPU clusters for narrow domain parsers, have you evaluated training a `300M`-class SLM on a single 8 GB GPU using `luka0x12/Lyra` (`Apache-2.0`)?
