# Official Microsoft Azure Agent Landing Zone (`Azure/agent-landing-zone`), EMNLP 2026 281-Task Live-Web Browser Benchmark (`TIGER-AI-Lab/ClawBench`), Zero-LLM-Token HTML-to-Spreadsheet Browser Agent (`platonai/Browser4`) & SOX/ISO27001/COBIT Evidence-Grounded Audit Workbench (`Ricky-7-Yan/intelligent-audit-system`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 36 / 🏆 **Historic Cumulative Round `R1100` Milestone!**)
> **Covered Repositories**: [`Azure/agent-landing-zone`](https://github.com/Azure/agent-landing-zone) (**`★ 1,204`**, `338 forks`, `MIT`, Python/Bicep/PowerShell: official Microsoft enterprise-grade **Agent Landing Zone** evolved from `GPT-RAG`—deploying Zero-Trust private networking, observability, and IaC-first [`Bicep` + `azd`] infrastructure and agent apps built on **Microsoft Foundry, Microsoft Agent Framework, Azure OpenAI, and Azure AI Search**) · [`TIGER-AI-Lab/ClawBench`](https://github.com/TIGER-AI-Lab/ClawBench) (**`★ 1,421`**, `85 forks`, `Apache-2.0`, Python: **Findings of EMNLP 2026 [`arXiv:2604.08523`]** open-source benchmark for browser AI agents [`uv tool install clawbench-eval`] spanning **281 tasks across 163 live websites and 15 categories** [`V1: 152 tasks / 143 sites` + `V2: 129 tasks / 63 sites`], recording **5 layers of evidence** with request-based scoring and human trajectory evaluation—where the strongest V1 agent completed only `~1 in 3` tasks) · [`platonai/Browser4`](https://github.com/platonai/Browser4) (**`★ 1,198`**, `155 forks`, `Apache-2.0`, Kotlin: unified browser agent for intelligent extraction and large-scale web automation featuring a shared-session Web Console [`agent.html`] + interactive CLI [`agent run -i`], native DeepSeek Harness integration, and a **Zero-LLM-Token HTML-to-Spreadsheet engine**) · [`Ricky-7-Yan/intelligent-audit-system`](https://github.com/Ricky-7-Yan/intelligent-audit-system) (**`★ 1,185`**, `115 forks`, `MIT`, Python: **AuditPilot** enterprise AI agent workbench for audit delivery shipping **6 versioned digital audit templates across 4 standards [SOX ITGC, ISO27001 ERP SoD/Backup/Third-Party, COBIT Change Management, Data Security Law], 34 control topics, 36 evidence input types, and 25 deliverables** with page/paragraph-level citations, human review gates, and sample-gated `Pilot Value Baseline` metrics)
> **Core Enterprise Scenarios**: Enterprise cloud architects, browser automation teams, and IT audit practices face four recurring bottlenecks: **(1) prototype agents built on public endpoints fail enterprise security reviews because they lack Zero-Trust VNet isolation, Private Endpoints, and AI Gateway IaC templates for Microsoft Foundry; (2) browser agents evaluated only on synthetic sandboxes fail on `~2/3` of real-world live website workflows; (3) feeding raw HTML tables through LLMs for large-scale spreadsheet extraction burns thousands of dollars in avoidable tokens; and (4) generic chat copilots cannot produce audit-ready working papers because they lack versioned control matrices, page-level evidence citations, human review gates, and remediation tracking**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone `R1100` guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To deploy Microsoft Foundry and Microsoft Agent Framework applications on Azure with Zero-Trust private networking, observability, and Bicep/`azd` IaC** ➔ Select **[`Azure/agent-landing-zone`](https://github.com/Azure/agent-landing-zone) (`★ 1,204`, `338 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Official evolution of `GPT-RAG` supporting standalone private-network deployments or shared Platform Hub + AI Gateway topologies via `azd`.
2. **To benchmark browser AI agents against 281 tasks across 163 live websites with 5 layers of captured evidence, request-based scoring, and human reference trajectories** ➔ Select **[`TIGER-AI-Lab/ClawBench`](https://github.com/TIGER-AI-Lab/ClawBench) (`★ 1,421`, `85 forks`, `Apache-2.0`, EMNLP 2026 Findings)**.
   - **Plain-English Mechanism**: Exposes real-world browser agent fragility (`~1 in 3` completion rate in V1) using `clawbench-eval` before you trust an agent with live enterprise portals.
3. **To combine interactive Web/CLI browser agents (integrated with DeepSeek Harness) and a Zero-LLM-Token HTML-to-Spreadsheet extraction pipeline at scale** ➔ Select **[`platonai/Browser4`](https://github.com/platonai/Browser4) (`★ 1,198`, `155 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Shares a single session ID between `agent.html` and `agent run -i`, and converts HTML tables into structured spreadsheets with **zero LLM tokens**.
4. **To run evidence-grounded SOX ITGC, ISO27001, COBIT, and Data Security Law audits across 34 control topics with page-level citations, human review gates, and remediation tracking** ➔ Select **[`Ricky-7-Yan/intelligent-audit-system`](https://github.com/Ricky-7-Yan/intelligent-audit-system) (`★ 1,185`, `115 forks`, `MIT` — `AuditPilot`)**.
   - **Plain-English Mechanism**: Ships 6 versioned audit templates mapping 36 evidence inputs to 25 deliverables, routing low-confidence or missing-evidence findings to human review and gating ROI claims behind minimum sample thresholds.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed & Commercial SaaS (Standard Cloud Portal + Hosted Scraping API + Commercial GRC Cloud, Path B), and Hand-Rolled VNet Scripts + Unbenchmarked Browser Agents + LLM HTML Scraping + Manual Audit Working Papers (Path A)?

- **Four-Layer Open-Source Azure Agent Landing Zone, ClawBench Live-Web Gate, Browser4 Zero-Token Extraction & AuditPilot Evidence-Grounded Audit Stack (Path C)**:
  1. **Zero-Trust Cloud Infrastructure & Microsoft Foundry Layer ➔ `Azure/agent-landing-zone`**: Provisions private endpoints, VNets, AI Gateway, Azure OpenAI, and Azure AI Search via `Bicep` + `azd`.
  2. **5-Layer Evidence Live-Web Benchmark Layer ➔ `TIGER-AI-Lab/ClawBench`**: Evaluates browser agent trajectories and network requests across 281 live-site tasks (`arXiv:2604.08523`).
  3. **Shared-Session Automation & Zero-Token Spreadsheet Layer ➔ `platonai/Browser4`**: Extracts structured spreadsheets from complex HTML portals using zero LLM tokens.
  4. **Evidence-Grounded IT Audit & Remediation Workbench Layer ➔ `Ricky-7-Yan/intelligent-audit-system` (`AuditPilot`)**: Maps extracted evidence across 6 SOX/ISO27001/COBIT templates into 25 cited audit deliverables with mandatory human sign-off.
- **When to choose Cloud Managed & Commercial SaaS (Path B)?**
  - Choose **Standard Cloud Portal + Hosted Scraping API + Commercial GRC Cloud** when your organization already holds enterprise licenses for a commercial GRC suite and performs minimal web evidence collection (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **official `Azure/agent-landing-zone` Zero-Trust Bicep IaC, `ClawBench` 5-layer live-web evaluation, `Browser4` zero-token HTML-to-spreadsheet extraction, and `AuditPilot`'s 6 governed SOX/ISO27001/COBIT audit templates**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four components integrate into a governed enterprise AI and IT audit architecture?

1. **Stage 1 — Zero-Trust Azure Foundation (`Azure/agent-landing-zone`)**:
   - Deploy the standalone or Platform Hub + AI Gateway landing zone via `azd up` so Microsoft Foundry and Microsoft Agent Framework workloads run inside private VNets with full observability.
2. **Stage 2 — Pre-Deployment Browser Agent Benchmarking (`TIGER-AI-Lab/ClawBench`)**:
   - Run `clawbench-eval` against candidate browser agents and inspect the 5 layers of evidence to ensure only high-reliability web workflows are automated.
3. **Stage 3 — Zero-Token Evidence Collection & Audited Working-Paper Delivery (`Browser4` + `AuditPilot`)**:
   - Use `Browser4` to convert ERP access tables, change logs, and vendor records from HTML into spreadsheets with zero LLM tokens, then ingest them into `AuditPilot` to generate cited control matrices, exception lists, human review records, and remediation trackers.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Migrate Legacy `GPT-RAG` Deployments to `Azure/agent-landing-zone` Platform Hub Topologies**: `GPT-RAG` has officially evolved into `Agent Landing Zone`; use the Platform Hub + AI Gateway pattern when hosting multiple enterprise agents to centralize egress, private DNS, and token governance.
  2. **Account for the `~1 in 3` Live-Website Baseline Revealed by `TIGER-AI-Lab/ClawBench`**: Never deploy autonomous browser agents on state-mutating web transactions without verifying request-level accuracy in `ClawBench` and pairing low-confidence steps with human confirmation.
  3. **Preserve `AuditPilot`'s Human Review Quality Gate and Sample-Threshold Honesty**: Keep `AuditPilot`'s mandatory human review gate enabled for missing-evidence or low-confidence items, and rely on its `Pilot Value Baseline` sample thresholds rather than unverified ROI claims.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 36 (R1100 Historic Milestone!) Azure Agent Landing Zone + ClawBench + Browser4 + AuditPilot Architecture](../../../assets/github-ai-radar-2026-12-07-r36-r1100-agentlandingzone-clawbench-browser4-auditpilot.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["🏆 R1100 Milestone: Azure Agent Landing Zone, Live-Web Benchmark, Zero-Token Extraction & AuditPilot Selection"] --> B{"What is your primary architectural & compliance requirement?"}
    B -- "Existing commercial GRC suite contract & minimal web extraction volume" --> C["Select Cloud Managed & Commercial SaaS<br/>(Standard Cloud Setup + Hosted Scraping API + Commercial GRC)"]
    B -- "Zero-Trust Azure private networking & Bicep/azd IaC for Microsoft Foundry & Agent Framework" --> D["Select Azure/agent-landing-zone<br/>(MIT · ★1,204 · Official GPT-RAG Evolution · Platform Hub & AI Gateway)"]
    B -- "Evaluate browser agents across 281 tasks on 163 live websites with 5 layers of evidence" --> E["Select TIGER-AI-Lab/ClawBench<br/>(Apache-2.0 · ★1,421 · EMNLP 2026 arXiv:2604.08523 · Request & Trajectory Eval)"]
    B -- "Turn HTML tables into spreadsheets with 0 LLM tokens + shared Web/CLI session ID" --> F["Select platonai/Browser4<br/>(Apache-2.0 · ★1,198 · Zero-Token HTML-to-Spreadsheets + DeepSeek Harness)"]
    B -- "Run SOX ITGC, ISO27001, COBIT & Data Security Law audits with page-level citations" --> G["Select Ricky-7-Yan/intelligent-audit-system<br/>(MIT · ★1,185 · AuditPilot · 6 Templates / 34 Controls / 25 Deliverables)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph LandingZone["1. Azure Agent Landing Zone"]
        ALZ["Azure/agent-landing-zone (MIT · ★1.2k)<br/>Microsoft Foundry + Agent Framework · Zero-Trust VNet &amp; Bicep"]
    end

    subgraph Benchmark["2. ClawBench 5-Layer Evidence Gate"]
        ALZ --> CLAW["TIGER-AI-Lab/ClawBench (Apache-2.0 · ★1.4k)<br/>281 Live Tasks / 163 Sites · Request &amp; Trajectory Scoring"]
    end

    subgraph Extraction["3. Browser4 Zero-Token Extraction"]
        CLAW --> B4["platonai/Browser4 (Apache-2.0 · ★1.1k)<br/>Shared Web+CLI Session · 0-Token HTML-to-Spreadsheets"]
    end

    subgraph AuditWorkbench["4. AuditPilot Governed Audit Delivery"]
        B4 --> AUDIT["Ricky-7-Yan/intelligent-audit-system (MIT · ★1.1k)<br/>6 SOX/ISO27001/COBIT Templates · Page Citations · Human Gate"]
    end
```

### 3.3 End-to-End `Azure Agent Landing Zone` Provisioning, `ClawBench` Verification, `Browser4` Zero-Token Extraction & `AuditPilot` Sign-Off Sequence

```mermaid
sequenceDiagram
    participant Arch as Cloud Architect / Lead Auditor
    participant Alz as Azure/agent-landing-zone (Zero-Trust Foundry IaC)
    participant Claw as TIGER-AI-Lab/ClawBench (5-Layer Evidence Eval)
    participant B4 as platonai/Browser4 (Zero-Token HTML-to-Sheets)
    participant Ap as AuditPilot (intelligent-audit-system)

    Arch->>Alz: 1. Run azd up to provision Zero-Trust Microsoft Foundry, Agent Framework & AI Search
    Alz->>Claw: 2. Benchmark browser evidence-collection flows across ClawBench's 5 evidence layers
    Claw->>B4: 3. Execute Browser4 to convert ERP SoD & change-management HTML tables into spreadsheets (0 tokens)
    B4->>Ap: 4. Load evidence into AuditPilot's 6 versioned templates (34 control topics, 36 input types)
    Ap-->>Arch: 5. Route low-confidence/missing evidence to human review & export immutable working papers
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `Azure/agent-landing-zone` (`★ 1,204`) | `TIGER-AI-Lab/ClawBench` (`★ 1,421`) | `platonai/Browser4` (`★ 1,198`) | `Ricky-7-Yan/intelligent-audit-system` (`★ 1,185`) | Cloud Managed & Commercial GRC (`Path B`) | Hand-Rolled VNet + LLM Scraping + Manual Audit (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Official Microsoft Azure Zero-Trust landing zone for AI agent apps | EMNLP 2026 live-website benchmark for browser AI agents | Unified browser agent & Zero-LLM-Token HTML-to-Spreadsheet engine | Evidence-grounded enterprise AI audit workbench (`AuditPilot`) | Standard cloud setup, metered scraping API & commercial GRC SaaS | Ad-hoc VNet scripts, token-heavy HTML scraping & manual Excel working papers |
| **Key Quantified Metric** | **`★ 1,204`; Zero-Trust `Bicep + azd` for Foundry & Agent Framework** | **`★ 1,421`; `281` tasks across `163` live sites & `5` evidence layers** | **`★ 1,198`; `0` LLM tokens to turn HTML into spreadsheets** | **`★ 1,185`; `6` templates / `4` standards / `34` controls / `25` deliverables** | 99.9% SLA, commercial vendor support | Weeks of networking rework, `~2/3` live browser failures & unverified audit claims |
| **Best-Fit Scenario** | Production Microsoft Foundry, Agent Framework & AI Search deployments | Evaluating browser agents on real websites before enterprise rollout | High-scale web extraction + interactive Web/CLI session debugging | SOX ITGC, ERP SoD, COBIT change management & ISO27001 audit delivery | Organizations locked into legacy commercial GRC suites | Teams manually assembling SOX/ISO evidence and burning LLM tokens on HTML tables |
| **License** | `MIT` | `Apache-2.0` | `Apache-2.0` | `MIT` | Commercial Cloud / SaaS | Proprietary SaaS + Manual Spreadsheets |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` self-hosted pods + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud/SaaS + `8.0h` ops) | **`$9,800.00/mo`** (`$5,500.00` GRC/tokens + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`Azure/agent-landing-zone` `★ 1,204`, `TIGER-AI-Lab/ClawBench` `★ 1,421`, `platonai/Browser4` `★ 1,198`, and `Ricky-7-Yan/intelligent-audit-system` `★ 1,185`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `Azure/agent-landing-zone`'s evolution from `GPT-RAG`, Microsoft Foundry/Agent Framework Zero-Trust Bicep IaC, `TIGER-AI-Lab/ClawBench`'s (`arXiv:2604.08523`, EMNLP 2026 Findings) `281` tasks across `163` live websites, `5` evidence layers, and `~1 in 3` V1 completion rate, `platonai/Browser4`'s shared Web/CLI session ID and Zero-LLM-Token HTML-to-Spreadsheets engine, and `AuditPilot`'s (`Ricky-7-Yan/intelligent-audit-system`) `6` audit templates, `4` standards, `34` control topics, `36` evidence inputs, and `25` deliverables are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise Azure landing zone, browser evaluation, web extraction, and IT audit team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly GRC/Audit SaaS, LLM Scraping Tokens & Cloud Security Spend | Monthly Zero-Trust IaC Rework, Browser Triage & Audit Mapping Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Hand-Rolled VNet + Unbenchmarked Agents + LLM Scraping + Manual Audit** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed & Commercial SaaS (`Portal Setup + Scraping API + GRC Cloud`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`agent-landing-zone` + `ClawBench` + `Browser4` + `AuditPilot`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`Azure/agent-landing-zone` Zero-Trust Bicep IaC & Platform Hub Topology]** Standardize Microsoft Foundry and Microsoft Agent Framework deployments on `Azure/agent-landing-zone` (`azd` + `Bicep`) with private endpoints and AI Gateway governance.
- [ ] **[`TIGER-AI-Lab/ClawBench` 5-Layer Evidence & Request-Based Pre-Rollout Gate]** Benchmark browser agents with `clawbench-eval` across live-website tasks and inspect all 5 evidence layers before enabling autonomous web actions.
- [ ] **[`platonai/Browser4` Zero-LLM-Token HTML-to-Spreadsheet Pipeline]** Use `Browser4`'s zero-token HTML-to-Spreadsheet engine for bulk tabular extraction while reserving LLM calls for interactive `agent.html` / `agent run -i` sessions.
- [ ] **[`Ricky-7-Yan/intelligent-audit-system` Page-Level Citations & Mandatory Human Review Gate]** Run SOX ITGC, ISO27001, COBIT, and Data Security Law workflows through `AuditPilot`'s 6 versioned templates with page-level citations and human review gates.
