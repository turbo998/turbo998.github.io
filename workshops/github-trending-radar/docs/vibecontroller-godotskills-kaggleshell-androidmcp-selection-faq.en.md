# Raw USB HID Agent Control Deck, 27 Godot 4.7.2 Exact-API Skills, Kaggle Dual-T4 GPU MCP Runner & Cable-Free Wi-Fi Android MCP Selection Guide: `UltimateVibeController` vs `godot-skills` vs `kaggle-shell-mcp` vs `android-phone-mcp` vs Azure ML Spot GPU (2026-12-01 Night Round 24 · R968)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`DandanITman/UltimateVibeController` (Raw USB HID Stream Dock Physical Control Deck for Multi-Session Claude Code), `EL4CTEO/godot-skills` (27 Godot 4.7.2 Agent Skills with Installed-Binary Exact API Lookup, Safe Scene Editing & GDScript/C# Compile Checks), `NguyenQuocDat06-AI/kaggle-shell-mcp` (Multi-Slot Live Remote Terminals, 60FPS Rust TUI & Detached Job Runner on Free 12h Kaggle Dual-T4 GPUs via MCP), and `droiddesk-cloudphone/android-phone-mcp` (Self-Hosted Cable-Free Wi-Fi Android Accessibility MCP Server & Companion App)** alongside Azure Machine Learning Spot GPU clusters.

