# Closed-Loop Embodied Agent Framework (`Luban-Agents/Luban`), Multi-Account Agent Gmail Client (`riseandignite/minimail`), Pure-Rust Headless 3D/2D Rigging & Physics MCP Engine (`wrong-nebula/bonedry`) & Cross-Harness Session Portability (`agentcapsule/agent-capsule`) — Enterprise Scenarios, Integration Architecture & Peer Selection FAQ

> **Audience**: Enterprise AI Solution Architects, Embodied AI & Robotics Simulation Leads, Developer Productivity Architects, and Workplace Automation Leads.  
> **Shift Round**: 2026-12-13 Night Round 37 (Cumulative Round `R1162`)  
> **Provenance & Data Integrity**: Live GitHub API metrics are labeled `provenance: measured` (because these repositories come from the 14-day high-velocity GitHub Search cohort rather than the HTML daily trending page, `stars_today` is explicitly recorded as `not_measured`); the 45-person embodied AI, 3D simulation, and multi-agent engineering FinOps TCO model is labeled `provenance: synthetic` (`independently_reproduced=false`).

![2026-12-13 Night Round 37 R1162 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r37-r1162-luban-minimail-bonedry-agentcapsule.svg)

---

## ① 📌 Executive Summary (One-Line Selection Verdict)

> **One-Line Verdict**: When engineering teams face **open-loop embodied robot failures without post-action verification, unsafe AI email automation across multiple Gmail accounts, bloated 2GB Blender + PyBullet GPU dependencies for agentic 3D rigging and physics, and context loss when switching between Claude Code, Codex, DeepSeek Harness, and remote servers**, deploying **`Luban-Agents/Luban` (`Apache-2.0`, composable embodied-agent task graph with Plan · Execute · Verify · Multiscale Memory) + `riseandignite/minimail` (`MIT`, keyboard-driven multi-account Gmail client where Claude Code and Codex stage drafts with a 10-second send undo) + `wrong-nebula/bonedry` (`MIT`, 1.5MB native / 1.95MB WASM pure-Rust headless 3D/2D rigging, closed-loop MJCF kinematics, XPBD cloth, and zero-GPU 8-frame contact-sheet PNG MCP server) + `agentcapsule/agent-capsule` (`MIT`, zero-token portable session capsule migrating living history, tool traces, skills, and uncommitted workspace state across harnesses)** (Path C) cuts a 45-person engineering team's monthly TCO from **`$9,700.00/mo`** (Path A commercial SaaS seats, cloud GPU farms, and re-prompting token waste) to **`$300.00/mo`**—a net savings of **`$9,400.00/mo`** (**`-96.91%`**, or **`$112,800.00/yr`**).

