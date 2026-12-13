# Real-Time Global Risk & Supply-Chain MCP Dashboard (`koala73/worldmonitor`), Exploit-Proving Autonomous AI Pentester (`KeygraphHQ/shannon`), Hardware-Aware LLM Capacity Planner (`AlexsJones/llmfit`) & Offline Multi-Agent Framework for Regulated Teams (`MervinPraison/PraisonAI`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Decision Guide (GitHub Trending AI Radar `2026-12-13` Night Round 2 / Cumulative Round `R1127`)
> **Covered Projects**: [`koala73/worldmonitor`](https://github.com/koala73/worldmonitor) (Daily Trending **`#5`**, **`+606 ★ today`**, **`★ 93,885`**, `14,851 forks`, `AGPL-3.0`, TypeScript: open-source real-time global intelligence dashboard, REST API, and native MCP server tracking live geopolitics, conflicts, shipping chokepoints, markets, and country risk) · [`KeygraphHQ/shannon`](https://github.com/KeygraphHQ/shannon) (Daily Trending **`#6`**, **`+78 ★ today`**, **`★ 53,169`**, `6,323 forks`, `AGPL-3.0`, TypeScript: Keygraph's autonomous AI pentester for web applications and APIs launched via `npx @keygraph/shannon@latest`; combines white-box source analysis with live exploit execution under a strict **"No exploit, no report"** policy) · [`AlexsJones/llmfit`](https://github.com/AlexsJones/llmfit) (Daily Trending **`#7`**, **`+193 ★ today`**, **`★ 40,040`**, `2,668 forks`, `MIT`, Rust: SignPath-signed pure-Rust CLI that profiles CPU, system RAM, and GPU VRAM in one command to match hardware against hundreds of open-source LLMs, quantizations, and inference providers) · [`MervinPraison/PraisonAI`](https://github.com/MervinPraison/PraisonAI) (Daily Trending **`#10`**, **`+27 ★ today`**, **`★ 10,178`**, `1,808 forks`, `MIT`, Python: offline-capable multi-agent framework with **`2M+` PyPI downloads** and `600+` releases in the past year, built for banks, insurers, and hospitals with test-gated progressive task cutover to private models, automatic quality-slip fallback, and full regulatory audit logs)
> **Core Enterprise Scenarios**: Global manufacturing, financial services (BFSI), and healthcare enterprises encounter four critical roadblocks when deploying private AI systems: **(1) supply-chain and risk agents lack structured real-time MCP feeds for shipping chokepoints and country risk without paying six-figure commercial terminal fees; (2) AppSec teams are buried under unverified theoretical scanner alerts while external pentests are too slow and costly for continuous releases; (3) infrastructure teams over-provision GPUs or suffer OOM crashes due to guesswork when sizing local LLMs; and (4) regulated institutions fear migrating tasks from frontier cloud APIs to private local models without automated quality gates, instant fallback, and regulator-ready audit trails**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer integration architecture, peer comparison matrix, and closed-form FinOps TCO analysis for a 40-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdicts)

