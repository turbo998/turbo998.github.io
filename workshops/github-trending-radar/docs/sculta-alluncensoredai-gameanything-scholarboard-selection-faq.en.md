# 89x Faster Pure-Rust Headless 3D B-Rep MCP (`wrong-nebula/sculta`), One-Command Offline Ollama Auto-Tuner (`51bodila/all-uncensored-ai`), Gamified Interactive Training Agent (`HKUDS/Game-Anything`) & Local-First LMS Study Copilot (`Donglai-Wang/scholar-board`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Decision Guide (GitHub Trending AI Radar `2026-12-13` Night Round 10 / 🏆 **Cumulative Round `R1135` Milestone!**)
> **Covered Projects**: [`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta) (Track B Velocity **`#V1` Champion**, **`2,034 ★/d`**, **`★ 22,375`**, `1,740 forks`, `GPL-3.0`, `stars_today: not_measured`, Rust: `~1.7 MB` native / `~0.8 MB` WASM pure-Rust headless 3D polyhedral & B-Rep modeling engine built for AI agents with CLI, WASM, and native MCP server; replaces `953 MB` headless Blender 5.3 and brittle `bpy` scripting with declarative `Sculta-Pipe`, semantic edge/face selectors, strict manifold CSG booleans, transactional snapshots, and a zero-GPU studio renderer—cutting 8-model cold-start eval + GLB export from `1,306.8 ms` to **`15.3 ms` (`~77×–89×` faster)**) · [`51bodila/all-uncensored-ai`](https://github.com/51bodila/all-uncensored-ai) (Track B Velocity **`#V2`**, **`2,028 ★/d`**, **`★ 6,084`**, `620 forks`, `MIT`, `stars_today: not_measured`, Python: one-command hardware detector and offline Ollama model installer/tuner across Windows, macOS, Linux, and mobile devices) · [`HKUDS/Game-Anything`](https://github.com/HKUDS/Game-Anything) (Track B Velocity **`#V5`**, **`983 ★/d`**, **`★ 6,881`**, `656 forks`, `MIT`, `stars_today: not_measured`, JavaScript/Python: HKU Data Intelligence Lab's open-source agent-native gaming platform `AGX: Play Games. Learn Anything` that turns any documentation or topic into an interactive learning game) · [`Donglai-Wang/scholar-board`](https://github.com/Donglai-Wang/scholar-board) (Track B Breakout **`48 ★/d`**, **`★ 624`**, `11 forks`, `MIT`, `stars_today: not_measured`, TypeScript: native Windows and macOS AI study and curriculum copilot that integrates Canvas/LMS schedules, assignments, notes, and practice quiz generation while keeping **100% of data stored locally on the user's computer**)
> **Core Enterprise Scenarios**: Enterprise 3D simulation, field presales, and technical enablement teams face four recurring bottlenecks: **(1) running 953 MB headless Blender containers for agent-driven 3D CAD generation wastes GPU/RAM capacity, suffers `1.3s+` cold starts, and breaks on non-manifold `bpy` boolean scripts; (2) provisioning offline local LLMs across heterogeneous employee laptops requires tedious manual GGUF selection and Ollama tuning; (3) static 200-page compliance manuals and architecture guides suffer from abysmal knowledge retention; and (4) cloud-hosted study/training copilots expose employee assessment records and private notes to third-party SaaS vendors**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer integration architecture, peer comparison matrix, and closed-form FinOps TCO evaluation for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdicts)