| Evaluation Dimension | Path A: Commercial Email SaaS + 2GB GUI 3D Stack + Manual Context Copy-Paste | Path B: Managed Cloud GPU Blender Farm + Single-Vendor Cloud IDE | Path C (Recommended): Open-Source Closed-Loop Embodied, Rust Physics & Portable Capsule Stack (`Luban` + `minimail` + `bonedry` + `agent-capsule`) |
| :--- | :--- | :--- | :--- |
| **Embodied Task Planning & Local Failure Recovery** | Open-loop action prediction; a single slip derails the entire episode | Full cloud replanning from scratch with multi-second latency | **`Luban` (`Apache-2.0`, atomic-skill task graph + independent verifier + node retry/branch revision + multiscale memory)** |
| **Multi-Account Email & Agent Collaboration** | `$30/user/mo` Superhuman seats without native CLI agent draft staging | Direct Gmail API auto-send risking accidental external emails | **`minimail` (`MIT`, unified keyboard inbox + Claude Code/Codex draft staging + 10s send undo)** |
| **Agentic 3D/2D Rigging, Cloth & Kinematics** | Fragile `1–2 GB` Blender + Maya + PyBullet glue; URDF drops closed loops | Expensive cloud GPU nodes running headless Blender | **`bonedry` (`MIT`, `1.5MB` pure-Rust/WASM zero-GPU binary + MJCF closed-loop gears/pistons + 8-frame PNG MCP)** |
| **Cross-Harness & Cross-Device Session Mobility** | Re-explaining context across Claude Code and Codex burns massive tokens | Locked into a single vendor's cloud container | **`agent-capsule` (`MIT`, zero-token living session handoff across Claude Code, Codex, DSH, Pi & Antigravity)** |
| **45-Person Team Monthly TCO** | **`$9,700.00/mo`** (`$5,400.00` SaaS/tokens + `43.0h [$4,300.00]` labor) | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h [$770.00]` ops) | **`$300.00/mo`** (`$60.00` infra + `2.40h [$240.00]` ops, **`-96.91%` net savings**) |

---

## ② 🎯 Architect & Customer Deep-Dive Q&A

### Q1: What concrete engineering bottlenecks do these four projects solve, and when should enterprises choose them over cloud PaaS?
- **Plain-English Breakdown**:
  1. **`Luban-Agents/Luban` (Observable Closed-Loop Task Graph for Embodied Agents)**: Embodied robots in tabletop, kitchen, laboratory, or dual-arm setups frequently fail when an action policy assumes success without checking physical reality. `Luban` connects planning, atomic-skill execution, an **independent verifier**, and **multiscale spatial memory** through a structured task graph—enabling local retries, intra-node replanning, and selective branch revision upon local failure while screening candidate experiences via paired evaluation records.
  2. **`riseandignite/minimail` (Keyboard-First Multi-Account Gmail Client for Humans & Coding Agents)**: Operators juggling multiple Gmail accounts get `⌘K` command search, batch archive/snooze (`x`), multi-step undo (`z`), automatic follow-up resurfacing if nobody replies, a **10-second undo-send buffer**, and native agent integration allowing Claude Code or Codex to search threads and stage drafts for human inspection.
  3. **`wrong-nebula/bonedry` (1.5MB Pure-Rust/WASM Headless 3D/2D Rigging, Kinematics & Cloth Engine with 4-Tool MCP)**: Traditional agentic 3D pipelines require `1–2 GB` of Blender + Rigify + PyBullet dependencies, suffer from "candy-wrapper" Linear Blend Skinning (LBS) collapse, silently drop closed-loop URDF linkages, and miss mid-frame collisions. `bonedry` (`bonedry-3d`) compiles to a **`1.5 MB` native binary or `693 KB` gzipped WASM** with zero GPU dependencies, providing declarative `BoneDry-Pipe` syntax, an **MJCF-superset 3D+2D constraint graph** (gears, pistons, tendons, closed-loop linkages), Geodesic Voxel + Le & Hodgins CoR skinning, XPBD cloth/hair, swept continuous collision detection (CCD), `O(1)` Copy-on-Write snapshots, and a built-in **8-frame contact-sheet PNG renderer** exposed via a 4-tool MCP server.
  4. **`agentcapsule/agent-capsule` (Zero-Token Living Session Portability Across Any Agent Harness)**: Static `AGENTS.md` and `SKILL.md` files only share instructions, not the in-progress task state. `agent-capsule` implements the **Interoperable Context** specification to extract a living session—conversation history, tool trace, active skills, and uncommitted workspace files—from Claude Code, Codex, DeepSeek Harness (`DSH`), Pi, or Antigravity and resume it on another harness or remote server with zero re-prompting tokens.
- **Selection Boundary**:
  - **Choose Commercial SaaS / Cloud GPU Farms (Path A/B)** when producing photorealistic ray-traced cinema finals in Maya/Blender or managing enterprise-wide Microsoft 365 Exchange compliance archives.
  - **Choose the Self-Hosted Open-Source Stack (Path C)** when building closed-loop embodied agents, running fast CPU/WASM 3D rigging and physics verification inside AI agent loops, moving active coding sessions across CLI harnesses and servers without burning context tokens, and staging multi-account Gmail drafts safely (`-96.91%` TCO reduction).

### Q2: How do these four components fit together in a 5-layer enterprise architecture?
- **5-Layer Enterprise Integration Architecture**:
  1. **L1 Developer & Operator Plane**: Engineers working across laptops and servers (Claude Code / Codex / Pi), robotics simulation engineers, and multi-inbox operators.
  2. **L2 Session Portability & Safety Gate**: `agent-capsule` serializes and restores living sessions across harnesses while stripping local secrets; `minimail` enforces draft-only staging and a 10-second send undo window.
  3. **L3 Core Execution & Simulation Plane**: Runs the `Luban` task-graph orchestrator, `bonedry` 4-tool Rust/WASM MCP server, and `minimail` local mail sync.
  4. **L4 Verification & Artifact Plane**: `bonedry` renders zero-GPU 8-frame contact-sheet PNGs and `O(1)` CoW physics snapshots; `Luban` runs independent post-action verification and updates multiscale spatial memory.
  5. **L5 Telemetry & FinOps Plane**: Tracks cross-harness token savings, swept CCD collision metrics, and embodied node completion rates.

### Q3: What are the key trade-offs and implementation guardrails?
- **Strengths**:
  - **Extreme Footprint Reduction**: Replacing a `2 GB` GPU-bound Blender/PyBullet stack with a `1.5 MB` deterministic Rust/WASM binary (`bonedry`) unlocks instant 3D rigging and physics inside serverless containers and browser sandboxes.
  - **Closed-Loop Verification & Continuity**: Every layer verifies state before advancing (`Luban` verifier, `bonedry` 8-frame contact sheet, `minimail` draft review, `agent-capsule` checkpointing).
- **Limitations & Guardrails**:
  - **Workspace Path Normalization in `agent-capsule`**: When migrating a capsule from a macOS laptop to a Linux server, ensure workspace file paths are rewritten relative to the repository root and exclude `.env` or OS keychain credentials.
  - **OAuth Credential Isolation in `minimail`**: Keep multi-account Gmail tokens inside the local OS keychain and restrict external agents to draft creation rather than autonomous sending on sensitive executive accounts.

---

## ③ 🧭 Visual Diagrams (Decision Tree + 5-Layer Architecture + Cross-Harness Simulation Sequence)

### 3.1 Embodied Loops, Agent Mail, Headless Rust 3D Physics & Capsule Mobility Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agentic Engineering, 3D Simulation & Ops Requirement"] --> B{"Primary Architectural Bottleneck?"}
    B -- "Embodied Robot Policy Fails Without Post-Action Verification" --> C["Deploy Luban-Agents/Luban (Apache-2.0)<br/>Task Graph + Independent Verifier + Multiscale Memory"]
    B -- "Multi-Account Gmail Triage & Safe AI Agent Draft Staging" --> D["Deploy riseandignite/minimail (MIT)<br/>Keyboard Multi-Inbox + Agent Drafts + 10s Send Undo"]
    B -- "Headless 3D/2D Rigging, Closed-Loop Kinematics & Cloth in Agent Loops" --> E["Deploy wrong-nebula/bonedry (MIT)<br/>1.5MB Pure-Rust/WASM + MJCF Superset + 8-Frame PNG MCP"]
    B -- "Context Loss Switching Between Claude Code, Codex, DSH & Servers" --> F["Deploy agentcapsule/agent-capsule (MIT)<br/>Zero-Token Living Session & Workspace Migration"]
    B -- "Cinema Path-Tracing Finals or Enterprise Exchange Journaling" --> G["Choose Cloud GPU Render Farms or Microsoft Purview"]
```

