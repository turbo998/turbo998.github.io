# Prompt & Agentic Software Engineering Guide (`O2eg/prompt-and-agent-engineering`), Proactive Plan-Tracking Agent Layer (`hi-harness/hi-harness`), 84-Provider AI API Gateway Rankings (`lmdk321321/AI-API-Gateway-Rankings`) & Multi-IM Go MCP Server (`ConnectChats/ConnectChats`) Selection & Architecture FAQ (2026-12-13 Night Round 20 · R1145 Milestone!)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Developer Productivity Leads, and FinOps Procurement Committees, this milestone guide (**R1145 Milestone!**) evaluates four breakout repositories from the 2026-12-13 GitHub velocity leaderboard spanning **spec-driven agentic engineering, proactive plan follow-up harnesses, global AI gateway FinOps benchmarking, and multi-messenger MCP retrieval**:
> 1. **`O2eg/prompt-and-agent-engineering`** (`★ 375`, `2 forks`, `125★/day`, `Apache-2.0`, `Python`): A practical, multilingual guide and reference (`English`, `简体中文`, `Русский`, `Español` + offline `dist/` builds) to prompt engineering and agentic software development—covering prompt evaluation harnesses, guiding coding agents with structured specs, project instructions, and automated code review;
> 2. **`hi-harness/hi-harness`** (`★ 366`, `74 forks`, `28★/day`, `Apache-2.0`, `TypeScript`): A "Bring Your Own Harness" proactive layer (`README.zh-CN.md` included) that turns Codex, Pi, or OpenClaw into a persistent agent that remembers long-term plans and automatically follows up across sessions;
> 3. **`lmdk321321/AI-API-Gateway-Rankings`** (`★ 362`, `25 forks`, **`181★/day` breakout**, `NOASSERTION`, `HTML`): A global benchmark comparing **84 AI API gateways and relays** across **6 value/reliability tiers**, normalized in `USD per 1M tokens`;
> 4. **`ConnectChats/ConnectChats`** (`★ 261`, `14 forks`, `26★/day`, `MIT`, `Go`): An open-source Go MCP server (with GitHub SLSA Attested builds and OpenSSF Scorecard verification) connecting `WhatsApp`, `Telegram`, `Signal`, and `Slack` to `Claude Code`, `ChatGPT`, and `Gemini`.

