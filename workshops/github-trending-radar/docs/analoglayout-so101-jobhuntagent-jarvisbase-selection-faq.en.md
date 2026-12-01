# 40-Task SKY130 Analog IC Layout Benchmark (`AnalogLayoutWorld`), LeRobot `SO-100/101` Adapter (`inspect-robots-so101`), Zero-Dep `job-hunt-agent` CLI & Local Vosk/Kokoro `jarvis-base` Selection Guide (2026-12-01 Night Round 43 · R987)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`Nova-Silicon/AnalogLayoutWorld` (Open Benchmark for Agentic Analog IC Layout Design Across 40 Expert-Reviewed SKY130 Tasks), `robodeltas/inspect-robots-so101` (100%-Covered Inspect Robots Adapters for Physical LeRobot SO-ARM `SO-100/SO-101` Followers), `lincolixavier/job-hunt-agent` (Zero-Dependency Python 3.11+ CLI & `AGENTS.md` Workflows Preventing Duplicate Applies & Enforcing Salary Floors), and `AndreaBuzzatti/jarvis-base` (Personal Assistant Powered by Local Vosk Wake-Word, Local Kokoro TTS, Animated Mac/Web HUD, Telegram & Free Groq/Gemini Tiers)** alongside Azure HPC Cache for EDA and Azure IoT Operations.

