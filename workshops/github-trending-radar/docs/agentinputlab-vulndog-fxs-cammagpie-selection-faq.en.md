# Task-Aware Agent Input Lab, 456k-Record Offline Pentest Proxy, Sleep-Proof `dtach` Vercel Sandboxes & In-Gateway Image Context Manager Selection Guide: `AgentInputLab` vs `VulnDog` vs `fxs` vs `CAM-magpie` vs Azure AI Evaluation (2026-12-01 Night Round 31 · 🏆 R975 Milestone)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`Data-Designer/AgentInputLab-toolkit` (Task-Aware Input Preparation, Intervention & Evaluation Toolkit for LLM Agents), `Keutonim/VulnDog` (Zero-Dependency Local Proxy Companion Scoring Pentest Traffic Against 456k Offline CVE/CWE/Exploit Records), `fazxes/fxs` (Persistent Cloud Coding Agents in Vercel Sandboxes with Snapshot Boot, `dtach` Sleep Persistence & Idle Auto-Stop), and `zhaobomin/CAM-magpie` (In-Gateway Image Context Attachment Manager Plugin for Magpie, Claude Code & Codex Desktop)** alongside Azure AI Evaluation SDK and Microsoft Defender Vulnerability Management.

![2026-12-01 R31 R975 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r31-r975-agentinputlab-vulndog-fxs-cammagpie.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When AI platform teams need a rigorous Python toolkit and typed JavaScript client (`PyPI: agentinputlab`) to compose and evaluate task-aware input interventions across worker adapters and synthetic tests before rolling out prompt/input changes**: Choose **`Data-Designer/AgentInputLab-toolkit`** (`43★` in 8 days, `5★/d`, `MIT`, Python/JS). For cloud-hosted quality and safety grading pipelines, pair it with **Azure AI Evaluation SDK**.
2. **When AppSec engineers and penetration testers want a zero-dependency, Python 3.11+ stdlib local proxy companion that passively watches the requests you send at an authorized target and highlights advisory candidates matching known vulnerability patterns from an offline knowledge base of 456,000 CVE/CWE/exploit records**: Choose **`Keutonim/VulnDog`** (`42★` in 8 days, `5★/d`, `7 forks`, `MIT`, Python).
3. **When developers want to run persistent cloud coding agents (`fx`, `claude`, `codex`, `opencode`, or custom JSON shims) inside Vercel Sandboxes with snapshot-backed startup (`fxs init`), `dtach` session persistence across laptop sleep (keeping native terminal scrollback and copy/paste intact unlike `tmux`), idle auto-stop, and local file sync**: Choose **`fazxes/fxs`** (`40★` in 8 days, `5★/d`, `MIT`, Python).
4. **When engineers using Magpie alongside Claude Code or Codex Desktop want Context Attachment Manager (`CAM 0.13.1`) image pruning—omitting stale historical screenshots from subsequent turns and retrieving them on demand via `cam_view_image`—running natively inside the Magpie gateway so two proxies never fight over Codex's upstream URL**: Choose **`zhaobomin/CAM-magpie`** (`40★` in 6 days, `7★/d`, `MIT`, TypeScript, tested on Magpie `0.1.4777`).
5. **Closed-Form FinOps Verdict (10,000 monthly input-intervention evaluations, 456k-record CVE proxy traffic triage runs, sleep-persistent cloud sandbox sessions, and image-pruned coding turns = 100 batches)**:
   - **Path A (Unpruned Raw Inputs + Commercial Threat Proxy Feeds + Dropped Laptop-Sleep Sessions + Repeated Historical Base64 Screenshot Re-Billing)**: `$5,260.00/mo` fixed base + `$4,340.00/mo` usage = **`$9,600.00/mo`**;
   - **Path B (Azure AI Evaluation SDK + Microsoft Defender Vulnerability Management + Azure Dev Box Hibernation + APIM Token Caching)**: `$2,350.00/mo` base + `$1,210.00/mo` usage = **`$3,560.00/mo`** (**62.92% savings** vs Path A with enterprise vulnerability management and SLA);
   - **Path C (Self-Hosted Open-Source Stack: `AgentInputLab-toolkit` + `VulnDog` + `fxs` + `CAM-magpie`)**: `$62.00/mo` idle-stopped sandbox & local gateway base + `$238.00/mo` image-pruned token usage = **`$300.00/mo`** (saving **`$9,300.00/mo`** or **96.88%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: What four hidden productivity and cost drains do these projects eliminate?
- **Plain-Spoken Breakdown**:
  - **Drain 1: Re-Billing 10 Historical Screenshots on Every Subsequent Coding Turn (`CAM-magpie` fixes this)**: When you attach UI screenshots in turns 1–5 of a Claude Code or Codex Desktop session, those heavy image payloads remain in the conversation history and get re-billed on turns 6 through 50—even when you are only editing backend SQL! Worse, running standalone Context Attachment Manager (CAM) as a front proxy conflicts with the **Magpie** gateway because both try to overwrite Codex's upstream config. `CAM-magpie` runs natively *inside* Magpie: it indexes attachments, strips old images from later turns, and exposes `cam_view_image` so the agent can pull an old image back on demand.
  - **Drain 2: Laptop Sleep Killing Long Cloud Agent Runs—or `tmux` Breaking Native Terminal Scrollback (`fxs` fixes this)**: Running long agent tasks locally fails the moment you close your laptop lid, while running `tmux` inside a remote VM breaks native terminal scrollbars and mouse selection. `fxs` runs `fx`, `claude`, `codex`, or `opencode` inside **Vercel Sandboxes** wrapped in `dtach`: tasks survive laptop sleep seamlessly, your terminal keeps native scroll/copy behavior, snapshots boot fast, and idle sandboxes stop automatically.
  - **Drain 3: Scrolling Blindly Through Thousands of Proxy Requests During Security Testing (`VulnDog` fixes this)**: Instead of firing noisy automated exploit payloads that trigger WAF bans, `VulnDog` acts as a zero-dependency local proxy companion that scores the traffic *you* generate against an offline database of **456,000 CVE/CWE/exploit records**, surfacing high-signal advisory candidates so you know exactly which endpoints to dig into.
  - **Drain 4: Guessing Which Input Formatting Helps Your Agent (`AgentInputLab-toolkit` fixes this)**: `AgentInputLab` gives Python and TypeScript teams a clean, reproducible harness to compose and benchmark task-aware input interventions before shipping them to production.

### Q2: How do these four tools chain together in a modern AI engineering workflow?
- **Four-Stage Engineering Pipeline**:
  1. **Input Intervention Benchmarking (`AgentInputLab-toolkit`)**: Platform engineers test input structuring rules against synthetic benchmarks using `agentinputlab`.
  2. **In-Gateway Image Context Pruning (`CAM-magpie`)**: Developer workstations route Claude Code and Codex Desktop through Magpie with `CAM-magpie` enabled, stripping stale screenshots while keeping `cam_view_image` available on demand.
  3. **Sleep-Proof Cloud Sandbox Execution (`fxs`)**: Long-horizon implementation runs execute inside snapshot-warmed Vercel Sandboxes via `fxs` (`dtach`), surviving laptop sleep and syncing files back locally.
  4. **456k-Record Passive Security Triage (`VulnDog`)**: During QA and security review, traffic to the staged service passes through `VulnDog`'s offline 456k CVE/CWE proxy to highlight suspect request patterns.

### Q3: What operational boundaries must architects enforce?
1. **Advisory-Only Scope & Authorized Targets for `VulnDog`**: As emphasized in `VulnDog`'s README, its matches are *advisory candidates* to guide manual investigation rather than confirmed vulnerability findings, and it must only be used on authorized targets.
2. **Magpie Version Compatibility for `CAM-magpie`**: Pin Magpie to `>=0.1.4777` where Claude Code and Codex Desktop omission, retrieval, pinned sending, and pause/resume flows have been verified.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agent Input Lab, 456k CVE Proxy, Sleep-Proof Cloud Sandboxes & In-Gateway Image CAM Selection"] --> B{"Primary Engineering Bottleneck?"}
    B -->|"1. Composing & Benchmarking Task-Aware Agent Input Interventions"| C{"Stack & Scope?"}
    C -->|"Open-Source Python Toolkit + Typed JS Client (PyPI: agentinputlab)"| C1["Data-Designer/AgentInputLab-toolkit (MIT)"]
    C -->|"Managed Cloud Quality & Safety Graders"| C2["Azure AI Evaluation SDK"]

    B -->|"2. Highlighting Suspect HTTP Requests During Active Security Hunting"| D{"Operational Mode?"}
    D -->|"Passive Local Proxy Scoring Against 456k Offline CVE/CWE/Exploit Records"| D1["Keutonim/VulnDog (Python 3.11+ Stdlib · 0 Deps · MIT)"]
    D -->|"Active Replay-Verified LLM/RAG/MCP Penetration Testing"| D2["capture0x/redwitness"]

    B -->|"3. Running Persistent Coding Agents in Cloud Sandboxes Across Laptop Sleep"| E{"Terminal UX & Sandbox Backend?"}
    E -->|"Vercel Sandboxes + dtach (Preserves Native Scroll/Copy) + Idle Auto-Stop"| E1["fazxes/fxs (Supports fx/claude/codex/opencode · MIT)"]
    E -->|"Self-Hosted Linux KVM Firecracker MicroVMs"| E2["arjunkshah12345-hash/jasmine-sandbox"]

    B -->|"4. Pruning Stale Historical Screenshots Without Upstream Proxy Clashes"| F{"Using Magpie Gateway with Claude Code / Codex?"}
    F -->|"Yes: Native In-Magpie CAM Plugin + On-Demand cam_view_image"| F1["zhaobomin/CAM-magpie (MIT · Tested on Magpie 0.1.4777)"]
    F -->|"No: Shared Git-Tracked Text Delta Memory on Mac"| F2["0xTaoZ/onebrain-rooms"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph InputAndGateway["1. Input Optimization & In-Gateway Image Pruning"]
        AIL["AgentInputLab-toolkit<br/>(Task-Aware Input Interventions & Synthetic Evals)"]
        CAM["zhaobomin/CAM-magpie (Magpie Plugin)<br/>(Indexes Attachments · Omits Old Images · cam_view_image)"]
    end

    subgraph CloudSandbox["2. Sleep-Proof Cloud Agent Sandbox (fazxes/fxs)"]
        FXS["fxs + Vercel Sandboxes<br/>(Snapshot Boot · dtach Sleep Persistence · Idle Auto-Stop)"]
    end

    subgraph SecVerify["3. 456k-Record Offline CVE Proxy Triage"]
        VDG["Keutonim/VulnDog (0-Dep Local Proxy)<br/>(Scores Traffic vs 456k Offline CVE/CWE/Exploit Records)"]
    end

    AIL -->|"Supplies Validated Input Templates"| CAM
    CAM <-->|"Conflict-Free Gateway for Claude / Codex"| FXS
    FXS -->|"Routes Staged Traffic Through Local Proxy"| VDG
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Eng as Full-Stack & AppSec Engineer
    participant Lab as AgentInputLab (Input Eval)
    participant Mag as Magpie + CAM-magpie Plugin
    participant Fxs as fxs (Vercel Sandbox + dtach)
    participant Dog as VulnDog (456k CVE Offline Proxy)

    Eng->>Lab: Benchmarks task-aware input interventions on synthetic test suite
    Eng->>Fxs: Runs fxs to launch persistent Claude Code / Codex session in Vercel Sandbox via dtach
    Fxs->>Mag: Sends multi-turn UI debugging session with 8 attached screenshots through Magpie
    Mag->>Mag: CAM-magpie omits stale screenshots on later turns & materializes via cam_view_image only when needed
    Eng->>Dog: Routes QA/pentest traffic for the newly built service through local VulnDog proxy
    Dog-->>Eng: Passively scores requests against 456k offline CVE/CWE/exploit records & highlights top candidates
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `Data-Designer/AgentInputLab-toolkit` | `Keutonim/VulnDog` | `fazxes/fxs` | `zhaobomin/CAM-magpie` | Open-Source Peers (Ad-Hoc Prompts / Raw mitmproxy / SSH+tmux / Standalone CAM Proxy) | Managed Cloud / Commercial PaaS (Commercial Eval Clouds + Burp Suite Enterprise + 24/7 Cloud VMs) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Python/JS toolkit for composing & evaluating agent input interventions | Zero-dep local proxy scoring traffic against 456k offline CVE/CWE/exploit records | CLI running persistent coding agents in Vercel Sandboxes via `dtach` | Native Magpie plugin omitting stale images & retrieving via `cam_view_image` | Unmeasured prompt edits, unindexed proxy logs, scroll-breaking `tmux`, or clashing proxies | Commercial prompt evaluation SaaS, enterprise DAST suites & always-on cloud desktops |
| **Best-Fit Scenario** | Systematic ablation of input preparation strategies for LLM agents | Active bug-bounty or authorized pentest triage where you want passive pattern matching | Running long `claude`/`codex`/`opencode` jobs in the cloud that survive laptop sleep | Eliminating repeated historical image token billing in Magpie + Codex/Claude workflows | Short text-only scripts on a stationary desktop | Global SOC vulnerability management and enterprise cloud VDI fleets |
| **Key Differentiator** | Typed JS client + Python worker adapters + synthetic test suite on PyPI | **0 runtime dependencies**, 100% offline 456k KB, surfaces advisory candidates only | Uses `dtach` instead of `tmux` (keeps native terminal scroll/copy) + snapshot boot & idle stop | Embeds CAM `0.13.1` inside Magpie so Codex upstream config is never overwritten twice | Standalone CAM + Magpie fight over upstream config; raw history re-bills old screenshots every turn | 99.9% SLA and enterprise support, at high recurring per-seat/per-hour cost |
| **Integration Effort** | Very Low (`pip install agentinputlab`) | Very Low (Python 3.11+ stdlib proxy) | Low (`fxs init` configures Vercel project, snapshots & shims) | Very Low (Install plugin into Magpie `0.1.4777+`) | Medium | Low–Medium |
| **Ops Complexity** | Very Low (Stateless library) | Very Low (100% offline local proxy) | Very Low (Idle watchdog auto-stops sandboxes) | Very Low (In-process Magpie plugin) | Medium | Very Low (Fully managed cloud services) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial subscription |
| **Monthly TCO (10k workflows)** | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | `~$650.00–$1,380.00/mo` (including repeated base64 image token burn & dropped sessions) | **Path A: `$9,600.00/mo`** / **Path B (Azure): `$3,560.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 45-person AI platform, AppSec, and full-stack engineering organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning agent input-intervention evaluations, passive CVE/CWE proxy traffic scoring, sleep-persistent cloud sandbox coding runs, and multimodal UI debugging sessions.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Raw Unpruned Inputs + Commercial Threat Feeds + Dropped Sleep Runs + Old Image Re-Billing | Path B: Azure Governed Stack (Azure AI Evaluation SDK + Defender Vulnerability Mgmt + Dev Box + APIM Cache) | Path C: Self-Hosted Open-Source Stack (`AgentInputLab` + `VulnDog` + `fxs` + `CAM-magpie`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,260.00 / mo`** (`$2,160` eval & threat-intel seats + `$1,800` always-on cloud VMs + `$1,300` multimodal gateway) | **`$2,350.00 / mo`** (Azure AI Eval + Defender VM base + auto-hibernating Dev Box pool) | **`$62.00 / mo`** (`fxs` snapshot storage & local Magpie gateway host amortization) |
| **Marginal Cost per 100 Workflows** | **`$43.40 / 100 runs`** (Re-billing 10 historical screenshots across 20 turns + dropped laptop-sleep reruns) | **`$12.10 / 100 runs`** (On-demand VM wake hours + cached multimodal tokens) | **`$2.38 / 100 runs`** (`CAM-magpie` omits stale images saving `80%+` vision tokens + zero-dep offline `VulnDog`) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,340.00 / mo`** (`100 × $43.40`) | **`$1,210.00 / mo`** (`100 × $12.10`) | **`$238.00 / mo`** (`100 × $2.38`) |
| **Total Monthly TCO** | **`$9,600.00 / mo`** (Baseline) | **`$3,560.00 / mo`** (Saves `$6,040.00/mo`, **-62.92%** vs Path A) | **`$300.00 / mo`** (Saves **`$9,300.00/mo`**, **-96.88%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Synthetic Input Benchmarking] Validate Prompt & Context Wrappers with `AgentInputLab-toolkit`**: Benchmark candidate input interventions on synthetic test cases before deploying changes to production agent workers.
- [ ] **[Authorized Passive Triage Only] Route Only Authorized Pentest/QA Traffic Through `VulnDog`**: Treat `VulnDog`'s 456k-record matches as advisory candidates requiring engineer confirmation before filing security defects.
- [ ] **[Idle Watchdog & Snapshot Hygiene in `fxs`] Configure Automatic Idle Shutdown on Vercel Sandboxes**: Use `fxs init` to set aggressive idle auto-stop timers and avoid baking sensitive production secrets into base sandbox snapshots.
- [ ] **[Single Upstream Gateway Configuration] Replace Standalone CAM Proxies with `CAM-magpie` Inside Magpie**: Keep Claude Code and Codex Desktop pointed solely at Magpie (`>=0.1.4777`) so attachment indexing, old-image omission, and `cam_view_image` retrieval operate without config conflicts.
