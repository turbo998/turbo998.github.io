# Cognitive TypeScript Agent Framework (`framerslab/agentos`), Rate-Limit-Resilient Parallel Agent Control Plane (`mixpeek/amux`), CLIProxyAPI v8+ Visual Routing & Quota-Warmup Console (`WizisCool/oh-my-cpa`) & 25+ Tool On-Device Quota Menu-Bar Monitor (`Nanako0129/syrtis`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 13 / Cumulative Round `R1033`)
> **Covered Repositories**: [`framerslab/agentos`](https://github.com/framerslab/agentos) (**`★ 693`**, `102 forks`, `Apache-2.0`, TypeScript, `npm/@framers/agentos`, NVIDIA Inception member: open-source TypeScript AI agent framework for building agents with **Cognitive Memory**, multi-agent team coordination, and **runtime self-written tools**, validated by `framerslab/agentos-bench`) · [`mixpeek/amux`](https://github.com/mixpeek/amux) (**`★ 588`**, `79 forks`, `MIT + Commons Clause`, Rust + `tmux 3.2+`: agent control plane `https://localhost:8824` running Claude Code, Codex, and Gemini CLI in parallel across a shared task board with inter-agent messaging, Tailscale HTTPS mobile apps, and **automatic usage-limit wait-and-resume**) · [`WizisCool/oh-my-cpa`](https://github.com/WizisCool/oh-my-cpa) (**`★ 531`**, `58 forks`, `MIT`, TypeScript, Docker `wiziscool/oh-my-cpa`: self-hosted `shadcn/ui` web console and observability layer for `CLIProxyAPI v8+` centralizing API connections, OAuth accounts, visual routing, live request inspection, **OpenRouter-backed pricing analytics**, **quota window warmup**, and AES-GCM encrypted audit logs) · [`Nanako0129/syrtis`](https://github.com/Nanako0129/syrtis) (**`★ 526`**, `46 forks`, `MIT`, Swift `6.4+` / macOS `14+` & `26 Liquid Glass` plus `Syrtis-Windows` on the same Rust core: zero-telemetry, 100% on-device menu-bar token, cost, TPM, and subscription quota monitor reading local session logs across **25+ AI coding tools** including Claude Code, Codex, Cursor, OpenCode, Gemini CLI, Copilot, Kiro, and Antigravity)
> **Core Enterprise Scenarios**: Enterprise TypeScript engineering and AI FinOps teams face four operational bottlenecks: **(1) TypeScript agent stacks lacking cognitive memory and controlled self-tooling; (2) overnight coding sessions crashing when hitting rolling 5-hour subscription rate limits instead of waiting out the window and resuming automatically; (3) `CLIProxyAPI` multi-account deployments lacking visual routing, AES-GCM credential encryption, and proactive quota-window warmup; and (4) developers running 25+ coding tools with zero on-device visibility into real-time token burn rates (TPM) and remaining subscription quotas**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To build production TypeScript agents with long-term cognitive memory, multi-agent team orchestration, and runtime self-written tool generation** ➔ Select **[`framerslab/agentos`](https://github.com/framerslab/agentos) (`★ 693`, `102 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Published as `@framers/agentos` with full TypeScript types and the public `agentos-bench` suite, enabling agents to retain cognitive memory across sessions, collaborate in teams, and synthesize new tools on the fly.
2. **To run Claude Code, Codex, and Gemini CLI in parallel on a shared task board that automatically waits out usage limits and resumes overnight work, steerable over Tailscale HTTPS from iOS/macOS** ➔ Select **[`mixpeek/amux`](https://github.com/mixpeek/amux) (`★ 588`, `79 forks`, `MIT + Commons Clause`)**.
   - **Plain-English Mechanism**: Built on Rust and `tmux 3.2+` (`https://localhost:8824`), allowing parallel agents to message each other on a shared board and pause/resume automatically across rolling subscription rate-limit windows—saving `$39–$129/mo` per seat vs. hosted cloud boxes.
3. **To manage `CLIProxyAPI v8+` with a visual routing console, AES-GCM encrypted OAuth/API credentials, OpenRouter pricing analytics, and automated Quota Window Warmup** ➔ Select **[`WizisCool/oh-my-cpa`](https://github.com/WizisCool/oh-my-cpa) (`★ 531`, `58 forks`, `MIT`)**.
   - **Plain-English Mechanism**: **Oh My CPA (`OMC`)** wraps `CLIProxyAPI v8+` in a responsive `shadcn/ui` control plane that tracks per-request costs against OpenRouter pricing tables and pre-warms rolling quota windows before peak engineering hours.
4. **To monitor live token counts, costs, TPM rates, and remaining subscription quotas across 25+ AI coding tools directly from the macOS menu bar or Windows system tray with zero telemetry** ➔ Select **[`Nanako0129/syrtis`](https://github.com/Nanako0129/syrtis) (`★ 526`, `46 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Formerly known as TokenBar (`Nanako0129/syrtis` in Swift `6.4+` for macOS + `Syrtis-Windows` in Rust), reading local session logs on disk across 25+ tools with zero network interception, zero accounts, and zero cloud uploads.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component TypeScript & FinOps stack (Path C), Cloud Managed Gateway & Telemetry PaaS (Azure AI Foundry + Azure API Management + Azure Monitor, Path B), and commercial hosted agent boxes + token analytics SaaS (Path A)?

- **Four-Layer Open-Source Cognitive Agent, Rate-Limit-Resilient Control & On-Device FinOps Stack (Path C)**:
  1. **On-Device 25+ Tool Quota & TPM Bar Layer ➔ `Nanako0129/syrtis`**: Parses local disk logs across 25+ coding tools on macOS/Windows to display real-time burn rates and quota rings with zero telemetry.
  2. **Visual OAuth Proxy, Pricing & Quota-Warmup Layer ➔ `WizisCool/oh-my-cpa`**: Governs `CLIProxyAPI v8+` routing, AES-GCM credential encryption, OpenRouter cost analytics, and scheduled quota-window warmup.
  3. **Rate-Limit-Resilient Parallel Agent Control Plane Layer ➔ `mixpeek/amux`**: Runs Claude Code, Codex, and Gemini CLI in parallel `tmux` sessions that share a task board and automatically wait out usage limits.
  4. **Cognitive Memory & Self-Tooling TypeScript Framework Layer ➔ `framerslab/agentos`**: Powers custom TypeScript multi-agent applications with cognitive memory and dynamic tool synthesis.
- **When to choose Cloud Managed Gateway & Telemetry PaaS (Path B)?**
  - Choose **Azure AI Foundry + Azure API Management + Azure Monitor** when your organization purchases centralized Azure OpenAI Provisioned Throughput Units (PTUs) governed by cloud-only APIM policies (`$2,380.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your engineering team **combines multi-provider subscriptions and API keys, runs overnight parallel CLI fleets that must survive rolling quota windows, and wants 100% local on-device token/quota monitoring across 25+ tools**—reducing monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four systems integrate end-to-end in production?

1. **Stage 1 — Centralized Proxy Routing & Morning Quota Warmup (`oh-my-cpa`)**:
   - Deploy `WizisCool/oh-my-cpa` over `CLIProxyAPI v8+` to encrypt provider OAuth/API credentials (`AES-GCM`), configure visual fallback routes, and schedule **Quota Window Warmup** prior to morning standups.
2. **Stage 2 — Unattended Parallel Execution (`amux` + `@framers/agentos`)**:
   - Run custom TypeScript cognitive agents on `@framers/agentos` alongside parallel Claude Code, Codex, and Gemini CLI workers inside `amux` (`https://localhost:8824` over Tailscale HTTPS), automatically waiting out any temporary quota exhaustions.
3. **Stage 3 — Workstation FinOps Visibility (`Syrtis`)**:
   - Install `Syrtis` on macOS laptops and `Syrtis-Windows` on Windows workstations so engineers see live TPM, daily spend, and remaining subscription quotas across all 25+ local coding tools.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Sandbox Runtime Self-Written Tools in `@framers/agentos`**: Because `framerslab/agentos` allows agents to synthesize and register new tools dynamically, execute all agent-authored tool code inside isolated sandboxes with explicit allowlists rather than granting raw host shell/filesystem privileges.
  2. **Bind `amux` (`localhost:8824`) Exclusively to Tailscale HTTPS**: Never expose `mixpeek/amux`'s port `8824` directly to the public internet; serve it strictly over your Tailscale tailnet with Tailscale's TLS certificate as recommended by upstream documentation.
  3. **Respect `MIT + Commons Clause` on `amux`**: `framerslab/agentos` (`Apache-2.0`), `WizisCool/oh-my-cpa` (`MIT`), and `Nanako0129/syrtis` (`MIT`) are permissive; `mixpeek/amux` uses `MIT + Commons Clause` (free for internal self-hosting, prohibiting commercial resale of hosted `amux` servers).

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 13 (R1033) AgentOS + amux + Oh-My-CPA + Syrtis Architecture](../../../assets/github-ai-radar-2026-12-06-r13-r1033-agentos-amux-ohmycpa-syrtis.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Cognitive TypeScript Agents, Rate-Limit-Resilient Control Plane, Proxy Console & Quota Monitor Selection"] --> B{"What is your primary agent orchestration or FinOps bottleneck?"}
    B -- "Centralized Azure OpenAI PTU reservations with cloud APIM chargeback" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + APIM + Azure Monitor)"]
    B -- "Need a TypeScript framework with cognitive memory, multi-agent teams & self-written tools" --> D["Select framerslab/agentos<br/>(Apache-2.0 · ★693 · @framers/agentos + agentos-bench)"]
    B -- "Overnight parallel Claude/Codex/Gemini runs stall on usage limits; need auto wait-and-resume" --> E["Select mixpeek/amux<br/>(MIT+Commons · ★588 · Rust+tmux Parallel Control Plane + Tailscale HTTPS)"]
    B -- "Need visual routing, AES-GCM OAuth vault, OpenRouter pricing & quota warmup for CLIProxyAPI v8+" --> F["Select WizisCool/oh-my-cpa<br/>(MIT · ★531 · Oh My CPA Web Console + Quota Window Warmup)"]
    B -- "Need 100% on-device macOS/Windows menu-bar quota & TPM tracking across 25+ coding tools" --> G["Select Nanako0129/syrtis<br/>(MIT · ★526 · Native Swift 6.4 Liquid Glass & Rust 25+ Tool Monitor)"]
```

### 3.2 End-to-End Enterprise FinOps, Quota-Resilient Control & Cognitive Agent Architecture

```mermaid
flowchart LR
    subgraph FinOpsBar["1. On-Device 25+ Tool Quota Bar"]
        SY["Nanako0129/syrtis (MIT · ★526)<br/>macOS Swift 6.4+ & Windows Rust · Zero-Telemetry Log Reader"]
    end

    subgraph ProxyConsole["2. Visual OAuth Routing & Quota Warmup"]
        SY --> OMC["WizisCool/oh-my-cpa (MIT · ★531)<br/>CLIProxyAPI v8+ Console · AES-GCM · OpenRouter Pricing · Warmup"]
    end

    subgraph Control["3. Rate-Limit-Resilient Parallel Control"]
        OMC --> AM["mixpeek/amux (★588 · localhost:8824)<br/>Claude/Codex/Gemini Shared Board · Auto Wait-Out Usage Limits"]
    end

    subgraph Framework["4. Cognitive & Self-Tooling TS Agents"]
        AM --> AO["framerslab/agentos (Apache-2.0 · ★693)<br/>@framers/agentos · Cognitive Memory & Self-Written Tools"]
    end
```

### 3.3 Quota Window Warmup, Rate-Limit Auto-Wait & On-Device Menu-Bar Telemetry Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer (macOS / Windows / iPhone)
    participant OMC as WizisCool/oh-my-cpa (CLIProxyAPI v8+ Console)
    participant Amux as mixpeek/amux (Parallel Control Plane)
    participant AgentOS as framerslab/agentos (Cognitive TS Agent)
    participant Syrtis as Nanako0129/syrtis (Menu-Bar Monitor)

    OMC->>OMC: 1. Trigger scheduled Quota Window Warmup & load AES-GCM encrypted OAuth routes
    Eng->>Amux: 2. Dispatch parallel overnight tasks to Claude Code, Codex & Gemini CLI over Tailscale
    Amux->>AgentOS: 3. Execute @framers/agentos cognitive memory & sandboxed self-written tools
    Amux->>Amux: 4. On rolling quota limit, automatically wait out reset window (or failover via OMC)
    Syrtis-->>Eng: 5. Parse local disk session logs across 25+ tools to render live TPM, cost & quota ring
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `framerslab/agentos` (`★ 693`) | `mixpeek/amux` (`★ 588`) | `WizisCool/oh-my-cpa` (`★ 531`) | `Nanako0129/syrtis` (`★ 526`) | Cloud Managed PaaS (`Azure Foundry + APIM + Monitor`) | Hosted Agent VMs + Commercial Analytics (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | TypeScript agent framework with cognitive memory & self-tooling | Parallel Rust+`tmux` control plane for Claude/Codex/Gemini | Visual routing, OAuth & observability console for `CLIProxyAPI v8+` | On-device macOS/Windows menu-bar token & quota monitor (`25+` tools) | Managed cloud LLM gateway, PTU quotas & APM telemetry | `$39–$129/seat/mo` hosted cloud boxes + cloud analytics SaaS |
| **Key Quantified Metric** | **`@framers/agentos` + `agentos-bench` + runtime self-written tools** | **Shared task board + inter-agent chat + auto usage-limit wait** | **AES-GCM vault + OpenRouter pricing + Quota Window Warmup** | **Supports `25+` tools; `0` telemetry; Swift `6.4+` & Rust core** | Enterprise SLAs & centralized cloud billing | Aborted overnight runs on rate limits & wasted quota windows |
| **Best-Fit Scenario** | Full-stack TypeScript multi-agent apps needing dynamic tool synthesis | Running unattended parallel coding CLI fleets steerable from phone | Centralizing multi-account OAuth routing & quota warmup for teams | Real-time desktop token/quota visibility with zero data leaving device | Pure-cloud Azure PTU enterprise deployments | Solo users renting managed cloud agent VMs |
| **License** | `Apache-2.0` | `MIT + Commons Clause` (Free self-hosting) | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` proxy/host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,380.00/mo`** (`$1,600.00` cloud + `7.8h` ops) | **`$9,400.00/mo`** (`$5,200.00` SaaS/VMs + `42.0h` rate-limit rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `framerslab/agentos` (`★ 693`, `102 forks`, `Apache-2.0`), `mixpeek/amux` (`★ 588`, `79 forks`, `MIT + Commons Clause`), `WizisCool/oh-my-cpa` (`★ 531`, `58 forks`, `MIT`), and `Nanako0129/syrtis` (`★ 526`, `46 forks`, `MIT`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise TypeScript agent engineering and FinOps operations team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Hosted Agent Boxes, Proxy SaaS & Wasted Quota Spend | Monthly Rate-Limit Restart, Manual OAuth Rotation & Billing Audit Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Hosted Cloud Agent Boxes + Wasted Quota Windows + Manual Audits** | `$5,200.00` | `42.0h` | `$4,200.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + APIM + Monitor`)** | `$1,600.00` | `7.8h` | `$780.00` | **`$2,380.00`** | `$28,560.00` | `-$7,020.00/mo` (`-74.68%`) |
| **Path C: Open-Source Stack (`agentos` + `amux` + `oh-my-cpa` + `syrtis`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Sandbox Dynamic Self-Written Tools in `@framers/agentos`]** Execute runtime-generated tools in `framerslab/agentos` inside restricted sandboxes with explicit capability allowlists.
- [ ] **[Tailscale HTTPS Binding for `amux`]** Expose `mixpeek/amux` (`localhost:8824`) exclusively over Tailscale HTTPS rather than opening public firewall ports.
- [ ] **[AES-GCM Encryption & Quota Warmup in `Oh My CPA`]** Enable AES-GCM credential encryption, automated config backups, and pre-shift Quota Window Warmup in `WizisCool/oh-my-cpa`.
- [ ] **[Cross-Platform `Syrtis` Rollout]** Deploy `Nanako0129/syrtis` on macOS and `Syrtis-Windows` on Windows laptops for 100% local, zero-telemetry quota tracking across 25+ coding tools.
- [ ] **[License Governance]** Use `mixpeek/amux` (`MIT + Commons Clause`) for internal self-hosted fleet control and `Apache-2.0 / MIT`-licensed `agentos`, `oh-my-cpa`, and `syrtis` for commercial distributions.
