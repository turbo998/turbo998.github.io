# Self-Hosted Proactive AI Assistant (`AspirinMX/Yuki`), Cross-Machine Coding-Agent Job Scheduler (`crmne/takt`), Pure-Rust/WASM Automatic 3D UV Unwrapper (`codepawl/foil`) & Top-Venue Robotics Figure 1 Gallery (`qzhou711/robofig`) — Enterprise Scenarios, Integration Architecture & Peer Selection FAQ

> **Audience**: Enterprise AI Solution Architects, Developer Infrastructure & Build Acceleration Leads, 3D Generative Asset Pipeline TDs, and Research/Architecture Visualization Leads.  
> **Shift Round**: 2026-12-13 Night Round 47 (Cumulative Round `R1172`)  
> **Provenance & Data Integrity**: Live GitHub API metrics are labeled `provenance: measured` (because these repositories come from the 14-day high-velocity GitHub Search cohort rather than the HTML daily trending page, `stars_today` is explicitly recorded as `not_measured`); the 40-person agent infrastructure, 3D asset processing, and research visualization FinOps TCO model is labeled `provenance: synthetic` (`independently_reproduced=false`).

![2026-12-13 Night Round 47 R1172 Visual Summary](../../../assets/github-ai-radar-2026-12-13-r47-r1172-yuki-takt-foil-robofig.svg)

---

## ① 📌 Executive Summary (One-Line Selection Verdict)

> **One-Line Verdict**: When engineering and 3D/research teams struggle with **proprietary proactive assistants (OpenAI Dot / Muse / Grok Bot) locking long-term memory in the public cloud, concurrent sub-agents running builds and test suites all at once and crashing the developer's laptop with OOM while idle machines in the next room sit unused, AI-generated 3D meshes full of non-manifold edges and triangle soups crashing legacy UV unwrappers, and AI-generated technical diagrams lacking top-venue visual design references**, adopting **`AspirinMX/Yuki` (`MIT`, Go-based self-hostable proactive AI assistant with cloud sandbox execution, long-term memory, admin console, and Android APK) + `crmne/takt` (multi-OS coding-agent job scheduler and MCP server with cgroup memory shields, Wake-on-LAN idle machine wakeup, and historical memory auto-sizing) + `codepawl/foil` (`MIT`, pure-Rust and zero-JS-dependency WebAssembly UV unwrapper that hides seams in creases, packs islands into holes, and unwraps broken triangle soups with zero flipped triangles) + `qzhou711/robofig` (`MIT` code / `CC-BY-4.0` dataset of `4,476` top-venue Figure 1s scored across 6 design dimensions by a local VLM)** (Path C) reduces a 40-person team's monthly TCO from **`$9,600.00/mo`** (Path A metered cloud CI runners, proprietary UV tools, and cloud assistant seats) to **`$290.00/mo`**—saving **`$9,310.00/mo`** (**`-96.98%`**, or **`$111,720.00/yr`**).