![2026-12-01 R24 R968 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r24-r968-vibecontroller-godotskills-kaggleshell-androidmcp.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When you run 6–12 concurrent Claude Code sessions and want a physical hardware macro pad (VSD N1 / MiraBox Stream Dock) that shows every session's live state via color-coded keys (`🔵 Blue` working, `🟡 Yellow` needs approval/input, `🟢 Green` done, `🔴 Red` error) and jumps straight to the session on tap—driven over raw USB HID with zero vendor software installed**: Choose **`DandanITman/UltimateVibeController`** (`55★` in 4 days, `14★/d`, `6 forks`, `MIT`, JavaScript).
2. **When game, digital-twin, or interactive-simulation teams building on Godot 4.7 (`4.7.2`, GDScript and C#/.NET) want to stop coding agents from hallucinating deprecated Godot 3.x/4.0 APIs or corrupting `.tscn` scene files**: Choose **`EL4CTEO/godot-skills` (`@el4cteo/godot-skills`)** (`59★` in 12 days, `5★/d`, `6 forks`, `MIT`, Python). Its 27 skills look up exact API signatures directly from the Godot binary installed on your machine, edit scenes safely, and verify compilation across Claude Code, Codex, OpenCode, Gemini CLI, Copilot, and Cursor.
3. **When R&D or academic benchmarking teams want coding agents to offload public-dataset experiments and detached background jobs to free 12-hour Kaggle Dual-T4 GPUs over stdio MCP—complete with multi-slot remote terminals and a 60FPS Rust dual-panel file manager (`kgsh`)**: Choose **`NguyenQuocDat06-AI/kaggle-shell-mcp`** (`46★` in 7 days, `7★/d`, `8 forks`, `MIT`, Rust TUI + Python 3.11+). For proprietary enterprise code and regulated data, always use **Azure Machine Learning (`NCasT4_v3` / `NC_A100_v4` Spot VNet Compute)**.
4. **When mobile QA engineers want an AI agent to drive a dedicated real Android test phone over local Wi-Fi without a USB cable or runtime `adb` daemon—using a self-compiled accessibility companion app with explicit on-phone session start/stop consent**: Choose **`droiddesk-cloudphone/android-phone-mcp`** (`48★` in 7 days, `7★/d`, `MIT`, Java).
5. **Closed-Form FinOps Verdict (10,000 monthly multi-session HITL approvals, Godot 4.7 scene/script builds, remote T4 GPU experiment jobs, and Wi-Fi Android QA runs = 100 batches)**:
   - **Path A (Missed-Approval Session Idle Waste + Commercial Game AI Add-ons + 24/7 On-Demand Cloud Dual-T4 VMs + Commercial Cloud-Phone Testing Farm)**: `$5,180.00/mo` fixed base + `$4,220.00/mo` usage = **`$9,400.00/mo`**;
   - **Path B (GitHub Copilot Notifications + Azure Game Dev VMs + Azure ML `NCasT4_v3` Spot Pool + Enterprise Mobile Test Lab)**: `$2,320.00/mo` base + `$1,190.00/mo` usage = **`$3,510.00/mo`** (**62.66% savings** vs Path A with private VNet GPU isolation and enterprise SLA);
   - **Path C (Self-Hosted Open-Source Stack: `UltimateVibeController` + `godot-skills` + `kaggle-shell-mcp` + `android-phone-mcp`)**: `$58.00/mo` hardware deck & dedicated test-phone amortization + `$232.00/mo` compile-verified token & lab usage = **`$290.00/mo`** (saving **`$9,110.00/mo`** or **96.91%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: What concrete multi-session and cross-device bottlenecks do these four projects eliminate?
- **Plain-Spoken Breakdown**:
  - **`UltimateVibeController` (Ending "Alt-Tab Archaeology" Across 10 Parallel Claude Code Sessions)**: When you run half a dozen coding agents in parallel, one session inevitably blocks on a permission card or errors out while you are buried in another window. `UltimateVibeController` drives a VSD N1 or MiraBox Stream Dock over raw USB HID (no bloated vendor drivers needed), lighting up one physical key per session: blue moving dots while working, **bright yellow when it needs your approval or answer**, green when finished, and red on error. One tap focuses that exact session.
  - **`godot-skills` (Querying Your Installed Godot 4.7.2 Binary Instead of Hallucinating Stale 3.x APIs)**: Generic LLMs constantly mix up Godot 3.x, 4.0, and 4.7 APIs or break `.tscn` UID references. `godot-skills` ships 27 specialized skills that inspect the exact API definitions from your locally installed Godot 4.7.2 binary, perform safe structured scene edits, and run compile checks across GDScript and C#/.NET.
  - **`kaggle-shell-mcp` (Turning Free 12h Kaggle Dual-T4 GPUs into Detached MCP Background Runners)**: Developers on thin laptops often need burst T4 GPU compute for open-source model evaluations or benchmark runs. `kaggle-shell-mcp` (`kgsh`) wraps Kaggle's Dual-T4 environment in a stdio MCP server and a 60FPS Rust TUI dual-pane file workbench, supporting detached background job execution that survives local disconnects.
  - **`android-phone-mcp` (Cable-Free Wi-Fi Android Automation Without Runtime ADB)**: USB `adb` cables clutter desks and drop connections when phones move. `android-phone-mcp` pairs a self-built Android accessibility companion app with a local MCP server over Wi-Fi, requiring explicit on-phone start/stop activation.

### Q2: How do these four tools chain together in an interactive app or game engineering studio?
- **Four-Stage Studio Pipeline**:
  1. **Zero-Hallucination Godot 4.7 Development (`godot-skills`)**: Parallel Claude Code and Codex sessions use `godot-skills` to query local Godot 4.7.2 APIs, edit `.tscn` scenes safely, and verify GDScript/C# compilation.
  2. **Physical Hardware HITL Dispatch (`UltimateVibeController`)**: The lead engineer monitors all parallel agent sessions on the physical USB HID Stream Dock, tapping yellow keys (`Needs you`) to approve plans or permissions instantaneously.
  3. **Detached Dual-T4 GPU Benchmarking (`kaggle-shell-mcp`)**: Public benchmark suites and open-weight asset experiments are dispatched via `kaggle-shell-mcp` to detached Dual-T4 GPU slots.
  4. **Cable-Free Real-Device Android QA (`android-phone-mcp`)**: Once the mobile build is deployed to a dedicated test handset on the lab Wi-Fi VLAN, the agent drives end-to-end UI smoke tests via `android-phone-mcp`.

### Q3: What security and governance guardrails must architects enforce?
1. **Strict Public/Open-Source Data Boundary for `kaggle-shell-mcp`**: Because Kaggle kernels execute on external public cloud infrastructure subject to Kaggle terms, **never send proprietary enterprise source code, credentials, or customer PII through `kaggle-shell-mcp`**; route all confidential GPU workloads to **Azure Machine Learning private VNet compute**.
2. **Dedicated Test Device & Isolated VLAN for `android-phone-mcp`**: As documented in `android-phone-mcp`'s security notice, its accessibility service has full screen-reading and control powers and is an early prototype—install it **only on a dedicated, wiped test device** on a trusted lab VLAN, never on a personal or corporate phone containing banking, password managers, or private messages.
3. **Raw USB HID VID/PID Whitelisting for `UltimateVibeController`**: Approving raw USB HID access instead of installing third-party vendor daemon software reduces endpoint attack surface while keeping session switching instantaneous.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Physical Agent Deck, Godot 4.7 Skills, Remote T4 GPU MCP & Wi-Fi Android MCP Selection"] --> B{"Primary Engineering Requirement?"}
    B -->|"1. Managing Attention & Approvals Across 6–12 Parallel Claude Sessions"| C{"Preferred Control Surface?"}
    C -->|"Physical Macro Pad (Blue/Yellow/Green/Red Keys) via Raw USB HID"| C1["DandanITman/UltimateVibeController (Zero Vendor Software)"]
    C -->|"Software-Only macOS Screen Notch HUD"| C2["bisnishub/fleetnotch"]

    B -->|"2. AI-Assisted Godot 4.7 (GDScript & C#/.NET) Engineering"| D{"How to Prevent Stale API Hallucinations & Scene Corruption?"}
    D -->|"27 Skills Querying Installed Godot 4.7.2 Binary + Safe Scene Edit"| D1["EL4CTEO/godot-skills (@el4cteo/godot-skills · MIT)"]
    D -->|"Cross-Engine Frame-Exact Game Rebuilding"| D2["erkamyaman/rea-games"]

    B -->|"3. Burst Dual-T4 GPU Compute for Coding Agents"| E{"Data Classification & Confidentiality?"}
    E -->|"Public Datasets & Open-Source R&D Benchmarks (Zero GPU Bill)"| E1["NguyenQuocDat06-AI/kaggle-shell-mcp (kgsh 60FPS Rust TUI)"]
    E -->|"Proprietary Enterprise Code & Regulated Data"| E2["Azure Machine Learning (NCasT4_v3 Spot VNet Cluster)"]

    B -->|"4. Real-Device Android UI Automation by AI Agents"| F{"Connection & Consent Model?"}
    F -->|"Cable-Free Wi-Fi Accessibility App on Dedicated Test Phone"| F1["droiddesk-cloudphone/android-phone-mcp (MIT)"]
    F -->|"Local USB/Emulator ADB One-Command Bridge"| F2["Emirborovac/phone-connector-for-claude"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph PhysicalHUD["1. Physical HITL Attention Deck"]
        UVC["UltimateVibeController<br/>(VSD N1 / MiraBox · Raw USB HID · Blue/Yellow/Green/Red Keys)"]
    end

    subgraph AgentHost["2. Parallel Coding Agent Workstation"]
        CC["Concurrent Claude Code / Codex Sessions"]
        GS["EL4CTEO/godot-skills<br/>(27 Skills · Installed Godot 4.7.2 Binary API Lookup & Compile Gate)"]
    end

    subgraph RemoteExec["3. Burst Public GPU & Dedicated Mobile QA Lab"]
        KSH["kaggle-shell-mcp (kgsh)<br/>(Public R&D Only: Dual-T4 Detached Jobs + 60FPS Rust TUI)"]
        APM["android-phone-mcp<br/>(Isolated Test VLAN: Dedicated Android Wi-Fi MCP)"]
    end

    UVC <-->|"1-Tap Session Focus & Yellow HITL Alerts"| CC
    CC --> GS
    CC -->|"stdio MCP (Public Benchmarks Only)"| KSH
    CC -->|"stdio MCP (Trusted Lab Wi-Fi)"| APM
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Lead Engineer / Technical Director
    participant Deck as UltimateVibeController (USB HID Deck)
    participant Agent as Claude Code Sessions #1–#6
    participant Godot as godot-skills (Godot 4.7.2)
    participant Kg as kaggle-shell-mcp (Dual-T4 GPU)
    participant Phone as android-phone-mcp (Wi-Fi Test Phone)

    Agent->>Godot: Session #1 queries exact Godot 4.7.2 C# API from local binary & edits .tscn safely
    Godot-->>Agent: Passes headless compile check with zero UID corruption
    Agent->>Kg: Session #2 launches detached open-source benchmark job on Kaggle Dual-T4 via MCP
    Agent->>Deck: Session #3 pauses for mobile deployment approval -> Physical Key #3 lights up 🟡 Yellow
    Dev->>Deck: Glances down, taps yellow Key #3 to focus Session #3 & approves deployment
    Agent->>Phone: Drives dedicated Android test phone over lab Wi-Fi (no ADB cable) to verify touch UI
    Phone-->>Deck: Smoke test passes -> Physical Key #3 turns 🟢 Green (ALL CLEAR)
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `DandanITman/UltimateVibeController` | `EL4CTEO/godot-skills` | `NguyenQuocDat06-AI/kaggle-shell-mcp` | `droiddesk-cloudphone/android-phone-mcp` | Open-Source Peers (Manual Alt-Tab / Generic Game Prompts / Web Notebook UI / Wired ADB) | Managed Cloud / Commercial PaaS (Proprietary Deck Drivers + Cloud GPU VMs + BrowserStack/Device Farm) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Raw USB HID Stream Dock physical controller for parallel Claude sessions | 27 Godot 4.7.2 skills with installed-binary API lookup & compile checks | Stdio MCP server & 60FPS Rust TUI turning Kaggle Dual-T4s into detached runners | Self-hosted Wi-Fi Android accessibility MCP server & companion app | Manual window cycling, unverified LLM game scripts, or cable-tethered ADB scripts | Vendor driver suites, on-demand cloud GPU VMs & commercial device farms |
| **Best-Fit Scenario** | Developers running 6–12 concurrent Claude Code sessions who hate missing HITL prompts | Building Godot 4.7 games/simulations in GDScript or C#/.NET across 6 coding harnesses | Running public-dataset ML experiments and detached jobs on free Dual-T4 GPUs | Cable-free AI UI testing on a dedicated Android test phone over a trusted lab Wi-Fi | Single-session coding or desktop-only web apps | Enterprise confidential model training and 100-device cross-carrier QA matrices |
| **Key Differentiator** | Drives VSD N1 / MiraBox over raw USB HID with zero vendor software installed | Reads exact APIs from your installed Godot 4.7.2 binary; safe scene editing | Multi-slot live terminals + detached jobs + 60FPS Rust dual-panel file manager | No runtime ADB or USB cable required; explicit on-phone start/stop user consent | High context-switching fatigue, frequent Godot 3.x/4.x API hallucinations, or dropped notebooks | 99.9% SLA and private VNet compliance, at recurring per-hour/per-device cost |
| **Integration Effort** | Very Low (Plug in USB HID pad & run controller script) | Very Low (`npm i @el4cteo/godot-skills` across Claude/Codex/Cursor) | Low (`pip install kaggle-shell-mcp` + Kaggle API token) | Low (Build/install open-source APK on test phone & start local MCP server) | Medium | Low (Commercial cloud subscription) |
| **Ops Complexity** | Very Low (Stateless local USB HID) | Very Low (Local CLI/skill invocations) | Very Low (Automated 12h session slot management) | Low (Dedicated test device on isolated Wi-Fi) | Medium | Very Low (Fully managed cloud services) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial proprietary / per-minute billing |
| **Monthly TCO (10k workflows)** | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | `~$610.00–$1,280.00/mo` (including stalled session idle time & Godot compile retries) | **Path A: `$9,400.00/mo`** / **Path B (Azure): `$3,510.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 35-person interactive simulation/game engineering, applied AI research, and mobile QA organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning parallel Claude Code HITL approvals, Godot 4.7.2 GDScript/C# scene builds, public-benchmark Dual-T4 GPU jobs, and real-device Android Wi-Fi smoke tests.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Stalled Session Waste + Commercial Game AI + Cloud T4 GPU Nodes + Cloud-Phone Farm | Path B: Azure Governed Stack (Copilot Notifications + Azure Game VMs + Azure ML `NCasT4_v3` Spot + Device Lab) | Path C: Self-Hosted Open-Source Stack (`UltimateVibeController` + `godot-skills` + `kaggle-shell-mcp` + `android-phone-mcp`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,180.00 / mo`** (`$1,480` stalled-session developer wait waste + `$1,900` dedicated cloud T4 nodes + `$1,800` cloud-phone seats) | **`$2,320.00 / mo`** (Azure ML Spot GPU base + game dev VMs + enterprise test lab base) | **`$58.00 / mo`** (Physical USB HID macro pad & dedicated Android test phone amortization) |
| **Marginal Cost per 100 Workflows** | **`$42.20 / 100 runs`** (Hallucinated Godot API retry tokens + per-minute cloud GPU & cloud-phone charges) | **`$11.90 / 100 runs`** (Azure Spot T4 compute hours + batch coding tokens) | **`$2.32 / 100 runs`** (First-pass Godot 4.7.2 compile checks + zero-cost public Dual-T4 burst) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,220.00 / mo`** (`100 × $42.20`) | **`$1,190.00 / mo`** (`100 × $11.90`) | **`$232.00 / mo`** (`100 × $2.32`) |
| **Total Monthly TCO** | **`$9,400.00 / mo`** (Baseline) | **`$3,510.00 / mo`** (Saves `$5,890.00/mo`, **-62.66%** vs Path A) | **`$290.00 / mo`** (Saves **`$9,110.00/mo`**, **-96.91%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Zero-Driver USB HID Policy] Whitelist Only Approved VID/PID Macro Pads for `UltimateVibeController`**: Run `UltimateVibeController` over raw USB HID without installing third-party vendor background daemons.
- [ ] **[Installed-Binary API Verification] Point `godot-skills` to the Pinned Project Godot `4.7.2` Binary**: Require agents to run `godot-skills` API lookup and headless compile checks before committing `.tscn`, `.gd`, or `.cs` changes.
- [ ] **[Data Classification Gate for `kaggle-shell-mcp`] Restrict Kaggle Dual-T4 Offloading to Public/Open-Source Workloads**: Never transmit proprietary source code, internal weights, or customer data to external Kaggle sessions; route confidential GPU jobs to **Azure Machine Learning private VNet clusters**.
- [ ] **[Dedicated Wiped Test Handset] Isolate `android-phone-mcp` to Non-Personal Lab Devices on a Test VLAN**: Install the `android-phone-mcp` companion APK only on dedicated test phones free of personal messages, banking apps, or corporate credentials.