1. **Need real-time global shipping chokepoints, geopolitical events, market shifts, and country risk exposed directly to enterprise supply-chain agents via REST and MCP** ➔ Choose **[`koala73/worldmonitor`](https://github.com/koala73/worldmonitor) (`+606 ★ today`, `★ 93,885`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Instead of paying exorbitant enterprise intelligence terminal licenses, `worldmonitor` aggregates global maritime chokepoints, conflicts, macroeconomic indicators, and country risk into a real-time dashboard, REST API, and native MCP server (`skills.sh` / npm), giving procurement and logistics agents live situational awareness.
2. **Need an autonomous web and API pentester that traces source code and executes real exploits in staging so security teams receive zero false positives** ➔ Choose **[`KeygraphHQ/shannon`](https://github.com/KeygraphHQ/shannon) (`+78 ★ today`, `★ 53,169`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Run `npx @keygraph/shannon@latest` against your repository and staging environment. `shannon` reads the source code to map attack vectors, then executes actual exploits to prove impact before production—enforcing **"No exploit, no report"** so engineers only fix proven vulnerabilities.
3. **Need to know in one command exactly which open-source LLMs, quantizations, and context lengths your workstations or on-prem GPU servers can comfortably run** ➔ Choose **[`AlexsJones/llmfit`](https://github.com/AlexsJones/llmfit) (`+193 ★ today`, `★ 40,040`, `MIT`)**.
   - **Plain-English Mechanism**: `llmfit` is a SignPath-signed Rust binary that inspects CPU, system RAM, and GPU VRAM, cross-referencing hardware capacity against hundreds of open-source models and providers to eliminate both OOM crashes and GPU over-provisioning waste.
4. **Need a fully offline-capable Python multi-agent framework for banks, insurers, and hospitals with test-gated private model migration and automatic quality fallback** ➔ Choose **[`MervinPraison/PraisonAI`](https://github.com/MervinPraison/PraisonAI) (`+27 ★ today`, `★ 10,178`, `MIT`)**.
   - **Plain-English Mechanism**: `PraisonAI` (`2M+` downloads) moves workloads to private on-prem models **one task at a time** only after passing automated quality tests; if accuracy slips in production, it automatically falls back while recording every step for regulatory compliance.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How should an enterprise choose between this 4-repo open-source stack (Path C), Cloud Managed PaaS (Microsoft Defender Threat Intelligence + Azure AI Foundry + Managed GPU Endpoints, Path B), and Commercial Risk Terminals + External Pentests + Unsized GPU Clusters (Path A)?

- **4-Layer Hardware Sizing, Regulated Offline Multi-Agent, Global Risk MCP & Exploit-Proving AppSec Reference Architecture (Path C)**:
  1. **Hardware Capacity & Quantization Sizing Layer ➔ `AlexsJones/llmfit`**: Audits on-prem GPU/CPU nodes before model deployment to lock in right-sized quantizations and context windows.
  2. **Regulated Offline Multi-Agent & Quality-Fallback Layer ➔ `MervinPraison/PraisonAI`**: Orchestrates offline Python/YAML agents on right-sized local models with per-task test gates, automatic quality-drift fallback, and regulator audit trails.
  3. **Real-Time Global Supply-Chain & Country Risk MCP Layer ➔ `koala73/worldmonitor`**: Feeds live shipping chokepoint, conflict, and country-risk telemetry into `PraisonAI` risk and procurement agents over MCP.
  4. **Staging Exploit-Verification Gate Layer ➔ `KeygraphHQ/shannon`**: Runs white-box + black-box autonomous pentesting (`npx @keygraph/shannon@latest`) in isolated staging prior to release, reporting only exploit-proven vulnerabilities.
- **When to prefer Cloud Managed PaaS (Path B)?**
  - When workloads are approved for public/hybrid cloud and the organization prefers elastic managed GPU endpoints with native Defender threat intelligence, choose **Microsoft Defender Threat Intelligence + Azure AI Foundry + Managed GPU Endpoints** (`$2,400.00/mo` for a 40-person team).
- **When to choose this open-source 4-repo stack (Path C)?**
  - When operating in **regulated financial, healthcare, or global manufacturing environments requiring strict on-prem data residency, hardware cost discipline, and zero-false-positive pre-release pentesting**, Path C cuts monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (saving **`$9,310.00/mo`** or **`96.98%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Right-size private inference nodes with `llmfit`**:
   - Run `llmfit` across candidate workstations and on-prem GPU servers to select the exact model family and quantization tier that fits available VRAM with headroom for KV cache.
2. **Step 2: Deploy `PraisonAI` workflows connected to `worldmonitor` MCP**:
   - Define multi-agent risk, compliance, and supply-chain workflows in `PraisonAI`, attach the self-hosted `worldmonitor` MCP server for live geopolitical and shipping-lane signals, and enable per-task regression testing with audit logging.
3. **Step 3: Gate every staging release with `shannon`**:
   - Trigger `npx @keygraph/shannon@latest` against an isolated staging deployment on every major release so source-derived attack paths are tested with real exploits before production cutover.

### Q3: What are the key licensing and operational safety guardrails?

- **Architect Guardrails**:
  1. **Run `KeygraphHQ/shannon` strictly against isolated staging environments you own**: Because `shannon` executes real exploits to prove vulnerabilities, **never point it at live production databases or third-party external domains** without explicit written authorization and isolated snapshot recovery.
  2. **Respect `AGPL-3.0` service isolation for `worldmonitor` and `shannon`**: Deploy `worldmonitor` as a standalone internal dashboard/MCP service and run `shannon` as an independent CLI security gate rather than linking their source into proprietary closed-source distributions.
  3. **Keep `PraisonAI` fallback routes within your compliance perimeter**: In air-gapped or HIPAA/PCI-DSS environments, configure `PraisonAI`'s automatic quality-slip fallback to route to a larger on-prem or private VPC model rather than an unapproved public consumer API.

---

## 3. 🧭 Visual Architecture & Selection Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 2 (R1127) worldmonitor + shannon + llmfit + PraisonAI Architecture](../../../assets/github-ai-radar-2026-12-13-r2-r1127-worldmonitor-shannon-llmfit-praisonai.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise LLM Hardware Sizing, Regulated Offline Agents, Global Risk MCP & AI Pentesting"] --> B{"What is your primary enterprise application & architecture bottleneck?"}
    B -- "Cloud-first enterprise seeking elastic managed GPUs and Defender threat feeds" --> C["Choose Cloud Managed PaaS<br/>(Defender Threat Intel + Azure AI Foundry + Managed GPU)"]
    B -- "Unsure which open-source LLMs & quantizations fit your CPU/RAM/GPU without OOM or waste" --> D["Choose AlexsJones/llmfit<br/>(MIT · +193★ today · ★40,040 · 1-Command Rust Hardware & Model Sizer)"]
    B -- "Regulated bank/hospital needing offline Python agents with test-gated cutover & fallback" --> E["Choose MervinPraison/PraisonAI<br/>(MIT · +27★ today · ★10,178 · 2M+ Downloads · Test-Gated Private AI)"]
    B -- "Supply-chain & risk agents need real-time shipping chokepoints, conflicts & country risk MCP" --> F["Choose koala73/worldmonitor<br/>(AGPL-3.0 · +606★ today · ★93,885 · Live Global Risk Dashboard & MCP)"]
    B -- "Tired of scanner false positives; need autonomous pentester that proves real exploits" --> G["Choose KeygraphHQ/shannon<br/>(AGPL-3.0 · +78★ today · ★53,169 · 'No Exploit, No Report' AI Pentester)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph Sizing["1. Hardware & LLM Capacity Sizing Layer"]
        FIT["AlexsJones/llmfit (MIT · +193★ today · ★40.0k)<br/>CPU/RAM/VRAM Profiler · Optimal Quantization & Context Sizer"]
    end

    subgraph AgentCore["2. Regulated Offline Multi-Agent Layer"]
        FIT --> PRAI["MervinPraison/PraisonAI (MIT · +27★ today · ★10.1k)<br/>2M+ Downloads · Per-Task Test Gate · Auto Fallback · Audit Trail"]
    end

    subgraph RiskMCP["3. Global Risk & Chokepoint MCP Layer"]
        PRAI <--> WMON["koala73/worldmonitor (AGPL-3.0 · +606★ today · ★93.8k)<br/>Shipping Chokepoints / Geopolitics / Country Risk · REST & MCP"]
    end

    subgraph Pentest["4. Staging Exploit-Verification Layer"]
        PRAI --> SHAN["KeygraphHQ/shannon (AGPL-3.0 · +78★ today · ★53.1k)<br/>npx @keygraph/shannon · Source Analysis + Real Exploit Proof"]
    end
```

### 3.3 End-to-End Hardware Sizing, Risk MCP Ingestion, Regulated Agent Execution & Staging Pentest Sequence

```mermaid
sequenceDiagram
    participant Arch as Solution Architect / Risk Officer
    participant Fit as AlexsJones/llmfit (Hardware Sizer)
    participant Prai as MervinPraison/PraisonAI (Regulated Agents)
    participant Mon as koala73/worldmonitor (Global Risk MCP)
    participant Shan as KeygraphHQ/shannon (Exploit Pentester)

    Arch->>Fit: 1. Run llmfit on on-prem GPU servers to profile VRAM & bandwidth
    Fit-->>Arch: 2. Output optimal LLM family, quantization tier & safe context window
    Arch->>Prai: 3. Launch PraisonAI offline multi-agent workflow with per-task quality gates
    Prai->>Mon: 4. Query live shipping chokepoints & country risk via worldmonitor MCP
    Mon-->>Prai: 5. Return structured risk indicators; agents generate auditable mitigation plan
    Arch->>Shan: 6. Trigger npx @keygraph/shannon against isolated staging Web/API deployment
    Shan-->>Arch: 7. Analyze source attack paths, execute real exploits, and report 0-FP verified findings
```

---

## 4. 📊 Peer Open-Source vs. Commercial Cloud Service Selection Matrix

| Dimension | `koala73/worldmonitor` (`★ 93,885`) | `KeygraphHQ/shannon` (`★ 53,169`) | `AlexsJones/llmfit` (`★ 40,040`) | `MervinPraison/PraisonAI` (`★ 10,178`) | Cloud Managed PaaS (`Defender TI + Azure AI Foundry + Managed GPU`) | Commercial Risk Terminals + Manual Pentests + Unsized GPUs (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Architectural Role** | Real-time global geopolitics, shipping chokepoint & country risk REST/MCP hub | Autonomous white-box + live-exploit AI pentester ("No exploit, no report") | One-command Rust CPU/RAM/GPU hardware profiler & LLM capacity sizer | Offline-capable Python multi-agent framework with test-gated private AI cutover | Managed cloud threat intelligence, agent orchestration & elastic GPU endpoints | Six-figure risk terminals, slow manual pentests & over-provisioned GPU nodes |
| **Key Quantitative Metric** | **`+606 ★ today`; live chokepoint/market/conflict feeds + native MCP server** | **`+78 ★ today`; source-to-exploit PoC verification via `npx @keygraph/shannon`** | **`+193 ★ today`; SignPath-signed Rust CLI matching 100s of models & providers** | **`+27 ★ today`; `2M+` PyPI downloads, `600+` releases & regulator audit logs** | 99.9% SLA, Entra ID governance, elastic cloud scaling | High annual terminal fees, SAST false-positive fatigue & wasted VRAM |
| **Best-Fit Scenario** | Supply-chain disruption alerts, logistics rerouting & country-risk scoring agents | Pre-release staging penetration testing for web apps & agent APIs | Sizing local/edge workstations and on-prem GPU clusters before procurement | Banks, insurers & hospitals migrating tasks to offline private AI safely | Cloud-first enterprises requiring zero on-prem hardware management | Traditional teams relying on manual consulting retainers and guesswork sizing |
| **License** | `AGPL-3.0` | `AGPL-3.0` | `MIT` | `MIT` | Commercial Cloud PaaS (per GPU-hour / token / seat) | Proprietary SaaS & Consulting |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` right-sized infra + `2.32h` ops) | Same (on-demand local CLI replacing per-engagement pentest fees) | Same (`MIT` sizer eliminating GPU over-provisioning waste) | Same (`MIT` offline agent framework with built-in audit trails) | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/GPU waste + `42.5h` rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Evidence (`measured`)**: All four primary repositories in this round are verified on today's sealed GitHub Daily Trending HTML snapshot [`evidence/trending-daily-2026-12-13-raw.html`](../evidence/trending-daily-2026-12-13-raw.html) (LF `sha256: baf8d849a8f94ae3429ef4a6a56ab42e6784be624f0c12e1780c13e8e7942c4b`): `koala73/worldmonitor` (`#5`, `+606 ★ today`, `★ 93,885`), `KeygraphHQ/shannon` (`#6`, `+78 ★ today`, `★ 53,169`), `AlexsJones/llmfit` (`#7`, `+193 ★ today`, `★ 40,040`), and `MervinPraison/PraisonAI` (`#10`, `+27 ★ today`, `★ 10,178`). Track B breakout metadata is sealed in [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json) (LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`) with `stars_today` strictly marked as **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `MervinPraison/PraisonAI`'s `2M+` PyPI downloads and `600+` annual releases are cited from its official README.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: The closed-form monthly TCO comparison below models a **40-person regulated enterprise AI, risk, and security team** (`$100.00/h` loaded engineering rate) and is deterministically verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Risk Terminal Subscriptions, Pentest Retainers & GPU Sizing Waste | Monthly False-Positive Triage, OOM Tuning & Audit Prep Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Risk Feeds + External Pentests + Over-Provisioned GPUs** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Defender TI + Azure AI Foundry + GPU`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`worldmonitor` + `shannon` + `llmfit` + `PraisonAI`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Hardware Pre-Sizing Gate]**: Have you run `AlexsJones/llmfit` on target servers and developer machines prior to model rollout to verify VRAM fit, quantization accuracy, and context headroom?
- [ ] **[Test-Gated Offline Cutover]**: In regulated BFSI/healthcare workflows using `MervinPraison/PraisonAI`, are per-task evaluation tests, automatic quality-drift fallback, and regulator audit logs enabled?
- [ ] **[Staging-Only Exploit Verification]**: Is `KeygraphHQ/shannon` (`AGPL-3.0`) strictly restricted to isolated staging environments owned by the enterprise, with production endpoints blocked from active exploit payloads?
- [ ] **[Global Risk MCP Service Isolation]**: Is `koala73/worldmonitor` (`AGPL-3.0`) deployed as a standalone internal REST/MCP service decoupled from proprietary application binaries?