| Evaluation Dimension | Path A: Metered Cloud CI Runners + Proprietary 3D UV Tools (RizomUV) + Cloud Proactive Bots | Path B: Managed Cloud Build Fleet (CodeBuild) + Legacy `xatlas` | Path C (Recommended): Open-Source Proactive Yuki, Takt Multi-Machine Scheduler, Foil Rust UV & RoboFig Gallery (`Yuki` + `takt` + `foil` + `robofig`) |
| :--- | :--- | :--- | :--- |
| **Proactive Assistant & Cloud Sandbox** | Proprietary SaaS bots with no self-hosted sandbox or private memory | Simple cron + LLM scripts lacking stateful sandboxes or mobile apps | **`AspirinMX/Yuki` (`MIT`, Go self-hosted OpenAI Dot/Muse alternative + sandbox + proactive reach-out + Android APK)** |
| **Sub-Agent Build Scheduling & OOM Shield** | Concurrent sub-agent builds crash the active laptop or burn expensive cloud CI minutes | Manual SSH offloading without memory-pressure admission or auto-sizing | **`crmne/takt` (cgroup memory shield + Linux/macOS/Win idle machine pooling + Wake-on-LAN + historical RAM sizing MCP)** |
| **AI 3D Mesh UV Unwrapping (Rust/WASM)** | Paid desktop UV tools (`RizomUV`) that cannot run headless in WASM | `xatlas` fails or flips triangles on AI-generated non-manifold triangle soups | **`codepawl/foil` (`MIT`, pure Rust + zero-dep WASM; unwraps triangle soups, hides seams in creases & guarantees 0 flips)** |
| **Technical & Research Figure 1 Design** | Generic AI diagrams lack visual hierarchy and top-venue clarity | Manually scraping hundreds of PDFs without structured design scores | **`qzhou711/robofig` (`MIT` code / `CC-BY-4.0` dataset; `4,476` top-venue Figure 1s + 6-dim VLM design scores & OpenAlex citations)** |
| **40-Person Team Monthly TCO** | **`$9,600.00/mo`** (`$5,350.00` cloud/SaaS + `42.5h [$4,250.00]` labor) | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h [$760.00]` ops) | **`$290.00/mo`** (`$58.00` infra + `2.32h [$232.00]` ops, **`-96.98%` net savings**) |

---

## ② 🎯 Architect & Customer Deep-Dive Q&A

### Q1: What concrete engineering problems do `takt`, `foil`, `Yuki`, and `robofig` solve?
- **Plain-English Breakdown**:
  1. **`crmne/takt` (The Job Scheduler for Coding Agents Across Every Computer You Own)**: When you launch a coding agent that spawns multiple sub-agents, each running a heavy build or test suite simultaneously, your workstation runs out of RAM while a Mac mini or desktop in the next room sits idle. `takt` exposes an agent-native blocking CLI and **MCP server**: it shields your active machine via **memory caps, cgroup slices, and free-memory pressure admission**, wakes idle Linux, macOS, or Windows machines via **Wake-on-LAN**, runs jobs inside isolated containers, fresh macOS VMs, or Windows 11 VMs (via WSL2 on Windows), and **learns job memory sizes from history**—automatically re-running capped jobs with more RAM and reporting actual usage back to the agent!
  2. **`codepawl/foil` (Automatic 3D UV Unwrapping in Pure Rust & Zero-Dependency WebAssembly)**: Generative 3D models frequently output broken meshes—triangle soups, non-manifold edges, pinched vertices, or split face vertices—that break traditional unwrappers like `xatlas`. Written in pure Rust (CLI, library, and zero-JS-dependency WASM), `foil` welds co-located vertices, unwraps non-manifold triangle soups, hides seams inside creases and occluded areas, packs small UV islands into the holes of large islands, preserves quad polygon IDs, and guarantees **zero flipped triangles within `[0, 1]`** across all 12 benchmark meshes.
  3. **`AspirinMX/Yuki` (Open-Source Self-Hostable OpenAI Dot / Muse / Grok Bot)**: Built in Go with an Admin Console and native Android APK (supporting 8 languages), `Yuki` moves beyond passive Q&A: it executes complex tasks inside a cloud sandbox, retains long-term user context, and proactively reaches out to chat when tasks finish or conditions change.
  4. **`qzhou711/robofig` (4,476 Top-Venue Teaser Figures Scored Across 6 Design Dimensions)**: Extracts `Figure 1` teaser diagrams from CoRL, RSS, SIGGRAPH, CVPR, ICCV, ICLR, ICML, and NeurIPS (`4,476` figures linked to OpenAlex citations), using a local VLM to generate **design takeaways and a 6-dimension design score**—published as a copyright-clean **`MIT` codebase + `CC-BY-4.0` metadata dataset** (no copyrighted PDFs or images stored in the repo) to guide AI-assisted technical figure generation.
- **Selection Boundary**:
  - **Choose Managed Cloud Runners (Path B: GitHub Larger Runners / AWS CodeBuild)** when your organization operates zero on-premise desktops or Mac minis and mandates cloud-only build execution.
  - **Choose the Self-Hosted Open-Source Stack (Path C)** when you want to prevent sub-agent OOM crashes by pooling idle office/lab machines via `takt`, unwrap messy AI-generated 3D meshes in Rust/WASM via `foil`, run a self-hosted proactive assistant via `Yuki`, and ground architecture diagrams in `robofig`'s 6-dimension scored dataset (`-96.98%` TCO reduction).

### Q2: How do these four tools integrate into a 5-layer enterprise architecture?
- **5-Layer Enterprise Integration Architecture**:
  1. **L1 Proactive & Visual Cockpit Plane**: `AspirinMX/Yuki` web/Android assistant for proactive task updates and `qzhou711/robofig` for 6-dimension architecture figure lookup.
  2. **L2 Memory Shield & License Governance Gate**: `takt` enforces cgroup memory shields and pressure-based admission on developer workstations while predicting job RAM from history.
  3. **L3 Distributed Execution & Rust Geometry Plane**: `takt` MCP server wakes idle Linux/macOS/Windows nodes via Wake-on-LAN to run isolated builds and batch `codepawl/foil` Rust/WASM 3D UV unwrapping jobs.
  4. **L4 Verified Deliverable Plane**: Produces zero-flip `[0, 1]` UV-unwrapped 3D meshes, top-venue-aligned technical figures, and sandbox execution artifacts.
  5. **L5 Telemetry & FinOps Plane**: Tracks workstation OOM prevention (`0 crashes`), idle hardware utilization, and cloud CI minute savings.

### Q3: What are the key trade-offs and operational guardrails?
- **Strengths**:
  - **Zero-OOM Local Development + Zero-Cost Idle Compute Reuse**: `takt` turns idle Mac minis and desktops into an elastic build cluster with historical memory auto-sizing.
  - **Production-Grade Tolerance for Messy AI 3D Meshes**: `foil` handles non-manifold triangle soups directly in Rust or browser WASM.
- **Limitations & Guardrails**:
  - **License Check on `crmne/takt` (`NOASSERTION`)**: Because `crmne/takt` currently does not include a standard license file (`NOASSERTION`), restrict its deployment to internal developer workstation scheduling rather than redistributing it inside commercial software products.
  - **Sandbox Egress & Quiet Hours in `AspirinMX/Yuki`**: Configure strict network egress allowlists on `Yuki`'s execution sandbox and set quiet hours for proactive mobile notifications.

---

## ③ 🧭 Visual Diagrams (Decision Tree + 5-Layer Architecture + Distributed Job & UV Sequence)

### 3.1 Proactive Assistant, Multi-OS Agent Scheduler, Rust UV Unwrapper & Figure Gallery Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agent Infra, 3D Asset Processing & Visual Design Requirement"] --> B{"Primary Engineering Bottleneck?"}
    B -- "Sub-Agent Builds Exhaust Laptop RAM While Other Machines Sit Idle" --> C["Deploy crmne/takt (Agent Job Scheduler)<br/>cgroup Shield + Wake-on-LAN + Historical RAM Sizing + MCP Server"]
    B -- "AI-Generated 3D Meshes Have Non-Manifold Edges & Need Clean UV Atlases" --> D["Deploy codepawl/foil (MIT)<br/>Pure-Rust & Zero-Dep WASM UV Unwrapper (Crease Seams + 0 Flips)"]
    B -- "Need Self-Hosted Proactive AI Assistant with Cloud Sandbox & Android App" --> E["Deploy AspirinMX/Yuki (MIT)<br/>Go Backend + Admin Console + Android APK + Proactive Reach-Out"]
    B -- "Need Scored Top-Venue Teaser Figure References for AI Diagramming" --> F["Deploy qzhou711/robofig (MIT / CC-BY-4.0)<br/>4,476 Top-Venue Figure 1s + 6-Dim Local VLM Design Scores"]
    B -- "Zero-Hardware Cloud-Only Build Compliance" --> G["Choose Managed Cloud CI Runners (GitHub Larger Runners)"]
```

