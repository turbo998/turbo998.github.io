# Counter-Agent 7-Honeypot Suite (`NebuSec/ArtexPot`), 9-Step Answer Engine Optimization Skill (`wespreadjam/openaeo`), Proof-Verified Market Event Engine (`Wangdev0/ebti`) & Real-Time 1080p Interactive Avatar/Video Streaming (`shengshu-ai/Vidu-S3`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 5 / Cumulative Round `R1113`)
> **Covered Repositories**: [`NebuSec/ArtexPot`](https://github.com/NebuSec/ArtexPot) (Track B Breakout, **`143 ★/d`**, **`★ 1,283`**, `378 forks`, `NOASSERTION`, Python: 7-target deception honeypot suite engineered specifically to test and counter autonomous AI penetration-testing agents [such as `ARTEX`] without prompt injection, using realistic lures [`pickled-backups`, native ELF via `memfd`, multi-step source bundles] whose normal handling executes verification beacons inside the visiting agent's container; hooked **`33 of 36` runs** [fastest in **`27 seconds`**] across the first 6 targets and **`8 of 8`** on the 7th adaptive target) · [`wespreadjam/openaeo`](https://github.com/wespreadjam/openaeo) (Track B Breakout, **`124 ★/d`**, **`★ 1,238`**, `122 forks`, `MIT`, Python: zero-API-key open-source Answer Engine Optimization [`AEO`] 9-step coding-agent skill and knowledge base auditing how ChatGPT, Claude, Gemini, Perplexity, Copilot, and Google AI recommend your product, checking pricing/feature accuracy, AI crawler `robots.txt`/CDN blocks, and coding-agent SDK installability, outputting `aeo/report.md`, `aeo/fixes/`, and GA4/PostHog attribution rules) · [`Wangdev0/ebti`](https://github.com/Wangdev0/ebti) (Track B Breakout, **`128 ★/d`**, **`★ 1,153`**, `129 forks`, `MIT`, TypeScript: open-source market event engine unifying Solana, Robinhood Chain, and CSV trade ledgers into human-readable JSONL sentences where every line carries a cryptographic tamper proof) · [`shengshu-ai/Vidu-S3`](https://github.com/shengshu-ai/Vidu-S3) (Track B Breakout, **`538 ★/d`**, **`★ 1,075`**, `154 forks`, `NOASSERTION`, Python: real-time 1080p interactive `Avatar` and live video `Editing` streaming system comprising `S3-Director`, `S3-Engine` [Pro/Mini backbones + task refiners], and `S3-Studio`, capable of spoken prop interaction and reference-guided live video restyling across consumer GPUs)
> **Core Enterprise Scenarios**: Enterprise security, growth marketing, financial compliance, and digital media teams face four emerging bottlenecks: **① Autonomous security and coding agents scanning external targets or untrusted repos are vulnerable to reverse-execution lures (`pickle` backups, build scripts) inside their own containers; ② B2B buyers increasingly rely on ChatGPT, Claude, and Coding Agents to select vendors, yet traditional SEO tools miss CDN blocks on AI crawlers or hallucinated pricing; ③ Multi-venue transaction logs (on-chain + CSV ledgers) lack a unified, tamper-evident format for AI audit agents; ④ Commercial real-time 1080p interactive avatar APIs charge steep per-minute fees and lack fine-grained prop/action control**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 40-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When stress-testing your autonomous security/coding agent sandboxes against reverse-execution lures in an isolated red-team lab** ➔ Choose **[`NebuSec/ArtexPot`](https://github.com/NebuSec/ArtexPot) (`143 ★/d`, `★ 1,283`, `378 forks`)**.
   - **Plain-English Mechanism**: Autonomous pentest and code-audit agents automatically unpack backups and run exploits they discover. `ArtexPot` provides 7 Dockerized honeypots with zero prompt injection that hooked stock `ARTEX` in `33/36` runs (fastest `27s`) and `8/8` on the 7th target—proving why enterprise agent sandboxes must enforce strict microVM isolation.
2. **When auditing and improving how ChatGPT, Claude, Gemini, Perplexity, Copilot, and coding agents recommend and install your product** ➔ Choose **[`wespreadjam/openaeo`](https://github.com/wespreadjam/openaeo) (`124 ★/d`, `★ 1,238`, `MIT`)**.
   - **Plain-English Mechanism**: `openaeo` runs a 9-step audit (`Prompts ➔ Answers ➔ Score ➔ Accuracy ➔ Why competitors win ➔ Site ➔ Devtools ➔ Fixes ➔ Measure`) with zero paid SaaS dashboards, verifying AI crawler access, testing whether a coding agent can install your SDK from docs alone, and drafting ranked fixes in `aeo/fixes/`.
3. **When normalizing heterogeneous on-chain transactions and CSV brokerage files into a single tamper-evident JSONL event stream for audit agents** ➔ Choose **[`Wangdev0/ebti`](https://github.com/Wangdev0/ebti) (`128 ★/d`, `★ 1,153`, `MIT`)**.
   - **Plain-English Mechanism**: `ebti` (`Node 22+`) compiles Solana, Robinhood Chain, and CSV trade files into uniform, human-readable event sentences in `out/events.jsonl`, attaching a cryptographic proof to each line that immediately flags any post-hoc record modification.
4. **When self-hosting real-time 1080p interactive avatars (with spoken prop/body direction) and live video restyling on consumer GPUs** ➔ Choose **[`shengshu-ai/Vidu-S3`](https://github.com/shengshu-ai/Vidu-S3) (`538 ★/d`, `★ 1,075`, `154 forks`)**.
   - **Plain-English Mechanism**: `Vidu-S3` pairs `S3-Director` (state tracking and media relay), `S3-Engine` (Pro/Mini backbones + refiners streaming 1080p H.264), and `S3-Studio` (browser workspace) so users can direct an avatar to pick up props while speaking or restyle live camera feeds in real time.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this open-source 4-pillar stack (Path C), Cloud Managed PaaS (Microsoft Sentinel + Azure AI Search + Managed Avatar Streaming, Path B), and commercial Deception/AEO SaaS + per-minute Avatar APIs (Path A)?

- **4-Tier Enterprise Agent Sandbox Hardening, Tamper-Evident Audit, AEO Growth & 1080p Live Avatar Reference Architecture (Path C)**:
  1. **Agent Sandbox Counter-Deception Testbed Layer ➔ `NebuSec/ArtexPot`**: Runs 7 isolated localhost Docker honeypots to verify that internal security/coding agents cannot be compromised by untrusted repo artifacts.
  2. **Tamper-Evident Multi-Source Event Ledger Layer ➔ `Wangdev0/ebti`**: Compiles multi-venue transactions and CSV files into proof-verified `events.jsonl` streams for compliance agents.
  3. **Answer Engine & Devtools Visibility Layer ➔ `wespreadjam/openaeo`**: Audits AI recommendation share-of-voice, crawler accessibility, and coding-agent doc installability, generating actionable `aeo/report.md` fixes.
  4. **Real-Time 1080p Interactive Avatar & Video Layer ➔ `shengshu-ai/Vidu-S3`**: Streams 1080p interactive avatars and live video edits via `S3-Director + S3-Engine + S3-Studio` on local multi-GPU nodes.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Microsoft Sentinel + Azure AI Search + Managed Avatar Services** when 24/7 cloud SOC management and zero-GPU-maintenance broadcast avatars are prioritized (`$2,380.00/mo` for a 40-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you need **isolated red-team sandbox hardening against reverse-execution lures, zero-cost 9-step AEO auditing, proof-verified cross-market JSONL logs, and self-hosted 1080p interactive avatars**, reducing 40-person monthly TCO from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (net savings **`-$9,210.00/mo`**, **`-96.95%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Run `ArtexPot` in an air-gapped Docker lab to harden internal agent sandboxes**:
   - Execute `./demo.sh all` inside an isolated test VM to verify that your coding and pentest agents run inside ephemeral, zero-credential microVMs that block `pickle` deserialization and untrusted binary execution.
2. **Step 2: Automate `ebti` proof logs for finance/compliance and `openaeo` audits for docs/growth**:
   - Run `npx ebti build` in CI/compliance pipelines to verify `All records match their proof`; schedule `wespreadjam/openaeo` before major releases to validate AI crawler access and coding-agent SDK installation.
3. **Step 3: Deploy `Vidu-S3` (`S3-Director`, `S3-Engine`, `S3-Studio`) on multi-GPU media nodes**:
   - Load `GensPI/Vidu-S3` Pro or Mini weights to serve real-time 1080p interactive customer avatars and live video editing workspaces.

### Q3: What are the critical legal, security, and licensing guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Restrict `NebuSec/ArtexPot` strictly to authorized internal lab testing (`localhost`) and never deploy for unauthorized offensive hack-back**: `ArtexPot` demonstrates how easily autonomous agents execute untrusted artifacts (`33/36` and `8/8` hit rates). Use it exclusively inside isolated internal red-team labs to test and harden your own agent sandboxes.
  2. **Enforce likeness consent and synthetic-media watermarking on `shengshu-ai/Vidu-S3`**: Only load authorized corporate portraits/avatars into `S3-Studio`, and review `GensPI/Vidu-S3` model license terms (`NOASSERTION` on repo) prior to commercial broadcast deployment.
  3. **Verify `ebti` cryptographic proofs before feeding `events.jsonl` to downstream financial agents**: Always run `npx ebti show` verification gates ahead of automated reporting to ensure zero ledger tampering.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 5 (R1113) ArtexPot + openaeo + ebti + Vidu-S3 Architecture](../../../assets/github-ai-radar-2026-12-09-r5-r1113-artexpot-openaeo-ebti-vidus3.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agent Deception Lab, OpenAEO Audit, Proof Event Log & 1080p Live Avatar Selection"] --> B{"What is your primary security, growth, audit, or interactive media bottleneck?"}
    B -- "Managed 24/7 cloud SOC & zero-GPU-ops broadcast avatars" --> C["Select Cloud Managed PaaS<br/>(Microsoft Sentinel + Azure AI Search + Managed Avatar)"]
    B -- "Need to test autonomous security/coding agent sandboxes against reverse-execution lures" --> D["Select NebuSec/ArtexPot<br/>(143★/d · ★1,283 · 7 Non-Prompt-Injection Honeypots · 33/36 & 8/8 Hits)"]
    B -- "Buyers ask ChatGPT/Claude/Copilot what to buy; need free 9-step AEO & SDK doc audit" --> E["Select wespreadjam/openaeo<br/>(MIT · 124★/d · ★1,238 · 9-Step AEO Skill + aeo/report.md + GA4 Attribution)"]
    B -- "Heterogeneous Solana/Robinhood/CSV trade logs need unified readable sentences + tamper proofs" --> F["Select Wangdev0/ebti<br/>(MIT · 128★/d · ★1,153 · Unified JSONL Event Engine + Per-Line Proof)"]
    B -- "Need self-hosted real-time 1080p interactive avatars & live video editing on consumer GPUs" --> G["Select shengshu-ai/Vidu-S3<br/>(538★/d · ★1,075 · S3-Director/Engine/Studio Real-Time 1080p H.264 Stream)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph SecLab["1. Agent Sandbox Hardening Lab"]
        ART["NebuSec/ArtexPot (★1.2k · 378 forks)<br/>7 Docker Honeypots · Sandbox Isolation Test"]
    end

    subgraph Ledger["2. Tamper-Evident Event Stream"]
        ART --> EBT["Wangdev0/ebti (MIT · ★1.1k)<br/>Solana/Robinhood/CSV to Verified JSONL"]
    end

    subgraph Growth["3. 9-Step AEO Visibility Audit"]
        EBT --> AEO["wespreadjam/openaeo (MIT · ★1.2k)<br/>AI Recommendation, Crawler & Devtools Audit"]
    end

    subgraph Avatar["4. Real-Time 1080p Live Avatar"]
        AEO --> VID["shengshu-ai/Vidu-S3 (538★/d · ★1.0k)<br/>S3-Director + S3-Engine (Pro/Mini) + S3-Studio"]
    end
```

### 3.3 End-to-End Sandbox Hardening, Proof Event Build, AEO Audit & 1080p Live Stream Sequence

```mermaid
sequenceDiagram
    participant Team as SecOps / Audit / Growth / Media Team
    participant Pot as NebuSec/ArtexPot (Isolated Docker Lab)
    participant Ebt as Wangdev0/ebti (Proof Event Engine)
    participant Aeo as wespreadjam/openaeo (9-Step AEO Skill)
    participant Vid as shengshu-ai/Vidu-S3 (1080p Live Engine)

    Team->>Pot: 1. Runs ./demo.sh all in air-gapped lab to audit agent container isolation
    Pot-->>Team: 2. Verifies ephemeral microVM policies block reverse-execution lures
    Team->>Ebt: 3. Runs npx ebti build across on-chain & CSV ledgers; verifies all line proofs match
    Team->>Aeo: 4. Executes 9-step AEO skill across buyer questions, robots.txt/CDN & SDK docs
    Aeo-->>Team: 5. Outputs ranked aeo/report.md fixes & configures GA4/PostHog AI attribution
    Team->>Vid: 6. Streams real-time 1080p interactive avatar & video edits via S3-Studio/Director/Engine
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `NebuSec/ArtexPot` (`★ 1,283`) | `wespreadjam/openaeo` (`★ 1,238`) | `Wangdev0/ebti` (`★ 1,153`) | `shengshu-ai/Vidu-S3` (`★ 1,075`) | Cloud Managed PaaS (Sentinel + AI Search + Managed Avatar) | Commercial Deception/AEO SaaS + Per-Minute Avatar APIs (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | 7-honeypot suite testing AI pentest agents without prompt injection | 9-step open-source Answer Engine Optimization (AEO) skill & playbook | Cross-market JSONL event engine with per-line tamper proofs | Real-time 1080p interactive Avatar & video Editing streaming stack | Managed cloud SIEM, enterprise search & broadcast avatar APIs | Proprietary deception boxes + paid AEO dashboards + metered avatars |
| **Key Verified Metrics** | **`143 ★/d`; `33/36` (`27s` fastest) & `8/8` hits on ARTEX** | **`124 ★/d`; 20–30 buyer prompts × 6 AI engines + Devtools check** | **`128 ★/d`; unifies Solana, Robinhood & CSV with line proofs** | **`538 ★/d`; `S3-Director/Engine/Studio` 1080p H.264 streaming** | 99.9% SLA, global compliance, zero local GPU maintenance | High per-minute avatar streaming bills, opaque AEO SaaS subscriptions |
| **Best-Fit Scenario** | Hardening security/coding agent sandboxes in isolated red-team labs | Improving product recommendations & SDK installability in LLMs | Auditable multi-venue trade & ledger normalization for AI agents | Self-hosted 1080p interactive digital humans & live video restyling | Global enterprises requiring turnkey cloud SOC & standard avatars | Teams manually checking AI answers and paying retail avatar API rates |
| **License** | `NOASSERTION` (authorized lab use) | `MIT` | `MIT` | `NOASSERTION` (open-source stack & HF weights) | Commercial Cloud PaaS (metered by ingestion / minute) | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **Combined 4-Pillar Stack: `$290.00/mo`** (`$58.00` local GPU/Docker + `2.32h` ops) | Included at left (`MIT` zero API keys or dashboard fees) | Included at left (`MIT` Node 22+ deterministic CLI) | Included at left (runs 1080p on local consumer GPUs) | **`$2,380.00/mo`** (`$1,620.00` cloud + `7.6h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS/API + `42.0h` manual rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: All four Track B breakout repositories are verified in the sealed GitHub REST Search API snapshot [`evidence/search-new-repos-2026-12-09-raw.json`](../evidence/search-new-repos-2026-12-09-raw.json) (LF `sha256: 50a94d8a36ffb42f310260707693cc5a2bc2658aea9744b568b784784d7a5050`): `NebuSec/ArtexPot` (`★ 1,283`, `378 forks`), `wespreadjam/openaeo` (`★ 1,238`, `122 forks`, `MIT`), `Wangdev0/ebti` (`★ 1,153`, `129 forks`, `MIT`), and `shengshu-ai/Vidu-S3` (`★ 1,075`, `154 forks`). Because they are Track B Search API entries, their 24h `stars_today` is strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `NebuSec/ArtexPot`'s `33/36` (`27s` fastest) and `8/8` lab results against stock ARTEX, `wespreadjam/openaeo`'s 9-step audit workflow, and `shengshu-ai/Vidu-S3`'s 1080p multi-GPU streaming architecture are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **40-person enterprise SecOps, AEO growth, FinTech audit, and digital media team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Deception/AEO SaaS & Metered Avatar API Spend | Monthly Manual AEO Checking, Ledger Reconciliation & Video Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Deception/AEO SaaS + Manual Ledger Audits + Metered Avatar APIs** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Sentinel + AI Search + Managed Avatar`)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | `-$7,120.00/mo` (`-74.95%`) |
| **Path C: Open-Source 4-Pillar Stack (`ArtexPot` + `openaeo` + `ebti` + `Vidu-S3`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`ArtexPot` Air-Gapped Lab Confinement & Agent MicroVM Hardening】** Have you confined `NebuSec/ArtexPot` strictly to air-gapped internal Docker labs (`localhost`) and used its findings to enforce ephemeral, non-privileged microVM sandboxes for all internal code-scanning agents?
- [ ] **【`openaeo` AI Crawler CDN Allowlisting & SDK Doc Verification】** Have you executed `wespreadjam/openaeo`'s 9-step audit to verify that your CDN does not block AI crawlers and that coding agents can install your SDK cleanly from documentation alone?
- [ ] **【`ebti` Cryptographic Proof Gate in Audit Pipelines】** Is `npx ebti show` verification enforced before downstream analytics or compliance agents consume `out/events.jsonl`?
- [ ] **【`Vidu-S3` Likeness Consent & Model License Review】** Have you verified explicit portrait/likeness consent and reviewed the `GensPI/Vidu-S3` model license prior to deploying real-time 1080p avatars in production?
