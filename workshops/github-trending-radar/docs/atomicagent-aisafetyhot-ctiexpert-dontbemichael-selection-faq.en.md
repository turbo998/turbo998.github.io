# Local-First TurboQuant `llama.cpp` Agent (`AtomicBot-ai/atomic-agent`), AI Safety Observatory & Streamable HTTP MCP (`wuyoscar/AISafetyHot`), Keyless-Core 120-Command ICD-203 CTI/OSINT Toolkit (`7onez/cti-expert`) & Local Multi-Department AI Office (`agentvivekkumar/dontbemichael`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 22 / Cumulative Round `R1042`)
> **Covered Repositories**: [`AtomicBot-ai/atomic-agent`](https://github.com/AtomicBot-ai/atomic-agent) (**`★ 3,620`**, `302 forks`, `MIT`, TypeScript, Node `>=25.7`, Tauri sidecar: local-first AI agent running on your machine with **TurboQuant `llama.cpp`** [so long sessions with small local models fit in less memory] or cloud models, scoring **`69.8%` on GAIA L1** [`anonymized_reported`, `independently_reproduced=false`], driving browsers, editing files, running approved commands, and persisting state on disk) · [`wuyoscar/AISafetyHot`](https://github.com/wuyoscar/AISafetyHot) (**`★ 2,045`**, `38 forks`, TeX/Python: trilingual [`zh`/`en`/`ja`] AI safety news, paper, and incident observatory [`aisafetyhot.com`] covering jailbreaks, prompt injection, alignment, evals, and governance via a **Streamable HTTP MCP server** and **4 Agent Skills**) · [`7onez/cti-expert`](https://github.com/7onez/cti-expert) (**`★ 631`**, `91 forks`, `v2.12`, Python: Cyber Threat Intelligence & OSINT analysis toolkit for Claude Code and Codex with **120+ commands, 59 structured intelligence techniques, 79 typed MCP tools, deterministic case pipelines, and ICD-203 analytic reports**—requiring **zero API keys for core functionality**) · [`agentvivekkumar/dontbemichael`](https://github.com/agentvivekkumar/dontbemichael) (**`★ 592`**, `488 forks`, `MIT`, TypeScript, `v0.5.1`: local multi-agent AI office for macOS and Windows 11 powered by your existing Claude Code subscription, where office manager **Michael** delegates work to department Pods [each with its own job, folder, and memory], surfaces approvals on a **Needs you** board, and integrates **WhatsApp Business** via your own Bird account)
> **Core Enterprise Scenarios**: Security operations, threat intelligence, and local-first productivity teams face four bottlenecks: **(1) high memory footprints when running long-horizon local agent sessions on laptops; (2) scattered daily AI safety incidents (jailbreaks, prompt injections, coding-agent exploit chains) that are not machine-readable via MCP; (3) manual, unstandardized OSINT/CTI report drafting and costly commercial threat-intel seats; and (4) paying duplicate SaaS markups to run a multi-agent back-office when the team already holds Claude Code subscriptions**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run a local-first desktop/terminal agent (`GAIA L1 69.8%`) that keeps all state on disk, drives your browser, runs approved shell commands, and fits long local-model sessions into less RAM via TurboQuant `llama.cpp`** ➔ Select **[`AtomicBot-ai/atomic-agent`](https://github.com/AtomicBot-ai/atomic-agent) (`★ 3,620`, `302 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Runs the full control loop locally (Node `>=25.7` + Tauri sidecar) over quantized local weights (`llama.cpp`) or cloud APIs, remembering context across sessions and scheduling autonomous follow-ups.
2. **To feed your security and governance agents live daily intelligence on AI jailbreaks, prompt injections, evals, and model vulnerabilities via a Streamable HTTP MCP server and 4 Agent Skills** ➔ Select **[`wuyoscar/AISafetyHot`](https://github.com/wuyoscar/AISafetyHot) (`★ 2,045`, `38 forks`)**.
   - **Plain-English Mechanism**: Aggregates daily AI safety papers, incidents, and advisories in Chinese, English, and Japanese (`aisafetyhot.com`), exposing them via RSS, a 3D star-map observatory, 4 Agent Skills, and a Streamable HTTP MCP endpoint.
3. **To turn Claude Code or Codex into a disciplined Cyber Threat Intelligence & OSINT analyst with 120+ commands, 59 structured analytic techniques, 79 typed MCP tools, and ICD-203 report generation—with zero API keys required for core operations** ➔ Select **[`7onez/cti-expert`](https://github.com/7onez/cti-expert) (`★ 631`, `91 forks`, `v2.12`)**.
   - **Plain-English Mechanism**: Replaces ad-hoc LLM threat summaries with a deterministic case pipeline and 59 intelligence tradecraft techniques that enforce evidence grading and ICD-203 analytic rigor.
4. **To run a local multi-department AI office on macOS or Windows 11 using your existing Claude Code subscription—complete with office manager Michael, per-agent folders/memory, a `Needs you` approval board, and WhatsApp Business integration (`v0.5.1`)** ➔ Select **[`agentvivekkumar/dontbemichael`](https://github.com/agentvivekkumar/dontbemichael) (`★ 592`, `488 forks`, `MIT`)**.
   - **Plain-English Mechanism**: You brief office manager **Michael**, who routes work to department agent pods on your machine and only interrupts you on the **Needs you** board when a human decision or WhatsApp Business reply approval is required.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component local TurboQuant agent, AI safety MCP, ICD-203 CTI toolkit & local AI office stack (Path C), Cloud Managed Threat Intel & Bot PaaS (Microsoft Defender Threat Intelligence + Sentinel + Copilot Studio, Path B), and commercial CTI feeds + multi-agent SaaS (Path A)?

- **Four-Layer Open-Source AI Safety Monitoring, ICD-203 Threat Analysis, Multi-Department Office & Local-First Execution Stack (Path C)**:
  1. **Live AI Safety & Jailbreak Observatory MCP Layer ➔ `wuyoscar/AISafetyHot`**: Streams daily jailbreak, prompt-injection, and vulnerability research into agents via Streamable HTTP MCP and 4 Agent Skills.
  2. **Deterministic CTI/OSINT & ICD-203 Analysis Layer ➔ `7onez/cti-expert`**: Executes 120+ commands, 59 structured techniques, and 79 typed MCP tools with keyless core operation.
  3. **Local Multi-Department Office & `Needs you` Approval Layer ➔ `agentvivekkumar/dontbemichael`**: Coordinates department pods and Bird WhatsApp Business triage under office manager Michael on existing Claude Code subscriptions.
  4. **TurboQuant `llama.cpp` Local-First Execution Layer ➔ `AtomicBot-ai/atomic-agent`**: Runs browser automation, document inspection, approved commands, and scheduled follow-ups with on-disk state.
- **When to choose Cloud Managed Threat Intel & Bot PaaS (Path B)?**
  - Choose **Microsoft Defender Threat Intelligence + Microsoft Sentinel + Copilot Studio** when your SOC requires global cloud telemetry correlation inside Azure Sentinel (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams want **keyless-core ICD-203 threat intelligence (`cti-expert`), live AI safety MCP feeds (`AISafetyHot`), memory-efficient local `llama.cpp` execution (`atomic-agent`), and a local multi-agent office reusing existing Claude Code subscriptions (`dontbemichael`)**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four projects integrate into a unified enterprise security and operations workflow?

1. **Stage 1 — Continuous AI Safety & Threat Intelligence Ingestion (`AISafetyHot` + `cti-expert`)**:
   - Connect `AISafetyHot`'s Streamable HTTP MCP to ingest daily AI jailbreak and coding-agent exploit papers, then run `7onez/cti-expert` (`v2.12`) across 79 typed MCP tools to produce structured ICD-203 threat assessments.
2. **Stage 2 — Department Delegation & Human-in-the-Loop Triage (`dontbemichael`)**:
   - Route operational follow-ups and customer WhatsApp Business inquiries through office manager **Michael** (`dontbemichael.com`), keeping each department agent's files and memory isolated on disk while surfacing external replies on the **Needs you** board.
3. **Stage 3 — On-Device Browser & Document Execution (`atomic-agent`)**:
   - Execute long-running local document audits, web checks, and scheduled follow-ups via `Atomic Agent` backed by TurboQuant `llama.cpp`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Scope `CTI Expert` OSINT Collection to Authorized Passive Sources**: Ensure analysts running `7onez/cti-expert`'s 120+ commands and 79 MCP tools operate strictly within authorized passive OSINT and defensive threat-intelligence boundaries.
  2. **Keep WhatsApp Business Replies Gated by the `Needs you` Board in `Don't Be Michael`**: In `agentvivekkumar/dontbemichael` (`v0.5.1`), always require human approval on the **Needs you** board before dispatching suggested Bird WhatsApp Business responses to customers.
  3. **Enforce Command Approval Gates in `Atomic Agent`**: Keep `AtomicBot-ai/atomic-agent` configured to execute only approved shell commands and restrict browser automation to isolated profiles.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 22 (R1042) Atomic-Agent + AISafetyHot + CTI-Expert + DontBeMichael Architecture](../../../assets/github-ai-radar-2026-12-06-r22-r1042-atomicagent-aisafetyhot-ctiexpert-dontbemichael.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Local TurboQuant Agent, AI Safety MCP, ICD-203 CTI Toolkit & Local Multi-Agent Office Selection"] --> B{"What is your primary security intelligence or local agent operations bottleneck?"}
    B -- "Cloud-managed SIEM correlation & M365 low-code bots" --> C["Select Cloud Managed PaaS<br/>(Microsoft Sentinel + Defender TI + Copilot Studio)"]
    B -- "Need a local-first agent (GAIA L1 69.8%) with TurboQuant llama.cpp, browser/file tools & on-disk state" --> D["Select AtomicBot-ai/atomic-agent<br/>(MIT · ★3,620 · 302 Forks · Tauri Sidecar + Scheduled Follow-Ups)"]
    B -- "Need daily AI jailbreak, prompt-injection & safety paper tracking via Streamable HTTP MCP" --> E["Select wuyoscar/AISafetyHot<br/>(★2,045 · aisafetyhot.com · Streamable HTTP MCP + 4 Agent Skills)"]
    B -- "Need 120+ commands, 59 techniques, 79 typed MCP tools & ICD-203 CTI reports with zero core API keys" --> F["Select 7onez/cti-expert<br/>(★631 · 91 Forks · v2.12 · Deterministic Case Pipeline + ICD-203 Reports)"]
    B -- "Need a local multi-department AI office on Claude Code with Michael, Needs-You board & WhatsApp" --> G["Select agentvivekkumar/dontbemichael<br/>(MIT · ★592 · 488 Forks · v0.5.1 · Per-Agent Folders/Memory + Bird WhatsApp)"]
```

### 3.2 End-to-End Enterprise AI Safety, ICD-203 CTI & Local Multi-Department Office Architecture

```mermaid
flowchart LR
    subgraph SafetyCTI["1. AI Safety & ICD-203 Threat Intel Layer"]
        ASH["wuyoscar/AISafetyHot (★2.0k)<br/>Streamable HTTP MCP · 4 Skills · Daily Jailbreak/Safety Feed"]
        CTI["7onez/cti-expert v2.12 (★631)<br/>120+ Commands · 59 Techniques · 79 Typed MCP · ICD-203"]
        ASH --> CTI
    end

    subgraph OfficeHub["2. Local Multi-Department Office & Approval Layer"]
        CTI --> DBM["agentvivekkumar/dontbemichael v0.5.1 (MIT · ★592 · 488 Forks)<br/>Manager Michael · Department Pods · Needs-You Board + Bird WhatsApp"]
    end

    subgraph LocalExec["3. TurboQuant llama.cpp Local Execution Layer"]
        DBM --> AA["AtomicBot-ai/atomic-agent (MIT · ★3.6k)<br/>TurboQuant llama.cpp · GAIA L1 69.8% · Browser/Files/Approved Shell"]
    end
```

### 3.3 AI Safety Feed Ingestion, ICD-203 Case Analysis, Michael Office Routing & Local Execution Sequence

```mermaid
sequenceDiagram
    participant Lead as Security / Operations Lead
    participant Hot as wuyoscar/AISafetyHot (Streamable HTTP MCP)
    participant Expert as 7onez/cti-expert (79 Typed MCP + ICD-203)
    participant Michael as dontbemichael (Office Manager Michael)
    participant Atomic as AtomicBot-ai/atomic-agent (TurboQuant llama.cpp)

    Lead->>Hot: 1. Query daily AI jailbreak & prompt-injection incidents over Streamable HTTP MCP
    Hot->>Expert: 2. Run deterministic CTI pipeline across 59 techniques to generate ICD-203 report
    Expert->>Michael: 3. Hand action items & Bird WhatsApp inquiries to office manager Michael
    Michael->>Atomic: 4. Execute local browser/document tasks via Atomic Agent & surface approvals on Needs-You board
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `AtomicBot-ai/atomic-agent` (`★ 3,620`) | `wuyoscar/AISafetyHot` (`★ 2,045`) | `7onez/cti-expert` (`★ 631`) | `agentvivekkumar/dontbemichael` (`★ 592`) | Cloud Managed PaaS (`Defender TI + Copilot`) | Commercial CTI Feeds + Multi-Agent SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Local-first AI agent powered by TurboQuant `llama.cpp` & Tauri sidecar | AI safety news/paper observatory with Streamable HTTP MCP & 4 Skills | 120+ command, 59-technique, 79-MCP-tool CTI/OSINT analysis suite | Local multi-department AI office & WhatsApp triage on Claude Code | Cloud threat intelligence & managed low-code bots | High-cost CTI seat licenses + per-seat multi-agent SaaS |
| **Key Quantified Metric** | **`GAIA L1 69.8%`; TurboQuant `llama.cpp`; on-disk state & follow-ups** | **`★ 2,045`; zh/en/ja daily digest + Streamable HTTP MCP + 4 Skills** | **`v2.12`; `120+` commands, `59` techniques, `79` MCP tools, 0 core keys** | **`488 forks`; department pods + `Needs you` board + Bird WhatsApp** | Global cloud telemetry & managed SLAs | Tens of thousands in annual CTI feeds & duplicate AI seat markups |
| **Best-Fit Scenario** | Memory-efficient local-first browser, file & command automation | Feeding red-team and governance agents daily AI vulnerability intelligence | Producing deterministic, ICD-203-compliant threat & OSINT assessments | Running a multi-department AI back-office on existing Claude Code seats | Enterprise cloud SOC correlation | Legacy manual threat reporting |
| **License** | `MIT` | Source/MCP public (`NOASSERTION`) | `MIT` badge (`NOASSERTION`) | `MIT` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` local/connector infra + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,650.00` cloud + `7.5h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/feeds + `42.5h` manual reporting) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `AtomicBot-ai/atomic-agent` (`★ 3,620`, `302 forks`, `MIT`), `wuyoscar/AISafetyHot` (`★ 2,045`, `38 forks`), `7onez/cti-expert` (`★ 631`, `91 forks`, `v2.12`), and `agentvivekkumar/dontbemichael` (`★ 592`, `488 forks`, `MIT`, `v0.5.1`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Upstream Reported Benchmark (`anonymized_reported`, `independently_reproduced=false`)**: The `69.8%` GAIA Level 1 score for `AtomicBot-ai/atomic-agent` is cited from the upstream README badge and has not been independently re-evaluated in this worktree.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise threat intelligence, AI safety governance, and business operations team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly CTI Feed Subscriptions, Safety Monitoring & Multi-Agent SaaS | Monthly Manual ICD-203 Report Drafting, Incident Tracking & Handoff Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial CTI Feeds + Paid Desktop Agents + Multi-Agent Office SaaS** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Defender TI + Sentinel + Copilot Studio`)** | `$1,650.00` | `7.5h` | `$750.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`atomic-agent` + `AISafetyHot` + `cti-expert` + `dontbemichael`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Approved-Command Gate & On-Disk Encryption in `Atomic Agent`]** Require explicit command approval in `AtomicBot-ai/atomic-agent` and store on-disk session state on encrypted enterprise volumes.
- [ ] **[Streamable HTTP MCP Ingestion from `AISafetyHot`]** Connect `wuyoscar/AISafetyHot` (`aisafetyhot.com`) to internal security agents to convert newly published jailbreak and coding-CLI exploit chains into regression tests.
- [ ] **[ICD-203 Analytic Review in `CTI Expert`]** Verify that all threat assessments produced via `7onez/cti-expert` (`v2.12`) include explicit source provenance and confidence ratings before executive distribution.
- [ ] **[Human Sign-Off on `Needs you` Board in `Don't Be Michael`]** Keep external WhatsApp Business replies and cross-department commitments gated on the **Needs you** approval board in `agentvivekkumar/dontbemichael`.
