# Group-Chat Multi-Agent Workspace (`rowboatlabs/rowboat`), `Motion.md` Agentic Video Studio (`nexu-io/openmotion`), 3D Previs Storyboard Studio (`HBAI-Ltd/Toonflow-app`) & Antigravity Local Model Harness (`Fanch-hui/agy-lab`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 7 / Cumulative Round `R1115` Milestone)
> **Covered Repositories**: [`rowboatlabs/rowboat`](https://github.com/rowboatlabs/rowboat) (**`★ 18,361`**, `1,846 forks`, `Apache-2.0`, TypeScript: open-source multiplayer workspace that puts "your agent team, in one group chat"; launches Hermes or OpenClaw in one click or connects running Claude Code sessions so agents `@mention` each other, hand off work on shared whiteboards/docs/task lists, and autonomously spin up specialist sub-agents [e.g., QA or support agents] alongside human teammates) · [`nexu-io/openmotion`](https://github.com/nexu-io/openmotion) (**`★ 19,356`**, `1,924 forks`, `Apache-2.0`, TypeScript: full-stack agentic video studio and open-source alternative to Claude Motion and CapCut; introduces **`Motion.md`** [a Markdown specification for shot order, timing, and transitions], breaks down reference videos to rebuild shots in HTML code via BYOA [Bring Your Own Agent] and BYOK [Bring Your Own Keys], and ships signed/notarized macOS & Windows `OpenDesign` desktop installers) · [`HBAI-Ltd/Toonflow-app`](https://github.com/HBAI-Ltd/Toonflow-app) (**`★ 24,077`**, `4,421 forks`, `MIT`, TypeScript: 22-language open-source AI short-drama, comic, and narrative video creation platform combining an **infinite canvas storyboard editor, 3D white-box previsualization [`3D Previs`] for camera staging, character/scene asset consistency management, and per-shot video generation** via ComfyUI or OpenAI-compatible APIs) · [`Fanch-hui/agy-lab`](https://github.com/Fanch-hui/agy-lab) (Track B Breakout, **`56 ★/d`**, **`★ 782`**, `57 forks`, `MIT`, JavaScript, `created=2026-11-26`: isolated local experiment harness for Google Antigravity desktop and `agy` CLI across macOS [Apple Silicon/Intel], Windows x64, and Linux x64, enabling third-party models and custom GPT subscriptions inside the native model selector and Orchestrator, including a `~5MB` local-only Lite bundle)
> **Core Enterprise Scenarios**: Enterprise engineering and digital content teams face four recurring bottlenecks: **① Engineers run isolated single-player CLI agents in separate terminals with no shared group-chat surface for agents to `@mention` peers, hand off tasks, or spawn QA sub-agents; ② Recreating polished product motion videos requires manual timeline keyframing, while raw video diffusion lacks editable HTML typography and version-controlled shot timing; ③ Multi-shot narrative training and marketing videos suffer from severe character drift and inconsistent camera perspectives without 3D previsualization; ④ Teams testing Google Antigravity locally want to route native Orchestrator tasks to internal or third-party model endpoints**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When bringing humans, Claude Code, Hermes, and OpenClaw into one transparent group chat where agents `@mention` each other, share whiteboards, and spin up QA sub-agents autonomously** ➔ Choose **[`rowboatlabs/rowboat`](https://github.com/rowboatlabs/rowboat) (`★ 18,361`, `1,846 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Instead of copy-pasting outputs between isolated terminal sessions, `Rowboats` onboards your existing local Claude Code and hosted Hermes/OpenClaw agents into shared group-chat spaces where they collaborate on whiteboards, docs, and task lists in full view of human teammates.
2. **When breaking down reference brand videos into version-controlled `Motion.md` shot specs and rebuilding them as editable HTML code with your own agent and keys (BYOA/BYOK)** ➔ Choose **[`nexu-io/openmotion`](https://github.com/nexu-io/openmotion) (`★ 19,356`, `1,924 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `OpenMotion` treats video as HTML code governed by **`Motion.md`** (shot order, timing, transitions), letting your local coding agent reconstruct reference motion graphics and orchestrate image/video/audio models without proprietary SaaS lock-in.
3. **When producing multi-shot narrative training or marketing videos that require an infinite storyboard canvas, 3D white-box camera previsualization (`3D Previs`), and strict character/scene asset consistency** ➔ Choose **[`HBAI-Ltd/Toonflow-app`](https://github.com/HBAI-Ltd/Toonflow-app) (`★ 24,077`, `4,421 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `Toonflow` eliminates shot-to-shot character and perspective drift by letting creators stage 3D white-box scenes and camera angles before generating shots through local ComfyUI or OpenAI-compatible video backends.
4. **When routing local Google Antigravity desktop and `agy` CLI Orchestrator sessions to internal enterprise LLMs or existing third-party subscriptions** ➔ Choose **[`Fanch-hui/agy-lab`](https://github.com/Fanch-hui/agy-lab) (`56 ★/d`, `★ 782`, `MIT`)**.
   - **Plain-English Mechanism**: `agy-lab` creates an isolated local `Antigravity Lab` copy (`~5MB` Lite edition or standard build) that unlocks custom third-party model endpoints directly inside the native selector and Orchestrator.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this open-source 4-pillar stack (Path C), Cloud Managed PaaS (Azure AI Foundry + Managed Video APIs + Cloud IDE Workspaces, Path B), and commercial multi-agent/video SaaS suites (Path A)?

- **4-Tier Enterprise Group-Chat Agent Collaboration, Local Model Routing, 3D Previs & Code-Driven Video Reference Architecture (Path C)**:
  1. **Local IDE Multi-Model Routing Layer ➔ `Fanch-hui/agy-lab`**: Connects local Antigravity Orchestrator instances to internal enterprise model gateways.
  2. **Group-Chat Human-Agent Collaboration Layer ➔ `rowboatlabs/rowboat`**: Unifies Claude Code, Hermes, OpenClaw, and human engineers in shared spaces with autonomous sub-agent spawning.
  3. **3D White-Box Previs & Consistent Storyboard Layer ➔ `HBAI-Ltd/Toonflow-app`**: Stages multi-shot narratives on an infinite canvas with 3D camera previsualization and locked character cards.
  4. **`Motion.md` & HTML Code Video Synthesis Layer ➔ `nexu-io/openmotion`**: Compiles reference-guided motion graphics and product demos via `Motion.md` and HTML code.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry + Managed Cloud Workspaces** when zero local workstation software installation and 100% cloud-hosted rendering SLAs are required (`$2,480.00/mo` for a 45-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you want **Apache-2.0/MIT group-chat multi-agent coordination, `Motion.md` programmable HTML video, 3D white-box storyboard previsualization, and flexible local IDE model routing**, cutting 45-person monthly TCO from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (net savings **`-$9,500.00/mo`**, **`-96.94%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Connect local coding harnesses into `rowboatlabs/rowboat` group spaces**:
   - Onboard local Claude Code and `agy-lab` sessions alongside Hermes/OpenClaw inside `Rowboats` so engineering and creative agents coordinate on shared task lists.
2. **Step 2: Stage narrative shots in `Toonflow-app` and assemble programmable motion in `openmotion`**:
   - Use `Toonflow`'s 3D Previs and ComfyUI integration for consistent character shots, then sequence and overlay HTML motion graphics using `OpenMotion`'s `Motion.md` spec.

### Q3: What are the critical operational and compliance guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Keep `Fanch-hui/agy-lab` scoped strictly to local workspaces**: As documented in the `agy-lab` README, cloud Remote Agents run on Google servers and cannot reach local third-party model connections. Use the `5MB` Lite local build against internal enterprise gateways and verify compliance with upstream client terms.
  2. **Enforce recursion and concurrency caps on `rowboatlabs/rowboat`'s autonomous agent spawning**: When enabling agents to spin up their own QA or support sub-agents, configure workspace-level limits on active sub-agents and token budgets.
  3. **Verify `SHA256SUMS.txt` on `nexu-io/openmotion` (`OpenDesign`) desktop installers**: Always validate the published `SHA256SUMS.txt` checksums and OS code signatures when deploying `desktop-v*` releases.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 7 (R1115 Milestone) rowboat + openmotion + Toonflow + agy-lab Architecture](../../../assets/github-ai-radar-2026-12-09-r7-r1115-rowboat-openmotion-toonflow-agylab.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Group-Chat Agent Team, Motion.md Video, 3D Previs Storyboard & IDE Model Lab Selection"] --> B{"What is your primary multi-agent collaboration or video production bottleneck?"}
    B -- "Zero local client footprint & fully managed cloud SLA" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + Managed Video APIs + Cloud IDEs)"]
    B -- "Agents work in isolated terminals; need one group chat for Hermes/OpenClaw/Claude + shared whiteboards" --> D["Select rowboatlabs/rowboat<br/>(Apache-2.0 · ★18,361 · Group-Chat Agent Team + Autonomous Sub-Agent Spawning)"]
    B -- "Need to break down reference videos into Motion.md specs & rebuild shots in HTML (BYOA/BYOK)" --> E["Select nexu-io/openmotion<br/>(Apache-2.0 · ★19,356 · Open-Source Claude Motion/CapCut Alt + Motion.md)"]
    B -- "Multi-shot videos suffer from character/camera drift; need infinite canvas + 3D Previs staging" --> F["Select HBAI-Ltd/Toonflow-app<br/>(MIT · ★24,077 · 22-Lang Infinite Canvas Storyboard + 3D Previs + ComfyUI)"]
    B -- "Need to mount internal or third-party LLMs inside local Antigravity selector & Orchestrator" --> G["Select Fanch-hui/agy-lab<br/>(MIT · 56★/d · ★782 · Isolated Local Antigravity Lab + 5MB Lite Build)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph IDELab["1. Local IDE Model Routing"]
        AGY["Fanch-hui/agy-lab (MIT · ★782)<br/>Isolated Local Antigravity · Custom LLM Selector"]
    end

    subgraph GroupChat["2. Group-Chat Agent Team"]
        AGY --> ROW["rowboatlabs/rowboat (Apache-2.0 · ★18.3k)<br/>Hermes/OpenClaw/Claude Group Chat · Shared Whiteboards"]
    end

    subgraph Previs["3. 3D Previs Storyboard Studio"]
        ROW --> TOON["HBAI-Ltd/Toonflow-app (MIT · ★24.0k)<br/>Infinite Canvas · 3D Previs Staging · Asset Consistency"]
    end

    subgraph Motion["4. Motion.md HTML Video Studio"]
        TOON --> OMO["nexu-io/openmotion (Apache-2.0 · ★19.3k)<br/>Reference Breakdown · Motion.md Spec · HTML Video"]
    end
```

### 3.3 End-to-End Group-Chat Tasking, 3D Previs Staging, Motion.md Assembly & QA Review Sequence

```mermaid
sequenceDiagram
    participant Team as PM / Creative Director / Engineer
    participant Row as rowboatlabs/rowboat (Group-Chat Workspace)
    participant Agy as Fanch-hui/agy-lab (Local Multi-Model IDE)
    participant Toon as HBAI-Ltd/Toonflow-app (3D Previs Studio)
    participant Omo as nexu-io/openmotion (Motion.md Studio)

    Team->>Row: 1. Posts release & product video brief in Rowboats group chat, @mentioning agents
    Row->>Agy: 2. Coding agent executes via agy-lab internal model route & spins up a QA sub-agent
    Row->>Toon: 3. Storyboard agent stages 3D white-box camera angles & consistent character cards in Toonflow
    Toon->>Omo: 4. Compiles shot sequence & reference transitions into Motion.md & editable HTML video
    Omo-->>Team: 5. Publishes final code & 1080p brand video to shared Rowboats whiteboard for sign-off
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `rowboatlabs/rowboat` (`★ 18,361`) | `nexu-io/openmotion` (`★ 19,356`) | `HBAI-Ltd/Toonflow-app` (`★ 24,077`) | `Fanch-hui/agy-lab` (`★ 782`) | Cloud Managed PaaS (Azure AI Foundry + Cloud Video APIs) | Commercial Multi-Agent SaaS + Closed Video Suites (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Multiplayer group-chat workspace for human & AI agent teams | Full-stack `Motion.md` & HTML programmable video studio | Infinite-canvas storyboard & 3D white-box previs video studio | Isolated local Antigravity harness for third-party LLMs | Managed cloud agent orchestration, video APIs & cloud IDEs | Per-seat multi-agent SaaS + proprietary video editors |
| **Key Verified Metrics** | **`★ 18,361`; `@mention` handoffs + self-spawning sub-agents** | **`★ 19,356`; `Motion.md` spec + BYOA/BYOK + signed desktop app** | **`★ 24,077`; `4,421 forks` + 22 languages + 3D Previs staging** | **`56 ★/d`; `~5MB` Lite build + macOS/Win/Linux support** | 99.9% SLA, cloud RBAC, zero local desktop maintenance | High per-seat costs, manual copy-paste between isolated agents |
| **Best-Fit Scenario** | Transparent team collaboration across Claude, Hermes & OpenClaw | Rebuilding reference promos into versioned HTML & `Motion.md` | Multi-shot narrative videos with strict character/camera control | Routing local Antigravity Orchestrator runs to custom LLMs | Cloud-only batch media pipelines & managed enterprise copilots | Teams manually keyframing videos and relaying CLI outputs |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `MIT` | Commercial Cloud PaaS (per-seat / render-second billing) | Proprietary Commercial SaaS |
| **Monthly TCO (45-Person Team)** | **Combined 4-Pillar Stack: `$300.00/mo`** (`$60.00` local hosts/storage + `2.40h` ops) | Included at left (`Apache-2.0` BYOA/BYOK zero markup) | Included at left (`MIT` private ComfyUI cuts reruns) | Included at left (`MIT` reuses existing LLM endpoints) | **`$2,480.00/mo`** (`$1,700.00` cloud + `7.8h` ops) | **`$9,800.00/mo`** (`$5,500.00` SaaS/reruns + `43.0h` rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: `Fanch-hui/agy-lab` (`★ 782`, `57 forks`, `MIT`, `created=2026-11-26`) is verified from Track B Search API; `HBAI-Ltd/Toonflow-app` (`★ 24,077`, `4,421 forks`, `MIT`), `nexu-io/openmotion` (`★ 19,356`, `1,924 forks`, `Apache-2.0`), and `rowboatlabs/rowboat` (`★ 18,361`, `1,846 forks`, `Apache-2.0`) are verified via GitHub REST API, with `stars_today` strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `nexu-io/openmotion`'s `Motion.md` spec and signed `desktop-v*` builds, `HBAI-Ltd/Toonflow-app`'s 22 UI languages and 3D white-box previs, and `Fanch-hui/agy-lab`'s `5MB` Lite package are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **45-person enterprise AI product, creative video studio, and multi-agent engineering team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Multi-Agent SaaS & Video Suite Spend | Monthly Agent Handoff Friction, Storyboard Re-rendering & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Multi-Agent SaaS + Closed Video Suites + Locked IDE Plans** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + Cloud Video APIs`)** | `$1,700.00` | `7.8h` | `$780.00` | **`$2,480.00`** | `$29,760.00` | `-$7,320.00/mo` (`-74.69%`) |
| **Path C: Open-Source 4-Pillar Stack (`rowboat` + `openmotion` + `Toonflow` + `agy-lab`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`rowboat` Sub-Agent Spawning Concurrency Guardrails】** Have you configured maximum sub-agent spawning depth and token budget ceilings per group-chat space in `rowboatlabs/rowboat`?
- [ ] **【`openmotion` `SHA256SUMS.txt` & Desktop Signature Verification】** Have you verified `SHA256SUMS.txt` and OS notarization signatures before rolling out `nexu-io/openmotion` (`OpenDesign`) desktop builds?
- [ ] **【`Toonflow-app` Internal ComfyUI & Model Gateway Binding】** Is `HBAI-Ltd/Toonflow-app` connected to self-hosted ComfyUI or approved enterprise OpenAI-compatible endpoints so unpublished scripts and visual assets stay private?
- [ ] **【`agy-lab` Local-Only Workspace Scope】** Have developers been briefed that `Fanch-hui/agy-lab` (`5MB` Lite build) applies strictly to local workspaces (not cloud Remote Agents) and must connect only to approved internal model gateways?
