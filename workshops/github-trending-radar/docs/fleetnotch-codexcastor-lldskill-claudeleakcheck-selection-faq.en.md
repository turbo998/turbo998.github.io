# macOS Notch Fleet HUD, Zero-Polling Gemini+Codex Async MCP Bridge, InterviewReady Low-Level Design Skill & Read-Only Split-Tunnel Leak Auditor Selection Guide: `fleetnotch` vs `codex-castor` vs `lld-skill` vs `claude-leak-check` vs Azure Monitor & Firewall (2026-12-01 Night Round 22 · R966)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`bisnishub/fleetnotch` (Native macOS Notch HUD for Macs, Servers, AI Agents & Subscriptions), `JAY201368/codex-castor` (Zero-Dependency Async MCP Bridge Pairing Gemini as Architect with Local Codex CLI as Worker at Zero Polling Cost), `aryabharat/lld-skill` (InterviewReady Low-Level Design Plugin for Coding Agents), and `Ajax-1/claude-leak-check` (Local Read-Only Network Split-Tunnel, Telemetry Domain & Firewall Leak Auditor)** alongside Azure Monitor and Azure Firewall.

![2026-12-01 R22 R966 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r22-r966-fleetnotch-codexcastor-lldskill-claudeleakcheck.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When you want to monitor every Mac, Linux server, active AI agent, and AI subscription quota from the top notch of your macOS screen (`macOS 14+`)—100% read-only, native SwiftUI + AppKit, with zero central server and nothing installed on monitored machines**: Choose **`bisnishub/fleetnotch` (FleetNotch)** (`52★` in 8 days, `7★/d`, `13 forks`, `MIT`, Swift + Python 3.9+ stdlib). For enterprise thousand-node cluster alerting and log retention SLAs, choose **Azure Monitor + Azure Managed Grafana**.
2. **When you want to pair Gemini (in Google Antigravity) as the Lead Architect (clarifying requirements, authoring briefs, and running independent code review) with local Codex CLI as the Implementation Worker—using `background: "always"` so Gemini spends zero tokens polling while Codex works, plus zero-token local observability (`scripts/statusline.py`, `scripts/watch.py`)**: Choose **`JAY201368/codex-castor`** (`51★` in 7 days, `7★/d`, `MIT`, Python, zero external dependencies, 7 MCP tools).
3. **When coding agents either pile a seventh `if (...) return` onto a bloated method or over-engineer simple requirements with unnecessary GoF pattern wrappers—and you want them to apply Gaurav Sen's InterviewReady Low-Level Design (LLD) discipline (identify the concrete smell first, state which option was rejected and why, and guarantee correctness and thread safety before extensibility)**: Choose **`aryabharat/lld-skill`** (`50★` in 7 days, `7★/d`, `8 forks`, `MIT`, Python, blind-benchmarked across Claude Code, Codex, Copilot, Gemini, and Cursor).
4. **When remote or enterprise developers using corporate proxies/VPNs with Claude Desktop or Claude Code need a local, read-only, no-`sudo`, zero-dependency diagnostic tool to verify why browser IP checks pass while CLI helper processes, OAuth browser-to-app handoffs, or 20+ secondary telemetry/anti-fraud domains (such as hyphenated `browser-intake-us5-datadoghq.com`, `statsig.anthropic.com`, `featuregates.org`, and `siftscience.com`) leak over mismatched egress routes**: Choose **`Ajax-1/claude-leak-check`** (`48★` in 11 days, `4★/d`, `MIT`, TypeScript, generating an IP-masked offline HTML report).
5. **Closed-Form FinOps Verdict (10,000 monthly fleet checks, dual-model Architect/Worker runs, LLD design reviews, and network egress audits = 100 batches)**:
   - **Path A (Commercial APM Seats + Synchronous Dual-Agent Polling Token Burn + Over-Engineered LLD Refactoring Rework + Split-Tunnel Egress Downtime)**: `$5,020.00/mo` fixed base + `$4,080.00/mo` usage = **`$9,100.00/mo`**;
   - **Path B (Azure Monitor + Microsoft Foundry Dual-Agent + GitHub Copilot Code Review + Azure Firewall Forced Tunneling)**: `$2,230.00/mo` base + `$1,160.00/mo` usage = **`$3,390.00/mo`** (**62.75% savings** vs Path A with enterprise VNet forced tunneling and SLA);
   - **Path C (Self-Hosted Open-Source Stack: `fleetnotch` + `codex-castor` + `lld-skill` + `claude-leak-check`)**: `$60.00/mo` local workstation & read-only probe base + `$230.00/mo` zero-polling token usage = **`$290.00/mo`** (saving **`$8,810.00/mo`** or **96.81%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: What subtle, high-cost failure modes do these four tools prevent?
- **Plain-Spoken Breakdown**:
  - **Failure Mode 1: Burning Hundreds of Thousands of Tokens Polling a Subagent (`codex-castor` fixes this)**: When an orchestrator agent delegates a 10-minute coding task to a local CLI worker and polls `"Are you done yet?"` every 15 seconds, the accumulated context history gets re-billed on every poll. `codex-castor` uses Antigravity's `background: "always"` async dispatch: Gemini writes the architectural brief, hands it to local Codex CLI, **ends its turn immediately (spending 0 tokens while waiting)**, and wakes automatically when Codex finishes—while humans watch live progress at zero LLM cost via `scripts/statusline.py` and `scripts/watch.py`.
  - **Failure Mode 2: Coding Agents Either Write Spaghetti `if/else` Chains or Over-Abstract Everything (`lld-skill` fixes this)**: Generic "use clean architecture" prompts cause LLMs to wrap every function in three redundant interfaces. Built from per-lesson analysis of the InterviewReady LLD course and blind-benchmarked against competing skills, `lld-skill` forces the agent to name the exact code smell (e.g., an Open/Closed Principle smell in `GameEngine.getState()`), pick the minimal pattern that removes it, **explicitly document which pattern was rejected and why**, and verify thread safety and ordering invariants first.
  - **Failure Mode 3: Browser IP Checkers Say "All Green" While Terminal Binaries & Hyphenated Telemetry Domains Bypass the Proxy (`claude-leak-check` fixes this)**: A browser tab is sandboxed—it cannot see that your terminal's `claude` binary is ignoring HTTP proxy env vars without a TUN interface, that your OAuth login jumped between a browser extension proxy IP and a direct desktop IP within 1 second, or that your `*.datadoghq.com` wildcard missed `browser-intake-us5-datadoghq.com` (which uses a hyphen, not a dot subdomain!). `claude-leak-check` runs locally in read-only mode without `sudo` and renders a redacted HTML scorecard of all 20+ domains and local processes.
  - **Failure Mode 4: Deploying Heavy Monitoring Agents Just to Watch a Handful of Macs, Servers & AI Subscriptions (`fleetnotch` fixes this)**: `fleetnotch` lives quietly inside the macOS screen notch, using native SwiftUI + AppKit and a Python 3.9+ stdlib collector to give you a read-only glance at every Mac, server, active agent, and subscription without installing daemons on target hosts.

### Q2: How do these four tools fit together in a daily engineering workflow?
- **Four-Step Engineering Workflow**:
  1. **Pre-Flight Egress Hygiene (`claude-leak-check`)**: Engineers validate their workstation TUN and split-tunnel routing rules in read-only mode so CLI processes, OAuth flows, and all 20+ telemetry domains share a consistent corporate egress route.
  2. **Problem-First Low-Level Design (`lld-skill`)**: Before implementing complex domain logic or concurrent state machines, the agent applies `lld-skill` to document the concrete smell, the chosen design, the rejected alternatives, and thread-safety invariants.
  3. **Zero-Polling Architect/Worker Execution (`codex-castor`)**: Gemini (in Antigravity) locks the LLD brief and dispatches it via `codex-castor` (`background: "always"`) to local Codex CLI, waking only when implementation and unit tests complete for independent review.
  4. **Notch-Level Fleet & Quota Visibility (`fleetnotch`)**: Throughout the workday, `fleetnotch` displays live Mac/server load, running agent status, and subscription quotas right in the macOS notch.

### Q3: What operational boundaries must architects keep in mind?
1. **Defensive & Compliance Scope of `claude-leak-check`**: Use `claude-leak-check` strictly for defensive corporate proxy/VPN diagnostics and split-tunnel rule verification; always comply with organizational network policies and upstream service terms.
2. **macOS 14+ UI Requirement for `fleetnotch`**: The native notch UI is built with SwiftUI + AppKit for `macOS 14+` workstations, while monitored remote Linux/macOS machines require zero installed software.
3. **Strict Architect vs Worker Separation in `codex-castor`**: Keep Gemini focused on specification authoring and post-execution verification while letting Codex CLI own file edits and local test execution inside its git worktree.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Notch Fleet HUD, Async Gemini+Codex Bridge, LLD Skill & Split-Tunnel Auditor Selection"] --> B{"Primary Engineering Bottleneck?"}
    B -->|"1. Monitoring Macs, Servers, Active Agents & AI Quotas"| C{"Fleet Scale & Agent Footprint?"}
    C -->|"macOS 14+ Notch HUD + 100% Read-Only + Zero Target Install"| C1["bisnishub/fleetnotch (SwiftUI + Python stdlib)"]
    C -->|"1,000-Node Cloud Cluster Alerting & Log Retention"| C2["Azure Monitor + Azure Managed Grafana"]

    B -->|"2. Pairing Gemini as Architect with Local Codex CLI as Worker"| D{"How to Eliminate Waiting/Polling Token Waste?"}
    D -->|"Async background:always Wake + 0-Token statusline.py/watch.py"| D1["JAY201368/codex-castor (7 MCP Tools · Zero Deps)"]
    D -->|"Cloud-Managed Multi-Agent Workflows"| D2["Microsoft Foundry Agent Service"]

    B -->|"3. Enforcing Sound Class, API & Concurrency Design"| E{"Design Discipline Needed?"}
    E -->|"InterviewReady LLD: Smell First + Rejected Options + Thread Safety"| E1["aryabharat/lld-skill (Blind-Benchmarked · MIT)"]
    E -->|"Automated Post-PR Diff Review"| E2["GitHub Copilot Code Review"]

    B -->|"4. Auditing CLI, OAuth & 20+ Telemetry Domain Egress Consistency"| F{"Diagnostic Scope?"}
    F -->|"Local Read-Only No-Sudo Check + IP-Masked HTML Report"| F1["Ajax-1/claude-leak-check (MIT)"]
    F -->|"Cloud VNet Gateway Forced Tunneling"| F2["Azure Firewall + ExpressRoute Forced Tunneling"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph NetHygiene["1. Workstation Egress Verification"]
        CLC["Ajax-1/claude-leak-check<br/>(Read-Only · No Sudo · Audits TUN, OAuth & 20+ Telemetry Domains)"]
    end

    subgraph DesignAndBuild["2. Problem-First LLD & Zero-Polling Dual-Agent Build"]
        LLD["aryabharat/lld-skill<br/>(OCP Smell Check · Rejected Pattern Rationale · Concurrency First)"]
        CC["JAY201368/codex-castor<br/>(Gemini Architect ➔ background:always 0-Poll ➔ Local Codex Worker)"]
    end

    subgraph FleetHUD["3. Native macOS Notch Observability"]
        FN["bisnishub/fleetnotch<br/>(SwiftUI Notch HUD · Read-Only Mac/Server/Agent/Quota View)"]
    end

    CLC -->|"Verifies Consistent Egress"| LLD
    LLD -->|"Produces LLD Brief"| CC
    CC -->|"0-Token statusline & watch"| FN
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Arch as Staff Engineer / Architect (macOS)
    participant CLC as claude-leak-check (Read-Only Audit)
    participant LLD as lld-skill (LLD Plugin)
    participant Gem as Gemini (Antigravity Architect)
    participant Cas as codex-castor (Async MCP Bridge)
    participant Cdx as Local Codex CLI (Worker)
    participant FN as fleetnotch (macOS Notch HUD)

    Arch->>CLC: Runs local read-only network split-tunnel audit
    CLC-->>Arch: Renders IP-masked HTML report confirming TUN & browser-intake-us5-datadoghq.com alignment
    Arch->>Gem: Requests concurrent rule-engine refactor using lld-skill
    Gem->>LLD: Identifies OCP smell, documents rejected wrapper pattern & specifies thread-safe Rule list
    Gem->>Cas: Dispatches brief with background: "always" & ends turn immediately (0 waiting tokens)
    Cas->>Cdx: Executes local implementation & unit tests while updating 0-token watch.py & FN
    Cdx-->>Cas: Returns completed diff & test output
    Cas-->>Gem: Wakes Gemini to perform independent code review & acceptance check
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `bisnishub/fleetnotch` | `JAY201368/codex-castor` | `aryabharat/lld-skill` | `Ajax-1/claude-leak-check` | Open-Source Peers (Prometheus+Exporters / Sync Polling Bridges / Generic Prompts / Browser IP Sites) | Managed Cloud / Commercial PaaS (Datadog/Azure Monitor + Foundry + Consulting + Cloud SASE) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Native macOS notch HUD for Macs, servers, AI agents & subscriptions | Zero-dependency async MCP bridge pairing Gemini Architect with Codex Worker | InterviewReady Low-Level Design (LLD) plugin for coding agents | Local read-only split-tunnel, OAuth & 20+ telemetry domain leak auditor | Heavy daemon-based monitoring, token-burning sync loops, or browser-only IP pages | Enterprise cloud observability, managed agent orchestration & corporate SASE gateways |
| **Best-Fit Scenario** | Watching a fleet of Macs, Linux boxes & agent quotas from the macOS notch | Delegating specs from Antigravity (Gemini) to local Codex CLI at zero polling cost | Designing classes, APIs, and concurrent modules without pattern bloat or `if/else` soup | Auditing why CLI processes or hyphenated telemetry domains bypass split-tunnel rules | Casual single-machine use or browser-only web apps | Large-scale cloud clusters and centrally managed corporate VNet environments |
| **Key Differentiator** | 100% read-only, zero daemons installed on targets, native SwiftUI + Python stdlib | `background: "always"` async wake (0 waiting tokens) + 0-token `statusline.py`/`watch.py` | Forces explicit rejected-option rationale & thread safety before extensibility; blind-tested | No `sudo`, 0 deps, catches `browser-intake-us5-datadoghq.com` wildcard misses & masks IPs | High setup friction, wasted polling context tokens, or inability to inspect non-browser processes | 99.99% SLA and centralized policy enforcement at enterprise subscription rates |
| **Integration Effort** | Very Low (Native `macOS 14+` app + stdlib Python) | Very Low (Zero-dep Python MCP server + orchestrator skill) | Very Low (Drop-in plugin for Claude Code, Codex, Copilot, Gemini & Cursor) | Very Low (Run locally and view auto-opened offline HTML dashboard) | Medium–High | Low–Medium |
| **Ops Complexity** | Very Low (Stateless read-only polling) | Very Low (Local async subprocess management) | Very Low (Static skill rules) | Very Low (On-demand diagnostic CLI) | Medium–High | Very Low (Fully managed cloud services) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial subscription / consumption billing |
| **Monthly TCO (10k workflows)** | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | `~$540.00–$1,120.00/mo` (including wasted polling tokens & over-engineered LLD rework) | **Path A: `$9,100.00/mo`** / **Path B (Azure): `$3,390.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 40-person full-stack and platform engineering organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning multi-machine/quota health checks, dual-model Gemini Architect + Codex Worker implementations, low-level design reviews, and workstation network-egress compliance audits.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Commercial APM + Sync Polling Token Burn + LLD Rework + Egress-Mismatch Downtime | Path B: Azure Governed Stack (Azure Monitor + Foundry Dual-Agent + Copilot Review + Azure Firewall Forced Tunnel) | Path C: Self-Hosted Open-Source Stack (`fleetnotch` + `codex-castor` + `lld-skill` + `claude-leak-check`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,020.00 / mo`** (`$1,420` APM/quota SaaS + `$2,200` LLD rework & session-drop overhead + `$1,400` network suite) | **`$2,230.00 / mo`** (Azure Monitor + Azure Firewall base + Copilot/Foundry seat mix) | **`$60.00 / mo`** (Local workstation environment & read-only SSH probe amortization) |
| **Marginal Cost per 100 Workflows** | **`$40.80 / 100 runs`** (Synchronous waiting/polling token burn + multi-round refactoring of over-abstracted code) | **`$11.60 / 100 runs`** (Foundry async batch tokens + Azure Firewall data processing) | **`$2.30 / 100 runs`** (`codex-castor` zero-polling dispatch + first-pass clean LLD via `lld-skill`) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,080.00 / mo`** (`100 × $40.80`) | **`$1,160.00 / mo`** (`100 × $11.60`) | **`$230.00 / mo`** (`100 × $2.30`) |
| **Total Monthly TCO** | **`$9,100.00 / mo`** (Baseline) | **`$3,390.00 / mo`** (Saves `$5,710.00/mo`, **-62.75%** vs Path A) | **`$290.00 / mo`** (Saves **`$8,810.00/mo`**, **-96.81%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Read-Only Credentials] Provision Strictly Read-Only SSH Keys & Billing-View Tokens for `fleetnotch`**: Ensure `fleetnotch` cannot execute mutating commands on monitored servers or alter cloud subscription settings.
- [ ] **[Zero-Polling Async Discipline] Enforce `background: "always"` & Local `watch.py` in `codex-castor`**: Never allow the architect model (Gemini) to loop in synchronous sleep/poll turns while waiting for local Codex CLI builds.
- [ ] **[Mandatory Rejected-Option Rationale] Require `lld-skill` Design Notes in Core PR Descriptions**: Standardize PR templates so agent-authored domain models state the concrete smell removed, the rejected over-engineered alternative, and thread-safety guarantees.
- [ ] **[Wildcard & TUN Egress Audit] Run `claude-leak-check` After Corporate Proxy/VPN Updates**: Verify that TUN mode captures non-browser CLI binaries and that explicit routing rules cover hyphenated telemetry domains like `browser-intake-us5-datadoghq.com`.
