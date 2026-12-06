# Cross-Vendor Local AI Inference Engine (`Niko1221/Strata`), Apple Silicon Tiered SSD KV-Cache Server (`jundot/omlx`), Zero-Seat-Tax Self-Hosted WhatsApp AI CRM (`ArnasDon/wacrm`) & Autonomous Red-Team Security Agent (`BitterSecurity/Decepticon`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 2 / Cumulative Round `R1022`)
> **Covered Repositories**: [`Niko1221/Strata`](https://github.com/Niko1221/Strata) (Daily Trending **`#1`**, **`+1,171 ★ today`**, **`★ 53,072`**, `6,107 forks`, `MIT`, C++: one-click cross-platform local AI inference engine supporting Intel, AMD, NVIDIA, and Apple hardware across Windows, Linux, and macOS, shipping hardware-matched `Strata Compact (11.49 GB)`, `Strata Balanced (22.64 GB)`, `Strata Ultra (28.08 GB)`, and system-RAM `SQ-64 / SQ-96 / SQ-128` model packs for `Qwen4-35B-A3B`, `Qwen3.8-Flash-Next`, and `Tencent Hy4-Flash`) · [`jundot/omlx`](https://github.com/jundot/omlx) (Daily Trending **`#4`**, **`+307 ★ today`**, **`★ 24,651`**, `2,374 forks`, `Apache-2.0`, Python: Apple Silicon `M1–M5` LLM inference server featuring continuous batching and **two-tier hot-RAM + cold-NVMe-SSD KV caching**, with native custom Metal kernels accelerating `GLM-5.2` fused DSA prefill by **`~30×`** [measured **`845 tok/s` vs `~29 tok/s`** generic fallback on M3 Ultra], menu-bar management, and optional MCP server) · [`ArnasDon/wacrm`](https://github.com/ArnasDon/wacrm) (Daily Trending **`#11`**, **`+357 ★ today`**, **`★ 3,459`**, **`7,400 forks`**, `MIT`, TypeScript: self-hosted, white-label WhatsApp CRM built on **Next.js 16 + Supabase PostgreSQL/`pgvector`** over the official WhatsApp Business Cloud API with shared multi-agent inbox, Kanban sales pipelines, Meta template broadcasts, visual no-code automations, encrypted BYOK **AI Reply Assistant** with hybrid full-text/`pgvector` RAG and per-conversation handoff caps, plus `/api/v1` REST API) · [`BitterSecurity/Decepticon`](https://github.com/BitterSecurity/Decepticon) (Daily Trending **`#12`**, **`+73 ★ today`**, **`★ 7,550`**, `1,515 forks`, `Apache-2.0`, Python: autonomous Red Team security validation agent orchestrating `LangGraph`, `Neo4j`, `PostgreSQL`, `LiteLLM`, and isolated sandboxes with on-demand specialist modules for `BloodHound CE`, `Sliver C2`, and `REA/Ghidra`)
> **Core Enterprise Scenarios**: Organizations scaling edge/on-prem LLM inference, conversational WhatsApp commerce, and continuous pre-release security validation face four critical architectural challenges: **(1) hardware fragmentation across Intel, AMD, NVIDIA, and Mac fleet machines blocking standardized 35B model deployment; (2) full KV-cache recomputation penalties on Apple Silicon whenever coding agents edit mid-conversation context; (3) punitive per-seat and per-message SaaS pricing on hosted WhatsApp CRMs (Kommo, Trengo, respond.io, WATI) with off-prem customer data; and (4) slow, manual point-in-time penetration testing that misses Active Directory attack paths and binary regressions between releases**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides an end-to-end architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To standardize local 35B-class LLM inference across heterogeneous Windows, Linux, and macOS fleet hardware (Intel, AMD, NVIDIA GPUs from 6 GiB to 32 GiB, or 64–128 GiB system RAM)** ➔ Select **[`Niko1221/Strata`](https://github.com/Niko1221/Strata) (Trending `#1`, `+1,171 ★ today`, `★ 53,072`, `MIT`)**.
   - **Plain-English Mechanism**: Eliminates manual quantization and driver guesswork by packaging `Qwen4-35B-A3B`, `Qwen3.8-Flash-Next`, and `Tencent Hy4-Flash` into hardware-calibrated tiers—`Strata Compact (11.49 GB)` for 12 GiB GPUs, `Strata Balanced (22.64 GB)` for 24 GiB GPUs, `Strata Ultra (28.08 GB)` for 32 GiB GPUs, and `SQ-64 / SQ-96 / SQ-128` system-memory packs that run on 8–16 GiB GPUs.
2. **To serve local coding and workflow agents on Apple Silicon (`M1–M5`) with continuous batching, persistent RAM+SSD tiered KV caching, and `30×` faster custom Metal prefill** ➔ Select **[`jundot/omlx`](https://github.com/jundot/omlx) (Trending `#4`, `+307 ★ today`, `★ 24,651`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Persists KV cache across a hot unified-memory tier and a cold NVMe SSD tier so mid-context edits in Claude Code or multi-agent loops reuse cached KV states across requests; ships precompiled Metal kernels that accelerate `GLM-5.2` fused DSA prefill from `~29 tok/s` to **`845 tok/s`** (`~30×` speedup on M3 Ultra).
3. **To replace per-seat WhatsApp CRM SaaS subscriptions with a self-hosted, MIT-licensed Next.js 16 + Supabase `pgvector` sales & support platform** ➔ Select **[`ArnasDon/wacrm`](https://github.com/ArnasDon/wacrm) (Trending `#11`, `+357 ★ today`, `★ 3,459`, `7,400 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Connects directly to the official WhatsApp Business Cloud API with a multi-agent shared inbox, Kanban deal pipelines, Meta template broadcasts, visual no-code workflow builder, and an encrypted BYOK **AI Reply Assistant** backed by hybrid Postgres full-text + `pgvector` semantic RAG and deterministic human handoff caps.
4. **To automate continuous pre-release Red Team attack-path discovery across Active Directory, internal APIs, and binaries inside an isolated security lab** ➔ Select **[`BitterSecurity/Decepticon`](https://github.com/BitterSecurity/Decepticon) (Trending `#12`, `+73 ★ today`, `★ 7,550`, `1,515 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Orchestrates a multi-agent offensive security loop over `LangGraph + Neo4j + PostgreSQL + LiteLLM` and dynamically launches specialist containers—**BloodHound CE** for AD privilege graphs, **Sliver C2**, and **REA/Ghidra** for binary reverse engineering—inside an isolated Docker Compose environment.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Azure AI Foundry + Azure Communication Services + Microsoft Defender Exposure Management, Path B), and commercial SaaS/API assembly (Path A)?

- **Four-Layer Open-Source Edge Inference, Conversational CRM & Red-Team Stack (Path C)**:
  1. **Cross-Vendor Workstation & Edge Inference Layer ➔ `Niko1221/Strata`**: Runs `Qwen4-35B-A3B` and `Hy4-Flash` across Intel/AMD/NVIDIA/Apple endpoints using memory-calibrated `Compact / Balanced / Ultra / SQ` packs.
  2. **Apple Silicon Tiered KV-Cache & Batching Server Layer ➔ `jundot/omlx`**: Serves concurrent agent requests on Mac Studio nodes with hot-RAM + cold-SSD KV persistence and `845 tok/s` custom Metal prefill kernels.
  3. **Self-Hosted Conversational CRM & Hybrid RAG Layer ➔ `ArnasDon/wacrm`**: Hosts WhatsApp Business Cloud API customer operations, Kanban sales pipelines, and `pgvector` RAG auto-replies with zero per-seat fees.
  4. **Autonomous Graph-Driven Red-Team Validation Layer ➔ `BitterSecurity/Decepticon`**: Routes through `LiteLLM` to local or cloud models to continuously test staging environments with `Neo4j`, `BloodHound CE`, and `Ghidra`.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry + Azure Communication Services + Microsoft Defender Exposure Management** when you want zero local hardware lifecycle management, global omnichannel carrier SLAs, and native Azure cloud security posture integration (`$2,380.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your organization operates **existing workstation/Mac Studio hardware, runs high-seat-count WhatsApp sales/support pipelines requiring full database ownership, and needs continuous air-gapped Red Team testing**—cutting monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four projects integrate end-to-end in an enterprise architecture?

1. **Step 1 — Provision the Local/Edge Model Serving Pool (`Strata` + `oMLX`)**:
   - Deploy `Niko1221/Strata` across Windows/Linux GPU workstations and `jundot/omlx` (via official `.dmg` or `brew install jundot/omlx/omlx --with-custom-kernel`) on Apple Silicon servers, exposing unified OpenAI-compatible endpoints with SSD-backed KV cache persistence.
2. **Step 2 — Connect `wacrm` for Sovereign WhatsApp Sales & RAG Support**:
   - Deploy `ArnasDon/wacrm` on Next.js 16 + self-hosted Supabase (`PostgreSQL + pgvector`), connect the official WhatsApp Business Cloud API, ingest product/policy documentation into the hybrid RAG store, and configure the AI Reply Assistant with a per-conversation auto-reply cap before human agent handoff.
3. **Step 3 — Run Continuous Pre-Release Security Validation (`Decepticon`)**:
   - In the isolated staging network, launch `BitterSecurity/Decepticon` (`decepticon onboard`) wired via `LiteLLM` to the local inference pool to execute automated attack-path validation (`BloodHound CE` + `Ghidra` + `Neo4j` graph logging) prior to production rollouts.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Verify `oMLX` Native Custom Metal Kernel Compilation**: Without precompiled kernels (from the official `.dmg`) or full Xcode `MetalToolchain` (`xcodebuild -downloadComponent MetalToolchain`), `jundot/omlx` silently falls back to generic paths on `GLM-5.2`, `MiniMax M3`, and `Qwen3.5`—dropping M3 Ultra prefill throughput by **`~30×` (`845 tok/s` down to `~29 tok/s`)** and increasing memory consumption.
  2. **Enforce Meta Template Compliance & Auto-Reply Caps in `wacrm`**: Outbound WhatsApp broadcasts outside the 24-hour customer service window must use Meta-approved templates, and the `wacrm` per-conversation AI auto-reply cap must remain enabled to guarantee clean human escalation on complex disputes.
  3. **Strict Network Air-Gapping for `Decepticon` Offensive Payloads**: Because `BitterSecurity/Decepticon` orchestrates active exploitation modules (`Sliver C2`, `BloodHound CE`, `Ghidra`), deploy it exclusively inside authorized staging/lab VLANs with strict egress firewall rules blocking unauthorized external targets.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 2 (R1022) Strata + oMLX + wacrm + Decepticon Architecture](../../../assets/github-ai-radar-2026-12-06-r2-r1022-strata-omlx-wacrm-decepticon.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Edge Inference, Apple Silicon Tiered KV Cache, WhatsApp CRM & Red-Team Agent Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Zero-hardware cloud elastic SLA with native M365/Entra integration" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + ACS + Defender Exposure Management)"]
    B -- "Run 35B models across heterogeneous Intel/AMD/NVIDIA/Mac fleet hardware" --> D["Select Niko1221/Strata<br/>(MIT · Trending #1 +1,171★ · ★53,072 · Compact/Balanced/Ultra + SQ RAM Packs)"]
    B -- "Eliminate KV-cache recomputation on Apple Silicon with 30x faster Metal prefill" --> E["Select jundot/omlx<br/>(Apache-2.0 · Trending #4 +307★ · ★24,651 · RAM+SSD Tiered KV Cache · 845 tok/s)"]
    B -- "Replace per-seat WhatsApp CRM SaaS with self-hosted Supabase pgvector CRM" --> F["Select ArnasDon/wacrm<br/>(MIT · Trending #11 +357★ · 7,400 Forks · Next.js 16 + Hybrid RAG + /api/v1)"]
    B -- "Automate multi-agent Red Team AD/binary validation in staging labs" --> G["Select BitterSecurity/Decepticon<br/>(Apache-2.0 · Trending #12 +73★ · ★7,550 · LangGraph + Neo4j + BloodHound/Ghidra)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph EdgePool["1. Heterogeneous Local Inference Pool"]
        ST["Niko1221/Strata (MIT · +1,171★ today)<br/>Intel/AMD/NVIDIA/Mac · Qwen4-35B & Hy4-Flash"]
        OM["jundot/omlx (Apache-2.0 · +307★ today)<br/>Apple Silicon Batching · RAM+SSD KV Cache · 845 tok/s"]
    end

    subgraph BizApp["2. Sovereign WhatsApp AI CRM Layer"]
        ST --> WA["ArnasDon/wacrm (MIT · +357★ today · 7.4k Forks)<br/>WhatsApp Cloud API · Shared Inbox + pgvector RAG + Handoff"]
        OM --> WA
    end

    subgraph SecRed["3. Autonomous Red-Team Validation Layer"]
        ST --> DC["BitterSecurity/Decepticon (Apache-2.0 · +73★ today)<br/>LangGraph + Neo4j · BloodHound CE + Sliver C2 + Ghidra"]
        OM --> DC
    end
```

### 3.3 Hybrid RAG Customer Response, SSD KV-Cache Reuse & Red-Team Validation Sequence

```mermaid
sequenceDiagram
    participant User as WhatsApp Customer / Security Lead
    participant CRM as ArnasDon/wacrm (Next.js 16 + Supabase)
    participant OMLX as jundot/omlx (Hot RAM + Cold SSD KV Cache)
    participant Strata as Niko1221/Strata (SQ-64 / Balanced Runtime)
    participant Red as BitterSecurity/Decepticon (Red-Team Lab)

    User->>CRM: 1. Inbound inquiry via official WhatsApp Business Cloud API
    CRM->>CRM: 2. Query Supabase full-text + pgvector RAG & check per-conversation bot cap
    CRM->>OMLX: 3. Request response completion, hitting persistent RAM/SSD KV cache
    OMLX-->>CRM: 4. Custom Metal kernel (845 tok/s prefill) returns answer (or escalates to human)
    User->>Red: 5. Trigger pre-release autonomous Red Team suite in isolated VLAN
    Red->>Strata: 6. Route via LiteLLM to local Strata 35B engine to drive BloodHound/Ghidra
    Red-->>User: 7. Persist verified attack-path graph in Neo4j & emit remediation tickets
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `Niko1221/Strata` (`★ 53,072`) | `jundot/omlx` (`★ 24,651`) | `ArnasDon/wacrm` (`★ 3,459` / `7.4k Forks`) | `BitterSecurity/Decepticon` (`★ 7,550`) | Cloud Managed PaaS (`Azure AI Foundry + ACS + Defender`) | Commercial Per-Seat CRM SaaS + Cloud API (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Cross-vendor local AI inference engine for Windows/Linux/macOS | Apple Silicon continuous batching & tiered RAM+SSD KV-cache server | Self-hosted Next.js 16 + Supabase WhatsApp CRM & AI assistant | Graph-driven autonomous Red Team & penetration-testing agent | Managed cloud LLM inference, omnichannel messaging & exposure mgmt | Proprietary WhatsApp CRM SaaS (Kommo/WATI) + cloud token APIs |
| **Key Quantified Metric** | **`+1,171 ★ today`; `11.49–28.08 GB` GPU packs + `SQ-64/96/128` RAM packs** | **`+307 ★ today`; `~30×` faster custom Metal prefill (`845` vs `~29 tok/s`)** | **`+357 ★ today`, `7,400 forks`; `$0` per-seat fee + hybrid `pgvector` RAG** | **`+73 ★ today`; `LangGraph + Neo4j` + on-demand `BloodHound/Ghidra`** | 99.9% SLA, global carrier compliance, zero local hardware ops | `$49–$199/seat/mo` + uncached long-context API billing |
| **Best-Fit Scenario** | Heterogeneous enterprise PC/workstation local model deployment | Shared Mac Studio inference for coding agents & internal apps | Sovereign WhatsApp sales pipelines, broadcasts & RAG customer support | Pre-release staging penetration testing & AD attack-path validation | Global enterprises standardized on cloud-only infrastructure | Small non-technical teams accepting per-seat SaaS lock-in |
| **License** | `MIT` | `Apache-2.0` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` DB/host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,380.00/mo`** (`$1,600.00` cloud + `7.8h` ops) | **`$9,400.00/mo`** (`$5,200.00` SaaS/API + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: All four repositories are verified on today's live GitHub Trending Daily page—`Niko1221/Strata` (Trending `#1`, `+1,171 ★ today`, DOM `53,013★` / API `53,072★`), `jundot/omlx` (Trending `#4`, `+307 ★ today`, DOM `24,643★` / API `24,651★`), `ArnasDon/wacrm` (Trending `#11`, `+357 ★ today`, DOM `3,455★` / API `3,459★`, `7,400 forks`), and `BitterSecurity/Decepticon` (Trending `#12`, `+73 ★ today`, DOM `7,540★` / API `7,550★`), sealed in [`evidence/trending-daily-2026-12-06-raw.html`](../evidence/trending-daily-2026-12-06-raw.html) (LF `sha256: 73949daf1ffd8738bcd22422a56ce7bb2b458ad7e4138491f7a5e488ed477084`); Track B Search API repositories carry `stars_today = not_measured`.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `Niko1221/Strata` model pack sizes (`11.49 GB / 22.64 GB / 28.08 GB`) and `jundot/omlx`'s M3 Ultra `GLM-5.2` fused DSA prefill benchmark (**`845 tok/s` vs `~29 tok/s` generic fallback, `~30×` speedup**) are cited from upstream documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise edge inference, customer operations, and security validation team** (`$100.00/h` loaded engineering rate) and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly SaaS Seats, Cloud Inference & Tooling | Monthly Context Wait, CRM Integration & Security Validation Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial WhatsApp CRM SaaS + Cloud Token APIs + Pentest Tools** | `$5,200.00` | `42.0h` | `$4,200.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + ACS + Defender`)** | `$1,600.00` | `7.8h` | `$780.00` | **`$2,380.00`** | `$28,560.00` | `-$7,020.00/mo` (`-74.68%`) |
| **Path C: Open-Source Stack (`Strata` + `oMLX` + `wacrm` + `Decepticon`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Hardware-Calibrated `Strata` Pack Selection]** Match `Niko1221/Strata` model packs to endpoint profiles (`Strata Compact 11.49 GB` for 12 GiB GPUs, `Strata Balanced 22.64 GB` for 24 GiB GPUs, `Strata Ultra 28.08 GB` for 32 GiB GPUs, and `SQ-64 / SQ-96 / SQ-128` for high-RAM workstations).
- [ ] **[`oMLX` Custom Metal Kernel Verification]** Confirm `jundot/omlx` is installed via the precompiled `.dmg` or built with full Xcode `MetalToolchain` (`--with-custom-kernel`) so `GLM-5.2` / `MiniMax M3` / `Qwen3.5` prefill runs at `845 tok/s` rather than falling back to `~29 tok/s`.
- [ ] **[Dedicated NVMe Quota for Cold KV Cache]** Assign a dedicated NVMe directory and eviction quota for `jundot/omlx`'s cold SSD KV-cache tier to prevent disk exhaustion during long multi-agent coding sessions.
- [ ] **[WhatsApp Template & Auto-Reply Cap Governance]** In `ArnasDon/wacrm`, enforce Meta-approved templates for outbound broadcasts and set a strict per-conversation AI auto-reply cap to trigger deterministic human escalation.
- [ ] **[Isolated Lab VLAN for `Decepticon`]** Restrict `BitterSecurity/Decepticon` (`BloodHound CE`, `Sliver C2`, `Ghidra`) to authorized staging VLANs with strict egress firewall rules blocking external network scanning.
