# Chinese LLaMA-3 Training & Alignment Guide (`l0K1ngg/how-to-train-your-gpt-zh`), Weight-Space Foundation Model (`weightspacelabs/theta`), Claude Code 10-Step AI Film Workflow (`zahT3/china`) & 26-Module Runnable System Design Sandbox (`mannietech15/system-design-mastery`) Selection & Architecture FAQ (2026-12-13 Night Round 15 · R1140 Milestone!)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), LLM Enablement Leads, and AIGC Media Engineering Teams, this milestone guide evaluates four breakout repositories from the 2026-12-13 GitHub velocity leaderboard spanning **white-box LLM training, neural weight-space foundation models, industrialized AI film production, and executable distributed systems design**:
> 1. **`l0K1ngg/how-to-train-your-gpt-zh`** (`★ 720`, `58 forks`, `60★/day`, `MIT`, `Jupyter Notebook`): A 12-chapter, 28-topic Chinese LLaMA-3 style GPT training and alignment curriculum built from scratch with line-by-line Chinese comments—covering BPE tokenization, RoPE/GQA attention, pretraining, KV-Cache inference, LoRA/QLoRA, and DPO alignment, plus a dedicated Chinese corpus training track;
> 2. **`weightspacelabs/theta`** (`★ 734`, `80 forks`, `147★/day`, `MIT`, `Python`): WeightSpace Labs' foundation model of neural networks (`pip install wsl-theta`), encoding neural network weights into a compact, differentiable latent space and decoding them back into functional networks;
> 3. **`zahT3/china`** (`★ 491`, `67 forks`, `55★/day`, `MIT`, `Python`): The complete open-source code, prompts, work logs, and 10-step general workflow behind *China*—a viral 24-second, 36-shot AI film with 977k+ views built with Claude Code, featuring strict geometric match-cuts where every shot's visual arc apex aligns at `50.5%` frame height;
> 4. **`mannietech15/system-design-mastery`** (`★ 483`, `132 forks`, `37★/day`, `MIT`, `Python`): 26 core distributed system design concepts (idempotency keys, consistent hashing, token-bucket rate limiters, Raft consensus, capacity estimation) implemented in ~150 lines of tested, zero-dependency Python each, plus 4 end-to-end designs and 208 Anki flashcards.

