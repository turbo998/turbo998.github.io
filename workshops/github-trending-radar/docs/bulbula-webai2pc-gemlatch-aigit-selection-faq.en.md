# Self-Hosted Phone Voice AI Agents (`FuturixAI-and-Quantum-Works/Bulbula`), OAuth 2.1 + RFC 8707 Web-to-PC MCP Gateway (`cosmosomo/WebAI2PC`), Zero-Token-Wait Gemini Subagent Bridge (`DicSeek/gemlatch`) & Local Multi-Agent Group Chat (`beyondworks/aigit`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-04 Night Round 11 / Cumulative Round 999)
> **Covered Repositories**: [`FuturixAI-and-Quantum-Works/Bulbula`](https://github.com/FuturixAI-and-Quantum-Works/Bulbula) (`created: 2026-12-03`, `1d`, **`★ 59`**, **`59 ★/d`**, `Apache-2.0`, TypeScript: self-hosted open-source voice AI agent platform started with one `docker run` that answers and places real phone calls—letting teams bring their own STT, LLM, TTS voice, and SIP/telephony carrier with live turn-taking detection) · [`cosmosomo/WebAI2PC`](https://github.com/cosmosomo/WebAI2PC) (`created: 2026-11-27`, `7d`, **`★ 70`**, **`10 ★/d`**, `3 forks`, `MIT`, Python: **`cosmos-mcp` & `Cosmos Studio`**—open-source, self-hosted remote Streamable HTTP MCP gateway secured with **OAuth 2.1 + PKCE (`S256`)** and **RFC 8707** resource audience isolation to connect Gemini Web, Tasks, and ChatGPT to local Windows 10/11, macOS, and Linux PCs) · [`DicSeek/gemlatch`](https://github.com/DicSeek/gemlatch) (`created: 2026-11-30`, `4d`, **`★ 49`**, **`12 ★/d`**, `5 forks`, `MIT`, Rust: Rust bridge that lets Claude Code, Cursor, or Antigravity delegate heavy repo work to Gemini Web via official Custom MCP Apps / Gemini Apps Developer Mode while spending **`0` host tokens waiting**) · [`beyondworks/aigit`](https://github.com/beyondworks/aigit) (`created: 2026-12-01`, `3d`, **`★ 29`**, **`10 ★/d`**, `2 forks`, `MIT`, JavaScript: **AIGIT**—local and SSH-connected multi-agent group chat room uniting Claude Code, Codex, Antigravity, Gemini, Cursor, Kimi Code, Orca, Pickle, Muse, Aside, and ChatGPT Dots in one room with `@mention` handoffs over `aigit_*` MCP tools)
> **Core Enterprise Scenario**: Solving four integration bottlenecks across telephony voice agents and hybrid multi-agent developer workflows—**high per-minute platform markups on commercial voice AI SaaS, insecure unauthenticated tunnels exposing local PCs to web LLMs, burning expensive Claude/Cursor host tokens while waiting on long-context subagents, and siloed terminal/IDE agents that require manual human copy-pasting to collaborate**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need a self-hosted voice AI platform (`docker run`) that answers and places real phone calls using your own choice of STT, LLM, TTS, and telephony carrier with zero per-minute platform markup** ➔ Choose **[`FuturixAI-and-Quantum-Works/Bulbula`](https://github.com/FuturixAI-and-Quantum-Works/Bulbula) (`★ 59`, `59 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Replaces per-minute commercial voice orchestration markups with a single `Apache-2.0` Docker container (`ghcr.io`) that manages live phone call audio, turn-taking detection, and carrier routing across any pluggable STT, LLM, and TTS provider.
2. **Need to connect Gemini Web, Google Tasks, and ChatGPT to local Windows, macOS, and Linux machines over a stateless Streamable HTTP MCP server hardened with OAuth 2.1 + PKCE (`S256`) and RFC 8707 audience isolation** ➔ Choose **[`cosmosomo/WebAI2PC`](https://github.com/cosmosomo/WebAI2PC) (`★ 70`, `10 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Pairs a local visual management console (`Cosmos Studio`) with an enterprise-grade remote Streamable HTTP MCP endpoint enforcing OAuth 2.1 PKCE (`S256`) and RFC 8707 audience binding so web LLMs only execute authorized local actions.
3. **Need Claude Code, Cursor, or Antigravity to offload heavy repository-wide analysis to Gemini Web while burning `0` host tokens during the wait** ➔ Choose **[`DicSeek/gemlatch`](https://github.com/DicSeek/gemlatch) (`★ 49`, `12 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Uses Google's official Custom MCP Apps / Gemini Apps Developer Mode in a fast Rust binary so your primary coding agent blocks locally at zero token cost while Gemini Web processes large context workloads.
4. **Need a local (and SSH-bridged) group chat room where Claude Code, Codex, Antigravity, Gemini, Cursor, Kimi Code, Orca, and Muse read each other's messages and hand off work via `@mention`** ➔ Choose **[`beyondworks/aigit`](https://github.com/beyondworks/aigit) (`★ 29`, `10 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Distinguishes between invited desktop sessions (Orca, Pickle, Muse, Aside) and self-joining CLI agents holding `aigit_*` MCP tools (Claude Code, Codex, Cursor, Kimi Code), putting every local and SSH-reachable agent into one shared room.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-repo open-source stack compare against Managed Cloud PaaS (Azure Communication Services + Azure AI Speech + Azure Relay) and Commercial Voice/Bridge SaaS?

- **Four-Layer Open-Source Telephony Voice AI, OAuth 2.1 Web-to-PC MCP, Zero-Wait Subagent & Multi-Agent Room Stack (Path C)**:
  1. **Self-Hosted Phone Voice Agent Plane ➔ `FuturixAI-and-Quantum-Works/Bulbula`**: Orchestrates inbound/outbound phone calls and turn-taking across BYO STT/LLM/TTS/SIP providers.
  2. **Local & SSH Multi-Agent Group Chat Plane ➔ `beyondworks/aigit`**: Connects 10+ heterogeneous coding and desktop agents in one room via `aigit_*` MCP tools and `@mention` routing.
  3. **Zero-Wait Long-Context Offload Plane ➔ `DicSeek/gemlatch`**: Offloads heavy repo tasks from Claude Code / Cursor to Gemini Web at zero host waiting token cost.
  4. **OAuth 2.1 + RFC 8707 Web-to-PC MCP Plane ➔ `cosmosomo/WebAI2PC`**: Secures remote Streamable HTTP MCP access from Gemini Web and ChatGPT to local workstations.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **Azure Communication Services + Azure AI Speech** when you require global PSTN number provisioning, E911 compliance, and native Microsoft Teams telephony integration.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when you bring your own SIP trunk, want **zero per-minute voice orchestration markups**, and need **authenticated Web-to-PC MCP + local multi-agent room handoffs**—saving **96.95%** in monthly TCO.

### Q2: How do we integrate these four projects into an enterprise workflow?

1. **Inbound/Outbound Phone Triage to Multi-Agent Room (`Bulbula` ➔ `aigit`)**:
   - Customer or on-call phone calls are handled by `Bulbula` in Docker; structured action items are posted into a local `beyondworks/aigit` room where `@mention` triggers the appropriate specialist agent.
2. **Zero-Wait Gemini Offload & OAuth 2.1 Local Tool Execution (`gemlatch` + `WebAI2PC`)**:
   - Inside the `aigit` workflow, Claude Code delegates large-context repo audits to Gemini Web via `DicSeek/gemlatch` (`0` host tokens spent waiting), while web-hosted models access permitted local files securely through `cosmosomo/WebAI2PC`'s OAuth 2.1 PKCE + RFC 8707 endpoint.

### Q3: What are the key production guardrails for enterprise architects?

- **Architect Redlines**:
  1. **Respect Google's 4 Official Prerequisites for `DicSeek/gemlatch`**: Because Google's Custom MCP Apps Developer Mode (`gemini.google.com/devmode`) currently requires a **personal Google account (not Google Workspace), English/US UI, US network region, and age 18+**, use `gemlatch` strictly in individual developer sandboxes rather than production Workspace tenants.
  2. **Always Enforce OAuth 2.1 PKCE (`S256`) & RFC 8707 Audience Checks in `cosmosomo/WebAI2PC`**: Never expose local PC MCP endpoints over public tunnels without `WebAI2PC`'s audience-bound OAuth 2.1 verification and `Cosmos Studio` path allowlists.
  3. **Configure Explicit Call Recording Disclosures & Human Escalation in `Bulbula`**: Ensure inbound and outbound telephony flows state recording consent and support warm SIP transfer to human operators.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 11 (R999) Bulbula + WebAI2PC + gemlatch + aigit Architecture](../../../assets/github-ai-radar-2026-12-04-r11-r999-bulbula-webai2pc-gemlatch-aigit.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Phone Voice Agents, OAuth 2.1 Web-to-PC MCP, Zero-Wait Subagent & Multi-Agent Room Selection"] --> B{"Primary Bottleneck in Voice AI or Multi-Agent Collaboration?"}
    B -- "Global PSTN number procurement & native Teams Phone E911" --> C["Managed Cloud PaaS<br/>(Azure Communication Services + Azure AI Speech)"]
    B -- "Per-minute voice AI SaaS markups are too expensive; want BYO SIP/STT/LLM/TTS" --> D["FuturixAI-and-Quantum-Works/Bulbula<br/>(Apache-2.0 · ★59 · 1-Command Docker Phone Voice Agent + Turn-Taking)"]
    B -- "Need secure OAuth 2.1 + RFC 8707 remote MCP from Gemini/ChatGPT to local PC" --> E["cosmosomo/WebAI2PC<br/>(MIT · ★70 · Streamable HTTP MCP + OAuth 2.1 PKCE S256 + Cosmos Studio)"]
    B -- "Claude Code burns host tokens waiting on heavy subagent repo scans" --> F["DicSeek/gemlatch<br/>(MIT · ★49 · Rust 0-Token-Wait Gemini Web Subagent Offload Bridge)"]
    B -- "Terminal & SSH agents (Claude/Codex/Cursor/Kimi) cannot talk to each other" --> G["beyondworks/aigit<br/>(MIT · ★29 · Local & SSH Multi-Agent Group Chat Room + aigit_* MCP)"]
```

### 3.2 End-to-End Enterprise Production Reference Architecture

```mermaid
flowchart LR
    subgraph Voice["1. Self-Hosted Phone Voice Agent Plane"]
        BULB["FuturixAI-and-Quantum-Works/Bulbula (Apache-2.0)<br/>Docker Self-Hosted · BYO STT/LLM/TTS/SIP · Live Turn-Taking"]
    end

    subgraph Room["2. Local & SSH Multi-Agent Room Plane"]
        BULB --> AIG["beyondworks/aigit (MIT · aigit_* MCP)<br/>Claude Code / Codex / Cursor / Kimi / Orca @mention Handoffs"]
    end

    subgraph Offload["3. Zero-Wait Subagent Offload Plane"]
        AIG --> GEM["DicSeek/gemlatch (MIT · Rust)<br/>0-Host-Token-Wait Repo Offload to Gemini Web"]
    end

    subgraph Bridge["4. OAuth 2.1 Web-to-PC MCP Plane"]
        GEM --> W2P["cosmosomo/WebAI2PC (MIT · cosmos-mcp)<br/>Streamable HTTP · OAuth 2.1 PKCE (S256) + RFC 8707 + Cosmos Studio"]
    end
```

### 3.3 End-to-End Phone Call Triage, AIGIT Group Room Handoff, GemLatch Offload & WebAI2PC Execution Sequence

```mermaid
sequenceDiagram
    participant Caller as Customer / Engineer
    participant Bulb as Bulbula (Docker Voice Agent)
    participant Room as beyondworks/aigit (Multi-Agent Room)
    participant Latch as DicSeek/gemlatch (0-Wait Rust Bridge)
    participant WebPC as cosmosomo/WebAI2PC (OAuth 2.1 + RFC 8707)

    Caller->>Bulb: 1. Place phone call; Bulbula handles live turn-taking across BYO STT/LLM/TTS
    Bulb->>Room: 2. Post structured ticket into AIGIT group room & @mention Claude Code + Codex
    Room->>Latch: 3. Offload repository-wide scan via GemLatch with 0 host tokens spent waiting
    Latch->>WebPC: 4. Access authorized local PC workspace via OAuth 2.1 PKCE & RFC 8707 MCP
    WebPC-->>Room: 5. Return findings to AIGIT room; Codex picks up @mention to ship the fix
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `Bulbula` (`★ 59`) | `cosmosomo/WebAI2PC` (`★ 70`) | `DicSeek/gemlatch` (`★ 49`) | `beyondworks/aigit` (`★ 29`) | Managed Cloud PaaS (Azure ACS + Speech + Relay) | Commercial Voice SaaS + Manual Relay (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Self-hosted phone voice AI agent platform | OAuth 2.1 + RFC 8707 Web-to-PC remote MCP gateway | 0-token-wait Gemini Web subagent bridge in Rust | Local & SSH multi-agent group chat room (`aigit_*`) | Cloud PSTN telephony, speech & hybrid relay | Per-minute voice AI SaaS + manual window copy-pasting |
| **Key Differentiator** | **One `docker run`; BYO STT/LLM/TTS/carrier with 0 markup** | **Stateless Streamable HTTP + OAuth 2.1 PKCE + RFC 8707** | **Spends `0` host Claude/Cursor tokens while waiting** | **Unites 10+ local & SSH agents in one `@mention` room** | Global carrier SLAs & E911 compliance | High per-minute voice markups & siloed terminal agents |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined** (`$58.00` Docker/tunnel + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | `~$2,560.00/mo` (PSTN minutes + speech + relay) | **`$9,500.00/mo`** (`$5,220.00` voice/tokens + `42.8h` manual relay) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Telephony AI & Hybrid Multi-Agent Engineering Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial Per-Minute Voice AI Platform Markups + Host Agent Token Burn Waiting on Subagents + Manual Copy-Pasting Between Web LLMs & Multiple Terminal Agents)**: **`$5,220.00`** monthly voice platform markups and token spend + **`42.8h × $100.00/h = $4,280.00`** manual context relay and integration labor = **`$9,500.00/mo`**.
>   - **Path C (Self-Hosted `FuturixAI-and-Quantum-Works/Bulbula` + `cosmosomo/WebAI2PC` + `DicSeek/gemlatch` + `beyondworks/aigit` Stack)**: **`$58.00`** Docker telephony gateway and tunnel compute + **`2.32h × $100.00/h = $232.00`** maintenance = **`$290.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,210.00/mo`** (**`96.95%`** TCO reduction).

| Evaluation Path | Voice Platform & Token Spend / Infra Cost | Manual Context Relay & Integration Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Per-Minute Voice AI SaaS + Host Polling Burn + Manual Copy-Paste** | `$5,220.00` | `42.8h` (`$4,280.00`) | **`$9,500.00`** | Baseline | Expensive per-minute voice markups; siloed agents need human copy-paste |
| **Path B: Custom FreeSWITCH Scripts + Unauthenticated Local Tunnels** | `$1,330.00` | `18.4h` (`$1,840.00`) | **`$3,170.00`** | `-$6,330.00` (`-66.63%`) | Unauthenticated tunnels risk RCE; lacks shared multi-agent room |
| **Path C: `Bulbula` + `WebAI2PC` + `gemlatch` + `aigit` Stack** | **`$58.00`** | **`2.32h` (`$232.00`)** | **`$290.00`** | **`-$9,210.00` (`-96.95%`)** | **BYO-carrier phone AI + OAuth 2.1 MCP + 0-wait offload + AIGIT room** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Deploy `FuturixAI-and-Quantum-Works/Bulbula` with BYO SIP Trunks & Low-Latency STT/TTS**: Configure explicit call-recording disclosures and human operator warm-transfer fallbacks.
- [ ] **Enforce OAuth 2.1 PKCE (`S256`) and RFC 8707 Audience Isolation in `cosmosomo/WebAI2PC`**: Scope allowed local directories in `Cosmos Studio` before connecting Gemini Web or ChatGPT.
- [ ] **Use `DicSeek/gemlatch` in Eligible Personal Developer Sandboxes**: Verify the 4 Google Developer Mode prerequisites (`gemini.google.com/devmode`) to offload heavy scans at zero host waiting token cost.
- [ ] **Connect Local and SSH Coding Agents in `beyondworks/aigit` Rooms**: Use `aigit_*` MCP tools and `@mention` routing so Claude Code, Codex, and Cursor hand off tasks without manual copy-pasting.