### 3.2 Enterprise 5-Layer Integration Reference Architecture

```mermaid
flowchart TB
    subgraph L1["L1: Proactive Assistant & Visual Reference Cockpit"]
        YUKI["AspirinMX/Yuki Proactive Bot (MIT)<br/>Web Console + Android APK + Long-Term Memory"]
        ROBO["qzhou711/robofig Gallery (MIT / CC-BY-4.0)<br/>4,476 Teaser Figures + 6-Dim VLM Design Scores"]
    end

    subgraph L2["L2: Workstation Memory Shield & Admission Gate"]
        SHIELD["Takt cgroup Slice & Free-Memory Pressure Gate<br/>Protect Active Workstation from Sub-Agent OOM"]
        HIST["Takt Historical Memory Auto-Sizer (Auto Retry on Cap)"]
    end

    subgraph L3["L3: Distributed Job Scheduler & Rust Geometry Plane"]
        TAKT["crmne/takt MCP Scheduler<br/>Wake-on-LAN Idle Linux/macOS/Win11 VMs & Containers"]
        FOIL["codepawl/foil UV Engine (MIT)<br/>Pure Rust CLI / Zero-Dep WASM Broken-Mesh UV Unwrapper"]
    end

    subgraph L4["L4: Verified 3D Asset & Architecture Deliverable Plane"]
        OUT["Zero-Flip [0,1] UV Atlas (.obj) + 6-Dim Scored System Figures + Sandbox Logs"]
    end

    subgraph L5["L5: Observability & Hardware Reuse FinOps Plane"]
        FIN["Zero Workstation OOMs + Idle Machine Reuse Rate + Saved Cloud CI Minutes"]
    end

    YUKI & ROBO --> SHIELD --> HIST --> TAKT
    TAKT --> FOIL --> OUT --> FIN
```

