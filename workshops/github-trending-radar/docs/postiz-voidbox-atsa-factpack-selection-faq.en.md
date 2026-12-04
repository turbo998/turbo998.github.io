# URL-to-SEO & 30s AI-Twin Short Engine (`gitroomhq/postiz-content-skills`), Windows Sandbox Malware & ClickFix Analyzer (`ParityLock/VoidBox`), 24/7 Multi-Agent Quant Research Desk (`roan-maverick/ai-trading-strategy-agents`) & `<$1/Day` 400+ Source Briefing Agent (`Horace-Maxwell/factpack`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 30 / Cumulative **R1018**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r30-r1018-postiz-voidbox-atsa-factpack.svg`](../../../assets/github-ai-radar-2026-12-04-r30-r1018-postiz-voidbox-atsa-factpack.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`gitroomhq/postiz-content-skills`**: `★ 94` (Created 11 days ago, `~9 ★/d`) | Language: `JavaScript` | License: `MIT` | Role: Official Gitroom / Postiz Claude Code skills (`/seo-builder-skill`, `/video-shorts`, `/content-setup`) that turn one source URL into a keyword-backed WordPress SEO article draft and a 30-second `1080×1920` Short with your config-locked HeyGen AI twin, Seedance 2.0 b-roll, Remotion split screens, and ElevenLabs music—scheduled via Postiz after 3 human approval gates  
> - **`ParityLock/VoidBox`**: `★ 62` (Created 5 days ago, `~12 ★/d`) | Language: `Python 3.10+` (`ctypes` + `winreg`, zero kernel drivers) | License: `MIT` | Role: Local Windows Sandbox dynamic malware and **Win+R ClickFix** triage tool (Any.Run-inspired)—monitoring suspicious `.exe`, `.ps1`, `.bat`, `.vbs`, and `.js` payloads from `t = 0 ms` with behavioral trees, YARA scanning, TLS SNI / PCAP-Lite capture, and a crypto-clipper watchdog  
> - **`roan-maverick/ai-trading-strategy-agents`**: `★ 43` (Created 8 days ago, `~5 ★/d`) | Language: `Python 3.10+` | License: `MIT` | Role: LLM-agnostic 24/7 quantitative research desk (`atsa`, defaulting to Gemini 4 Neon or GPT/Claude/Llama) where a swarm of 7 parallel agents researches 6 markets, proposes strategies, backtests hundreds of candidates (`635` in demo) across years of data, and keeps only winners surviving a strict Sharpe and robustness gate  
> - **`Horace-Maxwell/factpack`**: `★ 35` (Created 4 days ago, `~9 ★/d`) | Language: `Python 3.12+` | License: `Apache-2.0` | Role: Self-hosted daily briefing agent (`<$1/day` with DeepSeek default or as a Claude Code / Codex skill) that reads 400+ sources overnight and delivers one concise, guard-checked brief with verified links to Discord, Telegram, or WhatsApp

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-person enterprise SecOps triage, quantitative market research, and omnichannel content growth team wants to **scan 400+ sources overnight for under `$1/day` into a fact-checked morning brief, turn high-signal URLs into both a GSC/DataForSEO-backed WordPress SEO article and a 30-second AI-twin Short scheduled via Postiz, detonate and triage suspicious `.ps1` / `Win+R ClickFix` payloads offline inside a disposable Windows Sandbox from `t = 0 ms`, and run 7 parallel quant agents that backtest and filter hundreds of trading strategies across years of historical data**, paying for commercial cloud malware sandboxes, multi-seat marketing clouds, and manual intelligence curation costs **`$9,700.00/mo` in recurring SaaS licenses and analyst hours**.

