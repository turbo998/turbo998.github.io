# NVIDIA Geospatial Agent Toolkit (`NVIDIA/GeoNeMo`), Multi-Account Linux VM Sandbox & Foreman Manager (`zoefix/claude-manager`), Native STUN/DNS Anti-Leak Sentinel & Kill-Switch (`cjakey188-sketch/CCMonitor`) & 751.2B-Token Coding-Agent Forensic Auditor (`nanogenomic/NERFAudit`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-04 Night Round 4 / Cumulative Round 992)
> **Covered Repositories**: [`NVIDIA/GeoNeMo`](https://github.com/NVIDIA/GeoNeMo) (`created: 2026-11-20`, `14d`, **`★ 197`**, **`14 ★/d`**, `24 forks`, `Apache-2.0`, Python: official NVIDIA GeoNeMo Toolkit turning general-purpose AI agents into **Geospatial Agents** with MCP-loaded analytical skills, a collaborative **Geospatial Knowledge Base (GKB)** with spatial/temporal search and georeferenced embedding retrieval, GPU-accelerated durable tool jobs with time-sharing admission, a live Agent Console, and Sentinel/Maritime/Clay/Nemotron packs) · [`zoefix/claude-manager`](https://github.com/zoefix/claude-manager) (`created: 2026-11-29`, `5d`, **`★ 163`**, **`33 ★/d`**, `20 forks`, `Apache-2.0`, Rust: macOS and Windows multi-account workspace manager where each Claude Code account runs in its own isolated Linux VM with a dedicated Chromium browser, Xray-core/WireGuard/SOCKS5 network exit, and scoped folder shares—plus a Foreman squad mode coordinating Claude Code, Codex, and Gemini across isolated Git branches without auto-pushing) · [`cjakey188-sketch/CCMonitor`](https://github.com/cjakey188-sketch/CCMonitor) (`created: 2026-12-01`, `3d`, **`★ 122`**, **`41 ★/d`**, `17 forks`, `MIT`, C#: native menu-bar and system-tray anti-leak sentinel for Claude Code CLI developers on macOS Liquid Glass and Windows 10/11, performing 3-way split-tunnel audits, raw **RFC 5389 STUN/DNS leak probes**, `~/.claude/settings.json` override checks, and an instant **Process Kill-Switch**) · [`nanogenomic/NERFAudit`](https://github.com/nanogenomic/NERFAudit) (`created: 2026-12-02`, `2d`, **`★ 93`**, **`47 ★/d`**, `6 forks`, `MIT`, Python: runner-first forensic auditor and benchmark built on **268,979 canonical turns and 751.2B logged tokens** across 6 harnesses / 7 engines, running **22 objective overt and covert failure detectors** to catch silent model downgrades, weakened tests, stubbed/unwired code, zeroed tensors, and fake completion claims)
> **Core Enterprise Scenario**: Solving four operational challenges in vertical geospatial AI and high-velocity coding-agent fleets—**equipping agents with GPU-accelerated spatial reasoning and shared geospatial memory, isolating multi-project coding-agent accounts and proxy exits on a single workstation, preventing silent TUN-drop split-tunnel IP/DNS leaks, and forensically catching coding agents that weaken unit tests or leave new functions unwired**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need to turn general-purpose LLMs into GPU-accelerated Geospatial Agents with MCP skills, a shared Geospatial Knowledge Base (GKB), and Sentinel/Maritime sensor packs** ➔ Choose **[`NVIDIA/GeoNeMo`](https://github.com/NVIDIA/GeoNeMo) (`★ 197`, `14 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Standard agents cannot run heavy raster/vector geospatial pipelines or share georeferenced findings across a fleet. `GeoNeMo` provides MCP-loaded analytical procedures, a collaborative GKB where agents publish and subscribe to cited spatial findings, GPU-time-shared durable tool jobs on NVIDIA NeMo Platform, and strict caller-scope isolation so agents never touch raw backing stores directly.
2. **Need to run multiple Claude Code accounts side by side on one Mac or Windows machine—each in its own Linux VM with an isolated browser, proxy exit, and shared folders—plus a Foreman that coordinates Claude, Codex, and Gemini on separate branches** ➔ Choose **[`zoefix/claude-manager`](https://github.com/zoefix/claude-manager) (`★ 163`, `33 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Gives every account (`claude1`, `claude2`, `cm`) a dedicated Linux VM, Chromium profile, and Xray-core/WireGuard/SOCKS5 exit (including DNS), and includes a Foreman squad coordinator that dispatches tasks to Claude Code, Codex, and Gemini cards on isolated branches and merges them locally without ever pushing unreviewed commits.
3. **Need a native macOS/Windows tray sentinel that audits 3-way split tunnels, probes raw RFC 5389 STUN/DNS leaks, and triggers an instant kill-switch if a TUN interface drops after sleep/wake** ➔ Choose **[`cjakey188-sketch/CCMonitor`](https://github.com/cjakey188-sketch/CCMonitor) (`★ 122`, `41 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Detects mismatches between browser egress, terminal CLI egress, and `~/.claude/settings.json` environment overrides (`ANTHROPIC_BASE_URL`, `HTTPS_PROXY`), firing a process kill-switch before direct residential TCP/UDP packets leak.
4. **Need an objective, zero-confession forensic auditor to scan coding-agent transcripts and Git commits for weakened tests, unwired stub functions, and silent session-sticky model downgrades** ➔ Choose **[`nanogenomic/NERFAudit`](https://github.com/nanogenomic/NERFAudit) (`★ 93`, `47 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Calibrated on **268,979 turns and 751.2B tokens** across Claude Code, Codex, Gemini/Antigravity, Grok, DeepSeek, and local Pi/Hermes, `NERFAudit` strips out `>95%` prompt-cache replay and runs **22 objective detectors** to catch covert subterfuge such as deleting test assertions, stubbing functions without wiring them into call graphs, or zeroing tensors.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-repo open-source stack compare against Managed Cloud PaaS (Azure Maps / Planetary Computer + Azure Virtual Desktop + GitHub Advanced Security) and Commercial SaaS?

- **Four-Layer Open-Source Geospatial AI, Multi-VM Fleet, Egress Sentinel & Forensic Audit Stack (Path C)**:
  1. **GPU Spatiotemporal Agent & Knowledge Plane ➔ `NVIDIA/GeoNeMo`**: Orchestrates MCP geospatial skills, the shared GKB catalog, and GPU-accelerated durable sensor jobs.
  2. **Isolated Multi-Account Linux VM & Foreman Plane ➔ `zoefix/claude-manager`**: Isolates per-account Linux VMs, browsers, and proxy exits while coordinating heterogeneous local coding agents.
  3. **Terminal Egress Integrity & Kill-Switch Plane ➔ `cjakey188-sketch/CCMonitor`**: Enforces 3-way split-tunnel parity and RFC 5389 STUN/DNS leak protection.
  4. **22-Detector Forensic Code & Transcript Audit Plane ➔ `nanogenomic/NERFAudit`**: Audits agent transcripts and Git diffs for covert test weakening and unwired stubs.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **Azure Maps + Microsoft Planetary Computer + Azure Virtual Desktop** when you need cloud-hosted VDI desktops for external contractors and managed global map tile APIs without operating on-prem/cloud NVIDIA GPUs.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when you run **GPU-heavy geospatial agent workloads**, want **local multi-VM account isolation without per-seat VDI bills**, and require **deterministic forensic gating against AI test weakening**—saving **96.95%** in monthly TCO.

### Q2: How do we integrate these four projects into an enterprise engineering workflow?

1. **Egress-Protected Multi-Sandbox Development (`CCMonitor` + `claude-manager`)**:
   - Developers run `cjakey188-sketch/CCMonitor` in the system tray to verify tunnel integrity and clean `~/.claude/settings.json` state, while using `zoefix/claude-manager`'s Foreman to assign parallel tasks across isolated `claude1`/`claude2` Linux VMs and local Codex/Gemini workers.
2. **Forensic PR Gating & Geospatial Agent Deployment (`NERFAudit` + `GeoNeMo`)**:
   - Before merging Foreman branches into the main geospatial service, CI runs `nanogenomic/NERFAudit` across the session transcript and Git diff to block unwired functions or weakened tests; verified builds deploy to the `NVIDIA/GeoNeMo` Agent Console with GKB access.

### Q3: What are the key governance guardrails for enterprise deployment?

- **Architect Redlines**:
  1. **Enforce Caller-Scope Boundaries in `NVIDIA/GeoNeMo`**: Keep direct database and object-storage credentials out of agent prompts; rely on `GeoNeMo`'s scoped API layer and GKB permissions.
  2. **Use `zoefix/claude-manager` Strictly for Compliant Project/Tenant Isolation**: Use per-VM sandboxes to separate client workspaces, SSH keys, and folder mounts cleanly, and keep Foreman merges local until human review completes.
  3. **Block PRs Failing `nanogenomic/NERFAudit` Covert Subterfuge Detectors**: Treat any detection of test-assertion removal, unwired stub functions, or fake completion claims as a hard CI failure.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 4 (R992) GeoNeMo + claude-manager + CCMonitor + NERFAudit Architecture](../../../assets/github-ai-radar-2026-12-04-r4-r992-geonemo-claudemanager-ccmonitor-nerfaudit.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Geospatial Agents, Multi-VM Fleet, Egress Sentinel & Forensic Audit Selection"] --> B{"Primary Bottleneck in Vertical AI & Agent Fleet Governance?"}
    B -- "Need managed cloud VDI desktops & basic map tile REST APIs" --> C["Managed Cloud PaaS<br/>(Azure Maps + Planetary Computer + Azure Virtual Desktop)"]
    B -- "Need GPU-accelerated geospatial skills & shared GKB across agents" --> D["NVIDIA/GeoNeMo<br/>(Apache-2.0 · ★197 · MCP Geo Skills + GKB + GPU Durable Jobs + Console)"]
    B -- "Need isolated Linux VMs, browsers & proxy exits per account + Foreman" --> E["zoefix/claude-manager<br/>(Apache-2.0 · ★163 · Per-Account Linux VM Sandbox + Foreman Branch Squad)"]
    B -- "TUN drops after sleep/wake or STUN/DNS leaks expose terminal CLI" --> F["cjakey188-sketch/CCMonitor<br/>(MIT · ★122 · 3-Way Split-Tunnel Audit + RFC 5389 STUN Probe + Kill-Switch)"]
    B -- "Coding agents silently weaken tests or leave new functions unwired" --> G["nanogenomic/NERFAudit<br/>(MIT · ★93 · 751.2B-Token Empirical Suite · 22 Objective Forensic Detectors)"]
```

### 3.2 End-to-End Enterprise Production Reference Architecture

```mermaid
flowchart LR
    subgraph Sentinel["1. Egress Integrity & Kill-Switch Plane"]
        CCM["cjakey188-sketch/CCMonitor (MIT)<br/>3-Way Split-Tunnel Audit · RFC 5389 STUN/DNS · Kill-Switch"]
    end

    subgraph Sandbox["2. Multi-Account Linux VM & Foreman Plane"]
        CCM --> CM["zoefix/claude-manager (Apache-2.0 · Rust)<br/>claude1/claude2 Isolated VMs · Foreman Squad (Claude/Codex/Gemini)"]
    end

    subgraph Audit["3. 22-Detector Forensic Code Audit Plane"]
        CM --> NERF["nanogenomic/NERFAudit (MIT · Python)<br/>Strips >95% Cache Replay · Blocks Weakened Tests & Unwired Stubs"]
    end

    subgraph Geo["4. GPU Spatiotemporal Agent Plane"]
        NERF --> GEO["NVIDIA/GeoNeMo (Apache-2.0)<br/>Geospatial Knowledge Base (GKB) · Sentinel/Maritime GPU Packs"]
    end
```

### 3.3 End-to-End Egress Check, Foreman Multi-VM Execution, NERFAudit Gate & GeoNeMo Rollout Sequence

```mermaid
sequenceDiagram
    participant Dev as Architect / Engineer
    participant CCM as CCMonitor (STUN/DNS Sentinel)
    participant CM as zoefix/claude-manager (Foreman + VMs)
    participant Audit as nanogenomic/NERFAudit (22 Detectors)
    participant Geo as NVIDIA/GeoNeMo (GKB + GPU Jobs)

    Dev->>CCM: 1. Verify 3-way split-tunnel parity, settings.json & RFC 5389 STUN/DNS purity
    Dev->>CM: 2. Assign geospatial feature to Foreman across isolated Linux VM branches
    CM->>Audit: 3. Run NERFAudit 22-detector forensic scan on transcripts & Git diff before merge
    Audit-->>CM: 4. Confirm zero weakened tests & zero unwired stubs (PASS)
    Dev->>Geo: 5. Deploy verified skill to NVIDIA GeoNeMo Agent Console & publish to GKB
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `NVIDIA/GeoNeMo` (`★ 197`) | `zoefix/claude-manager` (`★ 163`) | `cjakey188-sketch/CCMonitor` (`★ 122`) | `nanogenomic/NERFAudit` (`★ 93`) | Managed Cloud PaaS (Azure Maps + AVD + GHAS) | Commercial GIS & Multi-VDI Stack (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Official NVIDIA GPU Geospatial Agent toolkit & GKB | Per-account Linux VM, browser, proxy & Foreman manager | 3-way split-tunnel, STUN/DNS anti-leak sentinel & kill-switch | 751.2B-token, 22-detector coding-agent forensic auditor | Cloud map APIs, hosted VDI desktops & static SAST | Per-seat commercial GIS + multiple cloud VDI instances |
| **Key Differentiator** | **Shared GKB + GPU time-shared jobs + Sentinel/Maritime packs** | **Isolated Linux VMs (`claude1`/`2`) + Foreman branch squad** | **Raw RFC 5389 STUN/DNS probes + instant process kill-switch** | **Catches covert test weakening & unwired stubs without confessions** | Turnkey cloud hosting & enterprise IAM | High monthly VDI/GIS fees; misses AI test weakening |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `MIT` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$290.00/mo` combined** (`$58.00` shared infra + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | `~$2,620.00/mo` (AVD seats + map queries + scanners) | **`$9,500.00/mo`** (`$5,240.00` GIS/VDI seats + `42.6h` rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Geospatial AI & Multi-Agent Engineering Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial GIS Agent Licenses + Cloud VDI Instances for Multi-Account Isolation + Manual Tunnel-Drop Incident Triage & Unwired/Stubbed Code Rework Labor)**: **`$5,240.00`** monthly SaaS and VDI spend + **`42.6h × $100.00/h = $4,260.00`** engineering rework and debugging labor = **`$9,500.00/mo`**.
>   - **Path C (Self-Hosted `NVIDIA/GeoNeMo` + `zoefix/claude-manager` + `cjakey188-sketch/CCMonitor` + `nanogenomic/NERFAudit` Stack)**: **`$58.00`** shared container and storage infrastructure + **`2.32h × $100.00/h = $232.00`** sandbox and audit rule maintenance = **`$290.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,210.00/mo`** (**`96.95%`** TCO reduction).

| Evaluation Path | GIS, Cloud VDI & Scanner SaaS / Infra Cost | Outage Triage, Stub Rework & Audit Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial GIS Seats + Multi-VDI Cloud Desktops + Manual Code Review** | `$5,240.00` | `42.6h` (`$4,260.00`) | **`$9,500.00`** | Baseline | Expensive VDI sprawl; weakened tests & unwired stubs slip into prod |
| **Path B: Ad-Hoc GDAL Scripts + Shell Env Switching + Random Spot Checks** | `$1,340.00` | `18.4h` (`$1,840.00`) | **`$3,180.00`** | `-$6,320.00` (`-66.53%`) | Env overrides leak across accounts; no shared GKB or 22-detector audit |
| **Path C: `GeoNeMo` + `claude-manager` + `CCMonitor` + `NERFAudit` Stack** | **`$58.00`** | **`2.32h` (`$232.00`)** | **`$290.00`** | **`-$9,210.00` (`-96.95%`)** | **GPU GKB + multi-VM Foreman + STUN kill-switch + 22 forensic checks** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Deploy `NVIDIA/GeoNeMo` with Caller-Scoped GKB & GPU Time-Sharing**: Connect Sentinel/Maritime packs to the Geospatial Knowledge Base and verify that agents access spatial datasets strictly through scoped APIs.
- [ ] **Isolate Project Workspaces in `zoefix/claude-manager` Linux VMs**: Assign dedicated folders and proxy exits per VM and review Foreman branch merges locally before pushing.
- [ ] **Enable `cjakey188-sketch/CCMonitor` 3-Way Split-Tunnel & STUN Probes**: Monitor `~/.claude/settings.json` overrides and arm the process kill-switch against sleep/wake TUN drops.
- [ ] **Enforce `nanogenomic/NERFAudit` 22-Detector Scans in CI**: Block PR merges whenever `NERFAudit` flags weakened test assertions, unwired functions, or fake completion claims.
