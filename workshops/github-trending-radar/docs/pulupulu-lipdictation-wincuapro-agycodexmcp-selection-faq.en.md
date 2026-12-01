# 57-Style HTML+GSAP Motion Film Skill, Silent Webcam Lip-Reading Dictation, Zero-Mouse Windows-MCP v3.1 & Official `SEP-1865` Codex MCP App Selection Guide: `pulupulu-motion` vs `lip-dictation` vs `windows-computer-use-pro` vs `antigravity-codex-mcp` vs Power Automate (2026-12-01 Night Round 29 · R973)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`Alucard0x1/pulupulu-motion` (57-Style HTML+GSAP Motion-Graphics Film, Explainer & Data-Story Agent Skill with Zero-Drift Narration), `batanus/lip-dictation` (Silent Webcam Lip-Reading Dictation Plugin for Claude Code via Local `Auto-AVSR`), `Sensrey/windows-computer-use-pro` (`Enhanced Windows-MCP v3.1` with `3ms` Win32 Inventory, `0px` Mouse Movement, Isolated STA UIA, Win11 Offline Chinese OCR & Atomic Private Clipboard), and `poliucode/antigravity-codex-mcp` (Zero-Dep Official `codex app-server` MCP & `SEP-1865` Live Monitor App for Google Antigravity Orchestrator)** alongside Microsoft Power Automate Hosted RPA.

