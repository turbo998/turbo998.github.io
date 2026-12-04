# Cross-Host & Mobile Agent Workspace (`aha-duoduoduo/OrZen`), Shared Background macOS Computer Use MCP (`aha-duoduoduo/UCU`), 5-CLI Session Checklist & Ping Notifier (`Froredion/agent-checklist`) & 1-Click Skill Loadout Dock (`Aspect-621/Loadout`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 25 / Cumulative **R1013**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r25-r1013-orzen-ucu-agentchecklist-loadout.svg`](../../../assets/github-ai-radar-2026-12-04-r25-r1013-orzen-ucu-agentchecklist-loadout.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`aha-duoduoduo/OrZen`**: `★ 20` (Created 3 days ago, `~7 ★/d`) | Language: `TypeScript` | License: `MIT` | Role: Native coding agent workspace across hosts and agents, consistent on Mac and mobile—unifying Claude Code, Codex, Pi, Antigravity, and ACP agents in one place  
> - **`aha-duoduoduo/UCU`**: `★ 18` (Created 5 days ago, `~4 ★/d`) | Language: `Go` | License: `MIT` | Role: Background computer use for macOS 14+ (Apple Silicon), shared simultaneously by Claude Code, Codex, Cursor, Pi, Antigravity, and any MCP client via a dedicated background agent cursor  
> - **`Froredion/agent-checklist`**: `★ 23` (Created 3 days ago, `~8 ★/d`) | Language: `Go` | License: `Apache-2.0` | Role: Open-source, self-hostable checklist (Linux, Windows, macOS) of what your Claude Code, Codex, Gemini CLI, opencode, and Cursor sessions are working on—naming sessions after what they do and pinging you when one finishes, fails, or needs input  
> - **`Aspect-621/Loadout`**: `★ 17` (Created 5 days ago, `~3 ★/d`) | Language: `TypeScript` | License: `MIT` | Role: Claude Code side panel combining a live top session dashboard (`MCP status`, `Model`, `Context %`, `Cache %`, `Timer`, `Usage %`, `Git branch`) with a searchable, star-able, 1-click skill switcher

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-engineer enterprise R&D and GUI QA team running 5–10 concurrent coding agent sessions per developer wants to **run macOS GUI automation in the background without hijacking the engineer's foreground mouse or keyboard, get an instant ping the moment any Claude Code, Codex, Gemini CLI, OpenCode, or Cursor session finishes or blocks on input, toggle installed skills on and off with one click instead of bloating context windows with 40+ always-on skills, and steer multi-host agent sessions seamlessly from Mac or mobile**, renting dedicated cloud Mac VMs for GUI runs and losing hours to foreground focus theft and idle blocked terminals costs **`$9,300.00/mo` in cloud VM bills and lost engineering productivity**.

- **When to choose Cloud Managed PaaS (GitHub Codespaces + GitHub Mobile + Cloud Browser Testing Grids)**: When the organization builds web-only applications (requiring zero native macOS desktop GUI automation) and standardizes exclusively on single-session cloud containers.
- **When to build the self-hosted `OrZen` + `UCU` + `agent-checklist` + `Loadout` 4-in-1 multi-agent developer experience & background GUI stack**:
  1. **Zero-Focus-Theft Shared Background Computer Use on macOS**: Deploy **`aha-duoduoduo/UCU`** (`Go`, `MIT`) on Apple Silicon Macs (macOS 14+) to provide a dedicated background agent cursor shared over MCP across **Claude Code, Codex, Cursor, Pi, and Antigravity**—allowing agents to click and test GUI apps in the background while the engineer keeps working undisturbed in the foreground;
  2. **Auto-Named Multi-CLI Session Checklist & Instant Completion/Blocker Ping**: Deploy **`Froredion/agent-checklist`** (`Go`, `Apache-2.0`, Linux/Windows/macOS) to track all active **Claude Code, Codex, Gemini CLI, opencode, and Cursor** sessions, name them automatically after their real task, and ping you the second a session finishes, fails, or waits for your answer;
  3. **Just-in-Time 1-Click Skill Switcher & Context/Cache HUD**: Dock **`Aspect-621/Loadout`** (`TypeScript`, `MIT`) beside Claude Code to monitor live MCP health, context usage (`14%`), cache efficiency (`97%`), and session/weekly quota at the top while searching, starring, and toggling individual skills on/off with one click below;
  4. **Consistent Cross-Host Desktop & Mobile Agent Cockpit**: Deploy **`aha-duoduoduo/OrZen`** (`TypeScript`, `MIT`) to manage Claude Code, Codex, Pi, Antigravity, and ACP agents across multiple hosts with a unified native UX on Mac and mobile.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: How do `OrZen`, `UCU`, `agent-checklist`, and `Loadout` eliminate the four biggest daily productivity drains in multi-agent engineering?