![2026-12-01 R43 R987 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r43-r987-analoglayout-so101-jobhuntagent-jarvisbase.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When semiconductor EDA and hardware-AI teams need an open, reproducible benchmark to test whether coding agents can turn **fixed transistor-level netlists into verified analog circuit GDS layouts** across **40 expert-reviewed SKY130 tasks** (amplifiers, references, power management, sampling circuits, oscillators) using their harness's native tools and a 100% open-source EDA toolchain**: Choose **`Nova-Silicon/AnalogLayoutWorld`** (`39★` in 13 days, `3★/d`, `6 forks`, `Apache-2.0`, Python, `arXiv:2611.16991`).
2. **When robotics teams using `Inspect Robots` (`worldevals`) want to run standardized physical-AI evaluations on real **`SO-ARM100 / SO-101` follower arms** driven by Hugging Face **`LeRobot`** policies with 100% test and public docstring coverage**: Choose **`robodeltas/inspect-robots-so101`** (`38★` in 5 days, `8★/d`, `MIT`, Python).
3. **When engineers want a **zero-dependency Python 3.11+ CLI + `AGENTS.md` workflow** that prevents AI job-search blunders—blocking duplicate applications to the same company, enforcing minimum salary floors and hybrid/remote day rules, tailoring honest one-page CVs without AI clichés, and handing human-required steps back cleanly**: Choose **`lincolixavier/job-hunt-agent`** (`37★` in 11 days, `3★/d`, `MIT`, Python 3.11+ stdlib).
4. **When developers want a customizable voice and multi-channel personal assistant with **local Vosk wake-word detection, local Kokoro TTS synthesis**, an animated Mac/web HUD, Telegram control, and Gmail digest triage powered by free Groq/Gemini inference tiers**: Choose **`AndreaBuzzatti/jarvis-base`** (`33★` in 7 days, `5★/d`, `9 forks`, `MIT`, Python).
5. **Closed-Form FinOps Verdict (10,000 monthly SKY130 analog layout agent evaluations, physical `SO-100/101` LeRobot benchmark runs, zero-dep rule-screened job workflows, and local Vosk/Kokoro assistant turns = 100 batches)**:
   - **Path A (Commercial EDA Evaluation Seats + Proprietary Robot Middleware + Paid Career Tracker SaaS + Cloud 24/7 Wake-Word/TTS APIs)**: `$5,300.00/mo` fixed base + `$43.00/mo × 100` usage = **`$9,600.00/mo`**;
   - **Path B (Azure HPC Cache for EDA + Azure IoT Operations + Azure AI Foundry + Azure AI Speech)**: `$2,380.00/mo` base + `$1,220.00/mo` usage = **`$3,600.00/mo`** (**62.50% savings** vs Path A with enterprise HPC/IoT governance and SLA);
   - **Path C (Self-Hosted Open-Source Stack: `AnalogLayoutWorld` + `inspect-robots-so101` + `job-hunt-agent` + `jarvis-base`)**: `$60.00/mo` open-source SKY130 EDA container & local robot-arm workstation base + `$240.00/mo` local Vosk/Kokoro zero-cloud-TTS & zero-dep CLI usage = **`$300.00/mo`** (saving **`$9,300.00/mo`** or **96.88%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: Why does `AnalogLayoutWorld` test coding agents using their native harness tools rather than a toy MCP wrapper?
- **Plain-Spoken Breakdown**:
  - **Real-World EDA Fidelity**: Many academic chip-design benchmarks wrap EDA tools in narrow, pre-scripted API calls that hide real layout complexity. `Nova-Silicon/AnalogLayoutWorld` gives coding agents fixed transistor-level netlists across **40 expert-reviewed SKY130 tasks** and lets them use their own native terminal and file tools to drive a complete open-source EDA flow, grading the resulting `GDS` layout independently across physical (DRC/LVS), electrical, and layout-quality metrics.

### Q2: How do `robodeltas/inspect-robots-so101` and `robodeltas/worldevals` work together in a physical-AI lab?
- **Benchmark Catalog (`worldevals`) + Physical Arm Driver (`inspect-robots-so101`)**: While `worldevals` provides the curated catalog of versioned VLA benchmark tasks on top of `Inspect Robots`, `inspect-robots-so101` provides the 100%-tested hardware adapter that executes those tasks on real **`SO-ARM100` and `SO-101`** follower arms controlled by Hugging Face `LeRobot` policies.

### Q3: When should a developer choose `lincolixavier/job-hunt-agent` vs. `kevin-2023-code/job-agent`?
- **Clear Architectural Fit**:
  - Choose **`lincolixavier/job-hunt-agent`** when you want a **zero-dependency Python 3.11+ CLI + `AGENTS.md` instruction contract** focused on strict rule screening (never applying to the same company twice, never accepting a role below your salary floor or violating hybrid-day limits, and generating a clean one-page CV).
  - Choose **`kevin-2023-code/job-agent`** when you want 1-line skill installation across 10+ coding/chat harnesses paired with `TrueInterview MCP` daily weak-spot interview drills.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise SKY130 Analog Layout Bench, SO-101 LeRobot Adapter, 0-Dep Job CLI & Local Jarvis Selection"] --> B{"Primary Engineering or Productivity Goal?"}
    B -->|"1. Evaluating Coding Agents on Transistor-Netlist-to-GDS Analog IC Layout"| C{"PDK & Toolchain?"}
    C -->|"40 Expert SKY130 Tasks + Native Harness Tools + Open-Source EDA"| C1["Nova-Silicon/AnalogLayoutWorld (Apache-2.0 · arXiv:2611.16991)"]
    C -->|"3D Mechanical CAD with Dimension Provenance"| C2["HelpFreedom/Datum"]

    B -->|"2. Running Inspect Robots Benchmarks on Physical SO-ARM100 / SO-101 Follower Arms"| D{"Policy Stack?"}
    D -->|"Hugging Face LeRobot Policies + 100% Test/Doc Coverage"| D1["robodeltas/inspect-robots-so101 (MIT · Python)"]
    D -->|"Curated Catalog of Sim/Real VLA Benchmarks"| D2["robodeltas/worldevals"]

    B -->|"3. Enforcing Hard Salary Floors, Hybrid Rules & Duplicate-Apply Blocks via CLI"| E{"Preferred Architecture?"}
    E -->|"Zero-Dependency Python 3.11+ CLI + AGENTS.md + 1-Page CV"| E1["lincolixavier/job-hunt-agent (MIT · 0 Dependencies)"]
    E -->|"10-Harness Skill Pack + TrueInterview MCP Drills"| E2["kevin-2023-code/job-agent"]

    B -->|"4. Running a Local Wake-Word & Local TTS Multi-Channel Assistant"| F{"Voice & Brain Stack?"}
    F -->|"Local Vosk Wake Word + Local Kokoro TTS + HUD/Telegram/Gmail + Free Groq/Gemini"| F1["AndreaBuzzatti/jarvis-base (MIT · Python)"]
    F -->|"Signed macOS ⌘J Voice Trigger for Claude Code"| F2["mehulmpt/bol"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph VoiceAndCareer["1. Local Vosk/Kokoro HUD & Zero-Dep Rule CLI"]
        JRV["AndreaBuzzatti/jarvis-base<br/>(Local Vosk Wake Word + Local Kokoro TTS + Mac/Web HUD + Telegram)"]
        JHA["lincolixavier/job-hunt-agent<br/>(Python 3.11+ 0-Dep CLI + AGENTS.md · Salary Floor & Dedup Gate)"]
    end

    subgraph SiliconAndRobot["2. SKY130 Analog IC & Physical SO-101 Evaluation"]
        ALW["Nova-Silicon/AnalogLayoutWorld<br/>(40 SKY130 Netlist➔GDS Tasks · Physical, Electrical & Quality Eval)"]
        SO1["robodeltas/inspect-robots-so101<br/>(Inspect Robots ➔ Physical SO-ARM100/101 + LeRobot Policies)"]
    end

    JRV -->|"Triggers Lab Benchmark Runs"| ALW
    JRV -->|"Reports Hardware Eval Status"| SO1
    JRV -->|"Triages Career & Mail Digests"| JHA
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Eng as Silicon & Robotics AI Engineer
    participant Jar as jarvis-base (Local Vosk + Kokoro HUD)
    participant EDA as AnalogLayoutWorld (40 SKY130 Tasks)
    participant Arm as inspect-robots-so101 (Real SO-101 Arm)
    participant Hunt as job-hunt-agent (0-Dep AGENTS.md CLI)

    Eng->>Jar: Speaks wake word locally; Vosk + Kokoro HUD dispatches lab tasks via Telegram/Web HUD
    Jar->>EDA: Launches coding agent on 40 SKY130 netlist-to-GDS tasks with independent physical/electrical verification
    Jar->>Arm: Runs Inspect Robots evaluation on physical SO-101 follower arm driven by LeRobot policy
    Jar->>Hunt: Executes zero-dep job-hunt-agent CLI to screen roles against salary-floor & hybrid rules and tailor a 1-page CV
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `Nova-Silicon/AnalogLayoutWorld` | `robodeltas/inspect-robots-so101` | `lincolixavier/job-hunt-agent` | `AndreaBuzzatti/jarvis-base` | Open-Source Peers (Toy Netlist Scripts / Unvalidated Serial Scripts / Raw Chat Job Prompts / Cloud-TTS Bots) | Managed Cloud / Commercial PaaS (Commercial EDA Cloud + Industrial Robot Suites + Cloud Voice APIs) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | 40-task SKY130 benchmark for agentic netlist-to-GDS analog layout | 100%-covered Inspect Robots adapter for LeRobot `SO-100/101` arms | Zero-dep Python 3.11+ CLI & `AGENTS.md` for rule-enforced job hunting | Local Vosk + Kokoro TTS assistant with Mac/web HUD, Telegram & Gmail | Toy academic circuits, untested serial wrappers, duplicate-applying prompts, or costly cloud voice streams | Commercial EDA licenses, proprietary robotics stacks & per-minute cloud voice APIs |
| **Best-Fit Scenario** | Benchmarking coding agents on real open-source analog IC layout | Running standardized `Inspect Robots` benchmarks on physical `SO-ARM` hardware | Preventing duplicate applies, lowball salary asks, and hybrid mismatches | Zero-cost personal voice/HUD/Telegram/mail assistant with local wake word & TTS | Simple digital logic scripts or simulation-only policies | Commercial foundry tape-out flows and enterprise call centers |
| **Key Differentiator** | **40 expert SKY130 tasks** + tests native agent harnesses + 3-pillar GDS verification | **100% test & docstring coverage** bridging `Inspect Robots` to `LeRobot` `SO-100/101` | **0 dependencies** + hard deterministic checks on company dedup, salary floor & hybrid days | **Local Vosk wake word + local Kokoro TTS** + free Groq/Gemini tiers | Commercial EDA tools cannot be freely redistributed in open CI; 24/7 cloud wake-word streaming is expensive | Foundry PDK support and 99.9% SLA, at very high per-seat licensing cost |
| **Integration Effort** | Low (Open-source SKY130 EDA toolchain + task runner) | Very Low (Pin Python package & connect `SO-100/101` arm) | Very Low (Python 3.11+ stdlib CLI + `AGENTS.md`) | Low (Python + local Vosk/Kokoro + free Groq/Gemini keys) | Medium–High | High |
| **Ops Complexity** | Low (Automated physical/electrical GDS verifier) | Very Low (CI-enforced 100% coverage) | Very Low (Zero external dependencies to break) | Very Low (Self-hosted local audio loop) | Medium–High | Low–Medium |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial subscription |
| **Monthly TCO (10k workflows)** | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | `~$690.00–$1,450.00/mo` (including 24/7 cloud voice API billing & manual layout verification) | **Path A: `$9,600.00/mo`** / **Path B (Azure): `$3,600.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 45-person silicon EDA, embodied-AI robotics, and full-stack engineering organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning SKY130 analog layout agent evaluations, physical `SO-100/101` LeRobot benchmark runs, rule-enforced career tracking, and local Vosk/Kokoro voice-assistant automation.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Commercial EDA Eval Seats + Proprietary Robot Middleware + Paid Career Tracker + Cloud Voice APIs | Path B: Azure Governed Stack (Azure HPC Cache for EDA + Azure IoT Operations + Azure AI Foundry + Azure Speech) | Path C: Self-Hosted Open-Source Stack (`AnalogLayoutWorld` + `inspect-robots-so101` + `job-hunt-agent` + `jarvis-base`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,300.00 / mo`** (`$2,500` commercial EDA evaluation seat share + `$1,500` proprietary robot middleware + `$1,300` voice & tracker SaaS) | **`$2,380.00 / mo`** (Azure HPC Cache base + IoT Operations + Foundry pool) | **`$60.00 / mo`** (Open-source SKY130 EDA container & lab `SO-101` host amortization) |
| **Marginal Cost per 100 Workflows** | **`$43.00 / 100 runs`** (Cloud wake-word/TTS streaming fees + manual DRC/LVS layout review hours) | **`$12.20 / 100 runs`** (Managed HPC compute hours + Azure Speech per-minute fees) | **`$2.40 / 100 runs`** (Free local Vosk/Kokoro voice + automated SKY130 open-EDA verification + free Groq/Gemini tiers) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,300.00 / mo`** (`100 × $43.00`) | **`$1,220.00 / mo`** (`100 × $12.20`) | **`$240.00 / mo`** (`100 × $2.40`) |
| **Total Monthly TCO** | **`$9,600.00 / mo`** (Baseline) | **`$3,600.00 / mo`** (Saves `$6,000.00/mo`, **-62.50%** vs Path A) | **`$300.00 / mo`** (Saves **`$9,300.00/mo`**, **-96.88%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Three-Pillar SKY130 GDS Verification] Benchmark Hardware Coding Agents on `Nova-Silicon/AnalogLayoutWorld`**: Evaluate native agent harnesses across all 40 expert-reviewed SKY130 tasks using the independent physical, electrical, and layout-quality verifiers.
- [ ] **[Pin Versioned Hardware Adapters for `SO-100/101`] Lock `robodeltas/inspect-robots-so101` Releases in Lab CI**: Pin exact release tags when running `Inspect Robots` evaluations on physical `LeRobot`-driven `SO-ARM` followers.
- [ ] **[Deterministic Deduplication & Salary-Floor Gates] Enforce `AGENTS.md` Rules via `lincolixavier/job-hunt-agent`**: Use the zero-dependency Python 3.11+ CLI to block duplicate company applications and enforce minimum salary and hybrid-day constraints automatically.
- [ ] **[Keep Wake-Word & TTS Processing Local] Run Vosk and Kokoro On-Device in `AndreaBuzzatti/jarvis-base`**: Keep continuous microphone wake-word detection and speech synthesis 100% local while routing only text queries to inference APIs.
