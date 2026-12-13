# Photo-to-Blender Cycles Code Skill (`chingswy/unrender`), Game Design Constitution Skill (`Justin-sky/experience-engine-skill`), 23-Slide Claude Code Year-in-Review (`nateherkai/claude-wrapped`) & 6-Platform Local AI Job Intelligence Workbench (`banbanzhige/zeqi`) Selection & Architecture FAQ (2026-12-13 Night Round 28 · R1153)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), 3D Digital Twin Leads, Interactive/Game Product Directors, Developer Productivity Managers, and Talent Intelligence Teams, this guide evaluates four breakout repositories from the 2026-12-13 GitHub radar spanning **inverse procedural photo-to-Blender coding, emergent game design constitutions, local coding-session wrapped analytics, and multi-platform job market intelligence**:
> 1. **`chingswy/unrender`** (`★ 214`, `14 forks`, `31★/day`, `MIT`, `Python`): An agent skill that turns photographs of an object, street, or indoor scene into **100% procedural Blender Python code** and renders it photorealistically in Cycles—**no neural 3D reconstruction, no imported models; every mesh, material, and light is editable code**;
> 2. **`Justin-sky/experience-engine-skill`** (`★ 214`, `22 forks`, `36★/day`, `MIT`, `PowerShell`): The Game Design Constitution for AI Agents (`README.zh-CN.md` included), distilled from Tynan Sylvester's *Designing Games* (*RimWorld* creator)—installable in one line across Claude Code, Cursor, Codex, Antigravity, and 40+ coding agents;
> 3. **`nateherkai/claude-wrapped`** (`★ 260`, `34 forks`, `20★/day`, `MIT`, `HTML`): Type `/claude-wrapped` in Claude Code to turn the session history already on your computer into up to **23 full-screen interactive story slides** (hours coded, top model, most-played skills, biggest day, receipts, soundtrack, and share card);
> 4. **`banbanzhige/zeqi`** (`★ 258`, `44 forks`, `20★/day`, `NOASSERTION`, `Java`): `ZeQi (择栖)`—a local-first AI career and talent market workbench aggregating 6 recruitment platforms (`Boss直聘`, `智联招聘`, `猎聘`, `51job`, SOE portals, and global remote boards) for salary/skill benchmarking, web-grounded company due diligence, and zero-fabrication resume alignment.

