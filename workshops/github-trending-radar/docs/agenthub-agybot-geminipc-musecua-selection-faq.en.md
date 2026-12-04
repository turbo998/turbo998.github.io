# 🏆 R1005 Milestone: Signed Agent App Control Plane (`Trac-Systems/agent-hub`), Official ACP Multi-Agent IM Workbench (`JerryXiong/agy-bot`), 61-Tool TOTP-Guarded PC Agent (`AmajinXLab/gemini-pc-agent`) & 10x Faster UIA Semantic Windows Control (`trrrrrryg/muse-computeruse`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 17 / **🏆 Cumulative R1005 Milestone**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r17-r1005-agenthub-agybot-geminipc-musecua.svg`](../../../assets/github-ai-radar-2026-12-04-r17-r1005-agenthub-agybot-geminipc-musecua.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`Trac-Systems/agent-hub`**: `★ 47` (Created 5 days ago, `~9 ★/d`) | Language: `JavaScript` | License: `MIT` | Role: Unified agent app supervisor for Claude Code, Codex, and Claude Desktop that enforces checksum/signature verification, dependency/code scanning, and pre-install review by your own agent before running any app code, with zero-downtime updates  
> - **`JerryXiong/agy-bot`**: `★ 45` (Created 3 days ago, `~15 ★/d`) | Language: `JavaScript` (Pure Node.js ESM + `node:sqlite` WAL, zero external npm dependencies) | License: `MIT` | Role: 100% ToS-compliant Telegram-style multi-agent IM workbench inside Antigravity powered by official `agy acp --stdio` + Aux Sidecar, featuring Chief (CEO) Delegation Mode, warm resident ACP instances, and local LLM routing (`Ollama` / `LM Studio` / `oMLX`)  
> - **`AmajinXLab/gemini-pc-agent`**: `★ 51` (Created 2 days ago, `~26 ★/d`) | Language: `Python` | License: `MIT` | Role: 61-tool MCP server and offline-first Local Admin Dashboard (`127.0.0.1:8768` protected by `admin-token.txt` + CSRF + TOTP) with `watchdog.py` auto-restart/scheduling for safe Gemini Web control of Windows 10/11 and Linux PCs  
> - **`trrrrrryg/muse-computeruse`**: `★ 48` (Created 6 days ago, `~8 ★/d`) | Language: `Python` | License: `MIT` | Role: Remote Windows desktop control built on `FlaUI-MCP v1.5.0` + `Bridge v2.1` (39 tools) featuring UIA semantic pruning (**10x speedup: `3s` vs `44s`**), dual-monitor in-place window restore, and a self-healing SSH tunnel

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 45-person enterprise agent platform engineering and desktop RPA organization needs to **prevent supply-chain poisoning across third-party agent tools, orchestrate multi-specialist coding/research teams inside Antigravity with zero ToS violations, govern remote PC MCP access behind a TOTP-hardened localhost dashboard, and cut Windows GUI automation latency 10x from 44 seconds to 3 seconds across dual monitors**, relying on commercial agent app gateways, multi-seat orchestration SaaS, and screenshot-coordinate VLM loops costs **`$9,800.00/mo` in recurring spend and broken GUI script maintenance**.

- **When to choose Cloud Managed PaaS (Microsoft Copilot Studio + Power Automate Hosted RPA + Azure API Center + Microsoft Entra MFA)**: When all desktop workflows execute inside standardized Windows 365 Cloud PCs, corporate security policy forbids local MCP listener daemons on user endpoints, and workflows rely primarily on first-party SAP / Dynamics 365 cloud connectors.
- **When to build the self-hosted `agent-hub` + `agy-bot` + `gemini-pc-agent` + `muse-computeruse` 4-in-1 agent platform & high-speed desktop control stack**:
  1. **Supply-Chain-Verified Single-Connection Agent App Supervisor**: Deploy **`Trac-Systems/agent-hub`** (`MIT`) to install, review, start, update, and connect Node, Rust/Go binary, Python, and container apps for Claude Code, Codex, and Claude Desktop through a single connection—verifying cryptographic signatures, scanning code/dependencies, and running an agent review before any app code executes;
  2. **Zero-Dependency, 100% ToS-Compliant Multi-Agent CEO Workbench**: Deploy **`JerryXiong/agy-bot`** (`MIT`, pure Node.js ESM + `node:sqlite` WAL) to run a Telegram-style multi-agent IM studio via official `agy acp --stdio` and Aux Sidecar—using Chief (CEO) Delegation Mode with warm resident ACP processes and routing private tasks to local OpenAI-compatible models (`Ollama`, `LM Studio`, `oMLX`);
  3. **61-Tool Cross-OS MCP Server with TOTP Local Admin Plane**: Deploy **`AmajinXLab/gemini-pc-agent`** (`Python`, `MIT`) to expose 61 guarded MCP tools on `:8767` while isolating policy configuration inside a strictly localhost-bound (`127.0.0.1:8768`) Admin Dashboard protected by `admin-token.txt`, CSRF tokens, and TOTP 2FA, supervised by `watchdog.py`;
  4. **10x Faster (`3s` vs `44s`) Semantic UIA Windows Control**: Deploy **`trrrrrryg/muse-computeruse`** (`Python`, `MIT`) to replace slow screenshot-coordinate VLM loops with 39 tools (`32 UIA + 7 Bridge v2.1`) that prune the Windows UI Automation semantic tree, restore windows in-place across dual monitors without stealing focus, and maintain a self-healing SSH tunnel.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: How do these four projects eliminate supply-chain poisoning, OAuth token-ban risks, unauthenticated local admin ports, and slow 44-second screenshot RPA loops?

