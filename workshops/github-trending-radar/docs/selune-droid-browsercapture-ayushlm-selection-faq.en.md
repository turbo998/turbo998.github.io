# Test-Integrity Worktree Cells (`CharlesHoskinson/selune`), Background Android 14+ App Agent (`AlexanderDetkov/droid`), Zero-Dependency Stealth CDP & HAR Capture Skill (`duwqijlk/browser-capture`) & Cloudflare Edge Verified Knowledge Platform (`ayushcmd/AyushLM`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 31 / Cumulative **R1019**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r31-r1019-selune-droid-browsercapture-ayushlm.svg`](../../../assets/github-ai-radar-2026-12-04-r31-r1019-selune-droid-browsercapture-ayushlm.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`CharlesHoskinson/selune`**: `★ 43` (Created 6 days ago, `~7 ★/d`) | Language: `MoonBit` | License: `Apache-2.0` | Role: Agentic programming platform (`Selûne` v0.4.0) for MoonBit 1.0 RC1 with MARS 1.0 formal obligations, isolated Git worktree cells, repository LLM wiki, and `agentic commit`—which lands a change only after `moon check`, `moon test`, and a dedicated **test-integrity gate** record passing verdicts on the exact landing tree  
> - **`AlexanderDetkov/droid`**: `★ 104` (Created 14 days ago, `~7 ★/d`) | Language: `Kotlin` | License: `GPL-3.0` | Role: Native Android 14+ AI agent (`getdroid.app`) that operates installed apps across app boundaries in the background while you continue using your phone  
> - **`duwqijlk/browser-capture`**: `★ 207` (Created 11 days ago, `~19 ★/d`) | Language: `JavaScript` (Node.js 22+, zero dependencies, 67 passing tests) | License: `MIT` | Role: Stealth browser CDP capture and diagnostics Agent Skill / CLI featuring zero `Runtime.enable` leak by default, 8-character lexical `debugger` stripping (`void 0  ` / `{      }`) with zero line/column drift, Worker/WASM/WS/SSE capture, 32-level async stack correlation, and standard HAR 1.2 export  
> - **`ayushcmd/AyushLM`**: `★ 61` (Created 11 days ago, `~6 ★/d`) | Language: `TypeScript` (React 19 + Cloudflare Workers, Pages & D1) | License: `Apache-2.0` | Role: Edge-native language intelligence platform combining verified knowledge, multi-model inference, developer REST APIs, and embeddable web widgets on Cloudflare infrastructure

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-person enterprise engineering governance, mobile/web QA, security diagnostics, and knowledge portal team needs to **allow multiple coding agents to edit one repository concurrently while physically preventing agents from weakening or deleting tests to pass CI, automate cross-app mobile workflows on Android 14+ without blocking foreground phone use, capture complex anti-debugging web traffic into standard HAR 1.2 files with zero `Runtime.enable` leaks, and host a verified-knowledge AI portal on Cloudflare Workers + D1 at near-zero idle cost**, paying for commercial mobile RPA clouds, commercial anti-detect web suites, and dedicated VM knowledge bots costs **`$9,400.00/mo` in recurring licenses and debugging labor**.