1. **Need AI agents to generate guaranteed-manifold 3D models, GLB exports, and studio previews in `15.3 ms` (`77×–89×` faster than headless Blender) inside a `1.7 MB` zero-GPU Rust binary or `0.8 MB` WASM module** ➔ Choose **[`wrong-nebula/sculta`](https://github.com/wrong-nebula/sculta) (`2,034 ★/d`, `★ 22,375`, `GPL-3.0`, Velocity `#V1`)**.
   - **Plain-English Mechanism**: Instead of loading a `953 MB` desktop Blender stack and praying LLM-written `bpy` scripts don't produce non-manifold geometry, `sculta` gives agents a declarative `Sculta-Pipe` language, semantic edge/face selectors, strict manifold CSG booleans, transactional snapshots, and a built-in zero-GPU studio renderer via CLI, WASM, and MCP.
2. **Need a single command that profiles any laptop or workstation, selects the highest-ranked compatible open-source model, and auto-tunes it in Ollama for 100% offline execution** ➔ Choose **[`51bodila/all-uncensored-ai`](https://github.com/51bodila/all-uncensored-ai) (`2,028 ★/d`, `★ 6,084`, `MIT`, Velocity `#V2`)**.
   - **Plain-English Mechanism**: Automates local LLM onboarding across Windows, macOS, Linux, and mobile—inspecting hardware specs, matching ranked models (including makers' official originals), and tuning Ollama parameters without requiring cloud accounts.
3. **Need to convert dry enterprise SOPs, architecture blueprints, and compliance manuals into playable interactive learning games** ➔ Choose **[`HKUDS/Game-Anything`](https://github.com/HKUDS/Game-Anything) (`983 ★/d`, `★ 6,881`, `MIT`, Velocity `#V5`)**.
   - **Plain-English Mechanism**: Built by HKU Data Intelligence Lab (`AGX`), `Game-Anything` uses multi-agent orchestration (Node.js 20.10+ & Python 3.10+) to transform static educational or technical content into interactive playable simulations.
4. **Need a native Windows/macOS LMS and Canvas companion that unifies syllabi, notes, and AI practice quizzes while keeping 100% of learner data on-device** ➔ Choose **[`Donglai-Wang/scholar-board`](https://github.com/Donglai-Wang/scholar-board) (`48 ★/d`, `★ 624`, `MIT`)**.
   - **Plain-English Mechanism**: `scholar-board` syncs course schedules, assignments, and grades into a local-first desktop workspace that generates practice questions from notes without uploading personal records to external clouds.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How should an enterprise choose between this 4-repo open-source stack (Path C), Cloud Managed PaaS (Cloud 3D Batch Render + Managed LXP/LMS + Cloud Endpoint Inference, Path B), and 953MB GPU Blender Farms + Custom Game Agencies + Per-Seat LMS Copilots (Path A)?

- **4-Layer Offline Model Auto-Tuning, 89x Rust 3D MCP, Gamified Simulation Authoring & Local-First Study Copilot Reference Architecture (Path C)**:
  1. **Hardware-Tuned Offline LLM Foundation Layer ➔ `51bodila/all-uncensored-ai`**: Automatically provisions and tunes the optimal local Ollama model on each workstation or edge server.
  2. **Zero-GPU `15.3ms` Headless 3D B-Rep & Studio Layer ➔ `wrong-nebula/sculta`**: Generates manifold 3D CAD parts, GLB assets, and studio renders via `Sculta-Pipe` and MCP at `77×–89×` the speed of headless Blender.
  3. **Interactive Gamified Simulation Layer ➔ `HKUDS/Game-Anything`**: Compiles enterprise SOPs and `sculta` 3D assets into playable browser-based training sandboxes.
  4. **Local-First Learner Workspace & Quiz Layer ➔ `Donglai-Wang/scholar-board`**: Manages Canvas/LMS schedules, study notes, and AI-generated practice assessments strictly on the learner's local disk.
- **When to prefer Cloud Managed PaaS (Path B)?**
  - When managing global compliance tracking across 100,000+ employees integrated with Workday/SuccessFactors and photorealistic cloud ray-tracing farms, choose **Managed Enterprise LXP + Cloud Rendering PaaS** (`$2,500.00/mo` for a 45-person team).
- **When to choose this open-source 4-repo stack (Path C)?**
  - When the organization wants to **replace 953 MB GPU Blender containers with a `1.7 MB` zero-GPU Rust 3D engine, automate offline Ollama setup in one command, gamify internal training at zero agency cost, and keep learner data 100% local**, Path C cuts monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (saving **`$9,500.00/mo`** or **`96.94%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Provision offline local LLM runtimes with `all-uncensored-ai`**:
   - Run the hardware-detection installer on training laptops and internal servers, pinning selection to verified makers' original models in Ollama.
2. **Step 2: Deploy `sculta` as a standalone MCP server and WASM previewer**:
   - Connect coding and simulation agents to `sculta` MCP so parametric 3D components are built via `Sculta-Pipe` with transactional snapshots and exported as manifold `.glb` files in `15.3 ms`.
3. **Step 3: Author interactive training games with `Game-Anything` and track progress in `scholar-board`**:
   - Feed internal runbooks into `Game-Anything` to publish interactive training modules, while learners use `scholar-board` on Windows/macOS to sync Canvas schedules and generate local practice quizzes.

### Q3: What are the key licensing and governance guardrails?

- **Architect Guardrails**:
  1. **Isolate `wrong-nebula/sculta` (`GPL-3.0`) via standalone CLI/MCP processes**: Invoking `sculta` as a separate CLI binary or MCP server over `stdio`/HTTP to produce `.glb` and `.png` files cleanly respects `GPL-3.0` boundaries, but **never statically link `sculta` Rust crates into proprietary closed-source binaries**.
  2. **Enforce makers'-original model selection in `51bodila/all-uncensored-ai` for enterprise deployments**: While the catalog indexes both makers' originals and uncensored community builds, enterprise IT policies should pin selection to official, permissively licensed makers' originals (`Apache-2.0` / `MIT`) with standard safety guardrails intact.

---

## 3. 🧭 Visual Architecture & Selection Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 10 (R1135 Milestone) sculta + all-uncensored-ai + Game-Anything + scholar-board Architecture](../../../assets/github-ai-radar-2026-12-13-r10-r1135-sculta-alluncensoredai-gameanything-scholarboard.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Headless 3D MCP, Offline Ollama Auto-Tuner, Gamified Training & Local LMS Copilot"] --> B{"What is your primary 3D simulation & enterprise enablement bottleneck?"}
    B -- "Global 100k-seat Workday/SuccessFactors LMS & photorealistic cloud ray-tracing" --> C["Choose Cloud Managed PaaS<br/>(Cloud Render Farm + Managed Enterprise LXP)"]
    B -- "953MB headless Blender is too slow (1.3s+) and bpy scripts create non-manifold meshes" --> D["Choose wrong-nebula/sculta<br/>(GPL-3.0 · 2,034★/d · ★22,375 · 1.7MB Rust 89x Faster 3D B-Rep MCP)"]
    B -- "Manual local LLM sizing & Ollama tuning across heterogeneous laptops is slow" --> E["Choose 51bodila/all-uncensored-ai<br/>(MIT · 2,028★/d · ★6,084 · 1-Command Hardware Detector & Ollama Tuner)"]
    B -- "Dry compliance manuals & architecture docs have poor engagement and retention" --> F["Choose HKUDS/Game-Anything<br/>(MIT · 983★/d · ★6,881 · HKU Agent-Native Interactive Learning Game Engine)"]
    B -- "Need a local-first Windows/macOS Canvas study copilot with zero cloud PII leakage" --> G["Choose Donglai-Wang/scholar-board<br/>(MIT · 48★/d · ★624 · 100% Local-Storage LMS Syllabus & Quiz Copilot)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph LocalLLM["1. Hardware-Tuned Offline LLM Layer"]
        UNC["51bodila/all-uncensored-ai (MIT · ★6.0k · #V2)<br/>1-Cmd Hardware Scan · Makers' Originals · Ollama Auto-Tune"]
    end

    subgraph Rust3D["2. 89x Faster Pure-Rust 3D Layer"]
        UNC --> SCUL["wrong-nebula/sculta (GPL-3.0 · ★22.3k · #V1)<br/>1.7MB Native / 0.8MB WASM · Sculta-Pipe · 15.3ms GLB Export"]
    end

    subgraph GameTrain["3. Gamified Interactive Training Layer"]
        SCUL --> GAME["HKUDS/Game-Anything (MIT · ★6.8k · #V5)<br/>Docs-to-Game Compiler · Interactive Scenarios · AGX Platform"]
    end

    subgraph StudyDesk["4. Local-First Study Copilot Layer"]
        GAME --> SCHO["Donglai-Wang/scholar-board (MIT · ★624)<br/>Canvas/LMS Sync · Notes & AI Quizzes · 100% On-Device Storage"]
    end
```

### 3.3 End-to-End Offline Model Tuning, `15.3ms` Headless 3D Generation, Gamified Course Compilation & Local Quiz Sequence

```mermaid
sequenceDiagram
    participant LND as Enablement Architect / Learner
    participant Auto as 51bodila/all-uncensored-ai (Offline Tuner)
    participant Scul as wrong-nebula/sculta (1.7MB Rust 3D MCP)
    participant Game as HKUDS/Game-Anything (AGX Gamifier)
    participant Board as Donglai-Wang/scholar-board (Local Copilot)

    LND->>Auto: 1. Run 1-command hardware profiler; install & tune optimal local model in Ollama
    LND->>Scul: 2. Agent sends Sculta-Pipe via MCP; export manifold GLB + studio preview in 15.3ms (89x faster)
    Scul-->>Game: 3. Game-Anything compiles enterprise SOP docs + 3D assets into playable browser simulation
    Game-->>Board: 4. Learner tracks Canvas deadlines, notes & AI practice quizzes locally in scholar-board
```

---

## 4. 📊 Peer Open-Source vs. Commercial Cloud Service Selection Matrix

| Dimension | `wrong-nebula/sculta` (`★ 22,375`) | `51bodila/all-uncensored-ai` (`★ 6,084`) | `HKUDS/Game-Anything` (`★ 6,881`) | `Donglai-Wang/scholar-board` (`★ 624`) | Cloud Managed PaaS (`Cloud Render Farm + Enterprise LXP`) | 953MB GPU Blender + Game Agencies + Cloud Seats (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Architectural Role** | `1.7 MB` pure-Rust headless 3D B-Rep modeling engine (CLI/WASM/MCP) | One-command hardware detector & offline Ollama auto-tuner | HKU agent-native platform turning any topic/doc into a playable game | 100% local-storage Windows/macOS Canvas/LMS study & quiz copilot | Managed cloud 3D batch rendering & enterprise LXP/LMS | Heavy 953 MB GPU Blender containers, custom game agencies & cloud seats |
| **Key Quantitative Metric** | **`2,034 ★/d` (`#V1`); `15.3 ms` vs `1,306.8 ms` (`77×–89×` faster)** | **`2,028 ★/d` (`#V2`); 1-command offline setup across Win/Mac/Linux** | **`983 ★/d` (`#V5`); automated doc-to-game synthesis (`AGX`)** | **`48 ★/d`; native Win/macOS app with 0 cloud data upload** | 99.9% SLA, global HRIS sync, elastic cloud GPU farms | `1.3s+` cold start, `953 MB` image bloat & `$10k+` custom game agency bills |
| **Best-Fit Scenario** | High-throughput zero-GPU agent 3D CAD/GLB generation & WASM previews | Rapid offline local LLM provisioning for field PoCs and workstations | Gamifying technical onboarding, architecture reviews & compliance SOPs | Privacy-preserving curriculum tracking, note synthesis & practice testing | 100k-employee global compliance portals & photorealistic film rendering | Legacy teams running brittle `bpy` scripts and hiring external game studios |
| **License** | `GPL-3.0` | `MIT` | `MIT` | `MIT` | Commercial Cloud PaaS (per GPU-hour / active learner seat) | Proprietary Software & Agency Retainers |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` CPU node/storage + `2.40h` ops) | Same (`MIT` zero-cost offline provisioning script) | Same (`MIT` automated gamification replacing external agency fees) | Same (`MIT` local desktop app with $0 per-seat cloud fees) | **`$2,500.00/mo`** (`$1,720.00` cloud + `7.8h` ops) | **`$9,800.00/mo`** (`$5,500.00` GPU/agency/SaaS + `43.0h` `bpy` rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Evidence (`measured`)**: All four primary repositories in this round are verified in today's sealed GitHub Search API snapshot [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json) (LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`), with `stars_today` strictly recorded as **`not_measured`**: `wrong-nebula/sculta` (`★ 22,375`, `1,740 forks`, `2,034 ★/d`, `GPL-3.0`, Velocity `#V1`), `51bodila/all-uncensored-ai` (`★ 6,084`, `620 forks`, `2,028 ★/d`, `MIT`, Velocity `#V2`), `HKUDS/Game-Anything` (`★ 6,881`, `656 forks`, `983 ★/d`, `MIT`, Velocity `#V5`), and `Donglai-Wang/scholar-board` (`★ 624`, `11 forks`, `48 ★/d`, `MIT`).
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `wrong-nebula/sculta`'s `15.3 ms` vs `1,306.8 ms` (`~77×–89×` speedup) and `~1.7 MB` vs `953 MB` footprint benchmarks against stock headless Blender 5.3 (`bpy`) are cited from its official README.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: The closed-form monthly TCO comparison below models a **45-person enterprise 3D simulation and technical enablement team** (`$100.00/h` loaded engineering rate) and is deterministically verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly GPU Blender Nodes, Gamification Agencies & LMS Copilot Seats | Monthly Brittle `bpy` Debugging, Manual Ollama Setup & Course Authoring Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: 953MB GPU Blender Farm + Gamification Agency + Cloud LMS Seats** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud 3D Render + Managed LXP`)** | `$1,720.00` | `7.8h` | `$780.00` | **`$2,500.00`** | `$30,000.00` | `-$7,300.00/mo` (`-74.49%`) |
| **Path C: Open-Source Stack (`sculta` + `all-uncensored-ai` + `Game-Anything` + `scholar-board`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Process-Isolated `GPL-3.0` 3D MCP]**: Is `wrong-nebula/sculta` (`GPL-3.0`) invoked strictly as an independent CLI/MCP process outputting `.glb` and `.png` assets rather than statically linked into proprietary code?
- [ ] **[Verified Makers'-Original Model Policy]**: When using `51bodila/all-uncensored-ai` (`MIT`) to auto-tune local Ollama instances, have you restricted enterprise profiles to permissively licensed official makers' originals?
- [ ] **[Interactive Gamified SOPs]**: Have you piloted `HKUDS/Game-Anything` (`MIT`) to convert high-dropout onboarding and compliance documents into playable interactive simulations?
- [ ] **[Zero-Cloud-Leak Learner Storage]**: Is `Donglai-Wang/scholar-board` (`MIT`) deployed for internal training cohorts so grades, deadlines, and study notes remain 100% on local devices?