![2026-12-13 Night Round 20 R1145 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r20-r1145-promptagenteng-hiharness-apigatewayrank-connectchats.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Eliminating Agent Rework via Spec-Driven Engineering vs. Ad-Hoc Vibe Coding**:
   - **Choose `O2eg/prompt-and-agent-engineering` (`Apache-2.0`)** as your internal engineering handbook to stop spending all the time saved by coding agents on debugging rework. It provides actionable workflows for prompt evaluation, spec-first task scoping, repository instructions (`AGENTS.md`/`CLAUDE.md`), and agent-assisted code review in four languages with offline `dist/` bundles.
2. **Proactive Plan Follow-Up (`BYO-Harness`) vs. Rip-and-Replace Agent Frameworks**:
   - **Choose `hi-harness/hi-harness` (`Apache-2.0`)** to upgrade your existing `Codex`, `Pi`, or `OpenClaw` setup into a stateful, proactive assistant that remembers multi-day plans and initiates follow-ups without migrating off your current CLI harness.
3. **Global AI Gateway Price/Value Benchmarking (`84 Relays, 6 Tiers`) & Data-Classification Routing**:
   - **Use `lmdk321321/AI-API-Gateway-Rankings` (`181★/day`)** as a market pricing reference (`USD per 1M tokens`) for routing public/non-sensitive L1/L2 batch workloads, while enforcing a hard policy that L3/L4 proprietary source code and customer PII route exclusively through enterprise DPA endpoints (`Azure AI Foundry` / `Azure APIM`).
4. **Local Multi-IM Go MCP Server vs. Siloed Cloud Chat Bots**:
   - **Choose `ConnectChats/ConnectChats` (`MIT`)** to search and summarize conversations across `WhatsApp`, `Telegram`, `Signal`, and `Slack` directly inside Claude Code, ChatGPT, or Gemini using a SLSA-attested local Go binary.
5. **FinOps 45-Person Team Milestone TCO (`R1145 Milestone!`)**:
   - Moving from **Path A (`$9,800.00/mo`: unspec'd agent rework + overpriced unvetted API relays + per-seat multi-channel search SaaS)** to **Path C (`$300.00/mo`: `prompt-and-agent-engineering` + `hi-harness` + tiered gateway routing + `ConnectChats` Go MCP)** saves **`$9,500.00/mo` (`-96.94%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: How does `O2eg/prompt-and-agent-engineering` answer its core question: *"How can a team ship features faster with agents without spending all the saved time on rework?"*

- **Three Engineering Pillars (`★ 375`, `Apache-2.0`)**:
  1. **Spec-First Agent Guidance**: Shows how to decompose ambiguous product tickets into explicit, verifiable specifications and repository instruction files before allowing a coding agent to touch the codebase.
  2. **Deterministic Prompt Evaluation**: Treats system prompts and agent skills as versioned software artifacts backed by automated evaluation suites rather than trial-and-error anecdotes.
  3. **Structured Agent Code Review**: Separates mechanical invariants (linting, edge-case coverage, contract adherence) from human architectural review, distributed in English, Chinese, Russian, and Spanish with self-contained offline `dist/` editions.

### Q2: How do `hi-harness/hi-harness` and `ConnectChats/ConnectChats` work together to turn reactive CLI coding tools into a proactive cross-channel execution loop?

- **Unified IM Context Ingestion (`ConnectChats`, `★ 261`, `MIT`)**:
  - Engineering requirements and incident updates are often fragmented across `Slack`, `WhatsApp`, `Telegram`, and `Signal`. `ConnectChats` exposes a single SLSA-attested Go MCP server so Claude Code, ChatGPT, or Gemini can search and summarize cross-platform threads locally.
- **Persistent Plan Memory & Proactive Follow-Up (`hi-harness`, `★ 366`, `Apache-2.0`)**:
  - Standard CLI harnesses (`Codex`, `Pi`, `OpenClaw`) forget unfinished multi-step plans as soon as the terminal closes. `hi-harness` wraps your existing harness with persistent plan state and scheduled follow-ups so multi-day tasks are tracked to completion.

### Q3: What governance guardrails must architects apply when using `lmdk321321/AI-API-Gateway-Rankings` (`84 Relays, 6 Tiers`)?

- **Guardrail 1 — Separate Tier-1 Enterprise Gateways from Unverified Relays**:
  - While comparing `USD per 1M tokens` across 84 relays exposes pricing arbitrage, third-party discount relays may silently quantize models, spoof model IDs, or log prompts.
- **Guardrail 2 — L1–L4 Data Sensitivity Routing**:
  - Route **L1/L2 public benchmarks and synthetic data generation** to cost-optimized tiers identified in the rankings, but lock **L3/L4 proprietary code and customer data** to `Azure AI Foundry` / direct Tier-1 providers with signed enterprise DPAs.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Agent Methodology, Proactive Harness, Gateway FinOps & IM MCP"] --> Q1{"What is the primary architectural objective?"}
    Q1 -->|"Standardize spec-driven coding & prompt evaluation"| SpecNode["Adopt O2eg/prompt-and-agent-engineering (Apache-2.0)<br/>4-language handbook + offline dist/ editions"]
    Q1 -->|"Add persistent plan memory & follow-up to Codex/Pi/OpenClaw"| HarnessNode["Adopt hi-harness/hi-harness (Apache-2.0)<br/>Bring Your Own Harness proactive wrapper"]

    Q1 -->|"Benchmark AI API gateway pricing ($/1M tokens)"| GWNode["What is the data classification level?"}
    GWNode -->|"L1/L2 public evals & synthetic batch tasks"| PickRank["✅ Reference lmdk321321/AI-API-Gateway-Rankings<br/>84 relays across 6 tiers in USD per 1M tokens"]
    GWNode -->|"L3/L4 proprietary source code & customer PII"| PickAzureGW["☁️ Azure API Management + Azure AI Foundry"]

    Q1 -->|"Search & summarize WhatsApp/Telegram/Signal/Slack via MCP"| ChatNode["Adopt ConnectChats/ConnectChats (MIT, Go)<br/>SLSA-attested Go MCP server for Claude/ChatGPT/Gemini"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph IMPlane["① Multi-IM MCP Ingestion Plane"]
        Channels["WhatsApp / Telegram / Signal / Slack"] --> CC["ConnectChats Go MCP (MIT)<br/>SLSA Attested + OpenSSF Verified"]
    end

    subgraph HarnessPlane["② Spec-Driven & Proactive Harness Plane"]
        PAE["prompt-and-agent-engineering (Apache-2.0)<br/>Spec Templates + Prompt Eval + Review SOP"]
        HiH["hi-harness (Apache-2.0)<br/>Proactive Plan Layer over Codex/Pi/OpenClaw"]
        PAE --> HiH
    end

    subgraph FinOpsPlane["③ Tiered AI Gateway FinOps Plane"]
        Rank["AI-API-Gateway-Rankings<br/>84 Relays · 6 Tiers ($/1M Tokens)"]
        Router["Enterprise Policy Router<br/>L1/L2 Value Pool vs. L3/L4 Azure Foundry"]
        Rank --> Router
    end

    IMPlane --> HarnessPlane
    HarnessPlane --> FinOpsPlane
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Lead as Solution Architect / Tech Lead
    participant CC as ConnectChats (Go MCP)
    participant HiH as hi-harness (Codex/OpenClaw)
    participant PAE as prompt-and-agent-engineering
    participant GW as Tiered AI Gateway Router

    Lead->>CC: 1. Query Slack, WhatsApp & Telegram threads via MCP for sprint blockers
    CC-->>HiH: Return structured cross-channel summary & action items
    HiH->>PAE: 2. Format engineering specs, prompt eval assertions & review checklists
    HiH->>GW: 3. Route L3 code tasks to private Azure Foundry & L1 public evals to cost-optimal tier
    GW-->>HiH: Return verified completions with normalized $/1M token telemetry
    HiH-->>Lead: 4. Persist multi-day plan state & trigger proactive follow-up at next checkpoint
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `prompt-and-agent-engineering` (★ 375) | `hi-harness` (★ 366) | `AI-API-Gateway-Rankings` (★ 362) | `ConnectChats` (★ 261) | Peer OSS (`Prompt-Engineering-Guide` / Stateless CLI / Single-App MCP) | Managed Cloud (Glean Enterprise / Azure APIM + Foundry) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | 4-language practical textbook on prompt eval & spec-driven agentic engineering | Proactive plan-memory wrapper for Codex, Pi, and OpenClaw (`BYO-Harness`) | Global benchmark of 84 AI API relays across 6 tiers in `USD/1M tokens` | SLSA-attested Go MCP server connecting WhatsApp, Telegram, Signal & Slack | Early prompt collections / stateless CLI agents / single-channel MCPs | Enterprise workplace search SaaS / managed cloud AI gateway |
| **Best-Fit Scenario** | Training engineering teams to eliminate AI coding rework with specs & evals | Turning reactive CLI agents into persistent, follow-up-capable assistants | FinOps price discovery & multi-tier token routing for non-sensitive workloads | Unified local chat search & summarization across 4+ IM platforms | Basic prompt syntax lookup / one-off terminal commands | 10,000-seat enterprise search / regulated production AI gateways |
| **Key Differentiator** | Focuses on anti-rework software engineering + 4 languages + offline `dist/` | Zero-migration wrapper over existing Codex/Pi/OpenClaw harnesses | 84 providers normalized in `$/1M tokens` across 6 curated tiers (`181★/d`) | Single Go binary covering 4 major IMs with GitHub Attestations & OpenSSF badge | High awareness but lacks spec-driven lifecycle or multi-IM Go binary | Turnkey SLA, RBAC, and enterprise compliance |
| **Integration Effort** | Very Low (read online or host offline `dist/` bundle internally) | Low (TypeScript layer attaching to existing CLI harness configs) | Very Low (live HTML matrix for procurement & routing policies) | Low (drop-in MCP server for Claude Code, ChatGPT, and Gemini) | Low to Medium | High (expensive annual seat licensing) |
| **License** | `Apache-2.0` | `Apache-2.0` | `NOASSERTION` (public benchmark table) | `MIT` | `MIT` / `Apache-2.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary (Milestone R1145)

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `O2eg/prompt-and-agent-engineering` (`★ 375`, `2 forks`, `125★/d`, `Apache-2.0`, `stars_today=not_measured`), `hi-harness/hi-harness` (`★ 366`, `74 forks`, `28★/d`, `Apache-2.0`, `stars_today=not_measured`), `lmdk321321/AI-API-Gateway-Rankings` (`★ 362`, `25 forks`, `181★/d`, `NOASSERTION`, `stars_today=not_measured`), and `ConnectChats/ConnectChats` (`★ 261`, `14 forks`, `26★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **45-person AI engineering productivity, gateway FinOps, and global operations team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / Token / SaaS Spend | Monthly Rework & Ops Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Unspec'd agent rework + unoptimized API relay spend + per-seat chat search SaaS)** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | — (Baseline) |
| **Path B (Single commercial workplace search + unstratified frontier token routing)** | `$1,720.00` | `7.8h` | `$780.00` | **`$2,500.00`** | `$30,000.00` | Saves `$7,300.00/mo` (`-74.49%`) |
| **Path C (Hybrid OSS: `prompt-and-agent-engineering` + `hi-harness` + tiered gateway + `ConnectChats`)** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **Saves `$9,500.00/mo` (`-96.94%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Unspec'd Rework & Overpriced API", "category": "SaaS & Token Spend", "cost": 5500 },
      { "path": "Path A: Unspec'd Rework & Overpriced API", "category": "Engineering Labor", "cost": 4300 },
      { "path": "Path B: Unstratified Cloud Pipeline", "category": "SaaS & Token Spend", "cost": 1720 },
      { "path": "Path B: Unstratified Cloud Pipeline", "category": "Engineering Labor", "cost": 780 },
      { "path": "Path C: Open-Source Stack (R1145)", "category": "SaaS & Token Spend", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1145)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer agent dev, gateway & IM TCO by 96.94% ($9,800 to $300)",
    "subtitle": "Monthly FinOps TCO breakdown in USD (synthetic benchmark, $100/h engineering rate)",
    "encodings": {
      "x": "path",
      "y": "cost",
      "color": "category"
    }
  }
}
```

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Internal Spec-Driven Engineering Handbook (`prompt-and-agent-engineering`)**: Host the `Apache-2.0` offline `dist/` editions (Chinese & English) of `O2eg/prompt-and-agent-engineering` on your internal engineering portal and require spec + prompt-eval gates before multi-file agent PRs.
- [ ] **Proactive Plan Persistence (`hi-harness`)**: Attach `hi-harness/hi-harness` (`Apache-2.0`) to developer `Codex`, `Pi`, or `OpenClaw` environments so multi-session refactoring plans automatically follow up on pending tasks.
- [ ] **Data-Classified Gateway Routing (`AI-API-Gateway-Rankings`)**: Use `lmdk321321/AI-API-Gateway-Rankings` to benchmark `USD per 1M tokens` pricing for L1/L2 public workloads, while enforcing strict Azure APIM policy guards that keep L3/L4 confidential payloads on DPA-backed `Azure AI Foundry` endpoints.
- [ ] **SLSA Attestation Verification for Multi-IM MCP (`ConnectChats`)**: Verify GitHub build attestations on `ConnectChats/ConnectChats` (`MIT`) binaries before connecting WhatsApp, Telegram, Signal, or Slack accounts, and store indexed chat databases on encrypted local volumes.