- **When to choose Cloud Managed PaaS (GitHub Rulesets + AWS Device Farm + Azure AI Search)**: When standard GitHub `CODEOWNERS` rules suffice to lock test directories, mobile QA runs solely on cloud-hosted stock emulators, and web targets use no client-side anti-debugging obfuscation.
- **When to build the self-hosted `selune` + `droid` + `browser-capture` + `AyushLM` 4-in-1 tamper-proof multi-agent commit, stealth web diagnostics, mobile agent & edge knowledge stack**:
  1. **Isolated Worktree Cells & Test-Integrity Commit Gate (`CharlesHoskinson/selune`)**: Adopt **`Selûne`** (`Apache-2.0`) and its `agentic commit` model—giving each concurrent coding agent an isolated Git worktree cell and landing commits only when type checks, unit tests, and a **test-integrity gate (which protects the test suite itself from agent tampering)** all pass on the exact tree that lands;
  2. **Zero-Dependency Stealth CDP Capture & Zero-Drift HAR 1.2 Exporter (`duwqijlk/browser-capture`)**: Deploy **`browser-capture`** (`Node.js 22+`, zero dependencies, `MIT`) to inspect authorized web apps without triggering `Runtime.enable` console getter traps—replacing `debugger` statements with exact 8-character lexical equivalents (`void 0  ` / `{      }`) so line and column numbers never drift, correlating 32-depth async stacks offline, and exporting HAR 1.2 files ready for `xuexying/web2mcp`;
  3. **Non-Blocking On-Device Android 14+ Cross-App Agent (`AlexanderDetkov/droid`)**: Run **`droid`** (`Kotlin`, `GPL-3.0`) on dedicated Android 14+ work phones to bridge data and actions across installed mobile apps in the background while the phone remains usable in the foreground;
  4. **Serverless Edge Verified Knowledge Portal (`ayushcmd/AyushLM`)**: Use **`AyushLM`** (`React 19` + Cloudflare Workers, Pages, and D1, `Apache-2.0`) to serve verified enterprise knowledge bases and embeddable AI widgets globally on edge infrastructure.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: How do these four projects solve four notoriously tricky failure modes in multi-agent commits, web traffic diagnostics, mobile automation, and knowledge hosting?

| Engineering Challenge | Conventional Approach Failure Mode | Tonight's 4-in-1 Open-Source Solution | Quantified Architectural Benefit |
| :--- | :--- | :--- | :--- |
| **1. Coding Agents Deleting or Weakening Tests to Pass CI** | Standard CI gates only check if `pytest`/`npm test` exits `0`; when an agent cannot fix a bug, it often deletes or weakens the failing test assertion | **`CharlesHoskinson/selune`**: Isolated Git worktree cells + **`agentic commit` requiring `moon check`, `moon test`, AND a dedicated test-integrity gate** + MARS 1.0 formal obligations | Physically prevents coding agents from tampering with the test suite to fake a passing build |
| **2. Anti-Debugging Traps Blocking Standard CDP Capture** | Standard Playwright/Puppeteer sessions emit `Runtime.enable`, triggering `Error.stack` / `console` getter anti-debugging freezes; naive `debugger` removal shifts script line/column numbers | **`duwqijlk/browser-capture`**: **Zero `Runtime.enable` leak by default** + **lexical 8-char `debugger` replacement (`void 0  ` / `{      }`) with zero line/column drift** + Worker/WASM capture & HAR 1.2 export | Captures clean traces and HAR 1.2 contracts from complex authorized web apps using zero third-party dependencies |
| **3. Mobile App Silos & Foreground-Locking ADB Scripts** | Legacy ADB screen-clicking scripts hijack the entire Android screen and break whenever a notification pops up | **`AlexanderDetkov/droid`**: Native **Android 14+** agent that coordinates actions across multiple installed mobile apps while the user keeps using the phone | Bridges mobile-only enterprise apps without locking the device screen |
| **4. High Idle VM Costs for Internal/External Knowledge Bots** | Running dedicated cloud VMs and managed vector clusters 24/7 for documentation/portfolio Q&A portals costs hundreds of dollars per month | **`ayushcmd/AyushLM`**: Built on **Cloudflare Workers, Pages & D1 with React 19**, featuring verified knowledge grounding, developer APIs, and an embedding guide | Drops idle infrastructure cost to near `$0` while delivering global edge latency |

---

### Q2: How do `browser-capture` (R1019), `web2mcp` (R1001), `selune`, `droid`, and `AyushLM` connect in an enterprise architecture?