### 3.2 Enterprise 5-Layer Integration Reference Architecture

```mermaid
flowchart TB
    subgraph L1["L1: Developer & Operator Plane"]
        D1["Multi-Harness Engineers (Laptop ⇄ Server)"]
        D2["Multi-Inbox Executive & Support Ops"]
        D3["Embodied AI & 3D Simulation Engineers"]
    end

    subgraph L2["L2: Portability & Safety Gate"]
        CAP["agent-capsule Mobility Layer (MIT)<br/>Claude Code ⇄ Codex ⇄ DSH ⇄ Pi Zero-Token Resume"]
        MGATE["minimail Safety Gate (MIT)<br/>Agent Draft Staging + 10s Undo Send"]
    end

    subgraph L3["L3: Core Execution & Headless Physics Plane"]
        LUBAN["Luban Embodied Framework (Apache-2.0)<br/>Plan · Execute · Verify · Multiscale Memory"]
        BONE["BoneDry Rust/WASM Engine (MIT)<br/>BoneDry-Pipe + Closed-Loop MJCF + XPBD Cloth MCP"]
    end

    subgraph L4["L4: Deterministic Verification & Artifact Plane"]
        V1["BoneDry Zero-GPU 8-Frame Contact-Sheet PNG + O(1) CoW Snapshot"]
        V2["Luban Independent Verifier + Paired Experience Screening"]
    end

    subgraph L5["L5: Observability & FinOps Governance Plane"]
        OBS["OpenTelemetry Traces + Saved Context Tokens + Grasp/Collision SLA"]
    end

    D1 --> CAP --> LUBAN & BONE
    D2 --> MGATE
    D3 --> LUBAN & BONE
    BONE --> V1 --> LUBAN
    LUBAN --> V2 --> OBS
    MGATE --> OBS
```

### 3.3 Cross-Harness Session Handoff & Closed-Loop 3D/Embodied Verification Sequence