| Developer Experience Drain | Conventional Workflow Failure Mode | Tonight's 4-in-1 Open-Source Solution | Quantified Architectural Benefit |
| :--- | :--- | :--- | :--- |
| **1. Foreground Computer Use Hijacking the Engineer's Mouse** | Standard desktop Computer Use moves the system cursor and steals window focus—forcing the human to stop working while the agent clicks through GUI tests, or rent a separate cloud Mac | **`aha-duoduoduo/UCU`**: Creates a **dedicated background agent cursor on macOS 14+** shared via MCP across Claude Code, Codex, Cursor, Pi, and Antigravity | Enables simultaneous human foreground coding and multi-agent background GUI execution on a single Mac |
| **2. "Terminal Tab Roulette" Across 10+ Running Agent Sessions** | Engineers open 10 terminal tabs across Claude, Codex, and Gemini CLI; a long task blocks on a permission prompt and sits idle for 45 minutes unnoticed | **`Froredion/agent-checklist`**: Self-hostable Go tracker across **Claude Code, Codex, Gemini CLI, opencode & Cursor** that names sessions after their actual task and **pings you on finish, failure, or input block** | Replaces manual tab polling with event-driven notifications so engineers can walk away confidently |
| **3. Skill Overload & Context-Window Bloat** | Installing 40+ community skills forces developers to memorize obscure skill names while keeping all skills enabled bloats the system prompt on every turn | **`Aspect-621/Loadout`**: Docks beside Claude Code with a **live telemetry HUD (`Context %`, `Cache 97%`, `Usage %`)** and a **1-click skill toggle list** sorted by favorites and usage frequency | Keeps context lean (`~14%`) and prompt cache hit rates high (`~97%`) by equipping only the exact skill needed right now |
| **4. Fragmented Multi-Host & Mobile Agent Control** | Managing agents across a workstation, a home Mac, and remote boxes requires clunky mobile SSH clients and incompatible per-agent UIs | **`aha-duoduoduo/OrZen`**: Native cross-host workspace unifying **Claude Code, Codex, Pi, Antigravity & ACP agents** with a consistent interface on Mac and mobile | Lets engineers review diffs and unblock remote sessions from their phone the moment `agent-checklist` pings them |

---

### Q2: How do we integrate these four tools into a cohesive enterprise developer workstation architecture?

1. **Unified Multi-Host & Mobile Cockpit Layer (`aha-duoduoduo/OrZen`)**:
   - Engineers connect local and remote development hosts into `OrZen`, bringing Claude Code, Codex, Pi, Antigravity, and ACP agents into one consistent Mac and mobile workspace.
2. **Just-in-Time Skill & Telemetry Dock Layer (`Aspect-621/Loadout`)**:
   - Inside Claude Code sessions, `Loadout` docks on the side. Engineers check MCP server status (`✓`/`✗`), context window consumption, and cache efficiency at the top, and toggle specific skills (e.g., `mattpocock-skills:grilling`) on for planning and off during implementation with a single click.
3. **Shared Background GUI Execution Layer (`aha-duoduoduo/UCU`)**:
   - `UCU` runs as a shared local MCP server on Apple Silicon workstations. Whenever Claude Code, Codex, Cursor, or Antigravity needs to interact with a macOS app, simulator, or preview window, it drives `UCU`'s background cursor without disturbing the engineer's foreground cursor.