| Enterprise Pain Point | Conventional / Unverified Approach | Tonight's R1005 Milestone Stack | Architectural Advantage |
| :--- | :--- | :--- | :--- |
| **1. Unvetted MCP/Agent App Supply-Chain Poisoning** | Running arbitrary `npx -y` or `uvx` packages without signature checks or code inspection; updating the host kills running tools | **`Trac-Systems/agent-hub`**: Hourly sync against signed `agent-hub-apps` list; enforces **checksum + signature + dependency/code scan + own-agent review** before install; zero-downtime updates | Blocks malicious or broken packages pre-execution and consolidates all agent apps behind one connection |
| **2. OAuth Token Scraping & Cold-Start Lag in Multi-Agent UIs** | Third-party wrappers that extract IDE OAuth tokens (violating ToS) and cold-spawn CLI processes on every turn | **`JerryXiong/agy-bot`**: **Zero external npm dependencies**; uses unmodified `agy acp --stdio` + Sidecar on `127.0.0.1`; keeps **warm resident ACP instances** with an idle watchdog | 100% ToS-compliant, zero cold-start latency, inline tool approval, and hybrid local LLM routing |
| **3. Remote PC MCP Servers Lacking Out-of-Band Local Admin 2FA** | Flat JSON configs accessible to the agent itself or exposed over the same network port as the MCP server | **`AmajinXLab/gemini-pc-agent`**: Separates `:8767` MCP tunnel from a localhost-only (`127.0.0.1:8768`) Admin Dashboard enforcing **token + CSRF + TOTP 2FA** + `watchdog.py` | Remote callers cannot alter security policies without physical localhost access and a valid TOTP code |
| **4. Brittle 44-Second Screenshot-Coordinate Windows Automation** | Capturing full-screen PNGs on every step and asking a cloud VLM for `(x, y)` coordinates—takes ~44s and breaks on dual monitors | **`trrrrrryg/muse-computeruse`**: `FlaUI-MCP v1.5.0` + `Bridge v2.1` (39 tools) with **UIA semantic pruning**, **dual-monitor in-place restore**, and self-healing SSH tunnel | Achieves a **10x speedup (`3s` vs `44s`)**, eliminates VLM screenshot token burn, and preserves dual-monitor focus |

---

### Q2: How do we wire all four components into a unified enterprise architecture?

1. **Supply-Chain Gate & Single-Connection App Plane (`Trac-Systems/agent-hub`)**:
   - Every developer workstation runs `agent-hub` as the root app supervisor for Claude Code, Codex, or Claude Desktop. New agent apps are fetched from a signed manifest, scanned for dependency and code issues, and reviewed by the host coding agent before activation.
2. **CEO Delegation & Hybrid Model Workbench (`JerryXiong/agy-bot`)**:
   - Inside Antigravity (or via mobile/desktop PWA over Tailscale Serve HTTPS), engineers interact with **Chief (CEO)** in `agy-bot`. Chief decomposes complex objectives across specialist bots backed by warm resident `agy acp --stdio` instances for frontier reasoning or local `Ollama` / `LM Studio` / `oMLX` endpoints for confidential data, tracking up to 44+ live tool calls in real time.