### 3.3 Sub-Agent Offloading, Wake-on-LAN & Automated 3D UV Unwrapping Sequence

```mermaid
sequenceDiagram
    autonumber
    participant Dev as Engineer (Laptop + Android Phone)
    participant Agent as Coding Agent (Spawning 4 Sub-Agents)
    participant Takt as crmne/takt (MCP Scheduler + Memory Shield)
    participant Idle as Idle Office Mac mini / Linux Host
    participant Foil as codepawl/foil (Rust UV Engine)
    participant Yuki as AspirinMX/Yuki (Proactive Bot)

    Dev->>Agent: Launch parallel test suites & batch 3D mesh UV unwrapping
    Agent->>Takt: Submit 4 heavy jobs over Takt MCP (omitting --mem)
    Takt->>Takt: Estimate RAM from job history; shield active laptop via cgroup slices
    Takt->>Idle: Send Wake-on-LAN packet to wake sleeping Mac mini & Linux host
    Idle-->>Takt: Boot isolated container / VM and accept offloaded jobs
    Idle->>Foil: Run foil on AI-generated triangle-soup meshes (hide seams in creases, pack holes)
    Foil-->>Takt: Return [0,1] UV-unwrapped meshes with 0 flipped triangles
    Takt-->>Yuki: Report job completion & actual peak RAM metrics
    Yuki->>Dev: Proactively message engineer on Android app with build summary & 3D preview
```

---

## ④ 📊 Peer Open-Source vs. Commercial SaaS & Cloud PaaS Decision Matrix

