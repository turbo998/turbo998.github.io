# Rust+GPUI Multi-Protocol AI Terminal (`AnalyseDeCircuit/oxideterm`), Anti-Bloat 5-Harness Settings & Hooks (`fcakyon/claude-codex-settings`), Construction Blueprint Takeoff & Bidding MCP (`Kentucky-ai/opentakeoff`) & Reddit Intelligence MCP (`karanb192/reddit-mcp-buddy`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 18 / Cumulative Round `R1038`)
> **Covered Repositories**: [`AnalyseDeCircuit/oxideterm`](https://github.com/AnalyseDeCircuit/oxideterm) (**`★ 2,143`**, `190 forks`, `GPL-3.0`, Rust + GPUI: native, zero-GC, zero-WebView, zero-telemetry SSH and remote server workspace for macOS, Windows, and Linux [plus `OxideTerm-mobile`] uniting **SSH, Mosh, SFTP, Docker, Serial, Telnet, BLE, RDP/VNC/SPICE, SSH tunnels, a built-in IDE/code editor, host monitoring, and an integrated AI/MCP assistant**) · [`fcakyon/claude-codex-settings`](https://github.com/fcakyon/claude-codex-settings) (**`★ 1,225`**, `116 forks`, `Apache-2.0`, JavaScript: battle-tested skills, commands, hooks, subagents, and MCP configurations across **Claude Code, Claude Desktop, OpenAI Codex, Cursor, and Antigravity CLI** with **Kimi, MiniMax, and GLM** API support, engineered to eliminate Karpathy's classic coding-agent failure modes—unverified assumptions, bloated abstractions, and uncleaned dead code) · [`Kentucky-ai/opentakeoff`](https://github.com/Kentucky-ai/opentakeoff) (**`★ 1,036`**, `219 forks`, `AGPL-3.0`, Python, `npx opentakeoff-mcp`: open-source construction takeoff, estimating, and bidding desktop app and MCP server for Windows, macOS, and Linux [EN/ES/FR] where an AI assistant reads architectural/electrical blueprints, places fixtures and conduit runs, measures quantities, and builds bids) · [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) (**`★ 923`**, `112 forks`, `MIT`, TypeScript, `npm/reddit-mcp-buddy`: LLM-optimized Reddit MCP server for searching posts, reading comment trees, and analyzing community sentiment, with explicit guidance on Reddit's `2026–2027` Data API developer registration rules)
> **Core Enterprise Scenarios**: Infrastructure, software engineering, AEC (Architecture, Engineering & Construction), and product-research teams face four operational bottlenecks: **(1) sluggish, memory-heavy Electron remote-access tools that lack unified Mosh/BLE/RDP/VNC/SPICE/Docker and MCP integration; (2) coding agents making silent wrong assumptions, over-abstracting APIs, and leaving dead code across Claude Code, Codex, and Cursor; (3) expensive per-seat construction takeoff software (Bluebeam, PlanSwift) that cannot be automated via MCP; and (4) product teams needing structured Reddit thread intelligence while navigating Reddit's RSS sunset and `2027-01-12` API registration deadlines**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To replace bloated Electron SSH/remote-desktop clients with a native Rust + GPUI workspace uniting SSH, Mosh, SFTP, Docker, Serial, BLE, RDP/VNC/SPICE, built-in IDE, and AI/MCP with zero telemetry** ➔ Select **[`AnalyseDeCircuit/oxideterm`](https://github.com/AnalyseDeCircuit/oxideterm) (`★ 2,143`, `190 forks`, `GPL-3.0`)**.
   - **Plain-English Mechanism**: Gives each remote server its own isolated workspace window combining terminals, SFTP file manager, port forwarding, code editor, host metrics, and an AI/MCP assistant—rendered natively on GPU via Rust + GPUI with no WebView or cloud account required.
2. **To standardize Claude Code, Claude Desktop, OpenAI Codex, Cursor, and Antigravity CLI with hooks and subagents that prevent unverified assumptions, over-abstraction, and dead code while enabling Kimi, MiniMax, and GLM APIs** ➔ Select **[`fcakyon/claude-codex-settings`](https://github.com/fcakyon/claude-codex-settings) (`★ 1,225`, `116 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Packages battle-tested hooks, skills, and subagents indexed on Context7 (`llms.txt`) that force coding agents to surface inconsistencies, present tradeoffs before coding, and clean up dead code after refactoring.
3. **To automate construction blueprint quantity takeoffs (e.g., electrical fixtures and conduit runs), cost estimating, and bid generation locally on desktop or via `npx opentakeoff-mcp`** ➔ Select **[`Kentucky-ai/opentakeoff`](https://github.com/Kentucky-ai/opentakeoff) (`★ 1,036`, `219 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Runs on Windows, macOS, and Linux (in English, Spanish, and French), combining a native takeoff canvas with an AI assistant and MCP server (`opentakeoff-mcp`) that reads construction drawings and builds itemized estimates.
4. **To equip research and product agents with token-efficient Reddit search and comment-tree analysis over pre-approved Reddit API credentials** ➔ Select **[`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) (`★ 923`, `112 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Exposes clean, LLM-optimized Reddit browsing and thread analysis tools to Claude Desktop and MCP clients (with posting disabled by default unless explicitly opted in).

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component GPUI terminal, anti-bloat harness & vertical MCP stack (Path C), Cloud Managed Bastion & Document PaaS (Azure Bastion + Azure Document Intelligence + GitHub Copilot Enterprise, Path B), and commercial takeoff/SSH suites (Path A)?

- **Four-Layer Open-Source Anti-Bloat Coding, GPUI Remote Ops & Vertical AEC/Research MCP Stack (Path C)**:
  1. **5-Harness Anti-Bloat Hooks & Multi-Provider Config Layer ➔ `fcakyon/claude-codex-settings`**: Enforces assumption-checking, minimal abstraction, and dead-code cleanup across Claude, Codex, Cursor, and Antigravity while routing Kimi/MiniMax/GLM APIs.
  2. **Rust + GPUI Multi-Protocol Remote Server Workspace Layer ➔ `AnalyseDeCircuit/oxideterm`**: Manages SSH, Mosh, SFTP, Docker, Serial, BLE, and RDP/VNC/SPICE servers with a built-in IDE and MCP assistant.
  3. **Vertical AEC Blueprint Takeoff & Bidding MCP Layer ➔ `Kentucky-ai/opentakeoff`**: Automates drawing measurement, fixture placement, and bid estimation via desktop UI and `npx opentakeoff-mcp`.
  4. **Community Sentiment & Thread Analysis MCP Layer ➔ `karanb192/reddit-mcp-buddy`**: Queries subreddit threads and technical feedback using registered enterprise Reddit API credentials.
- **When to choose Cloud Managed Bastion & Document PaaS (Path B)?**
  - Choose **Azure Bastion + Azure Document Intelligence + GitHub Copilot Enterprise** when your operations are 100% browser-based inside Azure VMs and only require generic invoice/receipt OCR (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your organization needs **native GPUI performance across SSH/Mosh/BLE/RDP/SPICE, standardized anti-bloat hooks across 5 coding CLIs, and automated construction blueprint takeoffs without multi-thousand-dollar per-seat CAD/takeoff licenses**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four tools integrate into enterprise engineering and vertical industry workflows?

1. **Stage 1 — Standardize Coding Agent Discipline (`fcakyon/claude-codex-settings`)**:
   - Install `claude-codex-settings` across developer laptops to enforce pre-code tradeoff clarification and post-edit dead-code removal across Claude Code, Codex CLI, Cursor, and Antigravity.
2. **Stage 2 — Unified GPUI Infrastructure & Edge Device Operations (`OxideTerm`)**:
   - Use `OxideTerm` to manage cloud Linux containers (SSH/Mosh/Docker), graphical hosts (RDP/VNC/SPICE), and field IoT hardware (Serial/BLE) in one native Rust + GPUI workspace with built-in MCP assistance.
3. **Stage 3 — Vertical Blueprint Takeoff & Market Research (`OpenTakeoff` + `Reddit MCP Buddy`)**:
   - Connect `npx opentakeoff-mcp` so engineering estimators can automate blueprint fixture/conduit takeoffs, and connect `reddit-mcp-buddy` (with registered credentials) for structured community voice-of-customer analysis.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Comply with Reddit's `2027-01-12` Developer Platform Registration Mandate**: As documented in `karanb192/reddit-mcp-buddy`, Reddit ended unauthenticated RSS feeds on `2026-11-13`, stopped issuing new public API keys on `2026-10-31`, and requires existing API app owners to register at `developers.reddit.com/app-registration` before **`2027-01-12`** ahead of the `March 2027` public API cutoff. Keep `reddit-mcp-buddy` in read-only mode (do not enable opt-in posting for unattended agents).
  2. **Require Licensed Estimator Sign-Off on `OpenTakeoff` Bid Sheets**: Always require a qualified human estimator to visually verify AI-placed fixtures and conduit runs in the `OpenTakeoff` desktop canvas before submitting legally binding construction bids.
  3. **Respect `GPL-3.0` (`OxideTerm`) & `AGPL-3.0` (`OpenTakeoff`) Boundaries**: `fcakyon/claude-codex-settings` (`Apache-2.0`) and `reddit-mcp-buddy` (`MIT`) are permissive; run `OxideTerm` (`GPL-3.0`) as a standalone desktop client and invoke `OpenTakeoff` (`AGPL-3.0`) via out-of-process MCP (`npx opentakeoff-mcp`).

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 18 (R1038) OxideTerm + Claude-Codex-Settings + OpenTakeoff + Reddit-MCP-Buddy Architecture](../../../assets/github-ai-radar-2026-12-06-r18-r1038-oxideterm-ccsettings-opentakeoff-redditmcp.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Rust+GPUI Remote Workspace, 5-Harness Anti-Bloat Settings, AEC Blueprint Takeoff & Reddit MCP Selection"] --> B{"What is your primary engineering, ops or vertical industry bottleneck?"}
    B -- "Browser-only Azure VM bastion & generic form OCR" --> C["Select Cloud Managed PaaS<br/>(Azure Bastion + Azure Document Intelligence)"]
    B -- "Need a zero-WebView, zero-telemetry Rust+GPUI client for SSH/Mosh/Docker/BLE/RDP/VNC/SPICE + IDE/MCP" --> D["Select AnalyseDeCircuit/oxideterm<br/>(GPL-3.0 · ★2,143 · Native Rust+GPUI Server Workspace + Mobile)"]
    B -- "Agents make wrong assumptions, bloat abstractions & leave dead code across Claude/Codex/Cursor" --> E["Select fcakyon/claude-codex-settings<br/>(Apache-2.0 · ★1,225 · Anti-Bloat Hooks + Kimi/MiniMax/GLM Support)"]
    B -- "Need open-source construction blueprint takeoff, fixture/conduit measurement & bidding via MCP" --> F["Select Kentucky-ai/opentakeoff<br/>(AGPL-3.0 · ★1,036 · 219 Forks · Desktop Takeoff + npx opentakeoff-mcp)"]
    B -- "Need token-efficient Reddit thread & community sentiment analysis over approved API credentials" --> G["Select karanb192/reddit-mcp-buddy<br/>(MIT · ★923 · 112 Forks · LLM-Optimized Reddit MCP Server)"]
```

### 3.2 End-to-End Enterprise Anti-Bloat Coding, GPUI Ops & Vertical MCP Architecture

```mermaid
flowchart LR
    subgraph Settings["1. 5-Harness Anti-Bloat & Multi-Model Layer"]
        CCS["fcakyon/claude-codex-settings (Apache-2.0 · ★1.2k)<br/>Claude/Codex/Cursor/Antigravity · Anti-Bloat Hooks · Kimi/MiniMax/GLM"]
    end

    subgraph OpsTerm["2. Rust+GPUI Multi-Protocol Ops Layer"]
        CCS --> OT["AnalyseDeCircuit/oxideterm (GPL-3.0 · ★2.1k)<br/>SSH / Mosh / SFTP / Docker / BLE / RDP / VNC / SPICE + Built-In IDE & MCP"]
    end

    subgraph VerticalMCP["3. Vertical AEC Takeoff & Community MCP Layer"]
        CCS --> TK["Kentucky-ai/opentakeoff (AGPL-3.0 · ★1.0k)<br/>npx opentakeoff-mcp · Blueprint Fixture/Conduit Takeoff & Bidding"]
        CCS --> RD["karanb192/reddit-mcp-buddy (MIT · ★923)<br/>Approved Reddit API Thread & Subreddit Intelligence"]
    end
```

### 3.3 Assumption Clarification Hook, GPUI Multi-Protocol Ops & Blueprint Takeoff Sequence

```mermaid
sequenceDiagram
    participant User as Engineer / Estimator / Product Lead
    participant Conf as fcakyon/claude-codex-settings (Anti-Bloat Hooks)
    participant Oxide as AnalyseDeCircuit/oxideterm (Rust+GPUI Workspace)
    participant Takeoff as Kentucky-ai/opentakeoff (npx opentakeoff-mcp)
    participant Reddit as karanb192/reddit-mcp-buddy (Reddit API MCP)

    User->>Conf: 1. Issue engineering, infrastructure or blueprint estimation task
    Conf->>User: 2. Enforce Karpathy guardrail hook: surface assumptions & tradeoffs before acting
    Conf->>Oxide: 3. Infra lane: operate SSH, Docker, RDP/SPICE & built-in IDE inside OxideTerm GPUI
    Conf->>Takeoff: 4. AEC lane: invoke opentakeoff-mcp to place fixtures/conduit on drawings & build bid
    Conf->>Reddit: 5. Research lane: query approved Reddit API threads & synthesize user feedback
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `AnalyseDeCircuit/oxideterm` (`★ 2,143`) | `fcakyon/claude-codex-settings` (`★ 1,225`) | `Kentucky-ai/opentakeoff` (`★ 1,036`) | `karanb192/reddit-mcp-buddy` (`★ 923`) | Cloud Managed PaaS (`Azure Bastion + Doc Intel`) | Commercial SSH/Takeoff Suites + Unchecked Agents (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Native Rust + GPUI multi-protocol remote server & AI/MCP workspace | Battle-tested hooks, skills & subagents for 5 coding CLIs/IDEs | Open-source construction blueprint takeoff, estimating & bidding MCP | LLM-optimized Reddit search & thread analysis MCP server | Cloud browser bastion & generic document OCR APIs | Paid Electron SSH clients + Bluebeam/PlanSwift + unguarded CLIs |
| **Key Quantified Metric** | **Rust + GPUI (zero GC/WebView/telemetry); 10+ protocols + IDE** | **5 harnesses + Kimi/MiniMax/GLM; anti-bloat & dead-code hooks** | **`219 forks`; real blueprint fixture/conduit takeoff + `opentakeoff-mcp`** | **`112 forks`; clean thread parsing + `2026–2027` API migration guide** | Managed cloud IAM & browser access | Multi-thousand-dollar takeoff seats & bloated AI code |
| **Best-Fit Scenario** | Low-latency multi-server ops across SSH, Mosh, Docker, BLE & RDP/SPICE | Enforcing senior engineering discipline across Claude/Codex/Cursor | AEC contractors automating electrical/mechanical plan takeoffs & bids | Product teams with approved Reddit API keys analyzing community threads | Cloud-only Azure VM administration | Manual click-by-click blueprint counting |
| **License** | `GPL-3.0` | `Apache-2.0` | `AGPL-3.0` | `MIT` | Commercial Cloud PaaS | Proprietary Commercial Software |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` storage/MCP host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/seats + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `AnalyseDeCircuit/oxideterm` (`★ 2,143`, `190 forks`, `GPL-3.0`), `fcakyon/claude-codex-settings` (`★ 1,225`, `116 forks`, `Apache-2.0`), `Kentucky-ai/opentakeoff` (`★ 1,036`, `219 forks`, `AGPL-3.0`), and `karanb192/reddit-mcp-buddy` (`★ 923`, `112 forks`, `MIT`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise infrastructure, software engineering, and AEC estimation team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Takeoff SaaS, Remote Client Suites & Social Monitoring Spend | Monthly Dead-Code Cleanup, Manual Blueprint Takeoff & Context-Switch Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Takeoff SaaS + Paid Remote Suites + Unguarded Agent Rework** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure Bastion + Doc Intelligence + Copilot`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`oxideterm` + `claude-codex-settings` + `opentakeoff` + `reddit-mcp`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Anti-Bloat & Dead-Code Hooks in `claude-codex-settings`]** Enable `fcakyon/claude-codex-settings` pre-action clarification and dead-code cleanup hooks across Claude Code, Codex CLI, Cursor, and Antigravity.
- [ ] **[Zero-Telemetry Native GPUI Rollout for `OxideTerm`]** Standardize remote SSH/Mosh/Docker/RDP/SPICE operations on `AnalyseDeCircuit/oxideterm` with hardware-backed SSH keys.
- [ ] **[Human Estimator Sign-Off on `OpenTakeoff` Drawings]** Require qualified estimator review on all AI-placed electrical/mechanical takeoffs in `Kentucky-ai/opentakeoff` before releasing bids.
- [ ] **[Reddit Developer Platform Registration Before `2027-01-12`]** Confirm that existing approved Reddit API credentials used by `karanb192/reddit-mcp-buddy` are registered at `developers.reddit.com/app-registration` before `2027-01-12` and keep opt-in posting disabled.
- [ ] **[License Separation (`GPL-3.0` / `AGPL-3.0` vs. `Apache-2.0` / `MIT`)]** Run `OxideTerm` (`GPL-3.0`) as a standalone client and `OpenTakeoff` (`AGPL-3.0`) via out-of-process MCP while embedding `Apache-2.0 / MIT` configs freely.