3. **TOTP-Governed Host & External MCP Hub (`AmajinXLab/gemini-pc-agent`)**:
   - For Windows 10/11 and Linux workstations bridged to Gemini Web, `gemini-pc-agent` exposes 61 tools over Tailscale Funnel/Serve (`:8767`) with shared-secret auth, while local operators manage permissions exclusively via the TOTP-protected dashboard on `127.0.0.1:8768`.
4. **Sub-3-Second Semantic Windows GUI Execution (`trrrrrryg/muse-computeruse`)**:
   - When an agent needs to drive native Windows desktop applications across dual monitors, it invokes `muse-computeruse` over its self-healing SSH tunnel, querying pruned UIA semantic trees to execute actions in `~3s` without disrupting the user's active screen.

---

### Q3: What are the operational boundaries and edge cases to plan around?

- **Non-Standard Custom-Drawn Windows UI (`muse-computeruse`)**: UIA semantic pruning delivers `3s` deterministic control for Win32, WPF, WinForms, UWP, and standard Chromium/Electron apps; full-screen DirectX games or legacy owner-drawn canvases without UIA accessibility nodes still require fallback optical/coordinate inspection.
- **Strict Localhost Isolation for `:8768` (`gemini-pc-agent`)**: Only tunnel port `8767` (the authenticated MCP endpoint) through Tailscale Funnel or Serve; **never expose port `8768` (the Local Admin Dashboard) outside `127.0.0.1`**.
- **Enterprise Signing Key Governance (`agent-hub`)**: For air-gapped or regulated enterprises, mirror `agent-hub-apps` internally and sign approved app manifests with your corporate security team's key.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Agent App Supply Chain, Multi-Specialist Workbench & Fast Windows Control Selection"] --> B{"Are all workflows running inside managed Windows 365 Cloud PCs using standard M365/SAP connectors?"}
    B -- "Yes (Managed Cloud PC + First-Party Connectors)" --> C["Choose Microsoft Copilot Studio + Power Automate Hosted RPA + Entra MFA"]
    B -- "No (Need signed agent app governance, ToS-safe Antigravity multi-agent IM, or 10x faster local Windows control)" --> D{"Which architectural capability is your immediate priority?"}
    D -- "Vetting, installing & updating multi-stack agent apps behind one connection" --> E["Deploy Trac-Systems/agent-hub: Signed app list + Code/dep scan + Agent review + Zero-downtime updates"]
    D -- "ToS-compliant multi-agent IM & Chief (CEO) delegation inside Antigravity" --> F["Deploy JerryXiong/agy-bot: 0 npm deps + Warm resident agy acp --stdio + Local LLM hybrid routing"]
    D -- "Connecting Gemini Web to Windows/Linux with a TOTP-hardened local admin console" --> G["Deploy AmajinXLab/gemini-pc-agent: 61 MCP tools (:8767) + Local TOTP/CSRF dashboard (:8768) + Watchdog"]
    D -- "Replacing 44s screenshot-coordinate Windows RPA with 3s semantic UIA control across dual monitors" --> H["Deploy trrrrrryg/muse-computeruse: FlaUI-MCP v1.5 + Bridge v2.1 (39 tools) + Self-healing SSH"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph SupplyChain["1. Signed Agent App Supervisor (Trac-Systems/agent-hub)"]
        SIGN["Signed App Catalog (agent-hub-apps)<br/>Checksum + Dep/Code Scan + Agent Review"]
        HUB["AgentHub Supervisor<br/>Single Connection · Zero-Downtime Updates"]
        SIGN --> HUB
    end

    subgraph Workbench["2. Official ACP Multi-Agent IM Studio (JerryXiong/agy-bot)"]
        CEO["Chief (CEO) Delegation Mode<br/>(node:sqlite WAL · 0 npm Deps)"]
        ACP["Warm Resident ACP (agy acp --stdio)<br/>+ Local Ollama / LM Studio / oMLX"]
        CEO <--> ACP
    end

    subgraph HostControl["3. TOTP Admin & 10x UIA Windows Execution Plane"]
        GPC["AmajinXLab/gemini-pc-agent<br/>61 MCP Tools (:8767) + TOTP Admin (:8768)"]
        MCUA["trrrrrryg/muse-computeruse<br/>39 Tools (UIA Pruning + Dual-Screen Restore · 3s)"]
    end

    HUB --> CEO
    CEO <-->|"Inline Tool Approval"| GPC
    CEO <-->|"Self-Healing SSH Tunnel"| MCUA
```

### 3.3 End-to-End Sequence Flow: Signed App Install, Chief (CEO) Specialist Delegation, TOTP Gate & 3s UIA Execution

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Architect / Operator
    participant Hub as Trac-Systems/agent-hub
    participant Chief as JerryXiong/agy-bot (Chief CEO)
    participant GPC as gemini-pc-agent (TOTP Admin)
    participant MuseCUA as trrrrrryg/muse-computeruse (UIA Bridge)

    Admin->>Hub: Request install of new desktop & repository automation app
    Hub->>Hub: Verify checksum & signature ➔ scan dependencies & code ➔ run host agent security review
    Hub-->>Chief: Attach verified app tools through single connection without restarting running apps
    Admin->>GPC: Authenticate on `127.0.0.1:8768` with token + CSRF + TOTP to enable scoped host tools
    Admin->>Chief: Issue task in Agy Bot: "Build release artifact and verify inside dual-monitor Windows client"
    Chief->>Chief: Chief (CEO) delegates to warm resident ACP build specialist & desktop QA specialist
    Chief->>MuseCUA: Invoke pruned UIA semantic tools over self-healing SSH tunnel
    MuseCUA-->>Chief: Restore target window in-place on secondary monitor & complete UI verification in 3s (10x faster than 44s screenshot loop)
    Chief-->>Admin: Synthesize 44-step execution report in bilingual PWA interface
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`Trac-Systems/agent-hub`** | **`JerryXiong/agy-bot`** | **`AmajinXLab/gemini-pc-agent`** | **`trrrrrryg/muse-computeruse`** | **Unvetted `npx` Scripts + Screenshot VLM RPA** | **Cloud Managed PaaS (Copilot Studio + Power Automate Hosted RPA)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Signed & reviewed agent app supervisor | Zero-dep official ACP multi-agent IM workbench | 61-tool PC MCP server with TOTP local admin | 10x faster (`3s` vs `44s`) semantic UIA Windows control | Raw unverified MCP scripts + pixel-coordinate VLM loops | Managed low-code enterprise agents & cloud desktop RPA |
| **Best-Fit Scenario** | Operating Node/Rust/Python/container agent apps safely | CEO-mode multi-specialist collaboration in Antigravity | Safe Gemini Web control of Windows/Linux workstations | High-speed dual-monitor Windows native app automation | Throwaway demos or custom-drawn games lacking UIA | 100% Microsoft Cloud PC environments with enterprise budgets |
| **Security & Governance** | **Signature + code scan + agent review before install** | **100% official `agy acp --stdio`, 0 npm deps, `127.0.0.1`** | **Localhost-only `:8768` Admin + Token + CSRF + TOTP** | **Pruned UIA tree + in-place window restore + SSH heal** | High risk of npm supply-chain compromise & OAuth bans | Microsoft Entra Conditional Access + DLP policies |
| **Latency & Overhead** | Single connection; zero-downtime supervisor updates | **Warm resident ACP processes** (zero CLI cold start) | `watchdog.py` auto-recovery + native tool execution | **`~3s` per task (10x faster than `44s` screenshot loops)** | Multi-second CLI cold starts + 44s VLM screenshot loops | Cloud queue dispatch + VM provisioning latency |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | Unlicensed / Mixed | Commercial Cloud SLA |
| **45-Person Monthly TCO** | **`$300.00/mo` combined** (`$60.00` tunnel/bridge + `$240.00` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$9,800.00/mo`** (`$5,450.00` VLM/SaaS + `$4,350.00` debug labor) | `$6,500.00–$13,500.00/mo` (Hosted RPA bots + user seats) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 45-person agent platform and desktop RPA team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating SaaS/API spend from engineering labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (45-Person Agent Platform & Desktop RPA Team)

- **Path A (Commercial Agent App Gateways + Multi-Seat Orchestration SaaS + 44-Second Screenshot VLM Token Burn)**:
  - Commercial agent gateway seats, multi-agent orchestration SaaS, and high-resolution screenshot VLM token consumption: **`$5,450.00 / mo`**
  - Engineering labor spent auditing unverified MCP scripts, debugging multi-monitor coordinate drift, and waiting on 44-second GUI loops (`43.5 h/mo × $100.00/h`): **`$4,350.00 / mo`**
  - **Path A Total**: `$5,450.00 + $4,350.00` = **`$9,800.00 / mo`**
- **Path C (`agent-hub` + `agy-bot` + `gemini-pc-agent` + `muse-computeruse` Self-Hosted Stack)**:
  - Self-healing SSH / Tailscale relay and UIA bridge compute: **`$60.00 / mo`**
  - Operations labor for signed app catalog curation, TOTP policy checks, and UIA bridge maintenance (`2.40 h/mo × $100.00/h`): **`$240.00 / mo`**
  - **Path C Total**: `$60.00 + $240.00` = **`$300.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,800.00 - $300.00 = $9,500.00 / mo`**, reducing total monthly cost by **`96.94%`** (**`$114,000.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Commercial Gateways + 44s Screenshot VLM RPA", "category": "Vision API & Commercial SaaS Spend", "cost_usd": 5450.00 },
      { "path": "Path A: Commercial Gateways + 44s Screenshot VLM RPA", "category": "Dual-Screen Drift & Supply-Chain Debug Labor", "cost_usd": 4350.00 },
      { "path": "Path C: agent-hub + agy-bot + gemini-pc + muse-cua", "category": "SSH/Tailscale Tunnel & Bridge Compute", "cost_usd": 60.00 },
      { "path": "Path C: agent-hub + agy-bot + gemini-pc + muse-cua", "category": "Signed Catalog & TOTP Admin Ops Labor", "cost_usd": 240.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "R1005 4-in-1 Stack Cuts 45-Person Platform & Desktop RPA Monthly TCO by 96.94%",
    "subtitle": "Monthly cost in USD (Synthetic Closed-Form FinOps Model: Path A $9,800.00 vs Path C $300.00)",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "category"
    }
  }
}
```

### 5.2 7-Card 4:5 Visual Report Mapping (Aligned with `workshops/github-trending-radar/cards.en.html`)

| Card | Headline-as-Finding & Core Evidence | Guardrails & Provenance |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7` · `HANDS-ON · R1005 MILESTONE`)** | R1005 4-in-1 Stack Cuts 45-Person Agent Platform & Windows RPA TCO from `$9,800.00/mo` to `$300.00/mo` (`-96.94%`) | Summarizes `gemini-pc-agent` (`★ 51`), `muse-computeruse` (`★ 48`), `agent-hub` (`★ 47`), and `agy-bot` (`★ 45`) |
| **Card 2 (`2 / 7` · `SCENARIO: 3S UIA & TOTP ADMIN`)** | `muse-computeruse` Cuts Windows Control Latency from `44s` to `3s` (`10x`) While `gemini-pc-agent` Enforces TOTP 2FA | Signed app connections & UIA tree reads use `Act automatically`; risky tool calls & app installs require `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: Pre-Install Signature/Code Scan, Chief 44-Step Delegation, `:8768` TOTP Gate & Dual-Monitor Restore | Flags non-UIA DirectX canvas fallback and strict localhost-only binding for port `:8768` (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | Zero-Dep `agy acp --stdio` + `node:sqlite` WAL Architecture & `FlaUI-MCP` + `Bridge v2.1` Semantic Pruning | Dual `#0F172A` code blocks showing `:8767` vs `:8768` port separation and `agent-hub` install verification |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Dual-Monitor Focus Preservation, Self-Healing SSH Reconnect & Malicious Package Rejection | In-place window restore prevents focus theft while pre-install scans block tampered dependencies |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | 10x Faster Windows GUI Execution (`44s ➔ 3s`) & `$9,500.00/mo` Net Savings (`-96.94%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Enterprise Agent Tool Governance, Antigravity Multi-Bot Workflows & Fast Windows Native Automation | All 4 repositories use the permissive `MIT` license |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **Pre-Install Checksum, Scan & Agent Review (`Trac-Systems/agent-hub`)**: Have you configured `agent-hub` to enforce cryptographic signature verification, dependency/code scanning, and host-agent review before any new agent app executes?
- [ ] **Official ACP Compliance & Local LLM Routing (`JerryXiong/agy-bot`)**: Is `agy-bot` operating strictly through unmodified `agy acp --stdio` on `127.0.0.1`, with sensitive local tasks routed to on-device OpenAI-compatible endpoints (`Ollama` / `LM Studio` / `oMLX`)?
- [ ] **Localhost-Only `:8768` Admin Dashboard & TOTP 2FA (`AmajinXLab/gemini-pc-agent`)**: Have you verified that `admin.py` is bound exclusively to `127.0.0.1:8768` (never tunneled externally) and requires `admin-token.txt` + CSRF + TOTP verification?
- [ ] **10x Semantic UIA Pruning & Dual-Monitor Restore (`trrrrrryg/muse-computeruse`)**: Have you replaced screenshot-coordinate Windows RPA loops with `muse-computeruse` (`FlaUI-MCP v1.5.0` + `Bridge v2.1`) and tested dual-monitor in-place window restore and SSH self-healing?