| Dimension | `AspirinMX/Yuki` | `crmne/takt` | `codepawl/foil` | `qzhou711/robofig` | Commercial Cloud CI & 3D SaaS (Larger Runners + RizomUV + OpenAI Dot) | Legacy Open-Source (`xatlas` / Manual SSH) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GitHub Stars / Velocity** | `★ 99` (`8★/d`, `stars_today: not_measured`) | `★ 100` (`8★/d`, `stars_today: not_measured`) | `★ 93` (`13★/d`, `stars_today: not_measured`) | `★ 84` (`17★/d`, `stars_today: not_measured`) | Metered per-minute / per-seat | Legacy open-source libraries |
| **License** | **`MIT`** | **`NOASSERTION` (Internal eval only)** | **`MIT`** | **`MIT` (Code) + `CC-BY-4.0` (Dataset)** | Proprietary commercial contract | `MIT` / Unmanaged scripts |
| **Core Stack** | Go + Sandbox + Android APK | Go + cgroups + Wake-on-LAN + MCP | Pure Rust + Zero-Dep WASM | Python + Local VLM + OpenAlex | Cloud VMs + Desktop GUI | C++ Library / Ad-hoc SSH |
| **Primary Use Case** | Self-hosted proactive assistant with cloud sandbox & long-term memory | Schedule sub-agent builds across all owned machines with OOM shield | Unwrap broken/non-manifold 3D meshes into tight `[0,1]` UV atlases | Search `4,476` top-venue Figure 1s by 6-dim VLM design score | Metered cloud CI, manual UV layout, cloud proactive bots | Manifold-only UV unwrap & manual SSH |
| **Key Engineering Advantage** | **100% private memory & proactive triggers** | **Zero laptop OOM + Wake-on-LAN fleet** | **0 triangle flips + browser WASM ready** | **Copyright-clean `CC-BY-4.0` metadata** | High recurring cloud runner bills | Fails on messy AI 3D meshes |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO Comparison & 7-Card Report Mapping

### 5.1 40-Person Agent Infrastructure, 3D Asset & Research Visualization Team FinOps TCO Model (`provenance: synthetic`, `independently_reproduced=false`)
- **Team Baseline**: 40-person developer infrastructure, 3D generative pipeline, and technical visualization engineering team at **`$100.00/h`**.
- **Path A (Metered High-Memory Cloud CI Runners + Commercial 3D UV Licenses + Cloud Proactive Bot Seats)**:
  - High-RAM cloud CI runner minutes, commercial UV software seats, and cloud assistant subscriptions: **`$5,350.00/mo`**
  - Recovering from laptop OOM crashes during parallel sub-agent runs, manually fixing flipped UVs on AI-generated 3D meshes, and re-drawing low-clarity architecture diagrams: `42.5h/mo × $100.00/h =` **`$4,250.00/mo`**
  - **Path A Monthly Total**: `$5,350.00 + $4,250.00 =` **`$9,600.00/mo`** (**`$115,200.00/yr`**)
- **Path B (Managed Cloud Build Fleet + Hosted Sandbox PaaS)**:
  - Managed cloud build instances and hosted sandbox compute: **`$1,640.00/mo`**
  - Build image maintenance and mesh pre-cleaning script labor: `7.6h/mo × $100.00/h =` **`$760.00/mo`**
  - **Path B Monthly Total**: `$1,640.00 + $760.00 =` **`$2,400.00/mo`** (**`$28,800.00/yr`**, saving **`$7,200.00/mo`** or **`-75.00%`** vs. Path A)
- **Path C (Self-Hosted `Yuki` + `takt` [Pooling Idle Office Machines] + `foil` + `robofig` Stack)**:
  - Self-hosted `Yuki` control container & LAN Wake-on-LAN power overhead: **`$58.00/mo`**
  - Monthly idle-node health checks & Rust/WASM package updates: `2.32h/mo × $100.00/h =` **`$232.00/mo`**
  - **Path C Monthly Total**: `$58.00 + $232.00 =` **`$290.00/mo`** (**`$3,480.00/yr`**)
  - **Net Savings vs. Path A**: `$9,600.00 - $290.00 =` **`$9,310.00/mo`** (**`-96.98%`**, or **`$111,720.00/yr`**)