![2026-12-01 R29 R973 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r29-r973-pulupulu-lipdictation-wincuapro-agycodexmcp.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When technical marketing, analytics, or education teams want coding agents to produce complete motion-graphics films, explainers, and data stories—authored as HTML + GSAP web pages across 57 art-style recipes and 9 explainer grammars, rendered frame-by-frame in local Chrome with music, SFX, and a measured TTS narration pipeline where caption drift is impossible**: Choose **`Alucard0x1/pulupulu-motion`** (`44★` in 12 days, `4★/d`, `MIT`, Python).
2. **When developers working in open-plan offices, libraries, cafés, or muted video calls want to dictate prompts to Claude Code silently by mouthing words at their Mac webcam—processed 100% locally by an on-device `Auto-AVSR` lip-reading model with zero audio recorded and zero video leaving the machine**: Choose **`batanus/lip-dictation`** (`44★` in 5 days, `9★/d`, `5 forks`, `MIT`, TypeScript).
3. **When enterprise engineers on Windows 11 need high-precision desktop automation across Antigravity, Claude Code, Codex, and Cursor without the 4 failure modes of standard CUA (10s lockout popups, physical mouse hijacking, 40s MCP freezes on modal dialogs, and garbled CJK/code input polluting `Win+V`)**: Choose **`Sensrey/windows-computer-use-pro` (`Enhanced Windows-MCP v3.1`)** (`40★` in 6 days, `7★/d`, `MIT`, Python). It delivers `3ms` Win32 window discovery (`0` image tokens on native apps), `0px` physical mouse movement (`BM_CLICK` + isolated STA subprocesses for modal UIA buttons), Windows 11 native offline `zh-Hans-CN` word-level OCR with `PrintWindow` + a `0%`-occlusion outer coordinate ruler, and an atomic `Owner-HWND` private clipboard with `PASTE_UNVERIFIED` enter-key protection. For cloud-scale unattended VM fleets, choose **Microsoft Power Automate Hosted RPA**.
4. **When teams using Google Antigravity's Orchestrator mode want to dispatch tasks to local OpenAI Codex over the official `codex app-server --stdio` protocol (zero ban risk, Python 3.11+ zero external dependencies) while monitoring live execution inside an embedded right-pane `SEP-1865` Frosted Graphite MCP App with a 3D rotating particle orb**: Choose **`poliucode/antigravity-codex-mcp`** (`41★` in 2 days, `21★/d`, `6 forks`, `MIT`, Python).
5. **Closed-Form FinOps Verdict (10,000 monthly HTML+GSAP narrated motion films, silent lip-dictation prompts, zero-mouse Windows CUA flows, and Antigravity-Codex orchestrated runs = 100 batches)**:
   - **Path A (External Motion-Graphics Studio + Cloud ASR SaaS + Vision RPA Licenses + Custom Orchestrator UI Maintenance)**: `$5,200.00/mo` fixed base + `$4,200.00/mo` usage = **`$9,400.00/mo`**;
   - **Path B (Azure AI Speech/Video + Microsoft Power Automate Hosted RPA + Microsoft Foundry)**: `$2,310.00/mo` base + `$1,190.00/mo` usage = **`$3,500.00/mo`** (**62.77% savings** vs Path A with enterprise unattended RPA governance and SLA);
   - **Path C (Self-Hosted Open-Source Stack: `pulupulu-motion` + `lip-dictation` + `windows-computer-use-pro` + `antigravity-codex-mcp`)**: `$58.00/mo` local workstation base + `$232.00/mo` zero-screenshot UIA & local Chrome render usage = **`$290.00/mo`** (saving **`$9,110.00/mo`** or **96.91%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: What four concrete engineering breakthroughs make `windows-computer-use-pro v3.1` vastly more reliable on Windows 11 than standard vision-screenshot CUA?
- **Plain-Spoken Breakdown**:
  1. **Zero Mouse Hijacking & Zero Modal-Dialog Deadlocks (`BM_CLICK` + Isolated STA Subprocesses)**: Standard CUA hijacks your physical cursor, and clicking a UIA button that opens a modal dialog blocks the COM apartment thread for 40+ seconds until the MCP server times out. `v3.1` dispatches `BM_CLICK` for native Win32 controls and isolates complex UIA invocations inside a **dedicated STA subprocess**, moving your physical mouse `0px`.
  2. **Defeating Custom-Drawn DirectUI Apps Like WeChat (`PrintWindow` + Win11 Offline Word-Level OCR + `0%`-Occlusion Outer Ruler)**: Apps rendered via DirectUI expose zero internal UIA nodes. `v3.1` captures background windows via MSDN `PrintWindow`, runs Windows 11's native offline `zh-Hans-CN` word-level OCR, and renders a **non-occluding outer coordinate ruler** around the frame so DPI scaling never shifts click coordinates.
  3. **Eliminating IME Garbling, Premature `{}` Enter Triggers & `Win+V` Pollution (Atomic `Owner-HWND` Private Clipboard)**: Typing CJK text or code with braces `{}` via `SendKeys` collides with active IMEs and prematurely triggers Enter, while naive clipboard pasting pollutes the user's `Win+V` history and cloud clipboard. `v3.1`'s `SendToWindow` uses an atomic `Owner-HWND` private clipboard excluded from `Win+V`, restores the original clipboard immediately, and **verifies the read-back text before allowing an Enter keystroke (`PASTE_UNVERIFIED` guard)**.
  4. **`3ms` Win32 Window Inventory (`--no-control`)**: Enumerating windows via pure Win32 `ListWindows` takes `~3ms` and `0` image tokens instead of a full-desktop screenshot.

### Q2: How does `pulupulu-motion` complement `orencut` and `drawcast` in an enterprise media pipeline?
- **Clear Architectural Fit**:
  - Use **`orencut`** for **silent 3–8s Remotion B-Roll components** (rolling counters, ring progress, checklists);
  - Use **`drawcast`** for **whiteboard box-and-arrow diagrams drawn in step with voice**;
  - Use **`pulupulu-motion`** when you want a complete **narrated motion-graphics film or data story authored in HTML + GSAP**—featuring 57 art-style recipes, 9 explainer grammars, a timing/easing library, and strict separation between displayed numbers (`$4.2B`) and spoken TTS phrasing (`"four point two billion dollars"`) so captions never drift.

### Q3: What operational boundaries should architects enforce?
1. **Human Review Before Sending in `lip-dictation`**: Because visual lip reading (`Auto-AVSR`) operates without acoustic audio, homophenes (`p/b/m`) can occasionally be confused even after personal adaptation; always glance at the transcribed prompt before hitting Enter.
2. **Official `codex app-server` Compliance in `antigravity-codex-mcp`**: `antigravity-codex-mcp` communicates exclusively with the official local `codex app-server --stdio` process and renders its live telemetry via standard MCP `SEP-1865` Apps.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise HTML+GSAP Motion Films, Silent Lip Dictation, Zero-Mouse Windows MCP & Codex MCP App Selection"] --> B{"Primary Workflow Need?"}
    B -->|"1. Agent-Authored Narrated Motion-Graphics Films & Data Stories"| C{"Visual & Audio Scope?"}
    C -->|"57 Art Styles + 9 Grammars + HTML/GSAP + Zero-Drift TTS/Music/SFX"| C1["Alucard0x1/pulupulu-motion (MIT · Local Chrome Render)"]
    C -->|"33 Editable Silent Remotion Motion Components"| C2["OrenFang/orencut"]

    B -->|"2. Hands-Free Prompt Input in Quiet Offices or Muted Meetings"| D{"Can You Speak Out Loud?"}
    D -->|"No: Mouth Words Silently at Webcam + Local Auto-AVSR"| D1["batanus/lip-dictation (Zero Audio · 100% Local · MIT)"]
    D -->|"Yes: Standard Voice Dictation"| D2["Local Whisper / Azure AI Speech"]

    B -->|"3. Windows 11 Native & DirectUI Desktop Automation"| E{"Execution Scale?"}
    E -->|"Workstation Background CUA: 3ms Win32 + 0px Mouse + STA + Private Clipboard"| E1["Sensrey/windows-computer-use-pro (v3.1 · MIT)"]
    E -->|"Cloud-Scale Unattended Enterprise VM Fleet"| E2["Microsoft Power Automate Hosted RPA"]

    B -->|"4. Orchestrating Local Codex from Google Antigravity"| F{"Want Embedded Right-Pane SEP-1865 Live Monitor?"}
    F -->|"Yes: Official codex app-server + Frosted Graphite 3D Orb UI"| F1["poliucode/antigravity-codex-mcp (Python 3.11+ · 0 Deps)"]
    F -->|"No: Terminal-Only statusline.py / watch.py"| F2["JAY201368/codex-castor"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph InputAndOrch["1. Silent Input & SEP-1865 Orchestration Layer"]
        LIP["batanus/lip-dictation<br/>(Local Auto-AVSR Silent Lip Reader · Zero Audio)"]
        ACM["poliucode/antigravity-codex-mcp<br/>(Official codex app-server + SEP-1865 Frosted Graphite UI)"]
    end

    subgraph WinExecution["2. Zero-Mouse Windows CUA Layer (v3.1)"]
        WCP["Sensrey/windows-computer-use-pro<br/>(3ms Win32 · Isolated STA · Win11 Offline OCR · Private Clipboard)"]
    end

    subgraph MediaRender["3. 57-Style HTML+GSAP Motion Film Layer"]
        PLP["Alucard0x1/pulupulu-motion<br/>(57 Art Styles · 9 Grammars · Frame-by-Frame Local Chrome MP4)"]
    end

    LIP -->|"Silently Types Prompt"| ACM
    ACM -->|"Drives Background Windows Apps"| WCP
    ACM -->|"Passes Metrics & Script"| PLP
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Arch as Solution Architect (On Muted Executive Call)
    participant Lip as lip-dictation (Local Auto-AVSR)
    participant Agy as Antigravity + antigravity-codex-mcp
    participant Win as windows-computer-use-pro v3.1
    participant Pulu as pulupulu-motion (HTML+GSAP Engine)

    Arch->>Lip: Silently mouths at webcam: "Extract Q3 metrics from ERP client and build a data story video"
    Lip-->>Agy: Populates prompt locally; Antigravity Orchestrator opens SEP-1865 Frosted Graphite monitor
    Agy->>Win: Dispatches official codex app-server to extract metrics via Windows-MCP v3.1
    Win->>Win: 3ms Win32 lookup -> PrintWindow + Win11 offline OCR -> 0px mouse move & atomic private clipboard
    Agy->>Pulu: Authors HTML+GSAP film using 1 of 57 art styles & aligns spoken vs displayed numbers
    Pulu-->>Arch: Renders frame-exact narrated MP4 with music & SFX in local Chrome
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `Alucard0x1/pulupulu-motion` | `batanus/lip-dictation` | `Sensrey/windows-computer-use-pro` (`v3.1`) | `poliucode/antigravity-codex-mcp` | Open-Source Peers (Raw Manim / Microphone ASR / Screenshot CUA / Headless Bridges) | Managed Cloud / Commercial PaaS (Motion Agencies + Cloud Speech API + Power Automate + Cloud IDEs) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | 57-style HTML+GSAP narrated motion-graphics film skill | Local `Auto-AVSR` silent webcam lip-reading dictation for Claude Code | Zero-mouse, zero-lockout Windows 11 desktop automation MCP (`v3.1`) | Official `codex app-server` MCP & `SEP-1865` live monitor app for Antigravity | Math-only animations, audible-only dictation, or cursor-hijacking CUA | Commercial video studios, cloud ASR billing & enterprise hosted RPA |
| **Best-Fit Scenario** | Producing narrated explainers & data stories where the film is an editable HTML+GSAP page | Dictating prompts silently in open offices, libraries, or muted meetings | Automating native Win32/UIA and custom DirectUI apps in the background without stealing the mouse | Orchestrating local Codex from Antigravity with an embedded right-pane visual monitor | Loud private rooms or dedicated VMs where mouse hijacking doesn't matter | Enterprise-wide unattended back-office RPA fleets and broadcast commercials |
| **Key Differentiator** | 57 art recipes, 9 grammars, spoken-vs-display number sync & zero caption drift | Records zero audio; video stays 100% on Mac; adapts to your lips in minutes | `3ms` Win32, isolated STA modal guard, Win11 offline CJK OCR, `0%` outer ruler & private clipboard | Python 3.11+ zero deps, official `codex app-server --stdio` & `SEP-1865` 3D orb UI | Modal dialogs freeze standard MCP servers for 40s, and `SendKeys` garbles CJK/code | 99.9% SLA and centralized governance, at high recurring per-bot/per-video fees |
| **Integration Effort** | Low (Install local renderer & skill; uses local Chrome) | Low (macOS local `Auto-AVSR` setup + Claude Code button) | Low (Plug into Antigravity, Claude Code, Codex, or Cursor) | Very Low (Zero-dep Python 3.11+ MCP registration) | Medium–High | Low–Medium |
| **Ops Complexity** | Very Low (Local Chrome frame-by-frame export) | Very Low (100% on-device inference) | Very Low (Local Win32/UIA/OCR service) | Very Low (Follows official Codex app-server lifecycle) | Medium | Very Low (Fully managed cloud services) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial subscription |
| **Monthly TCO (10k workflows)** | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | `~$600.00–$1,250.00/mo` (including full-screen VLM screenshot tokens & modal timeout reruns) | **Path A: `$9,400.00/mo`** / **Path B (Azure): `$3,500.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 40-person solution architecture, desktop automation, and technical communications organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning HTML+GSAP narrated motion-film renders, silent lip-dictation prompts, background Windows 11 desktop automations, and Antigravity-to-Codex orchestrated tasks.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); upstream `3ms` Win32 inventory benchmarks are labeled `anonymized_reported (independently_reproduced=false)` and runtime latency is recorded as `latency_ms: "not_measured"`.

| Cost Component / Path | Path A: Motion Agency + Cloud ASR SaaS + Vision RPA Licenses + Custom Dashboard Dev | Path B: Azure Governed Stack (Azure AI Speech/Video + Power Automate Hosted RPA + Microsoft Foundry) | Path C: Self-Hosted Open-Source Stack (`pulupulu-motion` + `lip-dictation` + `windows-computer-use-pro` + `antigravity-codex-mcp`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,200.00 / mo`** (`$2,100` motion retainer + `$1,900` unattended vision RPA seats + `$1,200` speech/UI services) | **`$2,310.00 / mo`** (Power Automate Hosted RPA pool + Azure AI Speech/Video + Foundry) | **`$58.00 / mo`** (Local Windows 11 / macOS workstation amortization) |
| **Marginal Cost per 100 Workflows** | **`$42.00 / 100 runs`** (Full-screen screenshot VLM tokens + modal freeze reruns + cloud render credits) | **`$11.90 / 100 runs`** (Cloud RPA execution minutes + batch TTS synthesis) | **`$2.32 / 100 runs`** (`0` image-token native Win32/UIA actions + local Chrome GSAP rendering) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,200.00 / mo`** (`100 × $42.00`) | **`$1,190.00 / mo`** (`100 × $11.90`) | **`$232.00 / mo`** (`100 × $2.32`) |
| **Total Monthly TCO** | **`$9,400.00 / mo`** (Baseline) | **`$3,500.00 / mo`** (Saves `$5,900.00/mo`, **-62.77%** vs Path A) | **`$290.00 / mo`** (Saves **`$9,110.00/mo`**, **-96.91%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Spoken-vs-Display Number Separation] Enforce Dual Number Strings in `pulupulu-motion` Scripts**: Always specify both the compact visual string (`$4.2B`) and the exact spoken TTS phrasing so narration and on-screen counters stay 100% synchronized.
- [ ] **[Personal Lip Calibration & Pre-Send Check] Record Adaptation Phrases in `lip-dictation` & Review Before Enter**: Adapt the local `Auto-AVSR` model with a few dozen phrases and visually confirm transcribed commands in the prompt box before execution.
- [ ] **[Enable `PASTE_UNVERIFIED` Guard & `--no-control` in `windows-computer-use-pro v3.1`]**: Ensure all automated text entry into Windows apps uses the atomic `Owner-HWND` private clipboard with read-back verification before submitting.
- [ ] **[Official `codex app-server` Binding] Verify `antigravity-codex-mcp` Connects Only to Official Local Codex Binaries**: Monitor orchestrated Codex jobs via the embedded `SEP-1865` right-pane panel without any third-party token scraping.