![2026-12-13 Night Round 15 R1140 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r15-r1140-traingptzh-theta-chinafilm-sysdesign.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **White-Box LLaMA-3 & Alignment Enablement vs. Production Distributed Fine-Tuning**:
   - **Choose `l0K1ngg/how-to-train-your-gpt-zh` (`MIT`)** as your internal engineering bootcamp to master LLaMA-3 internals (`RoPE`, `GQA`, `KV-Cache`), `LoRA`/`QLoRA`, and `DPO` from first principles with 12 progressive chapters and 28 deep-dive notes.
   - **Choose `LLaMA-Factory` / `Axolotl` or `Azure AI Foundry Fine-Tuning`** for production multi-node 7B–70B fine-tuning jobs.
2. **Weight-Space Latent Representation vs. Explicit Checkpoint Merging**:
   - **Choose `weightspacelabs/theta` (`MIT`)** when researching differentiable neural weight representations—encoding model checkpoints into a latent space for similarity retrieval, weight-space interpolation, and decoding back into functional networks (`wsl-theta`).
   - **Choose `MergeKit`** for deterministic linear/SLERP/TIES merging of large LLMs, or **`vLLM` Multi-LoRA** for dynamic online adapter serving.
3. **Industrialized Multi-Shot AI Filmmaking with Coding Agents**:
   - **Adopt `zahT3/china` (`MIT`)** to replace ad-hoc prompt gambling with a disciplined 10-step Claude Code workflow: enforce geometric visual anchors across cuts (e.g., locking all 36 arc apexes at `50.5%` frame height), inspect all shots simultaneously via automated mid-frame `contact-sheet.jpg` generation, and codify non-negotiable constraints in `AGENTS.md`.
4. **Executable Distributed Systems Verification vs. Static Diagrams**:
   - **Adopt `mannietech15/system-design-mastery` (`MIT`)** for architecture design reviews and team onboarding. Run ~150-line zero-dependency Python simulations to observe `hash % N` key-movement avalanches (80% key churn on node addition), idempotency key double-charge prevention, and Raft quorum commit guarantees live.
5. **FinOps 45-Person Team Milestone TCO (`R1140 Milestone!`)**:
   - Transitioning from **Path A (`$9,800.00/mo`: external training bootcamps + black-box fine-tuning retries + manual multi-shot video rework + unverified architecture rework)** to **Path C (`$300.00/mo`: `how-to-train-your-gpt-zh` + `Theta` + `zahT3/china` 10-step workflow + `system-design-mastery` executable sandbox)** saves **`$9,500.00/mo` (`-96.94%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: How do `how-to-train-your-gpt-zh`, `weightspacelabs/theta`, and `system-design-mastery` complement each other across an enterprise AI engineering organization?

- **Layer 1 — White-Box LLM & Alignment Enablement (`l0K1ngg/how-to-train-your-gpt-zh`, `★ 720`, `MIT`)**:
  - **Pain Point**: Application engineers running black-box fine-tuning scripts often struggle to diagnose loss spikes, OOM errors, or reward hacking because they have never implemented Grouped-Query Attention (`GQA`), Rotary Position Embeddings (`RoPE`), `QLoRA` quantization scales, or `DPO` log-ratio objectives by hand.
  - **Solution**: Provides 12 hands-on chapters and 28 deep-dive explanations in Chinese, walking through an end-to-end LLaMA-3 style model from BPE tokenizer construction to `LoRA`/`QLoRA` and `DPO` with line-by-line commentary.
- **Layer 2 — Neural Weight-Space Foundation Modeling (`weightspacelabs/theta`, `★ 734`, `MIT`)**:
  - **Pain Point**: Organizations accumulating dozens or hundreds of fine-tuned checkpoints lack a unified latent representation to compare, cluster, or interpolate across model weights without running full evaluation suites on every checkpoint.
  - **Solution**: `Theta` (`pip install wsl-theta`) encodes neural network weights directly into a compact, differentiable latent space and decodes latent vectors back into functional networks—unlocking weight-space retrieval and latent task interpolation.
- **Layer 3 — Executable Distributed Systems Design (`mannietech15/system-design-mastery`, `★ 483`, `MIT`)**:
  - **Pain Point**: Production AI services frequently fail not at the model layer, but due to missing idempotency keys on tool retries, naive modulo sharding, or misconfigured rate limiters.
  - **Solution**: Delivers 26 runnable, ~150-line zero-dependency Python implementations with unit tests and capacity estimators so architects can validate system behavior before writing production microservices.

### Q2: How did `zahT3/china` produce a 977k-view, 36-shot AI film in 6 days using Claude Code, and what are the architectural takeaways for enterprise media teams?

- **The Problem with Naive AIGC Video**: Generating 36 separate clips and stitching them manually produces jarring visual jumps, inconsistent pacing, and agent drift across revisions.
- **Three Engineering Pillars of `zahT3/china` (`★ 491`, `MIT`)**:
  1. **Mathematical Graphic Match-Cuts (`50.5%` Arc Apex Alignment)**: Across all 36 hard-cut shots in the 24-second film, every shot features a visual arc whose apex is strictly aligned along the horizontal line at **`50.5%` of frame height**. This geometric invariant keeps the viewer's eye anchored across rapid cuts.
  2. **Automated Mid-Frame Contact-Sheet QA (`docs/contact-sheet.jpg`)**: Instead of reviewing 36 MP4 files one by one, a Python script extracts the middle frame of every shot into a single contact sheet grid, exposing composition drift or color mismatches immediately.
  3. **Codified Agent Guardrails (`general-workflow.md` & `AGENTS.md`)**: Distills the iteration history (`V5` through `V9.15`) into a reusable 10-step coding-agent filmmaking workflow and copy-pasteable `AGENTS.md` rules that prevent Claude Code from regressing locked shots.

### Q3: What are the licensing and governance guardrails for these four repositories?

- **100% Permissive `MIT` Licensing**: All four repositories—`l0K1ngg/how-to-train-your-gpt-zh`, `weightspacelabs/theta`, `zahT3/china`, and `mannietech15/system-design-mastery`—are released under the **`MIT` License**, allowing unrestricted internal customization and commercial integration.
- **Production Guardrails**:
  - Treat `how-to-train-your-gpt-zh` and `system-design-mastery` as white-box training and simulation sandboxes; run production inference on `vLLM` / `Azure AI Foundry` and production consensus/caching on battle-tested infrastructure (`etcd`, `Redis`).
  - Gate any network decoded by `weightspacelabs/theta` behind automated Golden Eval Benchmarks before routing live traffic.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise LLM Training, Weight Space, AI Film & System Design Needs"] --> Q1{"What is the primary architectural goal?"}
    Q1 -->|"White-box LLaMA-3 & LoRA/QLoRA/DPO enablement"| TrainNode["What scale of training is required?"]
    TrainNode -->|"From-scratch LLaMA-3 + LoRA/QLoRA/DPO curriculum"| PickTrain["✅ l0K1ngg/how-to-train-your-gpt-zh (MIT)<br/>12 chapters + 28 topics + Chinese corpus track"]
    TrainNode -->|"Production multi-node 7B-70B fine-tuning"| PickCloudFT["☁️ LLaMA-Factory / Azure AI Foundry Fine-Tuning"]

    Q1 -->|"Neural checkpoint representation & interpolation"| WeightNode["Deterministic merge or learned weight-space latent?"]
    WeightNode -->|"Differentiable weight-space encode/decode"| PickTheta["✅ weightspacelabs/theta (MIT)<br/>pip install wsl-theta · Weight-space foundation model"]
    WeightNode -->|"Explicit SLERP/TIES LLM merging"| PickMerge["🔧 MergeKit / vLLM Multi-LoRA"]

    Q1 -->|"Multi-shot viral AI film production"| FilmNode["Adopt zahT3/china (MIT) 10-Step Workflow<br/>36 shots · 50.5% arc apex alignment + Contact-Sheet QA"]
    Q1 -->|"Executable distributed systems simulation"| SysNode["Adopt mannietech15/system-design-mastery (MIT)<br/>26 concepts in ~150 lines of zero-dep Python each"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph Layer1["① Executable Architecture Sandbox"]
        SDM["system-design-mastery (MIT)<br/>Idempotency / Consistent Hash / Raft"]
        CapEst["Capacity Estimators & Unit Tests<br/>QPS / Sharding / Failover Baselines"]
        SDM --> CapEst
    end

    subgraph Layer2["② LLM Enablement & Weight-Space Layer"]
        GPTZH["how-to-train-your-gpt-zh (MIT)<br/>LLaMA-3 · LoRA/QLoRA · DPO"]
        Theta["weightspacelabs/theta (MIT)<br/>Weight Encode ➔ Latent Space ➔ Decode"]
        GPTZH --> Theta
    end

    subgraph Layer3["③ Geometric AI Film Pipeline"]
        ChinaWF["zahT3/china 10-Step Workflow (MIT)<br/>AGENTS.md + Claude Code Automation"]
        Contact["Mid-Frame Contact-Sheet QA<br/>50.5% Frame-Height Arc Alignment"]
        ChinaWF --> Contact
    end

    subgraph Layer4["④ Enterprise Production Runtime"]
        APIM["Azure API Management<br/>Production Rate-Limiting & Idempotency"]
        Foundry["Azure AI Foundry / vLLM<br/>High-Concurrency Serving & Media Gen"]
    end

    Layer1 --> Layer4
    Layer2 --> Layer4
    Layer3 --> Layer4
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor SA as Solution Architect / Creative Lead
    participant SDM as system-design-mastery
    participant Train as how-to-train-your-gpt-zh & Theta
    participant Film as zahT3/china (Claude Code Pipeline)
    participant Prod as Enterprise Gateway & Eval Harness

    SA->>SDM: 1. Run ~150-line zero-dep Python simulations for idempotency, sharding & capacity
    SDM-->>SA: Return verified key-churn metrics & QPS capacity baselines
    SA->>Train: 2. Prototype LLaMA-3 LoRA/DPO adapters & encode checkpoints into Theta latent space
    Train->>Prod: 3. Decode/select optimal checkpoint weights & verify on Golden Eval Harness
    SA->>Film: 4. Execute zahT3/china 10-step workflow with AGENTS.md rules for 36-shot storyboard
    Film->>Film: 5. Render mid-frame contact-sheet.jpg & verify 50.5% frame-height arc alignment
    Film-->>Prod: 6. Export 1080p match-cut master video with versioned prompt/script provenance
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `how-to-train-your-gpt-zh` (★ 720) | `weightspacelabs/theta` (★ 734) | `zahT3/china` (★ 491) | `system-design-mastery` (★ 483) | Peer OSS (`karpathy/nanoGPT` / `MergeKit` / `system-design-primer`) | Managed Cloud (Azure AI Foundry / Commercial Video SaaS) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | 12-chapter Chinese LLaMA-3 from-scratch training & LoRA/QLoRA/DPO guide | Foundation model encoding/decoding neural network weights in latent space | 10-step Claude Code viral AI film workflow (36 shots, `50.5%` arc match-cut) | 26 runnable ~150-line zero-dep Python system design implementations | Minimal GPT2 script / static LLM weight merger / static architecture notes | Managed cloud fine-tuning & commercial video generation SaaS |
| **Best-Fit Scenario** | Engineering bootcamp for modern LLaMA-3 internals & alignment | Checkpoint zoo clustering, latent interpolation & weight-space research | High-tempo brand films, geometric match-cut shorts, reproducible agent video | Pre-review architecture simulation, distributed systems training & capacity math | Basic English GPT intro / 7B+ static merges / static reading | Multi-node 70B fine-tuning & single-shot commercial video clips |
| **Key Differentiator** | 28 Chinese deep-dive topics + LLaMA-3 GQA/RoPE + QLoRA/DPO | Differentiable weight-space encoder-decoder (`pip install wsl-theta`) | `50.5%` arc alignment + mid-frame contact-sheet QA + `AGENTS.md` | Runnable zero-dependency code proving idempotency, consistent hash & Raft | Large community star count | Turnkey SLA, elastic GPU clusters & enterprise RBAC |
| **Integration Effort** | Very Low (Python basics, runs on single GPU or Colab) | Low (`Python 3.10+`, `wsl-theta` PyPI package & notebooks) | Low (reusable `general-workflow.md`, scripts & `AGENTS.md`) | Very Low (zero third-party dependencies, built-in unit tests) | Low to Medium | Low (pay-per-token / GPU-hour / seat) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `LGPL-3.0` / `CC-BY-4.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary (Milestone R1140)

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `l0K1ngg/how-to-train-your-gpt-zh` (`★ 720`, `58 forks`, `60★/d`, `MIT`, `stars_today=not_measured`), `weightspacelabs/theta` (`★ 734`, `80 forks`, `147★/d`, `MIT`, `stars_today=not_measured`), `zahT3/china` (`★ 491`, `67 forks`, `55★/d`, `MIT`, `stars_today=not_measured`), and `mannietech15/system-design-mastery` (`★ 483`, `132 forks`, `37★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **45-person AI & media engineering team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / SaaS / Training Spend | Monthly Ops & Rework Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: External bootcamps + black-box FT retries + manual multi-shot video rework + static design rework)** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | — (Baseline) |
| **Path B (Managed cloud training + commercial video SaaS manual stitching)** | `$1,720.00` | `7.8h` | `$780.00` | **`$2,500.00`** | `$30,000.00` | Saves `$7,300.00/mo` (`-74.49%`) |
| **Path C (Hybrid OSS: `how-to-train-your-gpt-zh` + `Theta` + `zahT3/china` 10-step workflow + `system-design-mastery`)** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **Saves `$9,500.00/mo` (`-96.94%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: SaaS & Manual Rework", "category": "SaaS & Training", "cost": 5500 },
      { "path": "Path A: SaaS & Manual Rework", "category": "Engineering Labor", "cost": 4300 },
      { "path": "Path B: Managed Cloud Pipeline", "category": "SaaS & Training", "cost": 1720 },
      { "path": "Path B: Managed Cloud Pipeline", "category": "Engineering Labor", "cost": 780 },
      { "path": "Path C: Open-Source Stack (R1140)", "category": "SaaS & Training", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1140)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer training, video & design TCO by 96.94% ($9,800 to $300)",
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

- [ ] **Two-Tier LLM Training Strategy**: Standardize `l0K1ngg/how-to-train-your-gpt-zh` (`MIT`) for internal white-box engineering onboarding (BPE, RoPE/GQA, LoRA/QLoRA, DPO), while routing production multi-GPU fine-tuning workloads to `LLaMA-Factory` or `Azure AI Foundry`.
- [ ] **Weight-Space Evaluation Gate**: When experimenting with `weightspacelabs/theta` (`MIT`) to encode, interpolate, or decode neural network weights, enforce an automated Golden Evaluation Harness gate before promoting any synthesized checkpoint to staging.
- [ ] **Geometric Anchor & Contact-Sheet QA for AI Video**: Adopt the `zahT3/china` (`MIT`) 10-step workflow for multi-shot video production—define explicit frame-coordinate invariants (such as the `50.5%` arc apex line) in `AGENTS.md` and generate mid-frame `contact-sheet.jpg` grids on every iteration.
- [ ] **Runnable Architecture Pre-Review Simulation**: Require architects proposing rate-limiting, consistent hashing, idempotency, or consensus components to execute the corresponding ~150-line zero-dependency simulation in `mannietech15/system-design-mastery` (`MIT`) and attach capacity estimation outputs to design docs.