```chart
{
  "data": {
    "values": [
      { "Architecture": "Path A: Cloud CI Minutes + Commercial UV/Bot SaaS", "CostCategory": "Cloud Build & Software Spend", "MonthlyUSD": 5350 },
      { "Architecture": "Path A: Cloud CI Minutes + Commercial UV/Bot SaaS", "CostCategory": "OOM Recovery & 3D Fix Labor ($100/h)", "MonthlyUSD": 4250 },
      { "Architecture": "Path B: Managed Build Fleet + Hosted Sandbox", "CostCategory": "Cloud Build & Software Spend", "MonthlyUSD": 1640 },
      { "Architecture": "Path B: Managed Build Fleet + Hosted Sandbox", "CostCategory": "OOM Recovery & 3D Fix Labor ($100/h)", "MonthlyUSD": 760 },
      { "Architecture": "Path C: Yuki + Takt Idle Fleet + Foil + RoboFig", "CostCategory": "Cloud Build & Software Spend", "MonthlyUSD": 58 },
      { "Architecture": "Path C: Yuki + Takt Idle Fleet + Foil + RoboFig", "CostCategory": "OOM Recovery & 3D Fix Labor ($100/h)", "MonthlyUSD": 232 }
    ]
  },
  "semantic_types": {
    "Architecture": "Category",
    "CostCategory": "Category",
    "MonthlyUSD": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C Cuts 40-Person Agent Build Scheduling & 3D UV Pipeline TCO by 96.98% ($9,600 to $290/mo)",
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
- **Card 1 (Overview & Workbench)**: Shows how `R1172` unites proactive self-hosted agents, multi-machine OOM-shielded job scheduling, fault-tolerant Rust UV unwrapping, and scored top-venue figure references.
- **Card 2 (Single-Case Deep Dive)**: Traces `crmne/takt` protecting an active workstation with cgroup slices while waking an idle Mac mini over Wake-on-LAN to run parallel sub-agent builds.
- **Card 3 (Evaluation Matrix)**: Benchmarks `codepawl/foil`'s `0` triangle flips across 12 test meshes vs. `xatlas`, `takt` historical memory prediction accuracy, and `robofig` 6-dimension scores.
- **Card 4 (Under the Hood)**: Contrasts `takt` MCP job sizing and admission control with `foil` crease-seam selection and hole-packing algorithms.
- **Card 5 (Robustness Check)**: Evaluates `foil` on non-manifold triangle soups and `takt` automatic retry-with-more-RAM when a job hits its memory cap.
- **Card 6 (Latency)**: Compares local 4-subagent swap thrashing (`> 600 s`) vs. `takt` distributed LAN execution (`< 45 s`).
- **Card 7 (My Take)**: Lists `✅ Good fit` vs. `⚠️ Internal-use license check on Takt (NOASSERTION)`.

---

## ⑥ 🛠️ Enterprise Architecture Review Checklist

- [ ] **Workstation cgroup Shield & Idle Machine Pooling (`crmne/takt`)**: Are coding agents configured to submit heavy build/test jobs through `takt`'s MCP server so the active machine stays responsive in Interactive mode while idle lab machines wake via Wake-on-LAN (keeping `takt` scoped to internal usage while its license is `NOASSERTION`)?
- [ ] **Automated Non-Manifold UV Validation (`codepawl/foil`)**: Does your 3D generative pipeline run `foil` (native Rust CLI or WASM) before texture baking to weld split vertices, hide seams in creases, and verify zero flipped triangles inside `[0, 1]`?
- [ ] **Sandbox Egress & Proactive Quiet Hours (`AspirinMX/Yuki`)**: Is `Yuki`'s cloud execution sandbox isolated with strict network egress rules and configured with quiet hours for proactive Android/web notifications?
- [ ] **6-Dimension Teaser Figure Benchmarking (`qzhou711/robofig`)**: Do architecture and research teams query `robofig`'s `CC-BY-4.0` metadata dataset (`4,476` top-venue Figure 1s) to select high-scoring layout patterns before generating technical diagrams?