![2026-12-13 Night Round 28 R1153 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r28-r1153-unrender-experienceengine-claudewrapped-zeqi.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Inverse Procedural Blender Code (`Unrender`) vs. Black-Box Neural 3D Meshes (`Tripo`/`Meshy`/`3DGS`)**:
   - **Choose `chingswy/unrender` (`MIT`)** when you need to turn a real photograph of a product, room, or street into a **fully parametric, editable 3D scene**. Instead of outputting a tangled百万-polygon neural mesh, a main planner agent coordinates stage-by-stage Codex sessions to write clean Blender Python code (`bpy`) and verify it against the photo using Cycles raytracing—unlocking instant turntable renders, camera orbits, and parametric material edits.
2. **Systems-Thinking Game & Gamification Design (`Experience Engine`) vs. Shallow AI Clones**:
   - **Choose `Justin-sky/experience-engine-skill` (`MIT`)** before letting coding agents build interactive games or gamified product loops. Grounded in Tynan Sylvester's *Designing Games*, it forces agents to engineer emotional triggers, emergent mechanics, and balancing feedback loops across 40+ agent platforms.
3. **100% Local Developer Telemetry Storytelling (`/claude-wrapped`)**:
   - **Choose `nateherkai/claude-wrapped` (`MIT`)** to generate a 23-slide Spotify-Wrapped-style retrospective of local Claude Code usage (hours, model mix, top skills, peak output days) without uploading session logs to any external server.
4. **Local Cross-Platform Talent & Salary Benchmarking (`ZeQi`)**:
   - **Use `banbanzhige/zeqi`** as a local desktop workbench to compare real-world salary bands and skill frequency across 6 major job boards while enforcing a strict zero-fabrication guardrail on resume tailoring. *(Verify license before any commercial redistribution due to `NOASSERTION`).*
5. **FinOps 40-Person Team Quantitative ROI (`R1153`)**:
   - Replacing **Path A (`$9,600.00/mo`: manual artist photo-to-Blender reconstruction + commercial compensation reports + discarded shallow game prototypes)** with **Path C (`$290.00/mo`: `unrender` + `experience-engine-skill` + `claude-wrapped` + `zeqi`)** saves **`$9,310.00/mo` (`-96.98%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: Why is `chingswy/unrender`'s philosophy—*"No 3D reconstruction, no imported models: every mesh, material and light is code"*—a major breakthrough for industrial design and digital twins?

- **The Problem with Neural 3D Reconstruction**:
  - Image-to-3D neural networks (`TripoSR`, `Meshy`, Gaussian Splatting) produce baked, non-parametric geometry with baked lighting. You cannot programmatically change a streetlamp's height, swap a wall's procedural roughness, or relight the scene in physically based Cycles without manual retopology.
- **How `Unrender` (`★ 214`, `MIT`) Works**:
  - Uses a multi-agent loop: a **main agent plans and reviews**, while **one Codex session per stage edits Blender Python code**, renders the scene in **Cycles** from the photograph's exact camera frustum, compares the render to the reference photo, and refines the code—resulting in a 100% parametric scene ready for turntables, camera orbits, or road drives.

### Q2: How does `Justin-sky/experience-engine-skill` cure the "boring AI game" syndrome across 40+ coding agents?

- **The Post-Game-Dev Bottleneck**:
  - Coding agents can generate working Phaser, Three.js, or Unity scripts in minutes, but the resulting gameplay feels flat and mechanical because LLMs default to naive linear progression.
- **How `Experience Engine` (`★ 214`, `MIT`) Enforces Depth**:
  - Distills Tynan Sylvester's *Designing Games* into a bilingual (`EN` / `zh-CN`) constitution that guides agents to design **emotional triggers**, **emergent system interactions**, and **self-balancing feedback loops** before writing gameplay code.

### Q3: How do `nateherkai/claude-wrapped` and `banbanzhige/zeqi` turn local data into actionable engineering and career insights?

- **`nateherkai/claude-wrapped` (`★ 260`, `MIT`)**: Runs `/claude-wrapped` locally over your computer's existing Claude Code logs to render up to 23 interactive story slides—revealing top skills, model utilization ratios, and peak productivity patterns.
- **`banbanzhige/zeqi` (`★ 258`, `Java`)**: Aggregates 6 major recruitment platforms on a local desktop client to surface real salary distributions, required skill keywords, web-grounded company background checks, and zero-fabrication resume optimization.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Inverse 3D Coding, Game Design, Dev Telemetry & Talent Intel"] --> Q1{"What is the primary architectural objective?"}
    Q1 -->|"Rebuild a real photo as a photorealistic 3D scene"| ThreeDNode["Need an uneditable neural mesh or 100% parametric code?"}
    ThreeDNode -->|"100% procedural Blender Python code + Cycles raytracing"| PickUnrender["✅ chingswy/unrender (MIT)<br/>Main planner + staged Codex sessions · Zero imported meshes"]
    ThreeDNode -->|"Quick 2D mascot to rigged game character"| PickJustZ["🔧 lurkar/just-add-z (Night R23)"]

    Q1 -->|"Instill systems-thinking game design into coding agents"| ExpNode["Adopt Justin-sky/experience-engine-skill (MIT)<br/>Distilled from Designing Games · Works with 40+ agents"]
    Q1 -->|"Generate a 23-slide local Claude Code retrospective"| WrapNode["Adopt nateherkai/claude-wrapped (MIT)<br/>Type /claude-wrapped for 100% local session story slides"]
    Q1 -->|"Benchmark salaries & skill demand across 6 job platforms"| ZeQiNode["Adopt banbanzhige/zeqi (Java Desktop)<br/>Local-first 6-platform job analytics (verify license)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph TalentIntel["① Talent & Skill Market Intelligence"]
        ZeQi["banbanzhige/zeqi (Local Java)<br/>6-Platform Salary & Skill Demand Matrix"]
    end

    subgraph GameDesign["② Experience Engine Design Constitution"]
        ExpEng["experience-engine-skill (MIT)<br/>Emergent Mechanics & Feedback Loop Gate"]
    end

    subgraph Procedural3D["③ Inverse Procedural Blender Cycles Plane"]
        Photo["Reference Scene Photographs"] --> Unrender["chingswy/unrender (MIT)<br/>Main Agent + Staged Codex bpy Synthesis"]
        Unrender --> Cycles["Blender Cycles Photorealistic Render<br/>Turntables, Orbits & Parametric Edits"]
    end

    subgraph DevRecap["④ Local Developer Telemetry Recap"]
        CWrap["nateherkai/claude-wrapped (MIT)<br/>/claude-wrapped 23-Slide Local Story"]
    end

    TalentIntel --> GameDesign
    GameDesign --> Procedural3D
    Procedural3D --> DevRecap
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Lead as Solution Architect / Interactive Producer
    participant ZQ as banbanzhige/zeqi (Market Intel)
    participant EE as experience-engine-skill
    participant UR as chingswy/unrender (Cycles)
    participant CW as nateherkai/claude-wrapped

    Lead->>ZQ: 1. Benchmark market skill demand & compensation bands across 6 job platforms locally
    Lead->>EE: 2. Load Experience Engine constitution to design emergent mechanics & feedback loops
    Lead->>UR: 3. Pass reference scene photos to Unrender; main agent + staged Codex sessions write pure bpy code
    UR-->>Lead: Render photorealistic Cycles turntables & camera orbits from 100% parametric code
    Lead->>CW: 4. Run /claude-wrapped locally to audit team skill adoption & model utilization across 23 slides
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `chingswy/unrender` (★ 214) | `experience-engine-skill` (★ 214) | `claude-wrapped` (★ 260) | `banbanzhige/zeqi` (★ 258) | Peer OSS (`TripoSR` / Generic Prompts / `ccusage`) | Commercial SaaS (Meshy Pro / Design Consultants / HR Databases) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Photo-to-pure-Blender-Python-code skill rendered in Cycles | Bilingual game design constitution distilled from *Designing Games* | 1-command `/claude-wrapped` generating 23 local story slides | Local-first 6-platform AI job-market analytics & career workbench | Neural mesh reconstruction / shallow clone prompts / CLI token counters | Cloud black-box 3D gen / external design agencies / paid HR data |
| **Best-Fit Scenario** | Rebuilding real objects/rooms/streets as editable parametric Blender code | Designing high-retention games & gamified product mechanics with AI | Auditing local Claude Code hours, top skills & model mix | Benchmarking tech salaries/skills & zero-fabrication resume alignment | Static non-editable meshes / toy demos / raw CLI logs | Uneditable rapid prototyping / enterprise recruiting suites |
| **Key Differentiator** | Zero imported models—every mesh, material & light is pure Python code | Grounds 40+ coding agents in *RimWorld*'s emergent systems philosophy | 23 interactive slides with progressive music built 100% from local logs | Unifies 6 recruitment platforms locally with zero-prompt UX & anti-fabrication rules | Lacks parametric editability, systems design rigor, or visual storytelling | Turnkey cloud access at high recurring subscription cost |
| **Integration Effort** | Low (requires local Blender + Claude/Codex agent skill) | Very Low (one-line install for Claude Code, Cursor, Codex, etc.) | Very Low (run `/claude-wrapped` inside Claude Code) | Very Low (standalone Windows/Java desktop app) | Low to Medium | Low (billed per seat or credit pack) |
| **License** | `MIT` | `MIT` | `MIT` | `NOASSERTION` (verify before redistribution) | `MIT` / `Apache-2.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `chingswy/unrender` (`★ 214`, `14 forks`, `31★/d`, `MIT`, `stars_today=not_measured`), `Justin-sky/experience-engine-skill` (`★ 214`, `22 forks`, `36★/d`, `MIT`, `stars_today=not_measured`), `nateherkai/claude-wrapped` (`★ 260`, `34 forks`, `20★/d`, `MIT`, `stars_today=not_measured`), and `banbanzhige/zeqi` (`★ 258`, `44 forks`, `20★/d`, `NOASSERTION`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **40-person interactive product, procedural 3D, and talent analytics team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / Data / Outsourcing Spend | Monthly 3D Retopo, Design & Reporting Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Manual artist photo-to-Blender modeling + commercial compensation reports + discarded shallow game prototypes)** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | — (Baseline) |
| **Path B (Cloud neural 3D mesh subscriptions requiring manual retopology + manual dev-telemetry slide decks)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | Saves `$7,200.00/mo` (`-75.00%`) |
| **Path C (Hybrid OSS: `unrender` procedural Cycles + `experience-engine` + `claude-wrapped` + `zeqi`)** | `$58.00` | `2.32h` | `$232.00` | **`$290.00`** | `$3,480.00` | **Saves `$9,310.00/mo` (`-96.98%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Manual 3D & Commercial Reports", "category": "SaaS & Outsourcing", "cost": 5350 },
      { "path": "Path A: Manual 3D & Commercial Reports", "category": "Engineering Labor", "cost": 4250 },
      { "path": "Path B: Retopo Cloud 3D & Manual Slides", "category": "SaaS & Outsourcing", "cost": 1640 },
      { "path": "Path B: Retopo Cloud 3D & Manual Slides", "category": "Engineering Labor", "cost": 760 },
      { "path": "Path C: Open-Source Stack (R1153)", "category": "SaaS & Outsourcing", "cost": 58 },
      { "path": "Path C: Open-Source Stack (R1153)", "category": "Engineering Labor", "cost": 232 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 40-engineer procedural 3D, game design & telemetry TCO by 96.98% ($9,600 to $290)",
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

- [ ] **Sandboxed Blender Script Execution (`unrender`)**: Run `chingswy/unrender` (`MIT`) stage-by-stage Blender Python code inside an isolated container (or pair with `anomalyco/baku` from Night R17) so generated `bpy` scripts cannot access host credentials.
- [ ] **Mandatory Systems-Design Gate (`experience-engine-skill`)**: Require interactive and game-development agents to run `Justin-sky/experience-engine-skill` (`MIT`) to document emotional triggers and balancing loops before generating gameplay code.
- [ ] **Redaction Check for Shareable Recap Cards (`claude-wrapped`)**: Verify that share cards generated by `nateherkai/claude-wrapped` (`MIT`) do not expose confidential internal repository names before posting externally.
- [ ] **Rate-Limited Local Market Research & License Check (`zeqi`)**: Use `banbanzhige/zeqi` strictly for local individual/HR benchmarking within platform rate limits, and confirm licensing (`NOASSERTION`) before any commercial packaging.
