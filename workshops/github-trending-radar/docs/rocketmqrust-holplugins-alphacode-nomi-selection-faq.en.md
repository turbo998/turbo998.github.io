# Rust Apache RocketMQ with AI-SRE & MCP (`mxsm/rocketmq-rust`), Cross-Harness AI Plugin Registry (`hashgraph-online/awesome-ai-plugins`), `~28MB` Native Rust Coding Agent Swarm (`dragonked2/alphacode`) & MCP-Directed Local-First AI Video Timeline Studio (`aqm857886159/Nomi`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 21 / Cumulative Round `R1041`)
> **Covered Repositories**: [`mxsm/rocketmq-rust`](https://github.com/mxsm/rocketmq-rust) (**`★ 1,559`**, `337 forks`, `Apache-2.0`, Rust, `MSRV 1.95.0+`: high-performance, memory-safe Rust implementation of **Apache RocketMQ** [`rocketmq-client-rust` on crates.io and `mxsm/rocketmq-rust-broker` on Docker Hub] built for the AI era with **AI Agent, MCP, and AI-SRE** capabilities) · [`hashgraph-online/awesome-ai-plugins`](https://github.com/hashgraph-online/awesome-ai-plugins) (**`★ 1,135`**, `1,281 forks`, `Apache-2.0`, Python: curated cross-platform catalog and registry [`hol.org/registry/plugins`] of plugins, Agent Skills, MCP servers, and tools across **Codex, ChatGPT, Claude Code, Gemini CLI, Grok, Kimi, DeepSeek Harness, Cursor, and OpenCode** with sponsor-independent trust scores) · [`dragonked2/alphacode`](https://github.com/dragonked2/alphacode) (**`★ 753`**, `48 forks`, `MIT`, Rust: **`~28 MB`** SignPath-signed native Rust coding agent for Windows, macOS, and Linux with **no API key needed to start** [or 50+ providers including Claude, GPT, Gemini, DeepSeek, GitHub Copilot, and Ollama], **40+ built-in agent tools**, **Swarm mode**, **real Firefox browser automation**, and **desktop app control**) · [`aqm857886159/Nomi`](https://github.com/aqm857886159/Nomi) (**`★ 682`**, `153 forks`, `AGPL-3.0`, TypeScript: open-source, local-first desktop AI video studio for macOS and Windows where **Claude Code, Codex, or Cursor direct video production over MCP**—planning shots, generating keyframes/clips via **Seedance, Kling, Wan, Hailuo, or local ComfyUI** at direct provider prices with zero markup, and laying them onto an editable MP4 timeline)
> **Core Enterprise Scenarios**: Infrastructure SRE, developer productivity, and media engineering teams face four recurring bottlenecks: **(1) heavy JVM memory footprints and GC tail-latency spikes in traditional message brokers backing real-time agent event streams; (2) fragmented plugin and MCP discovery across 9+ incompatible coding assistants; (3) bloated Node/Python terminal agents that cannot drive real Firefox sessions and desktop apps to verify their own UI changes; and (4) steep credit markups in commercial AI video SaaS platforms that cannot be orchestrated on a real timeline over MCP**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To replace GC-heavy JVM message brokers with a memory-safe Rust Apache RocketMQ broker/client (`MSRV 1.95.0+`) equipped with AI Agent, MCP, and AI-SRE capabilities** ➔ Select **[`mxsm/rocketmq-rust`](https://github.com/mxsm/rocketmq-rust) (`★ 1,559`, `337 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Delivers Apache RocketMQ messaging semantics in native Rust (`rocketmq-client-rust` + `mxsm/rocketmq-rust-broker` Docker image) while integrating MCP and AI-SRE tooling for automated broker inspection and remediation.
2. **To discover and standardize plugins, Agent Skills, and MCP servers across Codex, ChatGPT, Claude Code, Gemini CLI, Grok, Kimi, DeepSeek Harness, Cursor, and OpenCode from one catalog with independent trust scores** ➔ Select **[`hashgraph-online/awesome-ai-plugins`](https://github.com/hashgraph-online/awesome-ai-plugins) (`★ 1,135`, `1,281 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Provides a community-maintained registry (`hol.org/registry/plugins`) mapping each extension's supported clients and open standards (`Agent Skills`, `MCP`) while guaranteeing that sponsorship never alters trust scores or rankings.
3. **To deploy a `~28 MB`, SignPath-signed native Rust terminal coding agent with 40+ tools, Swarm mode, real Firefox & desktop app control, and 50+ model providers (including a zero-key starter model)** ➔ Select **[`dragonked2/alphacode`](https://github.com/dragonked2/alphacode) (`★ 753`, `48 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Ships as a single native Rust binary on Windows, macOS, and Linux that edits code, runs tests, coordinates multi-agent swarms, and drives a real Firefox browser or desktop app to verify its own work.
4. **To let Claude Code, Codex, or Cursor direct multi-shot AI video production over MCP—connecting Seedance, Kling, Wan, Hailuo, or local ComfyUI onto a real editable desktop timeline with zero platform markup** ➔ Select **[`aqm857886159/Nomi`](https://github.com/aqm857886159/Nomi) (`★ 682`, `153 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Runs locally on macOS and Windows with no Nomi account, no telemetry, and no subscription; its built-in agent (or your external coding agent via MCP) plans shots, generates keyframes and clips at direct provider prices, and places an editable first cut on the timeline.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component Rust messaging, cross-harness plugin registry, `~28MB` Rust coding swarm & MCP video studio stack (Path C), Cloud Managed Messaging & Dev PaaS (Azure Event Hubs Premium + Azure AI Foundry + GitHub Copilot Enterprise, Path B), and legacy JVM clusters + markup video SaaS (Path A)?

- **Four-Layer Open-Source Plugin Discovery, Native Rust Coding Swarm, AI-SRE Messaging & MCP Video Studio Stack (Path C)**:
  1. **Cross-Harness Plugin, Skill & MCP Registry Layer ➔ `hashgraph-online/awesome-ai-plugins`**: Curates extensions across 9+ coding assistants with independent trust scores at `hol.org/registry/plugins`.
  2. **Native `~28 MB` Rust Coding Swarm & Firefox/Desktop Verification Layer ➔ `dragonked2/alphacode`**: Executes code edits, Swarm coordination, and real Firefox/desktop UI verification across 50+ model providers.
  3. **High-Performance Rust Messaging & AI-SRE Layer ➔ `mxsm/rocketmq-rust`**: Powers low-latency event streaming with built-in AI Agent, MCP, and AI-SRE diagnostics.
  4. **Local-First MCP Video Timeline Studio Layer ➔ `aqm857886159/Nomi`**: Lets Claude Code/Codex/Cursor direct multi-model shot generation and timeline editing over MCP at direct provider cost.
- **When to choose Cloud Managed Messaging & Dev PaaS (Path B)?**
  - Choose **Azure Event Hubs Premium + Azure AI Foundry + GitHub Copilot Enterprise** when your architecture mandates fully managed cloud PaaS SLAs without self-hosted brokers or local desktop video production (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams want **zero-GC Rust RocketMQ brokers with AI-SRE, unified plugin discovery across 9+ assistants, a `~28 MB` `MIT` Rust coding agent that verifies UI changes in Firefox/desktop apps, and zero-markup MCP-directed AI video timelines**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four tools work together in an enterprise workflow?

1. **Stage 1 — Standardized Cross-Harness Plugin Onboarding (`awesome-ai-plugins`)**:
   - Select vetted MCP servers and Agent Skills from `hol.org/registry/plugins` for developers using Claude Code, Codex, Cursor, Gemini CLI, or Kimi.
2. **Stage 2 — Autonomous Rust Coding & Self-Verification (`AlphaCode` + `RocketMQ-Rust`)**:
   - Run `AlphaCode` (`~28 MB` signed Rust binary) in Swarm mode to build event-driven services backed by `mxsm/rocketmq-rust-broker`, and let `AlphaCode` verify frontend and desktop behavior directly via Firefox and desktop automation.
3. **Stage 3 — MCP-Directed Product Video Production (`Nomi`)**:
   - Connect Claude Code or Cursor to `Nomi` over MCP to turn release notes or scripts into storyboarded shots, render clips via local ComfyUI or Seedance/Kling/Wan APIs at raw provider cost, and export the final MP4 from `Nomi`'s timeline.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Shadow-Test `RocketMQ-Rust` Before Replacing Legacy JVM Clusters**: Because `mxsm/rocketmq-rust` is a community Rust implementation of Apache RocketMQ, validate exact broker feature parity (transactional messages, tiered storage, consumer group rebalancing) against your production workloads before cutover, and gate AI-SRE write actions behind operator approval.
  2. **Isolate `AlphaCode` Firefox & Desktop Control in Dedicated Test Profiles**: When `dragonked2/alphacode` drives a live Firefox browser and desktop applications to verify its work, bind it to an isolated test user profile rather than a developer's primary authenticated browser session.
  3. **Respect License Boundaries (`Apache-2.0` / `MIT` vs. `AGPL-3.0-only`)**: `mxsm/rocketmq-rust` (`Apache-2.0`), `awesome-ai-plugins` (`Apache-2.0`), and `dragonked2/alphacode` (`MIT`) are permissive; `aqm857886159/Nomi` is `AGPL-3.0-only`, which permits free local desktop usage and MCP orchestration for commercial video production, provided you do not host a modified `Nomi` codebase as a proprietary cloud SaaS.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 21 (R1041) RocketMQ-Rust + Awesome-AI-Plugins + AlphaCode + Nomi Architecture](../../../assets/github-ai-radar-2026-12-06-r21-r1041-rocketmqrust-holplugins-alphacode-nomi.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Rust AI-SRE Messaging, Cross-Harness Plugin Registry, ~28MB Rust Coding Swarm & MCP Video Studio Selection"] --> B{"What is your primary infrastructure, dev-tooling or media bottleneck?"}
    B -- "Fully managed cloud event streaming & standard IDE completion" --> C["Select Cloud Managed PaaS<br/>(Azure Event Hubs Premium + GitHub Copilot Enterprise)"]
    B -- "Need a memory-safe Rust Apache RocketMQ broker/client with AI Agent, MCP & AI-SRE" --> D["Select mxsm/rocketmq-rust<br/>(Apache-2.0 · ★1,559 · 337 Forks · MSRV 1.95+ Rust Broker/Client + AI-SRE MCP)"]
    B -- "Need one trusted catalog of plugins, Skills & MCP servers across Codex/Claude/Gemini/Kimi/DSH/Cursor" --> E["Select hashgraph-online/awesome-ai-plugins<br/>(Apache-2.0 · ★1,135 · 1,281 Forks · hol.org/registry/plugins Cross-Platform Catalog)"]
    B -- "Need a ~28MB signed Rust coding agent with 40+ tools, Swarm mode, 50+ models & Firefox/desktop verification" --> F["Select dragonked2/alphacode<br/>(MIT · ★753 · ~28MB Rust Binary · Keyless Start + Real Firefox & Desktop Control)"]
    B -- "Need a zero-markup local-first AI video timeline studio directed by Claude/Codex/Cursor over MCP" --> G["Select aqm857886159/Nomi<br/>(AGPL-3.0 · ★682 · 153 Forks · Seedance/Kling/Wan/ComfyUI + Editable MP4 Timeline)"]
```

### 3.2 End-to-End Enterprise Plugin Governance, Rust Coding Swarm, AI-SRE Messaging & MCP Video Architecture

```mermaid
flowchart LR
    subgraph Registry["1. Cross-Harness Plugin & MCP Registry Layer"]
        HOL["hashgraph-online/awesome-ai-plugins (Apache-2.0 · ★1.1k)<br/>1,281 Forks · Codex/Claude/Gemini/Kimi/DSH/Cursor · Trust Scores"]
    end

    subgraph CodingSwarm["2. ~28MB Rust Coding Swarm & UI Verification Layer"]
        HOL --> AC["dragonked2/alphacode (MIT · ★753 · ~28MB Signed Rust)<br/>50+ Providers · 40+ Tools · Swarm Mode · Firefox + Desktop Control"]
    end

    subgraph InfraVideo["3. Rust AI-SRE Messaging & MCP Video Studio Layer"]
        AC --> RMQ["mxsm/rocketmq-rust (Apache-2.0 · ★1.6k)<br/>Rust Broker/Client · AI Agent + MCP + AI-SRE"]
        AC --> NM["aqm857886159/Nomi (AGPL-3.0 · ★682)<br/>MCP Video Director · Seedance/Kling/Wan/ComfyUI · Real Timeline MP4"]
    end
```

### 3.3 Plugin Discovery, Rust Swarm Verification, AI-SRE Broker Triage & MCP Video Timeline Sequence

```mermaid
sequenceDiagram
    participant Team as Architect / Dev / Media Lead
    participant Reg as awesome-ai-plugins (HOL Registry)
    participant Alpha as dragonked2/alphacode (~28MB Rust Swarm)
    participant Broker as mxsm/rocketmq-rust (Rust Broker + AI-SRE)
    participant Nomi as aqm857886159/Nomi (Local AI Video Studio MCP)

    Team->>Reg: 1. Select trust-scored MCP servers & Agent Skills across coding harnesses
    Reg->>Alpha: 2. Execute code changes in AlphaCode Swarm mode & self-verify in Firefox/desktop UI
    Alpha->>Broker: 3. Infra lane: inspect and remediate message queues via RocketMQ-Rust AI-SRE MCP
    Alpha->>Nomi: 4. Media lane: direct Nomi over MCP to plan shots, render via ComfyUI/Seedance & lay onto timeline
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `mxsm/rocketmq-rust` (`★ 1,559`) | `hashgraph-online/awesome-ai-plugins` (`★ 1,135`) | `dragonked2/alphacode` (`★ 753`) | `aqm857886159/Nomi` (`★ 682`) | Cloud Managed PaaS (`Event Hubs + Copilot`) | JVM Broker Over-Provisioning + Markup Video SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Rust implementation of Apache RocketMQ with AI Agent, MCP & AI-SRE | Curated cross-platform registry of plugins, Skills & MCP servers | `~28 MB` native Rust terminal coding agent with Swarm & browser/desktop UI verification | Local-first desktop AI video timeline studio controllable over MCP | Cloud managed event streaming & enterprise coding assistant | Heavy JVM brokers + credit-markup video SaaS + per-seat CLIs |
| **Key Quantified Metric** | **`337 forks`; `MSRV 1.95.0+`; crates.io + Docker Hub; AI-SRE MCP** | **`1,281 forks`; spans 9+ AI assistants with independent trust scores** | **`~28 MB` SignPath-signed Rust binary; 40+ tools; 50+ models; keyless start** | **`153 forks`; zero platform markup; Seedance/Kling/Wan/ComfyUI + MCP** | Managed cloud SLAs & Entra ID RBAC | JVM GC spikes, 3–5× video credit markups & fragmented plugins |
| **Best-Fit Scenario** | High-throughput event streaming & AI-SRE autonomous queue ops | Standardizing vetted MCP servers & Skills across multi-CLI teams | Fast, self-verifying terminal coding with real Firefox & desktop control | Directing multi-shot AI video timelines from Claude/Codex/Cursor over MCP | Cloud-only enterprise applications | Legacy JVM ops & manual cloud video editing |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `AGPL-3.0` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` broker/API pass-through + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS/JVM + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `mxsm/rocketmq-rust` (`★ 1,559`, `337 forks`, `Apache-2.0`), `hashgraph-online/awesome-ai-plugins` (`★ 1,135`, `1,281 forks`, `Apache-2.0`), `dragonked2/alphacode` (`★ 753`, `48 forks`, `MIT`), and `aqm857886159/Nomi` (`★ 682`, `153 forks`, `AGPL-3.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise platform SRE, software engineering, and media production team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly JVM Broker Over-Provisioning, Video Credit Markups & CLI Seats | Monthly JVM GC Triage, Manual Video Timeline Assembly & Plugin Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Legacy JVM Brokers + Markup Video SaaS + Per-Seat Coding CLIs** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure Event Hubs Premium + Foundry + Copilot`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`rocketmq-rust` + `awesome-ai-plugins` + `alphacode` + `Nomi`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Shadow-Traffic Validation & AI-SRE Approval Gate in `RocketMQ-Rust`]** Validate `mxsm/rocketmq-rust` broker compatibility under shadow traffic before production migration and require human approval for destructive AI-SRE broker actions.
- [ ] **[Plugin Trust Score & Security Vetting with `awesome-ai-plugins`]** Cross-check extensions discovered via `hashgraph-online/awesome-ai-plugins` (`hol.org/registry/plugins`) against internal security policies before org-wide rollout.
- [ ] **[SignPath Verification & Test-Profile Isolation in `AlphaCode`]** Verify SignPath Foundation code signatures on `dragonked2/alphacode` binaries and isolate its Firefox/desktop automation inside dedicated test profiles.
- [ ] **[Direct Provider Billing & `AGPL-3.0` Scope in `Nomi`]** Connect `aqm857886159/Nomi` directly to enterprise model APIs or local ComfyUI nodes and keep `Nomi` scoped to desktop/MCP media workflows.
