# Git-Native Agent Project Management & Second-Brain Wiki (`sherwinvishesh/clara`), Minimal Agentic Workspace (`firecrawl/yoji`), Millisecond Skill & Guardrail Typechecker (`itsthecsguy/ratchet`) & Self-Hosted Cloudflare Screen-to-Agent MCP (`ankurmans/vertov-screen-recorder`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 1 / Cumulative Round 945)
> **Covered Repositories**: [`sherwinvishesh/clara`](https://github.com/sherwinvishesh/clara) (`created: 2026-11-26`, `5d`, `★ 435`, `87 ★/d`, `144 forks`, `Apache-2.0`, TypeScript: Git-native project management and second-brain wiki for software teams working with coding agents (`clara-ipm`), storing the entire ticket board and append-only log in `.clara/` with zero servers, zero databases, and zero telemetry, exposing **102 operations and 19 MCP tools**, 7 agent adapters, 7 issue importers, and a Second-Brain Wiki that writes 5 note types automatically) · [`firecrawl/yoji`](https://github.com/firecrawl/yoji) (`created: 2026-11-27`, `4d`, `★ 351`, `88 ★/d`, `35 forks`, `Apache-2.0`, TypeScript: official Firecrawl minimal agentic desktop workspace unifying keyboard-driven tasks, Google Calendar work sessions, a unified Slack + Asana inbox, and side-by-side AI agent chats + human-in-the-loop approval requests on a user-owned **Convex** deployment) · [`itsthecsguy/ratchet`](https://github.com/itsthecsguy/ratchet) (`created: 2026-11-28`, `3d`, `★ 303`, `101 ★/d`, `15 forks`, `MIT`, Rust: single `~5 MB` offline Rust binary that typechecks `CLAUDE.md`, `AGENTS.md`, and `SKILL.md` in **`~36 ms` on a 35k-file repo** (`ratchet lint`) and enforces deterministic rules at tool-call time in **`~1.8 ms` across 9 coding-agent harnesses** without any LLM calls) · [`ankurmans/vertov-screen-recorder`](https://github.com/ankurmans/vertov-screen-recorder) (`created: 2026-11-21`, `10d`, `★ 339`, `34 ★/d`, `4 forks`, `AGPL-3.0`, TypeScript: open-source Loom/Cap alternative for **Show-First Work**, self-hosted on your own **Cloudflare account (Workers + D1 + R2 + Queues)** with text-based transcript video editing, visual annotations, no-account video request pages, and direct API/MCP access for coding agents)
> **Core Enterprise Scenario**: Eliminating the four coordination bottlenecks of scaling AI coding agents across 40+ person engineering teams—**context loss between external Jira tickets and Git repositories, fragmented Slack/Asana/agent-approval notifications, ignored natural-language rules in `CLAUDE.md` / `AGENTS.md`, and the high "Translation Tax" of typing out visual UI bugs instead of showing them**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need Git-native project management where humans use a CLI/web board and coding agents claim tickets over MCP, work in isolated `git worktree`s, and automatically maintain a linked project Wiki** ➔ Choose **[`sherwinvishesh/clara`](https://github.com/sherwinvishesh/clara) (`★ 435`, `87 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Instead of keeping tickets in a separate SaaS database where agent chat history vanishes after merge, `clara` stores tickets and an append-only log inside `.clara/` in your repo. Agents use 19 MCP tools to claim ready work in isolated worktrees and write 5 automatic note types (hand-in summaries, sprint planning, retros, plan phases, daily standups) into a linked Second-Brain Wiki—while humans retain strict approval control.
2. **Need a unified desktop command cockpit that brings Slack mentions/DMs, Asana tasks, Google Calendar focus blocks, and AI agent approval requests into one self-owned workspace** ➔ Choose **[`firecrawl/yoji`](https://github.com/firecrawl/yoji) (`★ 351`, `88 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Built by the Firecrawl team, `yoji` puts your human inbox (Slack + Asana), keyboard-driven task list (`⌃Space` global quick-add), session calendar, and active AI agent approval chats side by side, storing all data on your own Convex Cloud or self-hosted Convex server.
3. **Need to turn soft prose instructions in `CLAUDE.md`, `AGENTS.md`, and `SKILL.md` into deterministic static lint checks (`~36 ms`) and `~1.8 ms` pre-tool-call blocks across all coding agents** ➔ Choose **[`itsthecsguy/ratchet`](https://github.com/itsthecsguy/ratchet) (`★ 303`, `101 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: LLMs routinely forget markdown instructions mid-session. `ratchet` compiles embedded `rule` blocks into a `~5 MB` offline Rust binary that catches dead globs (`W108`), stale paths/symbols (`W103`), and lockfile contradictions (`E005`) in `~36 ms`, and hooks into `PreToolUse` across 9 agent harnesses to block forbidden commands or sensitive file reads/writes in `~1.8 ms` with actionable `fix:` hints.
4. **Need a self-hosted Loom alternative on your own Cloudflare account that lets engineers and customers record visual bugs, edit video by striking out transcript text, and feed timestamped context to agents via MCP** ➔ Choose **[`ankurmans/vertov-screen-recorder`](https://github.com/ankurmans/vertov-screen-recorder) (`★ 339`, `34 ★/d`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Implements the "Show, Act, Prove" loop on Cloudflare Workers, D1, R2, and Queues—eliminating per-seat video SaaS fees and the "Translation Tax" of writing multi-paragraph bug descriptions.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-repo open-source stack compare against Managed Cloud PaaS (GitHub Projects + Copilot Coding Agent + Azure Boards) and Commercial SaaS (Jira + Asana + Loom Business)?

- **Four-Layer Open-Source Human-Agent Delivery Stack (Path C)**:
  1. **Show-First Visual Context Plane ➔ `ankurmans/vertov-screen-recorder`**: Captures screen recordings, annotations, and timestamped transcripts on self-hosted Cloudflare Workers/D1/R2 for MCP consumption.
  2. **Unified Human-Agent Workspace Plane ➔ `firecrawl/yoji`**: Consolidates Slack, Asana, calendar sessions, and agent HITL approvals on a user-owned Convex backend.
  3. **In-Repo Ticket & Second-Brain Memory Plane ➔ `sherwinvishesh/clara`**: Orchestrates `.clara/` Markdown tickets, 19 MCP tools, isolated `git worktree` execution, and 5 automatic Wiki note types.
  4. **Deterministic Pre-Tool-Call Guardrail Plane ➔ `itsthecsguy/ratchet`**: Enforces `CLAUDE.md` / `AGENTS.md` / `SKILL.md` rules in `~1.8 ms` offline before any shell command or file mutation runs.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **GitHub Projects + GitHub Copilot Coding Agent + Azure Boards** when your enterprise requires turnkey cloud-hosted portfolio governance, centralized Entra ID RBAC, and zero-infrastructure cloud agent PR workflows.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when you want **zero per-seat Loom/Jira/Asana SaaS sprawl**, **100% Git-versioned project memory across multi-vendor local/CLI coding agents**, and **deterministic `~1.8 ms` offline guardrail enforcement**—reducing monthly team TCO by **96.74%**.

### Q2: How do we integrate these four projects end-to-end in an enterprise engineering workflow?

1. **Visual Bug & Feature Capture (`vertov-screen-recorder` ➔ `yoji` / `clara`)**:
   - PMs, QA, or customers record visual issues via Chrome MV3 or a no-account request link; `vertov-screen-recorder` stores media in Cloudflare R2 and exposes timestamped transcripts via API/MCP. Engineers triage the item in `firecrawl/yoji` and create a linked ticket in `.clara/`.
2. **Worktree-Isolated Agent Execution with Deterministic Guardrails (`clara` + `ratchet`)**:
   - Coding agents claim the ready ticket via `clara`'s 19 MCP tools, load linked Second-Brain Wiki notes, and work inside a dedicated `git worktree`. Every tool call passes through `itsthecsguy/ratchet`'s `PreToolUse` hook (`~1.8 ms`), blocking forbidden commands, secret reads, or skipped tests before execution.
3. **Human-Gated Review & Automatic Memory Persistence (`clara` ➔ `yoji`)**:
   - Upon hand-in, `clara` verifies required checks, writes a structured session summary note into the repo Wiki, and surfaces a review card in `firecrawl/yoji` (agents cannot mark their own tickets `done`).

### Q3: What are the key enterprise governance and licensing guardrails?

- **Architect Redlines**:
  1. **License Isolation (`AGPL-3.0` vs. `Apache-2.0` / `MIT`)**: `clara` (`Apache-2.0`), `yoji` (`Apache-2.0`), and `ratchet` (`MIT`) use permissive licenses; deploy `vertov-screen-recorder` (`AGPL-3.0`) as an internal self-hosted Cloudflare utility consumed over HTTP/MCP rather than embedding it into proprietary redistributables.
  2. **Staged Guardrail Rollout (`shadow` ➔ `warn` ➔ `ask` ➔ `enforce`)**: Run `ratchet lint` in CI first to clean up broken globs (`W108`) and unchecked claims (`W102`), then roll out new runtime rules in `shadow` or `ask` mode before switching to `enforce`.
  3. **Ephemeral Deploy Keys & Private Buckets**: Delete the one-time Convex deploy key after `yoji` setup and enforce signed private R2 URLs with retention policies on `vertov-screen-recorder`.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 1 (R945) clara + yoji + ratchet + vertov-screen-recorder Architecture](../../../assets/github-ai-radar-2026-12-01-r1-r945-clara-yoji-ratchet-vertov.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Human-Agent PM, Workspace, Guardrail & Visual Context Selection"] --> B{"Primary Bottleneck in Scaling Coding Agents?"}
    B -- "Turnkey cloud portfolio tracking & zero-ops GitHub-native PR agents" --> C["Managed Cloud PaaS<br/>(GitHub Projects + Copilot Coding Agent + Azure Boards)"]
    B -- "Disconnected Jira context & amnesia across coding-agent sessions" --> D["sherwinvishesh/clara<br/>(Apache-2.0 · ★435 · .clara/ Markdown Board + 19 MCP + Second-Brain Wiki)"]
    B -- "Fragmented Slack/Asana inbox, calendar & agent HITL approvals" --> E["firecrawl/yoji<br/>(Apache-2.0 · ★351 · Self-Owned Convex Minimal Agentic Workspace)"]
    B -- "Unchecked CLAUDE.md / SKILL.md prose rules ignored by models" --> F["itsthecsguy/ratchet<br/>(MIT · ★303 · ~36ms Skill Lint + ~1.8ms PreToolUse Enforcement)"]
    B -- "High translation tax typing visual bugs & costly per-seat Loom fees" --> G["ankurmans/vertov-screen-recorder<br/>(AGPL-3.0 · ★339 · Self-Hosted Cloudflare Text-Edit Video + MCP)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph Show_First["1. Show-First Visual Capture Plane"]
        REC["ankurmans/vertov-screen-recorder (AGPL-3.0)<br/>Cloudflare Workers/D1/R2 · Transcript Cut · Video MCP"]
    end

    subgraph Cockpit["2. Unified Human-Agent Workspace Plane"]
        REC --> YOJI["firecrawl/yoji (Apache-2.0)<br/>Self-Owned Convex · Slack/Asana Inbox + Calendar + Agent HITL"]
    end

    subgraph Repo_Board["3. Git-Native Ticket & Second-Brain Plane"]
        YOJI --> CLARA["sherwinvishesh/clara (Apache-2.0)<br/>.clara/ Markdown Board · 19 MCP Tools · Worktrees + 5 Wiki Notes"]
    end

    subgraph Hard_Gate["4. Millisecond Guardrail Enforcement Plane"]
        CLARA --> RATCHET["itsthecsguy/ratchet (MIT · ~5 MB Rust)<br/>~36ms Skill Lint + ~1.8ms PreToolUse Hook (9 Harnesses)"]
    end
```

### 3.3 End-to-End Show-First Triage, Agent Worktree Execution & Guardrail Sequence

```mermaid
sequenceDiagram
    participant User as PM / Architect (yoji + Vertov)
    participant Vertov as vertov-screen-recorder (Cloudflare MCP)
    participant Clara as sherwinvishesh/clara (.clara/ 19 MCP)
    participant Agent as Coding Agent (Claude Code / Cursor / Codex)
    participant Ratchet as itsthecsguy/ratchet (~1.8ms PreToolUse)

    User->>Vertov: 1. Record 30s visual bug, strike out filler words in transcript & share link
    User->>Clara: 2. Triage in yoji inbox and create linked .clara/ Markdown ticket
    Agent->>Clara: 3. Claim ready ticket via 19 MCP tools, load Second-Brain notes & git worktree
    Agent->>Vertov: 4. Read timestamped transcript & visual annotations via MCP
    Agent->>Ratchet: 5. Attempt forbidden Bash("npm install") or protected file read
    Ratchet-->>Agent: 6. Block in ~1.8ms offline with deterministic "fix: pnpm install" hint
    Agent->>Clara: 7. Hand in verified commit, auto-write Wiki summary & request human approval in yoji
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `sherwinvishesh/clara` (`★ 435`) | `firecrawl/yoji` (`★ 351`) | `itsthecsguy/ratchet` (`★ 303`) | `ankurmans/vertov-screen-recorder` (`★ 339`) | Managed Cloud PaaS (GitHub Projects + Copilot Agent + Azure Boards) | Commercial SaaS Stack (Jira + Asana + Loom Business + Manual Review, Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | In-repo Markdown board + 19 MCP tools + Second-Brain Wiki | Self-owned Convex desktop workspace for tasks, inbox & agents | `~36ms` skill typechecker & `~1.8ms` pre-tool-call guardrail gate | Self-hosted Cloudflare screen recorder with text-edit & MCP | Turnkey cloud issue tracking & hosted coding agents | Disconnected per-seat PM, inbox & video SaaS |
| **Key Differentiator** | **0 servers/DBs; 102 operations & 5 auto-notes versioned in Git** | **Unifies Slack/Asana, calendar blocks & agent HITL in one app** | **Offline ~5 MB Rust binary enforcing rules across 9 harnesses** | **Eliminates visual Translation Tax on your own Cloudflare account** | Enterprise compliance & native GitHub PR integration | High per-seat costs; context lost across tools |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `AGPL-3.0` (self-hosted) | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$305.00/mo` combined** (`$65.00` Convex/CF usage + `2.4h` ops) | Included in `$305.00/mo` stack | Included in `$305.00/mo` stack | Included in `$305.00/mo` stack | `~$2,360.00/mo` (Enterprise seats + hosted compute) | **`$9,350.00/mo`** (`$4,950.00` SaaS seats + `44.0h` manual sync/rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person AI Product & Engineering Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial PM / Inbox / Video Recording Per-Seat SaaS Subscriptions + Manual Cross-Tool Context Copy-Pasting, Written Bug Translation Tax & Unchecked Agent Rule-Violation Rework)**: **`$4,950.00`** monthly SaaS subscriptions + **`44.0h × $100.00/h = $4,400.00`** engineering context-sync and rework labor = **`$9,350.00/mo`**.
>   - **Path C (Self-Hosted `sherwinvishesh/clara` + `firecrawl/yoji` + `itsthecsguy/ratchet` + `ankurmans/vertov-screen-recorder` Stack)**: **`$65.00`** self-hosted Convex and Cloudflare Workers/D1/R2 usage + **`2.4h × $100.00/h = $240.00`** rule and board maintenance = **`$305.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,045.00/mo`** (**`96.74%`** TCO reduction).

| Evaluation Path | PM / Video SaaS & Cloud Resource Cost | Context Sync, Bug Writing & Guardrail Rework Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Jira/Asana/Loom Per-Seat SaaS + Manual Context Sync & Prose Rules** | `$4,950.00` | `44.0h` (`$4,400.00`) | **`$9,350.00`** | Baseline | Expensive per-seat meters; session amnesia & ignored `CLAUDE.md` rules |
| **Path B: Ad-Hoc Markdown TODOs + Manual MP4 Uploads + Custom Shell Hooks** | `$1,280.00` | `18.5h` (`$1,850.00`) | **`$3,130.00`** | `-$6,220.00` (`-66.52%`) | No 19-tool MCP board, Second-Brain Wiki, or 9-harness AST lexer |
| **Path C: `clara` + `yoji` + `ratchet` + `vertov-screen-recorder` Stack** | **`$65.00`** | **`2.4h` (`$240.00`)** | **`$305.00`** | **`-$9,045.00` (`-96.74%`)** | **In-repo MCP board & Wiki + unified cockpit + `~1.8ms` gate + video MCP** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Import Active Sprints into `.clara/` with Human Review Gates**: Use `sherwinvishesh/clara`'s built-in importers (Jira, Linear, GitHub Issues) to populate `.clara/` and verify that human approval is required before any agent-claimed ticket transitions to `done`.
- [ ] **Provision Self-Owned Convex & Revoke Setup Key**: Initialize `firecrawl/yoji` against a dedicated Convex deployment and delete the temporary deploy key from the Convex dashboard immediately after initial setup.
- [ ] **Wire `ratchet lint` in CI & `PreToolUse` Hooks Locally**: Run `ratchet lint` in CI to eliminate dead globs (`W108`) and unchecked claims (`W102`), then run `ratchet setup` across all developer coding agents.
- [ ] **Enforce Private Cloudflare R2 Storage & Retention for Recordings**: Deploy `ankurmans/vertov-screen-recorder` on an enterprise Cloudflare account with authenticated R2 access and automated retention cleanup.