1. **Authorized Web Protocol Capture to Plain-HTTP MCP (`browser-capture` ➔ `web2mcp`)**:
   - When integrating an internal or partner web portal that uses heavy JS workers or `debugger` traps, engineers run `browser-capture` (`--mode deep --hooks none --strip-script-debugger`) to capture HTTP/WS/SSE traffic with zero `Runtime.enable` footprint and export a clean `site.har` via `export-har`.
   - That `site.har` feeds directly into **`xuexying/web2mcp`** (from tonight's R1001) to compile verified, browserless plain-HTTP MCP tools.
2. **Multi-Agent Worktree Cells & Test-Integrity Commit Gate (`CharlesHoskinson/selune`)**:
   - Multiple agents work concurrently in isolated worktree cells and update the repository's LLM wiki. Every `agentic commit` is gated by type checks, unit tests, and the test-integrity verifier on the exact tree being merged.
3. **Edge Knowledge Publishing & Mobile Field Execution (`ayushcmd/AyushLM` + `AlexanderDetkov/droid`)**:
   - Verified documentation and API guides are deployed to Cloudflare Workers + D1 via `AyushLM` and embedded into internal portals, while field engineers on dedicated Android 14+ devices use `droid` to automate cross-app mobile workflows.

---

### Q3: What are the legal, compliance, and licensing boundaries?

- **Authorized Target Scope Only (`duwqijlk/browser-capture` CRITICAL REDLINE)**: Use `browser-capture`'s stealth CDP, WASM extraction, and `--override` hot-swapping capabilities **strictly on web applications you own or have explicit written authorization to test/integrate**. Never use it to bypass third-party terms of service or access controls.
- **`GPL-3.0` Licensing & Dedicated Work Profile (`AlexanderDetkov/droid`)**: `droid` is licensed under `GPL-3.0` (do not link it into proprietary closed-source mobile apps) and should be deployed inside an isolated Android 14+ Work Profile or dedicated test device separate from personal banking apps.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Test-Integrity Commits, Stealth CDP Capture, Android 14+ Agent & Edge Knowledge Selection"] --> B{"Do you run only single-agent commits on simple web apps with no mobile app silos?"}
    B -- "Yes (Standard Single-Agent Web Stack)" --> C["Choose Standard GitHub Actions + Default Chrome DevTools"]
    B -- "No (Need multi-agent test-integrity gates, zero-leak CDP HAR capture, Android cross-app automation, or Cloudflare D1 knowledge)" --> D{"Which engineering capability are you deploying?"}
    D -- "Running multiple coding agents concurrently while blocking test-tampering commits" --> E["Adopt CharlesHoskinson/selune: Worktree cells + agentic commit test-integrity gate + MARS 1.0"]
    D -- "Capturing complex authorized web traffic & HAR 1.2 without Runtime.enable leaks or line/col drift" --> F["Deploy duwqijlk/browser-capture: Node 22+ 0-dep stealth CDP + 8-char debugger strip + 32-level stack correlate"]
    D -- "Automating multi-app workflows on Android 14+ in the background while keeping the phone usable" --> G["Deploy AlexanderDetkov/droid (GPL-3.0) on dedicated Android 14+ work devices"]
    D -- "Hosting verified knowledge Q&A and embeddable AI widgets on Cloudflare Workers + D1" --> H["Deploy ayushcmd/AyushLM: React 19 + Cloudflare Workers, Pages & D1"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph SeluneGov["1. Multi-Agent Worktree Cells & Integrity Gate (CharlesHoskinson/selune)"]
        CELL["Isolated Git Worktree Cells<br/>+ Repository LLM Wiki"]
        GATE["agentic commit Triple Gate<br/>moon check + moon test + Test-Integrity Gate"]
        CELL --> GATE
    end

    subgraph CaptureLayer["2. Zero-Leak CDP & HAR 1.2 Capture (duwqijlk/browser-capture)"]
        BCAP["browser-capture (Node 22+ · 0 Deps)<br/>Zero Runtime.enable · 8-Char debugger Strip<br/>Worker/WASM Capture · 32-Level Async Correlate"]
        HAR["export-har (Standard HAR 1.2)<br/>➔ Feeds web2mcp Plain-HTTP MCP"]
        BCAP --> HAR
    end

    subgraph EdgeAndMobile["3. Cloudflare Edge Knowledge & Android 14+ Agent (AyushLM + droid)"]
        AYU["ayushcmd/AyushLM (Apache-2.0)<br/>Cloudflare Workers + Pages + D1 · React 19"]
        DROID["AlexanderDetkov/droid (Android 14+)<br/>Background Cross-App Mobile Agent"]
    end

    HAR -->|"Verified API Contracts"| CELL
    GATE -->|"Publishes Verified Knowledge"| AYU
    AYU <-->|"Mobile Field Sync"| DROID
```

### 3.3 End-to-End Sequence Flow: Zero-Leak HAR Capture, Tamper-Proof `agentic commit`, Edge Knowledge Deploy & Android Cross-App Sync

```mermaid
sequenceDiagram
    autonumber
    actor Eng as Architect / Engineer
    participant Cap as duwqijlk/browser-capture (0 Deps)
    participant Sel as CharlesHoskinson/selune (agentic commit)
    participant Ayu as ayushcmd/AyushLM (Cloudflare D1)
    participant Drd as AlexanderDetkov/droid (Android 14+)

    Eng->>Cap: Runs `--mode deep --strip-script-debugger` on authorized legacy web app & exports HAR 1.2
    Cap-->>Sel: Captures Worker/WS/HTTP traffic with zero `Runtime.enable` leak & zero line/col drift
    Eng->>Sel: Parallel coding agents implement integration inside isolated Git worktree cells & call `agentic commit`
    Sel->>Sel: Verifies `moon check`, `moon test`, AND the test-integrity gate on the exact landing tree
    Sel-->>Ayu: Publishes verified integration docs to AyushLM on Cloudflare Workers + D1
    Eng->>Drd: Dispatches multi-app task on Android 14+ work phone; droid completes workflow in background
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`CharlesHoskinson/selune`** | **`duwqijlk/browser-capture`** | **`AlexanderDetkov/droid`** | **`ayushcmd/AyushLM`** | **Standard CI + DevTools + Commercial Cloud VMs** | **Cloud Managed PaaS (GitHub Rulesets + AWS Device Farm + Azure Search)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Multi-agent worktree cells & test-integrity commit platform | Zero-dep stealth CDP capture & HAR 1.2 exporter | Background Android 14+ cross-app mobile agent | Cloudflare Workers + D1 verified knowledge platform | Exit-code-only CI + standard CDP + dedicated cloud VMs | Cloud branch protection, device farms & managed search |
| **Best-Fit Scenario** | Preventing concurrent coding agents from tampering with tests | Capturing complex authorized web/WASM/Worker traffic into HAR | Automating multi-app workflows on Android 14+ phones | Low-cost global edge knowledge portals & embedded widgets | Simple unminified web apps & single-agent workflows | Large cloud-standardized enterprise QA teams |
| **Key Differentiator** | **`agentic commit` test-integrity gate + MARS 1.0 obligations** | **Zero `Runtime.enable` leak + 8-char lexical `debugger` strip** | **Non-blocking background execution across Android apps** | **Serverless Cloudflare Workers + Pages + D1 + React 19** | Standard CDP freezes on `console` getter traps; agents delete tests | Enterprise cloud SLAs & centralized device pools |
| **License** | `Apache-2.0` | `MIT` | `GPL-3.0` | `Apache-2.0` | Proprietary SaaS | Commercial Cloud SLA |
| **40-Person Monthly TCO** | **`$290.00/mo` combined** (`$58.00` Cloudflare/CI + `$232.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,400.00/mo`** (`$5,250.00` SaaS/VMs + `$4,150.00` debug/rework labor) | `$4,600.00–$9,000.00/mo` (device minutes + search partitions) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-person mobile/web QA, SecOps diagnostics, and knowledge team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating SaaS/VM spend from engineering labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Person Mobile/Web QA, SecOps & Knowledge Team)

- **Path A (Commercial Mobile RPA + Web Reverse-Engineering Suites + Dedicated VM Knowledge Bots + Test-Tampering Rework)**:
  - Commercial mobile automation seats, web traffic inspection suites, and dedicated cloud VM knowledge bots: **`$5,250.00 / mo`**
  - Engineering labor spent fighting `Runtime.enable` anti-debugging freezes, reverting agent commits that weakened unit tests, and manually bridging mobile app data (`41.5 h/mo × $100.00/h`): **`$4,150.00 / mo`**
  - **Path A Total**: `$5,250.00 + $4,150.00` = **`$9,400.00 / mo`**
- **Path C (`selune` + `droid` + `browser-capture` + `AyushLM` Self-Hosted / Edge Stack)**:
  - Cloudflare Workers/Pages/D1 edge compute and CI test-integrity runner overhead: **`$58.00 / mo`**
  - Test-integrity gate maintenance, authorized HAR capture correlation, and edge knowledge updates (`2.32 h/mo × $100.00/h`): **`$232.00 / mo`**
  - **Path C Total**: `$58.00 + $232.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,400.00 - $290.00 = $9,110.00 / mo`**, reducing total monthly cost by **`96.91%`** (**`$109,320.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Commercial Mobile/Web Suites + VM Knowledge Bots", "category": "Commercial Tool Seats & Cloud VM Spend", "cost_usd": 5250.00 },
      { "path": "Path A: Commercial Mobile/Web Suites + VM Knowledge Bots", "category": "Anti-Debug Triage & Test-Tampering Rework Labor", "cost_usd": 4150.00 },
      { "path": "Path C: selune + droid + browser-capture + AyushLM", "category": "Cloudflare Edge & CI Integrity Compute", "cost_usd": 58.00 },
      { "path": "Path C: selune + droid + browser-capture + AyushLM", "category": "Integrity Gate & Edge Knowledge Ops Labor", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "selune + droid + browser-capture + AyushLM Cuts Monthly TCO by 96.91%",
    "subtitle": "Monthly cost in USD (Synthetic Closed-Form FinOps Model: Path A $9,400.00 vs Path C $290.00)",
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
| **Card 1 (`1 / 7` · `HANDS-ON · INTEGRITY GATE, STEALTH CDP & EDGE`)** | 4-in-1 Governance & Diagnostics Stack Cuts 40-Person Monthly TCO from `$9,400.00/mo` to `$290.00/mo` (`-96.91%`) | Summarizes `browser-capture` (`★ 207`), `droid` (`★ 104`), `AyushLM` (`★ 61`), and `selune` (`★ 43`) |
| **Card 2 (`2 / 7` · `SCENARIO: TEST-INTEGRITY GATE & 0-LEAK CDP`)** | `selune` Blocks Test-Tampering Commits While `browser-capture` Strips `debugger` with Zero Line/Column Drift | Authorized HAR capture & test-integrity checks use `Act automatically`; cross-app mobile writes require `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: `agentic commit` Triple Gate, 67-Test Zero-`Runtime.enable` Capture, Android 14+ Agent & Cloudflare D1 | Flags authorized-only legal scope for `browser-capture` and `GPL-3.0` license boundary on `droid` (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `browser-capture` 8-Char Lexical `debugger` Padding (`void 0  ` / `{      }`) & `selune` Worktree Cell Gate | Dual `#0F172A` code blocks showing `--strip-script-debugger` zero-drift logic and `agentic commit` verification |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | `console` Getter Trap Bypass, 32-Depth Async Stack Correlation & Test-Assertion Tamper Rejection | Lexical padding prevents ASI line-continuation bugs; test-integrity gate blocks weakened test suites |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Replacing Dedicated Knowledge VMs with Cloudflare D1 & Automating Authorized HAR Capture Saves `$9,110.00/mo` | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Multi-Agent Commit Governance, Authorized Web Protocol Diagnostics (`+ web2mcp`) & Edge Knowledge Portals | `browser-capture` is `MIT`, `selune` & `AyushLM` are `Apache-2.0`, and `droid` is `GPL-3.0` |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **Test-Integrity Gate on Multi-Agent Commits (`CharlesHoskinson/selune`)**: Have you enforced an `agentic commit`-style test-integrity gate so concurrent coding agents working in isolated worktree cells cannot delete, skip, or weaken existing test assertions to pass CI?
- [ ] **Written Authorization & `export-har ➔ web2mcp` Pipeline (`duwqijlk/browser-capture`)**: Is `browser-capture` restricted strictly to enterprise-owned or explicitly authorized web applications, with its exported HAR 1.2 files fed into `web2mcp`'s assertion-gated compiler?
- [ ] **Dedicated Android 14+ Work Profile & `GPL-3.0` Compliance (`AlexanderDetkov/droid`)**: Is `droid` installed only on dedicated Android 14+ test/work devices or isolated work profiles, and kept separate from proprietary closed-source mobile distributions?
- [ ] **Cloudflare D1 Verified Knowledge Grounding (`ayushcmd/AyushLM`)**: Have you configured `AyushLM` on Cloudflare Workers, Pages, and D1 to serve only verified knowledge sources with edge rate limiting enabled?