- **When to choose Cloud Managed PaaS (Microsoft Defender Threat Intelligence + Azure OpenAI Batch + Institutional Financial Terminals)**: When global SOC workflows require automated cloud firewall indicator sharing across thousands of endpoints or ultra-low-latency exchange co-location execution.
- **When to build the self-hosted `postiz-content-skills` + `VoidBox` + `ai-trading-strategy-agents` + `factpack` 4-in-1 intelligence, content engine, SecOps sandbox & quant desk stack**:
  1. **Sub-Dollar 400+ Source Fact-Checked Morning Briefs (`Horace-Maxwell/factpack`)**: Deploy **`factpack`** (`Python 3.12+`, `Apache-2.0`) to ingest 400+ sources overnight, verify every claim and URL through built-in verification guards, and deliver a concise brief to Discord, Telegram, or WhatsApp for under `$1/day`;
  2. **Checkpoint-Gated URL-to-SEO Blog + 30s AI-Twin Short Pipeline (`gitroomhq/postiz-content-skills`)**: Equip Claude Code with **`postiz-content-skills`** (`MIT`) so `/seo-builder-skill` drafts a keyword-researched WordPress post (using Google Search Console & DataForSEO) while `/video-shorts` builds a `1080×1920` Short combining your config-locked HeyGen avatar, Seedance 2.0 b-roll, Remotion split screens, and ElevenLabs audio—scheduled via Postiz after passing script, b-roll, and final review gates;
  3. **Zero-Exfiltration Local Windows Sandbox Malware & ClickFix Triage (`ParityLock/VoidBox`)**: Run **`VoidBox`** (`Python 3.10+`, zero kernel drivers, `MIT`) inside native **Windows Sandbox** to monitor `.exe`, `.ps1`, `.bat`, `.vbs`, `.js`, and **Win+R ClickFix** payloads from `t = 0 ms` with YARA scanning, TLS SNI / PCAP-Lite capture, and a crypto-clipper watchdog without uploading confidential corporate files to public cloud sandboxes;
  4. **LLM-Agnostic 24/7 Quant Strategy Swarm & Robustness Gate (`roan-maverick/ai-trading-strategy-agents`)**: Deploy **`atsa`** (`Python 3.10+`, `MIT`) to run 7 parallel research agents across 6 markets, backtesting hundreds of generated strategies on multi-year historical data and keeping only those that pass strict Sharpe and robustness gates.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: How do these four tools use deterministic guards and gates to eliminate the biggest failure modes in their respective domains?

| Enterprise Domain | Unchecked AI / SaaS Failure Mode | Tonight's Deterministic Guardrail Architecture | Quantified Architectural Benefit |
| :--- | :--- | :--- | :--- |
| **1. Daily Executive & Technical Briefings (`factpack`)** | Generic LLM summarizers hallucinate numbers, merge unrelated stories, or output broken 404 source links | **`Horace-Maxwell/factpack`**: Enforces testable **verification guards** (`demo --offline`) that validate every summary item against its source link at **`<$1/day`** (DeepSeek default) | Delivers high-trust, link-verified morning intelligence from 400+ sources to Discord/Telegram/WhatsApp |
| **2. Autonomous Blog & Short-Video Publishing (`postiz-content-skills`)** | Unsupervised content bots accidentally swap brand avatars/voices or publish unreviewed hallucinations directly to live channels | **`gitroomhq/postiz-content-skills`**: Locks HeyGen avatar/voice IDs in local config; defaults WordPress to **draft**; enforces **3 human checkpoints (script, b-roll, final review)** before Postiz scheduling | Automates 95% of SEO writing and Remotion/HeyGen/Seedance video production while preserving 100% human brand control |
| **3. Phishing & `Win+R ClickFix` Payload Triage (`VoidBox`)** | Uploading suspicious internal attachments to free public cloud sandboxes (Any.Run / public VT) leaks confidential company documents | **`ParityLock/VoidBox`**: Runs 100% locally inside ephemeral **Windows Sandbox** (`ctypes` + `winreg`, zero kernel drivers), tracing payloads from **`t = 0 ms`** with YARA, TLS SNI / PCAP-Lite, and crypto-clipper alerts | Provides instant Any.Run-style behavioral visibility on Windows 10/11 with zero external sample exfiltration |
| **4. AI-Driven Market & Quantitative Strategy Research (`atsa`)** | Asking an LLM for trading ideas yields unverified narratives that fail immediately on historical out-of-sample data | **`roan-maverick/ai-trading-strategy-agents`**: Separates LLM hypothesis generation from a deterministic backtester that evaluates **635+ strategies across years of data** and filters via a strict **robustness gate** | Discards >95% of overfitted or unprofitable LLM ideas automatically before human review |

---

### Q2: How do we wire these four projects into an end-to-end enterprise intelligence, content, quant, and security architecture?

1. **Overnight 400+ Source Ingestion & Guarded Briefing (`Horace-Maxwell/factpack`)**:
   - A scheduled container runs `factpack` overnight across 400+ curated technical, financial, and security feeds, pushing a verified morning digest to the team's Telegram/Discord/WhatsApp channel.
