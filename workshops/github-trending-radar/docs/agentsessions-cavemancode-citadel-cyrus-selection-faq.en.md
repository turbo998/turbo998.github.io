# macOS 16-Agent Quota Meter & Session Resumer (`jazzyalex/agent-sessions`), 10-Engine Worktree & 5-Forge Checkpoint Workbench (`caveman-ai/caveman-code`), Pinned Claude/Codex Operating Layer (`SethGammon/Citadel`) & Self-Hosted Linear/Slack/GitLab Issue Agent (`cyrusagents/cyrus`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 42 / Cumulative Round `R1106`)
> **Covered Repositories**: [`jazzyalex/agent-sessions`](https://github.com/jazzyalex/agent-sessions) (**`★ 968`**, `76 forks`, `MIT`, Swift: signed and notarized zero-telemetry macOS 14+ app [`v8.0`, `brew install --cask jazzyalex/agent-sessions/agent-sessions`] to browse, search, analyze, and one-click resume session history across **16+ coding agents** [`Antigravity Desktop + CLI`, `Codex`, `Claude Code`, `Cursor`, `OpenCode`, `Hermes`, `OpenClaw`, `Copilot CLI`] in iTerm2/Warp/Ghostty/Terminal with a live **Quota Meter** and **Economics** model/effort comparison) · [`caveman-ai/caveman-code`](https://github.com/caveman-ai/caveman-code) (**`★ 966`**, `114 forks`, `Apache-2.0`, TypeScript: Mac desktop, CLI [`caveman-code attach`], Firecracker Cloud VM, and Mobile coding workbench running **10+ engines** [`Claude Agent`, `Codex`, `Cursor`, `OpenCode`, `Pi`, `Grok`, `Muse Code`, `Antigravity`, `ACP`, `Caveman Harness`] in side-by-side Git worktrees with rewindable **Git checkpoints**, **5-forge PR reviews** [`GitHub`, `GitLab`, `Bitbucket`, `Azure DevOps`, `Forgejo`], and `.caveman/automations/` YAML schedules) · [`SethGammon/Citadel`](https://github.com/SethGammon/Citadel) (**`★ 943`**, `85 forks`, `MIT`, JavaScript: project-local operating layer for `Claude Code` and `OpenAI Codex` installed via the native plugin marketplace at a pinned tag [`--ref v1.4.5`, zero npm packages] providing persistent repo memory, `/do` intent routing, `/hooks` safety guards, cost telemetry, and parallel fleet handoffs) · [`cyrusagents/cyrus`](https://github.com/cyrusagents/cyrus) (**`★ 929`**, `196 forks`, `Apache-2.0`, TypeScript: self-hosted BYOK background coding agent for **Linear, Slack, GitHub, and GitLab** with AI-guided `/cyrus-setup` onboarding, per-issue Git worktrees across `Claude Code / Codex / Cursor / Gemini / OpenCode`, and interactive dropdown/approval streaming back to Linear and Slack)
> **Core Enterprise Scenarios**: Enterprise engineering teams running multi-agent fleets face four recurring bottlenecks: **(1) developers running multiple `Antigravity CLI`, `Claude Code`, and `Codex` sessions cannot see which active session is burning through their quota or whether high thinking-effort tiers (`Economics`) justify their cost; (2) when an agent turn goes sideways across a multi-file refactor, teams lack per-turn Git checkpoints and unified PR review across GitHub, GitLab, Bitbucket, Azure DevOps, and Forgejo; (3) installing unpinned agent plugins from floating `main` branches introduces supply-chain risk; and (4) commercial Linear/Slack issue-to-PR bots charge steep per-ticket fees instead of reusing existing BYOK subscriptions on self-hosted runners**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To search and resume sessions across 16+ coding agents on macOS (`Antigravity Desktop+CLI`, `Codex`, `Claude Code`, `Cursor`, `OpenCode`, `Copilot CLI`) while tracking live quota burn (`Quota Meter`) and effort ROI (`Economics`)** ➔ Select **[`jazzyalex/agent-sessions`](https://github.com/jazzyalex/agent-sessions) (`★ 968`, `76 forks`, `MIT`, `v8.0`)**.
   - **Plain-English Mechanism**: Builds a 100% local index on your Mac (zero telemetry), displays live quota/token burn per active session, and resumes sessions directly in Terminal.app, iTerm2, Warp, Ghostty, or Macterm.
2. **To run 10+ engines side-by-side in split-pane Git worktrees with rewindable per-turn Git checkpoints, 5-forge PR reviews (`GH/GL/BB/ADO/Forgejo`), and credential-isolated Firecracker VMs** ➔ Select **[`caveman-ai/caveman-code`](https://github.com/caveman-ai/caveman-code) (`★ 966`, `114 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Lets `Claude` and `Codex` try competing fixes in separate worktrees, rewinds bad turns via Git checkpoints, and syncs live with `caveman-code attach` and paired phones.
3. **To add persistent repo memory, `/do` intent routing, `/hooks` safety guardrails, and parallel handoffs to `Claude Code` and `OpenAI Codex` via a pinned native plugin (`--ref v1.4.5`) with zero npm packages** ➔ Select **[`SethGammon/Citadel`](https://github.com/SethGammon/Citadel) (`★ 943`, `85 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Activates locally per repository via `codex plugin marketplace add SethGammon/Citadel --ref v1.4.5`, enforcing repository safeguards and recording evidence handoffs.
4. **To self-host a background coding agent that watches Linear, Slack, GitHub, and GitLab issues, runs `Claude Code / Codex / Cursor / Gemini / OpenCode` in isolated worktrees, and streams interactive approvals back** ➔ Select **[`cyrusagents/cyrus`](https://github.com/cyrusagents/cyrus) (`★ 929`, `196 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Ships an AI-guided `/cyrus-setup` skill that configures your own Linear OAuth, GitHub/GitLab, and Slack apps at `$0` platform cost using your existing BYOK subscriptions.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Hosted Cloud Issue Agent + Commercial PR Review Bot + Cloud Quota Dashboard, Path B), and Blind Quota Overages + Manual 5-Forge Switching + Unhooked CLI Runs + Metered Issue-Bot SaaS (Path A)?

- **Four-Layer Open-Source Linear/Slack/GitLab Issue Agent, Citadel Pinned Operating Layer, Caveman 10-Engine Checkpoint Workbench & Agent Sessions Quota Analytics Stack (Path C)**:
  1. **Issue-Triggered Background Worktree & Approval Layer ➔ `cyrusagents/cyrus`**: Monitors Linear, Slack, GitHub, and GitLab issues, spawns isolated Git worktrees, and streams interactive dropdowns and approvals back to the tracker.
  2. **Pinned Repository Memory, Routing & Safety Hook Layer ➔ `SethGammon/Citadel`**: Enforces `/hooks` safeguards, `/do` intent routing, and persistent handoffs inside `Claude Code` and `OpenAI Codex` (`--ref v1.4.5`).
  3. **10-Engine Split-Pane Worktree, Git Checkpoint & 5-Forge Review Layer ➔ `caveman-ai/caveman-code`**: Compares multi-engine diffs side by side, rewinds turns via Git checkpoints, and reviews PRs across GitHub, GitLab, Bitbucket, Azure DevOps, and Forgejo.
  4. **macOS 16-Agent Session Search, Quota Meter & Economics Layer ➔ `jazzyalex/agent-sessions`**: Tracks real-time quota burn and compares API-equivalent value across models and thinking efforts.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Hosted Cloud Issue Agent + Commercial PR Review Bot + Cloud Quota Dashboard** when your team uses a single cloud forge and prefers paying per-seat/per-ticket SaaS fees over running a self-hosted worker (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **zero-platform-fee Linear/Slack/GitLab issue automation (`Cyrus`), pinned `v1.4.5` repo safety hooks (`Citadel`), 10-engine worktree checkpoints & 5-forge PR reviews (`Caveman Code`), and live macOS quota/effort analytics (`Agent Sessions v8`)**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate into a governed enterprise software engineering workflow?

1. **Stage 1 — Automated Issue Intake & Guarded Execution (`cyrusagents/cyrus` + `SethGammon/Citadel`)**:
   - Assign a Linear or GitLab issue to `Cyrus`; `Cyrus` creates an isolated Git worktree where `Claude Code` or `Codex` runs under `Citadel v1.4.5`'s `/hooks` safeguards and persistent repository memory.
2. **Stage 2 — Side-by-Side Worktree Comparison & 5-Forge PR Review (`caveman-ai/caveman-code`)**:
   - For complex tasks, open `Caveman Code` (or `caveman-code attach` in terminal) to run competing engines side by side, rewind any faulty turn via Git checkpoints, and review the resulting PR across GitHub, GitLab, Bitbucket, Azure DevOps, or Forgejo.
3. **Stage 3 — Quota Burn & Effort Economics Optimization (`jazzyalex/agent-sessions`)**:
   - Monitor live session burn in `Agent Sessions v8`'s Quota Meter and audit model/effort ROI in the Economics tab to keep subscription usage predictable.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Always Pin `--ref v1.4.5` (Never Floating `main`) When Installing `SethGammon/Citadel`**: Verify the release tag exists on GitHub Releases before activating `Citadel` in `Claude Code` or `OpenAI Codex`, and inspect active rules via `/hooks`.
  2. **Require Approval for External-Side-Effect Tools in `caveman-ai/caveman-code`**: Remember that Git checkpoints only rewind repository files and cannot undo external API calls or database mutations; keep non-edit tools gated behind human approval and restrict Firecracker cloud pushes to `caveman/*` branches.
  3. **Use `/cyrus-setup` with Scoped OAuth Apps for Self-Hosted `cyrusagents/cyrus`**: Deploy `Cyrus` with dedicated Linear/GitHub/GitLab/Slack app credentials scoped only to target repositories and channels.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 42 (R1106) Agent Sessions + Caveman Code + Citadel + Cyrus Architecture](../../../assets/github-ai-radar-2026-12-07-r42-r1106-agentsessions-cavemancode-citadel-cyrus.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise macOS Quota Analytics, 10-Engine Checkpoint Workbench, Citadel Layer & Cyrus Issue Agent Selection"] --> B{"What is your primary engineering workflow requirement?"}
    B -- "Low-volume single-forge tickets with commercial per-ticket SaaS budget" --> C["Select Cloud Managed PaaS<br/>(Hosted Cloud Issue Agent + Commercial PR Bot + Cloud Quota Dashboard)"]
    B -- "Search/resume 16+ coding agents on macOS + live Quota Meter & Economics ROI" --> D["Select jazzyalex/agent-sessions<br/>(MIT · ★968 · v8.0 Notarized Swift App · Antigravity/CC/Codex/Cursor/Copilot)"]
    B -- "Run 10+ engines in split-pane worktrees with Git checkpoints & 5-forge PR review" --> E["Select caveman-ai/caveman-code<br/>(Apache-2.0 · ★966 · Mac + CLI attach + Phone + Firecracker caveman/* VMs)"]
    B -- "Pin v1.4.5 repo memory, /do routing & /hooks safeguards in Claude Code & Codex" --> F["Select SethGammon/Citadel<br/>(MIT · ★943 · --ref v1.4.5 Native Plugin · Zero npm Packages)"]
    B -- "Self-host background coding agents for Linear, Slack, GitHub & GitLab issues" --> G["Select cyrusagents/cyrus<br/>(Apache-2.0 · ★929 · /cyrus-setup · Interactive Dropdowns & Approvals)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph IssueBot["1. Cyrus 4-Platform Issue Agent"]
        CYR["cyrusagents/cyrus (Apache-2.0 · ★929)<br/>Linear/Slack/GH/GitLab Issues ➔ Git Worktrees &amp; Approvals"]
    end

    subgraph OperatingLayer["2. Citadel v1.4.5 Operating Layer"]
        CYR --> CIT["SethGammon/Citadel (MIT · ★943)<br/>--ref v1.4.5 Plugin · Repo Memory · /do Router · /hooks Guards"]
    end

    subgraph Workbench["3. Caveman Code 10-Engine Workbench"]
        CIT --> CAVE["caveman-ai/caveman-code (Apache-2.0 · ★966)<br/>Split Worktrees · Git Checkpoints · 5-Forge PR Review"]
    end

    subgraph Analytics["4. Agent Sessions v8 Quota &amp; Economics"]
        CAVE --> ASES["jazzyalex/agent-sessions (MIT · ★968)<br/>16+ Agent Search/Resume · Live Quota Meter · Effort Economics"]
    end
```

### 3.3 End-to-End `Cyrus` Issue Assignment, `Citadel` `/hooks` Guard, `Caveman` Checkpoint Review & `Agent Sessions` Quota Audit Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer / Tech Lead (macOS & Linear/Slack)
    participant Cyr as cyrusagents/cyrus (Self-Hosted Issue Agent)
    participant Cit as SethGammon/Citadel (--ref v1.4.5 Plugin)
    participant Cave as caveman-ai/caveman-code (Worktree & Checkpoints)
    participant Ases as jazzyalex/agent-sessions (v8.0 Quota & Economics)

    Eng->>Cyr: 1. Assign Linear/GitLab issue to Cyrus; spawn isolated Git worktree & stream approval dropdowns
    Cyr->>Cit: 2. Activate Citadel v1.4.5 repo memory, /do intent routing & /hooks safety guardrails
    Eng->>Cave: 3. Compare competing diffs in Caveman Code split view, rewind faulty turns & review 5-forge PR
    Cave->>Ases: 4. Track real-time session burn in Agent Sessions v8 Quota Meter & audit effort ROI in Economics
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `jazzyalex/agent-sessions` (`★ 968`) | `caveman-ai/caveman-code` (`★ 966`) | `SethGammon/Citadel` (`★ 943`) | `cyrusagents/cyrus` (`★ 929`) | Cloud Managed PaaS (`Hosted Issue Bot + PR SaaS`) | Blind Quota Burn + Manual Switching (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | macOS 16+ coding-agent session browser, resumer & Quota Meter (`v8.0`) | 10+ engine split-worktree, Git checkpoint & 5-forge PR workbench | Pinned (`v1.4.5`) repo operating layer for Claude Code & Codex | Self-hosted background agent for Linear, Slack, GitHub & GitLab | Commercial per-ticket cloud issue agent & hosted PR reviewer | Unmonitored quota overages, manual `git reset` & per-ticket SaaS fees |
| **Key Quantified Metric** | **`★ 968`; `16+` agents + live `Quota Meter` + `0` telemetry** | **`★ 966`; `10+` engines + `5` Git forges (`GH/GL/BB/ADO/Forgejo`)** | **`★ 943`; `0` npm packages + pinned `v1.4.5` `/hooks` & `/do`** | **`★ 929` (`196 forks`); `4` tracker/chat platforms × `5` harnesses** | 99.9% SLA, cloud-managed webhooks | Unexpected 5-hour quota lockouts & high per-ticket cloud bot bills |
| **Best-Fit Scenario** | Searching/resuming 16+ CLI histories & auditing quota/effort economics on Mac | Side-by-side multi-engine trials, turn checkpoints & multi-forge PR review | Adding repo memory, safety hooks & fleet handoffs to Claude/Codex | Self-hosting BYOK background agents triggered from Linear, Slack & GitLab | Small single-forge SaaS teams | Teams losing session transcripts and paying per-ticket bot fees |
| **License** | `MIT` | `Apache-2.0` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` self-hosted worker + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/overages + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`jazzyalex/agent-sessions` `★ 968`, `caveman-ai/caveman-code` `★ 966`, `SethGammon/Citadel` `★ 943`, and `cyrusagents/cyrus` `★ 929`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `jazzyalex/agent-sessions`'s (`v8.0`) 16+ coding-agent support, Quota Meter, and Economics view, `caveman-ai/caveman-code`'s 10+ engines, Git checkpoints, 5-forge PR reviews, and Firecracker `caveman/*` branch isolation, `SethGammon/Citadel`'s pinned `v1.4.5` plugin installation, `/hooks`, and `/do`, and `cyrusagents/cyrus`'s `/cyrus-setup` self-hosted Linear/Slack/GitHub/GitLab workflow are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise quota analytics, multi-engine worktree, and issue-automation team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Issue-Bot SaaS, Quota Overages & Forge Tooling Spend | Monthly Session Hunting, Unchecked Rollbacks & Manual Issue Triage Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Blind Quota Overages + Manual Forge Switching + Metered Issue Bots** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Hosted Issue Agent + PR Bot + Quota Cloud`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`agent-sessions` + `caveman-code` + `Citadel` + `cyrus`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`jazzyalex/agent-sessions` `v8.0` Quota Meter & Effort Economics Governance]** Install `Agent Sessions.app` (`v8.0`) on macOS developer machines to monitor live quota burn across `Claude Code`, `Codex`, `Antigravity CLI`, and `OpenCode` and optimize thinking-effort settings.
- [ ] **[`caveman-ai/caveman-code` Per-Turn Git Checkpoints & External-Action Approval]** Use `Caveman Code` split worktrees and Git checkpoints for multi-engine comparison while gating non-repo side-effect tools behind explicit human approval.
- [ ] **[`SethGammon/Citadel` Pinned `--ref v1.4.5` Activation & `/hooks` Verification]** Activate `Citadel` in `Claude Code` and `OpenAI Codex` strictly via `--ref v1.4.5` (never floating `main`) and audit repository safeguards via `/hooks`.
- [ ] **[`cyrusagents/cyrus` Self-Hosted `/cyrus-setup` & Interactive Tracker Approvals]** Deploy self-hosted `Cyrus` workers connected to Linear, Slack, GitHub, and GitLab with interactive approval gates before PR creation.