4. **Cross-CLI Session Checklist & Alert Bus (`Froredion/agent-checklist`)**:
   - The `agent-checklist` CLI hooks into Claude Code, Codex, Gemini CLI, OpenCode, and Cursor across Linux, Windows, and macOS hosts. It auto-labels each session by its active objective and sends an immediate ping when any session finishes, errors out, or pauses for user input.

---

### Q3: What are the platform requirements and security boundaries?

- **OS & Silicon Scope (`OrZen` / `UCU` vs. `agent-checklist` / `Loadout`)**: `UCU` (macOS 14+) and `OrZen` target Apple Silicon Macs, whereas `Froredion/agent-checklist` (with native Linux, Windows, and macOS CI builds) and `Aspect-621/Loadout` work across cross-platform engineering environments.
- **Scoping Background GUI Access (`UCU`)**: Because `UCU` operates silently in the background without moving the visible foreground cursor, restrict `UCU` MCP access to trusted development sessions and never leave password vaults unlocked in background windows accessible to untrusted prompts.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Multi-Host Agent Workspace, Background CUA, Session Checklist & Skill Loadout Selection"] --> B{"Do engineers run only a single cloud-hosted terminal session with zero local skills or macOS GUI tests?"}
    B -- "Yes (Single Cloud Terminal)" --> C["Choose GitHub Codespaces + GitHub Mobile"]
    B -- "No (Run 5-10 concurrent CLI sessions, background macOS GUI tests, 30+ skills, or multi-host mobile control)" --> D{"Which daily developer workflow bottleneck are you eliminating?"}
    D -- "Computer Use hijacking the foreground mouse & keyboard during macOS GUI testing" --> E["Deploy aha-duoduoduo/UCU: Shared background macOS agent cursor MCP server"]
    D -- "Losing track of which Claude, Codex, Gemini, opencode, or Cursor session finished or needs input" --> F["Deploy Froredion/agent-checklist: Auto-named session checklist + Instant finish/fail/blocker ping"]
    D -- "Memorizing 50+ skill names or bloating context by keeping all skills enabled" --> G["Deploy Aspect-621/Loadout: Live Context/Cache HUD + 1-click searchable skill switcher"]
    D -- "Operating Claude Code, Codex, Pi, Antigravity & ACP across multiple hosts from Mac & mobile" --> H["Deploy aha-duoduoduo/OrZen: Native cross-host desktop & mobile agent workspace"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph Cockpit["1. Cross-Host Mac & Mobile Cockpit (aha-duoduoduo/OrZen)"]
        ORZ["OrZen (Consistent Mac + Mobile UX)<br/>Unifies Claude Code / Codex / Pi / AGY / ACP"]
    end

    subgraph SideDock["2. 1-Click Skill Loadout & HUD (Aspect-621/Loadout)"]
        LOAD["Loadout Side Panel<br/>MCP Status · Context 14% · Cache 97% · Quota<br/>Search / Star / 1-Click Skill Toggle"]
    end

    subgraph BgCUA["3. Shared Background macOS CUA (aha-duoduoduo/UCU)"]
        UCU["UCU MCP Server (Go · macOS 14+)<br/>Dedicated Background Cursor · Zero Focus Theft"]
    end

    subgraph AlertBus["4. 5-CLI Session Checklist & Ping (Froredion/agent-checklist)"]
        CHK["agent-checklist (Go · Linux/Win/macOS)<br/>Auto-Named Sessions · Finish/Fail/Input Ping"]
    end

    ORZ <--> LOAD
    ORZ -->|"Background GUI Tasks"| UCU
    ORZ -.->|"Session Status & Ping"| CHK
```

### 3.3 End-to-End Sequence Flow: 1-Click Skill Loadout, Background macOS GUI Run, Instant Blocker Ping & Mobile Approval

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Engineer
    participant Load as Aspect-621/Loadout
    participant Orz as aha-duoduoduo/OrZen (Mac + Mobile)
    participant UCU as aha-duoduoduo/UCU (Background MCP)
    participant Chk as Froredion/agent-checklist

    Dev->>Load: Checks 1 skill on for current task (keeps Context at 14% & Cache hit rate at 97%)
    Dev->>Orz: Starts long-running feature & GUI test across Claude Code and Codex, then continues foreground coding
    Orz->>UCU: Agents drive target macOS app in background via UCU cursor without stealing foreground mouse focus
    Chk->>Chk: Automatically names session after its task & tracks live progress across all 5 CLIs
    Note over Dev,Chk: Engineer steps away; agent pauses on a confirmation prompt
    Chk-->>Dev: Sends instant ping notification: "Session needs your input"
    Dev->>Orz: Opens OrZen on mobile, reviews the prompt in the unified UI & unblocks the agent
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`aha-duoduoduo/OrZen`** | **`aha-duoduoduo/UCU`** | **`Froredion/agent-checklist`** | **`Aspect-621/Loadout`** | **Cloud Mac GUI Rentals + Manual Tab Polling** | **Cloud Managed PaaS (GitHub Codespaces + Mobile)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Cross-host Mac & mobile native agent workspace | Shared background macOS Computer Use MCP | 5-CLI auto-named session checklist & ping notifier | 1-click skill switcher & live Claude Code HUD | Dedicated cloud Mac VMs + manual `tmux` checks | Cloud dev containers & mobile PR review |
| **Best-Fit Scenario** | Unifying Claude, Codex, Pi, AGY & ACP across hosts/mobile | Running macOS GUI automation without stealing focus | Tracking 5–20 concurrent coding sessions across OSes | Toggling installed skills on demand while watching cache % | Teams renting extra Macs just to avoid cursor hijacking | Web-only teams standardized on cloud containers |
| **Key Differentiator** | **Consistent native UX across Mac & mobile for 5+ agent types** | **Dedicated background cursor shared by all MCP clients** | **Auto-semantic session naming + instant blocker pings** | **Live `Context %` / `Cache %` HUD + usage-ranked 1-click skills** | Foreground CUA blocks human work; always-on skills bloat prompts | No native macOS desktop GUI inside Linux cloud containers |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | Commercial Cloud VM / Proprietary | Commercial Cloud SLA |
| **40-Person Monthly TCO** | **`$290.00/mo` combined** (`$55.00` self-hosted notify/relay + `$235.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,300.00/mo`** (`$5,150.00` cloud Mac VMs/SaaS + `$4,150.00` focus/idle loss) | `$4,200.00–$8,400.00/mo` (compute hours + seats) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-person multi-agent DevEx and GUI QA team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating cloud/SaaS spend from engineering labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Person Multi-Agent DevEx & GUI QA Team)

- **Path A (Dedicated Cloud Mac GUI Runners + Always-On Skill Token Bloat + Foreground Focus-Theft & Idle Blocked-Session Wait)**:
  - Dedicated cloud Mac VM rentals for GUI testing, commercial fleet dashboards, and excess token spend from 40+ permanently enabled skills: **`$5,150.00 / mo`**
  - Engineering time lost to foreground Computer Use hijacking the mouse/keyboard, unnoticed blocked terminal sessions, and manual skill management (`41.5 h/mo × $100.00/h`): **`$4,150.00 / mo`**
  - **Path A Total**: `$5,150.00 + $4,150.00` = **`$9,300.00 / mo`**
- **Path C (`OrZen` + `UCU` + `agent-checklist` + `Loadout` Self-Hosted / Local Stack)**:
  - Self-hosted `agent-checklist` notification server and encrypted cross-host relay compute: **`$55.00 / mo`**
  - Curating team skill loadouts and maintaining background `UCU` permissions (`2.35 h/mo × $100.00/h`): **`$235.00 / mo`**
  - **Path C Total**: `$55.00 + $235.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,300.00 - $290.00 = $9,010.00 / mo`**, reducing total monthly cost by **`96.88%`** (**`$108,120.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Cloud Mac GUI VMs + Focus-Theft/Idle Wait", "category": "Cloud Mac VMs & Always-On Skill Token Spend", "cost_usd": 5150.00 },
      { "path": "Path A: Cloud Mac GUI VMs + Focus-Theft/Idle Wait", "category": "Foreground Focus Loss & Blocked-Session Wait Labor", "cost_usd": 4150.00 },
      { "path": "Path C: OrZen + UCU + agent-checklist + Loadout", "category": "Self-Hosted Notification & Relay Compute", "cost_usd": 55.00 },
      { "path": "Path C: OrZen + UCU + agent-checklist + Loadout", "category": "Skill Loadout & UCU Policy Ops Labor", "cost_usd": 235.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "OrZen + UCU Background CUA + agent-checklist + Loadout Cuts TCO by 96.88%",
    "subtitle": "Monthly cost in USD (Synthetic Closed-Form FinOps Model: Path A $9,300.00 vs Path C $290.00)",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "category"
    }
  }
}
```

### 5.2 7-Card 4:5 Visual Report Mapping (Aligned with `workshops/github-trending-radar/cards.en.html`)

| Card | Headline-as-Finding & Core Evidence | Guardrails & Provenance |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7` · `HANDS-ON · DEVEX, BACKGROUND CUA & LOADOUT`)** | 4-in-1 DevEx Stack Cuts 40-Person Multi-Agent & GUI QA TCO from `$9,300.00/mo` to `$290.00/mo` (`-96.88%`) | Summarizes `agent-checklist` (`★ 23`), `OrZen` (`★ 20`), `UCU` (`★ 18`), and `Loadout` (`★ 17`) |
| **Card 2 (`2 / 7` · `SCENARIO: ZERO-FOCUS-THEFT UCU & INSTANT PING`)** | `UCU` Runs macOS GUI Automation in a Background Cursor While `agent-checklist` Pings on Blockers | Background UI checks & auto-naming use `Act automatically`; blocked prompts require human `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: Mac+Mobile Cross-Host Control, Shared Background Cursor, 5-CLI Ping & 1-Click Skill Loadout | Flags Apple Silicon macOS hardware requirements for `UCU` and `OrZen` (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `Loadout` Session Telemetry HUD (`Context 14% · Cache 97%`) & `agent-checklist` Cross-OS Watcher | Dual `#0F172A` code blocks showing `Loadout` skill toggle state and `UCU` MCP server configuration |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Concurrent Foreground Coding During Background `UCU` Runs & Prompt-Cache Stability Under 1-Click Skill Toggling | Background cursor never steals foreground input focus; selective skill loading preserves `97%` cache hits |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Eliminating Cloud Mac GUI Rentals & Unnoticed Blocked Sessions Saves `$9,010.00/mo` (`-96.88%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Power Multi-Agent Engineers & Apple Silicon Teams; Deploy `agent-checklist` + `Loadout` Across All OSes | All 4 repositories use permissive `MIT` or `Apache-2.0` licenses |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **Shared Background Cursor Isolation (`aha-duoduoduo/UCU`)**: On Apple Silicon (macOS 14+) workstations, have you configured `UCU` as your shared background Computer Use MCP server for Claude Code, Codex, Cursor, Pi, and Antigravity while keeping password managers and production consoles closed in background sessions?
- [ ] **Self-Hosted 5-CLI Session Checklist & Blocker Pings (`Froredion/agent-checklist`)**: Have you deployed `agent-checklist` across Linux, Windows, and macOS developer machines so all Claude Code, Codex, Gemini CLI, OpenCode, and Cursor sessions are auto-named and trigger immediate pings on completion, failure, or input wait?
- [ ] **Just-in-Time 1-Click Skill Toggling (`Aspect-621/Loadout`)**: Are engineers using `Loadout` to uncheck unused skills by default and enable only the 1–3 skills needed for the active task while monitoring `Context %` and `Cache %`?
- [ ] **Encrypted Cross-Host & Mobile Access (`aha-duoduoduo/OrZen`)**: When connecting multiple hosts to `OrZen` for unified Mac and mobile agent management, is all cross-host traffic routed over an authenticated private network (e.g., Tailscale)?