```mermaid
sequenceDiagram
    autonumber
    participant Eng as Engineer (Laptop -> Remote Server)
    participant Cap as agent-capsule (Living Context)
    participant Agent as Coding Agent (Claude Code -> Codex)
    participant Bone as wrong-nebula/bonedry (4-Tool Rust MCP)
    participant Luban as Luban-Agents/Luban (Closed-Loop Verifier)

    Eng->>Agent: Author dual-arm linkage & grasp animation in BoneDry-Pipe on laptop Claude Code
    Agent->>Bone: Invoke BoneDry MCP for closed-loop MJCF kinematics & swept CCD collision check
    Bone-->>Agent: Return zero-GPU 8-frame contact-sheet PNG & telemetry
    Eng->>Cap: Pack living session (history, tool trace, uncommitted workspace) before commuting
    Cap-->>Agent: Resume session inside remote server Codex harness with zero re-prompting tokens
    Agent->>Luban: Register verified grasp skill into Luban task graph with independent verifier criteria
    Luban-->>Eng: Execute closed-loop episode and persist validated experience to multiscale memory
```

---

## ④ 📊 Peer Open-Source vs. Commercial SaaS & Cloud PaaS Decision Matrix

| Dimension | `Luban-Agents/Luban` | `riseandignite/minimail` | `wrong-nebula/bonedry` | `agentcapsule/agent-capsule` | Legacy GUI Stack / Commercial SaaS (Blender+PyBullet / Superhuman) | Managed Cloud PaaS (Cloud GPU + Single-Vendor Cloud IDE) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / Velocity** | `★ 108` (`15★/d`, `stars_today: not_measured`) | `★ 106` (`11★/d`, `stars_today: not_measured`) | `★ 106` (`11★/d`, `stars_today: not_measured`) | `★ 103` (`8★/d`, `stars_today: not_measured`) | Proprietary SaaS / GB-scale desktop stack | Metered cloud compute |
| **License** | **`Apache-2.0`** | **`MIT`** | **`MIT`** | **`MIT`** | Proprietary or mixed | Cloud service terms |
| **Core Stack** | Python + Task Graph + Verifier | TypeScript + Multi-Gmail + Agent API | Pure Rust (`1.5MB` Native / `693KB` WASM) + MCP | TypeScript + `Interoperable Context` | `1–2 GB` Python/C++ GUI apps | Cloud GPU VMs + Container IDEs |
| **Primary Use Case** | Composable embodied agent planning, verification & memory | Keyboard-driven multi-Gmail inbox & safe AI draft staging | Headless 3D/2D rigging, closed-loop kinematics, cloth & 8-frame PNG MCP | Zero-token session & workspace migration across harnesses | Manual 3D animation & paid personal inbox | Cloud simulation & single-vendor cloud coding |
| **Footprint & Speed** | **Lightweight (Node-level local retry)** | **Instant local keyboard UI** | **Ultra-light (`1.5MB`, zero GPU)** | **Instant state restore (0 tokens)** | Heavy (`1–2 GB` deps, slow startup) | Medium (Cloud GPU provisioning) |
| **Ops Complexity** | Low (Modular task graph) | Very Low (Local client) | Very Low (Single binary / WASM) | Very Low (CLI / NPX package) | High (Fragile URDF/glTF glue scripts) | Medium-High (Cluster image maintenance) |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO Comparison & 7-Card Report Mapping

### 5.1 45-Person Embodied AI, 3D Simulation & Agent Engineering Team FinOps TCO Model (`provenance: synthetic`, `independently_reproduced=false`)
- **Team Baseline**: 45-person embodied AI, 3D physics simulation, and multi-agent engineering team at a blended rate of **`$100.00/h`**.
- **Path A (Commercial Email/3D SaaS Seats + Cross-Harness Re-Prompting Token Spend + Legacy Blender/URDF Glue Debugging)**:
  - Commercial productivity seats, cloud rendering credits, and repeated context re-ingestion tokens across harnesses: **`$5,400.00/mo`**
  - Debugging broken URDF closed-loop linkages, fixing LBS skinning collapse, and manually syncing uncommitted work across machines: `43.0h/mo × $100.00/h =` **`$4,300.00/mo`**
  - **Path A Monthly Total**: `$5,400.00 + $4,300.00 =` **`$9,700.00/mo`** (**`$116,400.00/yr`**)
- **Path B (Managed Cloud GPU Blender Farm + Cloud Dev Environments)**:
  - Cloud GPU instances and hosted devbox compute: **`$1,680.00/mo`**
  - Container image maintenance and workspace sync labor: `7.7h/mo × $100.00/h =` **`$770.00/mo`**
  - **Path B Monthly Total**: `$1,680.00 + $770.00 =` **`$2,450.00/mo`** (**`$29,400.00/yr`**, saving **`$7,250.00/mo`** or **`-74.74%`** vs. Path A)
