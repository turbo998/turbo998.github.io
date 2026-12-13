# E2EE Cross-Machine Agent Command Center (`autonomous-ai/openharness`), Multiplayer Shared Agent Pod (`Team-Commonly/commonly`), Pure-Go Terminal Session Deck (`asheshgoplani/agent-deck`) & Single-Binary Review-First Kanban IDE (`kdlbs/kandev`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 8 / Cumulative Round `R1028`)
> **Covered Repositories**: [`autonomous-ai/openharness`](https://github.com/autonomous-ai/openharness) (**`★ 1,572`**, `157 forks`, `MIT`, TypeScript: cross-machine command center uniting 14+ coding and domain harnesses—Claude Code, Codex, Cursor, OpenCode, Devin, Amp, Copilot, plus CAD/circuits/robotics—across laptop, office desktop, and remote GPU servers with zero SSH key/port-forwarding setup, **end-to-end encrypted** code/keystroke relay, `⌘P` cross-machine search, and `⇧⌘I` instant jump to any agent waiting for human input) · [`Team-Commonly/commonly`](https://github.com/Team-Commonly/commonly) (**`★ 1,424`**, `202 forks`, `Apache-2.0`, JavaScript, `@commonlyai/cli`: **Multiplayer for coding agents**—self-hosted workspace `http://localhost:3000` where teammates connect their local Claude Code or Codex instances into one shared Pod so engineers can `@mention` each other's live agents in the same conversation and board) · [`asheshgoplani/agent-deck`](https://github.com/asheshgoplani/agent-deck) (**`★ 1,365`**, `247 forks`, `MIT`, Go `1.26.11`: lightweight Go TUI session manager running Claude Code, Codex, Gemini CLI, Antigravity CLI, and OpenCode in one terminal with live `working / waiting / done` status indicators across macOS, Linux, and Windows WSL) · [`kdlbs/kandev`](https://github.com/kdlbs/kandev) (**`★ 1,238`**, `209 forks`, `AGPL-3.0`, Go: single native Go binary with embedded web frontend, zero Node.js runtime requirement, zero telemetry, and `agentctl` helpers combining **Review-First Kanban/pipeline views** with an integrated file editor, terminal, browser preview, and Git diff review gates)
> **Core Enterprise Scenarios**: Distributed engineering teams operating coding agents across multiple machines and multiple teammates face four friction points: **(1) SSH/VPN configuration overhead when linking local laptops with remote GPU boxes and missed terminal prompts when an agent blocks waiting for confirmation; (2) single-player context silos where Developer A cannot query Developer B's active Claude Code session without manually copy-pasting logs; (3) terminal TUIs that excel at launching agents but struggle with multi-file diff reviews and live browser previews; and (4) heavyweight Node.js/Docker web dashboards that phone home with telemetry**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To link coding and hardware/CAD agents across laptops, office workstations, and GPU servers in one E2EE window with keyboard-first `⇧⌘I` instant jump to blocked agents** ➔ Select **[`autonomous-ai/openharness`](https://github.com/autonomous-ai/openharness) (`★ 1,572`, `157 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Connects any machine in four commands without SSH keys or port forwarding; code, API keys, and keystrokes are end-to-end encrypted on your machines, while `⌘P` locates any harness across machines and `⇧⌘I` jumps straight to the agent waiting on your input.
2. **To turn single-player coding agents into a multiplayer team workspace where engineers `@mention` each other's live Claude Code and Codex instances in one shared Pod** ➔ Select **[`Team-Commonly/commonly`](https://github.com/Team-Commonly/commonly) (`★ 1,424`, `202 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Self-hosted on `localhost:3000`, `Commonly` lets every engineer connect the Claude Code or Codex they already run locally into a shared team Pod—so Alex can `@mention` `maya-claude` directly in the conversation to ask about a bug Maya's agent just diagnosed.
3. **To manage all local AI coding CLIs (Claude Code, Codex, Gemini CLI, Antigravity CLI, OpenCode) inside a single pure-Go terminal TUI with live `working / waiting / done` status dots** ➔ Select **[`asheshgoplani/agent-deck`](https://github.com/asheshgoplani/agent-deck) (`★ 1,365`, `247 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Built in Go `1.26.11` for macOS, Linux, and Windows WSL (`brew install asheshgoplani/tap/agent-deck`), providing a zero-bloat terminal dashboard that shows at a glance which agents are actively working, waiting for input, or finished.
4. **To self-host a zero-telemetry, single-binary Go Kanban & review workspace (embedded web UI, file editor, browser preview, and Git diff gates with no Node.js runtime needed)** ➔ Select **[`kdlbs/kandev`](https://github.com/kdlbs/kandev) (`★ 1,238`, `209 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Compiles the entire web UI and API server into one native Go binary per platform (`kandev` + `agentctl`), giving humans review-first Kanban gates, an integrated editor, live browser preview, and mobile remote access over Tailscale/VPN.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component multiplayer & cross-machine stack (Path C), Cloud Managed Dev Environments (GitHub Codespaces + Microsoft DevBox, Path B), and commercial remote gateways + manual log sharing (Path A)?

- **Four-Layer Open-Source Cross-Machine, Multiplayer & Review-First Stack (Path C)**:
  1. **Local Terminal Status Deck Layer ➔ `asheshgoplani/agent-deck`**: Supervises local CLI sessions (`working / waiting / done`) in a pure-Go TUI.
  2. **Cross-Machine E2EE Command Center Layer ➔ `autonomous-ai/openharness`**: Links developer laptops, office workstations, and GPU boxes in a split-pane E2EE window with `⇧⌘I` attention routing.
  3. **Multiplayer Team Pod Layer ➔ `Team-Commonly/commonly`**: Connects each engineer's live Claude Code / Codex into a shared team Pod for cross-teammate `@mention` collaboration.
  4. **Single-Binary Review-First Kanban Layer ➔ `kdlbs/kandev`**: Enforces human review gates over multi-file Git diffs, editor views, and browser previews in a zero-telemetry Go binary.
- **When to choose Cloud Managed Dev Environments (Path B)?**
  - Choose **GitHub Codespaces + Microsoft DevBox** when corporate security policy prohibits storing source code on developer laptops or on-prem servers (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your team wants to **federate existing laptops and GPU servers with E2EE, collaborate across teammates' live agents in shared Pods (`@mention`), and enforce review-first Kanban gates with zero telemetry**—reducing monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four tools integrate into an enterprise engineering workflow?

1. **Stage 1 — Local & Cross-Machine Session Control (`agent-deck` + `openharness`)**:
   - Engineers run `agent-deck` inside macOS/Linux/WSL terminals for local status tracking and link remote GPU/build servers via `openharness`, using `⇧⌘I` to immediately answer any blocked agent prompt.
2. **Stage 2 — Multiplayer Cross-Agent Debugging (`Team-Commonly/commonly`)**:
   - During cross-service debugging or incident response, teammates connect their active Claude Code and Codex sessions to a shared `Commonly` Pod (`localhost:3000`) and `@mention` each other's agents to query root causes and API contracts directly.
3. **Stage 3 — Review-First Kanban Gate & Diff Sign-Off (`kdlbs/kandev`)**:
   - Parallel agent outputs flow into `Kandev`'s native Go server, where engineers inspect side-by-side Git diffs and browser previews at mandatory review gates before shipping.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Disable Cloud Voice & Untargeted Routing in `openharness` for Classified Repos**: As documented by `autonomous-ai/openharness`, while code, keys, and keystrokes are end-to-end encrypted, voice audio (sent to Deepgram) and prompts submitted without a named target agent (sent to a routing model with recent prompt context) are not E2EE. Always disable voice transcription and explicitly select the target harness (`⌘P`) on sensitive repositories.
  2. **Scope Cross-Teammate `@mention` Permissions in `Commonly`**: Configure shared `Commonly` Pods so teammate `@mentions` query context and propose diffs without executing destructive shell commands on a colleague's workstation without local confirmation.
  3. **Tunnel `Kandev` Remote Access Over Tailscale/WireGuard**: Always place `kdlbs/kandev`'s single-binary web server behind Tailscale, Cloudflare Tunnel, or corporate WireGuard VPN when accessing review boards from mobile or external networks.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 8 (R1028) OpenHarness + Commonly + Agent-Deck + Kandev Architecture](../../../assets/github-ai-radar-2026-12-06-r8-r1028-openharness-commonly-agentdeck-kandev.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Cross-Machine E2EE Command Center, Multiplayer Pod, Go TUI Deck & Review-First Kanban Selection"] --> B{"What is your primary distributed agent workflow bottleneck?"}
    B -- "Mandated cloud-only VMs with zero local source code storage" --> C["Select Cloud Managed VMs<br/>(GitHub Codespaces + Microsoft DevBox)"]
    B -- "Need E2EE split-pane control across laptop, desktop & GPU box with ⇧⌘I attention jump" --> D["Select autonomous-ai/openharness<br/>(MIT · ★1,572 · Cross-Machine E2EE Command Center + 14+ Harnesses)"]
    B -- "Teammates need to @mention each other's live Claude Code / Codex in one shared Pod" --> E["Select Team-Commonly/commonly<br/>(Apache-2.0 · ★1,424 · Multiplayer Shared Pod for Coding Agents)"]
    B -- "Need a pure-Go terminal TUI showing working/waiting/done across local CLIs" --> F["Select asheshgoplani/agent-deck<br/>(MIT · ★1,365 · Go 1.26 Terminal Session Manager)"]
    B -- "Need a zero-Node, zero-telemetry single Go binary with Kanban review gates & browser preview" --> G["Select kdlbs/kandev<br/>(AGPL-3.0 · ★1,238 · Native Go Single-Binary Kanban & Review IDE)"]
```

### 3.2 End-to-End Distributed & Multiplayer Agent Engineering Architecture

```mermaid
flowchart LR
    subgraph LocalTUI["1. Local TUI & Cross-Machine E2EE Layer"]
        AD["asheshgoplani/agent-deck (MIT · ★1.3k)<br/>Go 1.26 TUI · working / waiting / done Status"]
        OH["autonomous-ai/openharness (MIT · ★1.5k)<br/>Cross-Machine E2EE Panes · ⌘P Search & ⇧⌘I Jump"]
    end

    subgraph Pod["2. Multiplayer Team Pod Layer"]
        AD --> CM["Team-Commonly/commonly (Apache-2.0 · ★1.4k)<br/>Shared Team Pod · Cross-Teammate @mention of Live Agents"]
        OH --> CM
    end

    subgraph Review["3. Zero-Telemetry Review-First Kanban Layer"]
        CM --> KD["kdlbs/kandev (AGPL-3.0 · ★1.2k)<br/>Single Native Go Binary · Review Gates · Editor + Preview + Diff"]
    end
```

### 3.3 Cross-Machine `⇧⌘I` Attention Jump, Multiplayer `@mention` & Kandev Review Gate Sequence

```mermaid
sequenceDiagram
    participant Maya as Engineer Maya (Laptop + GPU Box)
    participant Alex as Engineer Alex (Teammate)
    participant Harness as autonomous-ai/openharness & agent-deck
    participant Pod as Team-Commonly/commonly (Shared Pod)
    participant Kandev as kdlbs/kandev (Review-First Kanban)

    Maya->>Harness: 1. Link laptop & GPU box via OpenHarness E2EE; Agent-Deck shows waiting dot
    Maya->>Harness: 2. Press ⇧⌘I to jump directly to blocked maya-claude pane & approve step
    Maya->>Pod: 3. Connect maya-claude into team Commonly Pod (localhost:3000)
    Alex->>Pod: 4. Alex @mentions maya-claude in shared Pod to query R17 failure root cause
    Pod-->>Alex: 5. maya-claude replies in Pod with live codebase findings & contract details
    Alex->>Kandev: 6. Push fix to Kandev Kanban; inspect Git diff & browser preview at Review Gate
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `autonomous-ai/openharness` (`★ 1,572`) | `Team-Commonly/commonly` (`★ 1,424`) | `asheshgoplani/agent-deck` (`★ 1,365`) | `kdlbs/kandev` (`★ 1,238`) | Cloud Managed Dev VMs (`Codespaces + DevBox`) | Commercial Remote Gateways + Silos (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Cross-machine E2EE command center for 14+ coding & domain harnesses | Multiplayer shared Pod where teammates `@mention` each other's agents | Pure-Go terminal session manager with live status indicators | Single-binary native Go Kanban, editor, preview & diff review server | Cloud-hosted container/VM dev environments | Proprietary remote desktop SaaS + manual chat copy-pasting |
| **Key Quantified Metric** | **14+ harnesses; E2EE code/keystrokes; `⇧⌘I` jump to waiting agent** | **`Apache-2.0`; live `@mention` across teammates' Claude Code/Codex** | **Go `1.26.11` TUI; real-time `working / waiting / done` status dots** | **1 native Go binary (zero Node.js runtime), zero telemetry, `agentctl`** | Centralized cloud billing & zero local code storage | Isolated single-player agents, missed prompts & high cloud VM bills |
| **Best-Fit Scenario** | Operating agents across laptop, desktop & remote GPU servers | Agile squads debugging cross-service issues with shared agent context | Terminal-first engineers managing multiple concurrent local CLIs | Teams requiring review-first Kanban gates & zero-telemetry self-hosting | Cloud-only enterprises prohibiting local repo checkouts | Ad-hoc individual developers |
| **License** | `MIT` | `Apache-2.0` | `MIT` | `AGPL-3.0` (Internal self-hosting free) | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` relay/host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,400.00/mo`** (`$5,200.00` SaaS/VMs + `42.0h` context handoff rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `autonomous-ai/openharness` (`★ 1,572`, `157 forks`, `MIT`), `Team-Commonly/commonly` (`★ 1,424`, `202 forks`, `Apache-2.0`), `asheshgoplani/agent-deck` (`★ 1,365`, `247 forks`, `MIT`), and `kdlbs/kandev` (`★ 1,238`, `209 forks`, `AGPL-3.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise distributed and multiplayer AI engineering team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Remote Dev Gateways & Cloud Workspaces | Monthly Manual Log Copy-Pasting, Missed Prompt Wait & SSH Setup Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Remote Gateways + Single-Player Silos + Manual Log Sharing** | `$5,200.00` | `42.0h` | `$4,200.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed Dev VMs (`GitHub Codespaces + DevBox`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/mo` (`-74.47%`) |
| **Path C: Open-Source Stack (`openharness` + `commonly` + `agent-deck` + `kandev`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Strict E2EE Mode in `openharness`]** Disable cloud voice transcription and explicitly target named agents (`⌘P`) in `autonomous-ai/openharness` so 100% of code, keys, and keystrokes remain end-to-end encrypted.
- [ ] **[Read-Only Default for Cross-Teammate `@mentions` in `Commonly`]** Configure `Team-Commonly/commonly` Pods so cross-teammate `@mentions` default to read-only codebase Q&A unless approved by the host workstation owner.
- [ ] **[WSL2 Standardization for Windows `agent-deck` Users]** Run `asheshgoplani/agent-deck` inside WSL2 on Windows endpoints per upstream guidance.
- [ ] **[Private VPN Tunneling for `Kandev`]** Expose `kdlbs/kandev`'s single-binary web server exclusively over Tailscale, Cloudflare Tunnel, or corporate WireGuard VPN.
- [ ] **[Mandatory Review Gates in `Kandev`]** Configure `Kandev` workflows to require human sign-off on Git diffs and browser previews before merging agent-authored branches.