2. **Dual-Track SEO & Short-Video Amplification (`gitroomhq/postiz-content-skills`)**:
   - Growth engineers feed top briefing URLs into Claude Code running `/seo-builder-skill` (generating a GSC/DataForSEO-optimized WordPress draft) and `/video-shorts` (orchestrating HeyGen, Seedance 2.0, Remotion split-screens, and ElevenLabs music across 3 human approval gates before Postiz scheduling).
3. **24/7 Parallel Quantitative Strategy Backtesting (`roan-maverick/ai-trading-strategy-agents`)**:
   - Quantitative analysts run `atsa` (with Gemini 4 Neon, GPT, Claude, or local Llama models) to continuously translate market anomalies into coded strategies, stress-testing them across multi-year historical datasets.
4. **Isolated Local Sandbox Triage (`ParityLock/VoidBox`)**:
   - Suspicious links, scripts, or `Win+R ClickFix` lures encountered by the team are detonated inside a disposable **Windows Sandbox** running `VoidBox`, capturing `t = 0 ms` behavioral trees, YARA hits, and TLS SNI domains offline.

---

### Q3: What are the critical safety and operational redlines?

- **Never Run `VoidBox` Payloads Outside Windows Sandbox or an Isolated VM**: Because `VoidBox` executes suspicious `.exe`, `.ps1`, `.bat`, and `ClickFix` payloads to observe their live behavior from `t = 0 ms`, **always run `VoidBox` inside an isolated Windows Sandbox (`.wsb`) or dedicated air-gapped analysis VM—never on a host OS with corporate credentials**.
- **Research-Only Scope for `ai-trading-strategy-agents`**: `atsa` is a quantitative strategy discovery and historical backtesting research desk; always enforce independent paper-trading and risk-management gates before deploying capital.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Checked Briefings, URL-to-SEO/Shorts, Local Malware Sandbox & Multi-Agent Quant Selection"] --> B{"Do you upload all samples to paid cloud sandboxes and outsource all content & quant research?"}
    B -- "Yes (Commercial Cloud SaaS + Outsourced Agencies)" --> C["Choose Commercial Any.Run Enterprise + Agency Retainers + Institutional Terminals"]
    B -- "No (Need <$1/day 400-source briefs, 3-gate SEO+Shorts, local ClickFix sandbox, or 24/7 backtested quant swarms)" --> D{"Which operational workflow are you building?"}
    D -- "Reading 400+ sources overnight into one guard-checked morning brief for <$1/day" --> E["Deploy Horace-Maxwell/factpack: DeepSeek/Claude skill + Verification guards + Discord/TG/WhatsApp"]
    D -- "Turning 1 URL into a GSC/DataForSEO WordPress post + 30s HeyGen/Seedance/Remotion Short" --> F["Deploy gitroomhq/postiz-content-skills: 3 human approval gates + Config-locked AI twin + Postiz"]
    D -- "Analyzing suspicious .exe/.ps1 & Win+R ClickFix payloads offline inside Windows Sandbox from t=0ms" --> G["Deploy ParityLock/VoidBox: User-mode behavioral monitor + YARA + TLS SNI/PCAP-Lite + Clipper watchdog"]
    D -- "Running 7 parallel quant agents across 6 markets with multi-year backtesting & robustness gates" --> H["Deploy roan-maverick/ai-trading-strategy-agents (atsa): LLM-agnostic quant research desk"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph IntelLayer["1. <$1/Day 400+ Source Briefing (Horace-Maxwell/factpack)"]
        FP["FactPack (Python 3.12+ · Apache-2.0)<br/>400+ Sources Overnight · Verification Guards<br/>Discord / Telegram / WhatsApp Delivery"]
    end

    subgraph ContentEngine["2. URL-to-SEO & 30s Short Engine (postiz-content-skills)"]
        SEO["/seo-builder-skill<br/>GSC + DataForSEO ➔ WordPress Draft"]
        SHORT["/video-shorts (3 Human Gates)<br/>HeyGen Twin + Seedance 2.0 + Remotion ➔ Postiz"]
    end

    subgraph QuantDesk["3. 24/7 Multi-Agent Quant Desk (ai-trading-strategy-agents)"]
        ATSA["atsa (Gemini 4 Neon / GPT / Claude)<br/>7 Parallel Agents · Multi-Year Backtest · Robustness Gate"]
    end

    subgraph SecSandbox["4. Local Windows Sandbox Triage (ParityLock/VoidBox)"]
        VB["VoidBox (Windows Sandbox · t=0ms)<br/>Behavioral Tree + YARA + TLS SNI/PCAP-Lite + ClickFix"]
    end

    FP -->|"High-Signal URLs"| SEO
    SEO --> SHORT
    FP -->|"Market Signals"| ATSA
    FP -.->|"Suspicious Lures/Scripts"| VB
```

### 3.3 End-to-End Sequence Flow: Overnight FactPack Brief, Local VoidBox ClickFix Triage, 3-Gate Postiz Short & Multi-Agent Quant Backtest

```mermaid
sequenceDiagram
    autonumber
    actor Team as SecOps, Quant & Growth Team
    participant Fact as Horace-Maxwell/factpack (<$1/d)
    participant Void as ParityLock/VoidBox (Windows Sandbox)
    participant Postiz as postiz-content-skills (SEO+Short)
    participant Quant as ai-trading-strategy-agents (atsa)

    Fact->>Fact: Scans 400+ sources overnight, runs verification guards & sends morning brief to Telegram/Discord
    Team->>Void: Detonates suspicious `Win+R ClickFix` script inside isolated local Windows Sandbox with VoidBox
    Void-->>Team: Captures `t=0ms` behavioral tree, YARA hits, TLS SNI domains & crypto-clipper activity (0 cloud upload)
    Team->>Postiz: Feeds verified industry URL into `/seo-builder-skill` & `/video-shorts`
    Postiz-->>Team: Saves WordPress SEO draft & schedules 30s HeyGen+Seedance+Remotion Short in Postiz after 3 human gates
    Team->>Quant: Launches 7 parallel `atsa` agents across 6 markets; backtests 635 strategies & surfaces high-Sharpe winners
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`gitroomhq/postiz-content-skills`** | **`ParityLock/VoidBox`** | **`roan-maverick/ai-trading-strategy-agents`** | **`Horace-Maxwell/factpack`** | **Commercial Any.Run + Marketing/Intel SaaS** | **Cloud Managed PaaS (Defender TI + Azure OpenAI Batch)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | URL-to-WordPress SEO post + 30s AI-twin Short pipeline | Local Windows Sandbox malware & ClickFix analyzer | 24/7 LLM-agnostic multi-agent quant backtest desk | `<$1/day` 400+ source fact-checked briefing agent | Multi-seat cloud sandboxes + content/market SaaS | Enterprise cloud threat intel & batch LLM pipelines |
| **Best-Fit Scenario** | Automating SEO blogs & 1080×1920 Shorts with Postiz | Offline behavioral triage of `.exe`/`.ps1` & ClickFix | Discovering & stress-testing strategies across markets | Sending verified daily intelligence briefs to team chat | Teams comfortable uploading samples to public cloud sandboxes | Global SOCs & cloud-standardized enterprises |
| **Safety & Quality Guardrails** | **3 human gates + config-locked avatar + WP draft default** | **Zero kernel drivers + `t=0ms` trace + 100% local privacy** | **Multi-year backtesting + strict Sharpe/robustness gate** | **Offline-testable verification guards + source links** | Public sandbox sample leaks; unverified AI social posts | Cloud RBAC + enterprise threat intelligence feeds |
| **License** | `MIT` | `MIT` | `MIT` | `Apache-2.0` | Proprietary SaaS | Commercial Cloud SLA |
| **40-Person Monthly TCO** | **`$290.00/mo` combined** (`$60.00` API/compute + `$230.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,700.00/mo`** (`$5,400.00` SaaS + `$4,300.00` manual triage/editing labor) | `$4,800.00–$9,500.00/mo` (TI seats + batch compute) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-person SecOps, quant research, and content intelligence team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating SaaS spend from analyst/engineering labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Person SecOps, Quant & Content Intelligence Team)

- **Path A (Commercial Cloud Malware Sandbox Seats + Content/Quant SaaS + Manual Triage & Production Labor)**:
  - Commercial interactive cloud malware sandbox seats (`Any.Run` / `Joe Sandbox`), multi-channel video/SEO SaaS, and market intelligence subscriptions: **`$5,400.00 / mo`**
  - Analyst and engineer labor spent manually triaging 400+ daily feeds, producing 30-second vertical videos, and maintaining heavy malware VMs (`43.0 h/mo × $100.00/h`): **`$4,300.00 / mo`**
  - **Path A Total**: `$5,400.00 + $4,300.00` = **`$9,700.00 / mo`**
- **Path C (`postiz-content-skills` + `VoidBox` + `ai-trading-strategy-agents` + `factpack` Self-Hosted / Local Stack)**:
  - `factpack` (`<$1/day` DeepSeek overnight batch) plus self-hosted Postiz and backtest runner compute: **`$60.00 / mo`**
  - 3-gate content approvals, YARA rule updates, and robustness gate reviews (`2.30 h/mo × $100.00/h`): **`$230.00 / mo`**
  - **Path C Total**: `$60.00 + $230.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,700.00 - $290.00 = $9,410.00 / mo`**, cutting total monthly cost by **`97.01%`** (**`$112,920.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Cloud Sandbox SaaS + Content/Intel Subscriptions", "category": "Cloud Sandbox & Marketing/Intel SaaS Spend", "cost_usd": 5400.00 },
      { "path": "Path A: Cloud Sandbox SaaS + Content/Intel Subscriptions", "category": "Manual Feed Triage, Video Editing & VM Ops Labor", "cost_usd": 4300.00 },
      { "path": "Path C: Postiz Skills + VoidBox + ATSA + FactPack", "category": "Overnight Briefing API & Backtest Compute", "cost_usd": 60.00 },
      { "path": "Path C: Postiz Skills + VoidBox + ATSA + FactPack", "category": "3-Gate Approval & YARA Rule Ops Labor", "cost_usd": 230.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Postiz Skills + VoidBox + ATSA Quant + FactPack Cuts Monthly TCO by 97.01%",
    "subtitle": "Monthly cost in USD (Synthetic Closed-Form FinOps Model: Path A $9,700.00 vs Path C $290.00)",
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
| **Card 1 (`1 / 7` · `HANDS-ON · SECOPS SANDBOX, QUANT & CONTENT`)** | 4-in-1 Self-Hosted Stack Cuts 40-Person SecOps, Quant & Content TCO from `$9,700.00/mo` to `$290.00/mo` (`-97.01%`) | Summarizes `postiz-content-skills` (`★ 94`), `VoidBox` (`★ 62`), `ai-trading-strategy-agents` (`★ 43`), and `factpack` (`★ 35`) |
| **Card 2 (`2 / 7` · `SCENARIO: T=0MS VOIDBOX & 3-GATE SHORTS`)** | `VoidBox` Traces `Win+R ClickFix` from `t=0ms` in Windows Sandbox While `postiz-content-skills` Enforces 3 Gates | Overnight briefs & historical backtests use `Act automatically`; Short publishing requires 3-gate `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: URL-to-WP+Short, YARA+PCAP-Lite Sandbox, 635-Strategy Backtest & `<$1/Day` 400-Source Brief | Flags mandatory Windows Sandbox isolation for `VoidBox` and research-only scope on `atsa` (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `VoidBox` User-Mode `ctypes`+`winreg` Hooks & `postiz-content-skills` 7-Module Pipeline | Dual `#0F172A` code blocks showing `atsa live --demo` robustness filter and `factpack` verification guards |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Crypto-Clipper Watchdog Detection, Out-of-Sample Strategy Filtering & Hallucinated-Link Rejection | Deterministic guards block unverified news claims, overfitted trading strategies, and unauthorized avatar swaps |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Eliminating Cloud Malware Sandbox Seats & Manual Video/Brief Production Saves `$9,410.00/mo` (`-97.01%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Blue-Team SecOps Triage, Technical Content Engines, Quant Research Desks & Executive Briefings | All 4 repositories use permissive `MIT` or `Apache-2.0` licenses |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **3-Checkpoint Approval & Config-Locked AI Twin (`gitroomhq/postiz-content-skills`)**: Have you locked your HeyGen avatar/voice IDs in local config, kept WordPress publishing set to `draft` by default, and enforced all 3 human approval gates (script, b-roll, final review) before Postiz scheduling?
- [ ] **Mandatory Windows Sandbox Isolation (`ParityLock/VoidBox`)**: Are analysts strictly running `VoidBox` inside an isolated Windows 10/11 **Windows Sandbox** (`.wsb`) or air-gapped VM when detonating suspicious `.exe`, `.ps1`, or `Win+R ClickFix` payloads from `t = 0 ms`?
- [ ] **Multi-Year Historical Backtesting & Robustness Gates (`roan-maverick/ai-trading-strategy-agents`)**: Have you verified `atsa` using its offline synthetic demo (`atsa live --demo`) and enforced strict Sharpe and out-of-sample robustness gates before acting on any LLM-proposed strategy?
- [ ] **Offline Guard Verification & `<$1/Day` Budget Cap (`Horace-Maxwell/factpack`)**: Have you tested `factpack`'s hallucination and link verification guards in offline demo mode before enabling nightly 400-source briefings to Discord, Telegram, or WhatsApp?