- **Path C (Self-Hosted `Luban` + `minimail` + `bonedry` Rust MCP + `agent-capsule` Stack)**:
  - Encrypted artifact storage for session capsules & headless CI runners: **`$60.00/mo`**
  - Monthly harness adapter updates & skill graph maintenance labor: `2.40h/mo × $100.00/h =` **`$240.00/mo`**
  - **Path C Monthly Total**: `$60.00 + $240.00 =` **`$300.00/mo`** (**`$3,600.00/yr`**)
  - **Net Savings vs. Path A**: `$9,700.00 - $300.00 =` **`$9,400.00/mo`** (**`-96.91%`**, or **`$112,800.00/yr`**)

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Legacy 3D/SaaS + Re-Prompting", "CostCategory": "SaaS & Token Spend", "MonthlyUSD": 5400 },
      { "Architecture": "Path A: Legacy 3D/SaaS + Re-Prompting", "CostCategory": "Engineering & Rework Labor ($100/h)", "MonthlyUSD": 4300 },
      { "Architecture": "Path B: Managed Cloud GPU + Cloud IDE", "CostCategory": "SaaS & Token Spend", "MonthlyUSD": 1680 },
      { "Architecture": "Path B: Managed Cloud GPU + Cloud IDE", "CostCategory": "Engineering & Rework Labor ($100/h)", "MonthlyUSD": 770 },
      { "Architecture": "Path C: Luban + BoneDry + Capsule Stack", "CostCategory": "SaaS & Token Spend", "MonthlyUSD": 60 },
      { "Architecture": "Path C: Luban + BoneDry + Capsule Stack", "CostCategory": "Engineering & Rework Labor ($100/h)", "MonthlyUSD": 240 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 45-Person Embodied AI, 3D Rigging & Agent Ops TCO by 96.91% ($9,700 to $300/mo)",
    "subtitle": "Monthly cost breakdown in USD (synthetic model, independently_reproduced=false)",
    "encodings": {
      "x": "Architecture",
      "y": "MonthlyUSD",
      "color": "CostCategory"
    }
  }
}
```

### 5.2 7-Card 4:5 Visual Report Mapping (`workshops/github-trending-radar/cards.en.html`)
- **Card 1 (Overview & Workbench)**: Highlights how the `R1162` 4-repo stack unifies closed-loop embodied execution, 1.5MB pure-Rust 3D physics, and zero-token cross-harness session capsules.
- **Card 2 (Single-Case Deep Dive)**: Walks through `wrong-nebula/bonedry` compiling declarative `BoneDry-Pipe` rigs into 8-frame contact-sheet PNGs without a GPU.
- **Card 3 (Evaluation Matrix)**: Benchmarks `Luban` local retry recovery, `bonedry` closed-loop MJCF accuracy vs. Blender 5.3.0, `agent-capsule` 5-harness migration fidelity, and `minimail` draft safety.
- **Card 4 (Under the Hood)**: Contrasts `bonedry` 4-tool MCP schemas with `agent-capsule` living-session manifests.
- **Card 5 (Robustness Check)**: Tests `bonedry` swept CCD under high-velocity dual-weapon animations and `Luban` selective branch revision under sensor occlusion.
- **Card 6 (Latency)**: Compares headless Blender startup + render (`14.2 s`) vs. `bonedry` zero-GPU contact-sheet PNG generation (`< 180 ms`).
- **Card 7 (My Take)**: Lists `✅ Good fit` vs. `⛔ Not for (photorealistic ray-traced movie finals)`, backed by `Apache-2.0` and `MIT` licenses.

---

## ⑥ 🛠️ Enterprise Architecture Review Checklist

- [ ] **Independent Post-Action Verifier Contracts (`Luban`)**: Does every atomic skill node in `Luban-Agents/Luban` define explicit multiview completion criteria and bounded local retry counts before escalating to branch revision?
- [ ] **Draft-Only Agent Email Policy & 10s Undo (`minimail`)**: Are coding agents connected to `riseandignite/minimail` restricted to staging drafts for human review, with the 10-second undo-send window enabled across all linked Gmail accounts?
- [ ] **Zero-GPU 8-Frame Contact-Sheet Verification (`bonedry`)**: Have you integrated `wrong-nebula/bonedry`'s built-in 8-frame contact-sheet PNG renderer into your CI and agentic 3D pipelines to catch skinning collapse and mid-frame collisions without provisioning GPU runners?
- [ ] **Secret Redaction on Capsule Export (`agent-capsule`)**: Are `.env` files, API keys, and OS keychain tokens automatically excluded before `agentcapsule/agent-capsule` serializes a living workspace for cross-host migration?
- [ ] **Repo-Relative Path Normalization**: When resuming an `agent-capsule` bundle across macOS and Linux environments, are tool-trace file references rewritten to repository-relative paths?
