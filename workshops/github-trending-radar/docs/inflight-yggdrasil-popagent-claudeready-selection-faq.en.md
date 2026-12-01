# Live PR-to-Production & Agent Timeline Board (`theexperiencecompany/inflight`), PRINCE2 Stage-Gated Multi-Agent Conductor (`Motaghi/yggdrasil`), 5-Engine Mid-Turn Steering Web UI (`duzhenxun/pop-agent`) & One-Command Repo Readiness Scaffolder (`shifulegend/claude-ready`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 2 / Cumulative Round 946)
> **Covered Repositories**: [`theexperiencecompany/inflight`](https://github.com/theexperiencecompany/inflight) (`created: 2026-11-27`, `4d`, `★ 105`, `26 ★/d`, `7 forks`, `NONE`, TypeScript: live second-display timeline of every pull request on its way to production and the local coding agent (`Conductor`, `Claude Code`, `OpenCode`) working on it, featuring color-coded stage rails, dashed live-ETA forecasts, p90 slow-stage amber warnings, stacked PR links, and longest-chain CI job graphs) · [`Motaghi/yggdrasil`](https://github.com/Motaghi/yggdrasil) (`created: 2026-11-21`, `10d`, `★ 103`, `10 ★/d`, `13 forks`, `MIT`, Python: PRINCE2-inspired multi-agent conductor `v1.1.2` where a human talks to one `L1` main session while a hierarchical AI team—Project Manager, Team Leads, Worker Agents, and a **cross-family Paired Reviewer** across Claude Code and OpenAI Codex—executes in separate git worktrees and pauses at explicit approval gates) · [`duzhenxun/pop-agent`](https://github.com/duzhenxun/pop-agent) (`created: 2026-11-23`, `8d`, `★ 163`, `20 ★/d`, `2 forks`, `MIT`, TypeScript: zero-database, loopback-only (`127.0.0.1:9090`) local web UI for `pi`, `Codex`, `Claude Code`, `OpenCode`, and `DSH` that streams live thinking blocks, tool calls, changed files, and token costs while letting engineers **cut in mid-turn with a correction**) · [`shifulegend/claude-ready`](https://github.com/shifulegend/claude-ready) (`created: 2026-11-28`, `3d`, `★ 119`, `40 ★/d`, `15 forks`, `MIT`, Shell: one-command `/claude-ready` skill that performs a read-only audit of any repository's manifests, CI workflows, and existing agent configs, flags bloated `>200`-line `CLAUDE.md` files, and scaffolds a lean `CLAUDE.md`, path-scoped `.claude/rules/`, and `.claude/settings.json` permissions + hooks)
> **Core Enterprise Scenario**: Solving the four operational blind spots when scaling parallel AI coding sessions across an engineering organization—**bloated or missing repo instructions (`>200`-line `CLAUDE.md` files and unprotected `.env*` secrets), inability to steer an agent mid-turn without killing the terminal session, lack of structured stage-gates and cross-model peer review on multi-module projects, and zero visibility into which agent PRs are stuck in CI or Merge Queue on the way to production**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need a one-command onboarding audit that inspects any existing repo's build/test manifests and scaffolds a lean `<200`-line `CLAUDE.md`, path-scoped `.claude/rules/`, and `.claude/settings.json` hooks** ➔ Choose **[`shifulegend/claude-ready`](https://github.com/shifulegend/claude-ready) (`★ 119`, `40 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Instead of hand-writing repetitive agent configs or dumping 500 lines of prose into `CLAUDE.md`, `/claude-ready` runs a read-only pass over `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, and CI files, surfaces a concise gap report (fastest single-file test/lint commands, `.env*` exposure, redundant rules), and scaffolds modular `.claude/rules/` + hooks after human confirmation.
2. **Need a local, zero-database glass-box web UI over `Claude Code`, `Codex`, `OpenCode`, `pi`, and `DSH` that lets you watch live reasoning streams and cut in mid-turn to correct mistakes** ➔ Choose **[`duzhenxun/pop-agent`](https://github.com/duzhenxun/pop-agent) (`★ 163`, `20 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Built on three strict rules (`No database`, `No faking`, `No overreach` on `127.0.0.1:9090`), `pop-agent` reads each engine's native on-disk JSONL session files, renders thinking blocks, file diffs, token costs, and a live task canvas side by side, and lets you inject a mid-turn course correction the instant an agent starts heading down the wrong path.
3. **Need PRINCE2-style multi-agent project orchestration with a single human `L1` chat, isolated git worktrees, explicit stage approval gates, and cross-family peer review (Claude vs. Codex)** ➔ Choose **[`Motaghi/yggdrasil`](https://github.com/Motaghi/yggdrasil) (`★ 103`, `10 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: You converse with one `L1` main session while a Project Manager agent plans phases into a local plain-file or Linear tracker, Team Leads dispatch Workers into separate git branches/worktrees, and a paired reviewer from the opposite model family verifies every deliverable before human approval gates.
4. **Need a glanceable second-screen operations board showing every open PR's live rail from checks and merge queue to production deploy—plus which local coding agent is working on it and when it will be live** ➔ Choose **[`theexperiencecompany/inflight`](https://github.com/theexperiencecompany/inflight) (`★ 105`, `26 ★/d`, TypeScript)**.
   - **Plain-English Mechanism**: Visualizes every PR by delivery stage (`Shipping`, `Merge queue`, `Checks running`, `Failing`, `Agents working`), highlights stages slower than 9 in 10 recent runs (p90) in amber, draws dashed live-ETA forecasts (`merges in 8m` + `build + deploy 25m` = `live in 33m`), and links the underlying `Conductor` / `Claude Code` / `OpenCode` session directly below the rail.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-project open-source stack compare against Managed Cloud PaaS (GitHub Copilot Coding Agent + GitHub Merge Queue + Azure DevOps Delivery Plans) and Commercial Engineering Analytics SaaS?

- **Four-Stage Open-Source Agent Engineering & Delivery Stack (Path C)**:
  1. **Day-0 Repo Readiness & Rule Scaffolding Plane ➔ `shifulegend/claude-ready`**: Audits manifests and generates lean `CLAUDE.md`, path-scoped `.claude/rules/`, and `.claude/settings.json` hooks.
  2. **Day-1 Glass-Box Mid-Turn Steering Plane ➔ `duzhenxun/pop-agent`**: Streams live reasoning and supports mid-turn intervention across 5 local CLI agent engines without a database.
  3. **Multi-Agent Stage-Gated Conductor Plane ➔ `Motaghi/yggdrasil`**: Orchestrates PM, Team Leads, Workers, and cross-family Paired Reviewers with PRINCE2 approval gates.
  4. **PR-to-Production & Agent Timeline Plane ➔ `theexperiencecompany/inflight`**: Tracks every PR and active local agent across checks, merge queue, build, and production deploy with p90 alerts.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **GitHub Copilot Coding Agent + GitHub Merge Queue** when your workflow is 100% cloud-hosted on GitHub Enterprise and requires zero local CLI orchestration.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when your engineers run **multi-vendor local CLI agents (`Claude Code`, `Codex`, `OpenCode`, `pi`, `DSH`)**, need **mid-turn steering to stop wasted token burn**, require **cross-family model review (`yggdrasil`)**, and want **live PR-to-production ETA forecasting tied to local agent sessions (`inflight`)**—saving **96.75%** in monthly SaaS and rework TCO.

### Q2: How do we integrate these four tools into an enterprise engineering workflow?

1. **Repository Onboarding (`shifulegend/claude-ready`)**:
   - Run `/claude-ready` on each repository to prune bloated `>200`-line `CLAUDE.md` files, configure single-file test/lint commands, and protect `.env*` / `secrets/` paths in `.claude/settings.json`.
2. **Interactive Steering & Stage-Gated Team Execution (`pop-agent` + `yggdrasil`)**:
   - Use `duzhenxun/pop-agent` on `127.0.0.1:9090` for interactive single-agent tasks with mid-turn cut-in corrections; use `Motaghi/yggdrasil` (`v1.1.2`) for multi-branch features requiring PM decomposition, cross-family model review, and Linear/file tracker persistence.
3. **Continuous Delivery & Merge-Queue Visibility (`inflight`)**:
   - Connect `theexperiencecompany/inflight` to your repository and local agent state to monitor stacked PRs, longest-chain CI bottlenecks, p90 stage slowdowns, and production deploy ETAs on a dedicated team display.

### Q3: What are the key security and licensing guardrails?

- **Architect Redlines**:
  1. **Internal-Only Usage for `inflight` (`NONE` License)**: Because `theexperiencecompany/inflight` currently carries no SPDX license (`NONE`), restrict its use to internal engineering dashboards and never redistribute it inside commercial software offerings.
  2. **Loopback Binding for `pop-agent`**: Keep `duzhenxun/pop-agent` bound to `127.0.0.1:9090` by default; if remote access is required, enforce a strong machine password and access it exclusively over an authenticated VPN/Tailscale tunnel.
  3. **Dedicated Agent Credentials & Stage Gates in `yggdrasil`**: Provision dedicated scoped credentials (`ygg codex login` or API keys) and mandatory human approval checkpoints before any `yggdrasil` branch merges to main.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 2 (R946) inflight + yggdrasil + pop-agent + claude-ready Architecture](../../../assets/github-ai-radar-2026-12-01-r2-r946-inflight-yggdrasil-popagent-claudeready.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Multi-Engine Readiness, Steering, PRINCE2 Orchestration & PR Timeline Selection"] --> B{"Primary Engineering Control Bottleneck?"}
    B -- "Pure cloud Issue-to-PR automation on GitHub Enterprise" --> C["Managed Cloud PaaS<br/>(GitHub Copilot Coding Agent + Merge Queue)"]
    B -- "Bloated >200-line CLAUDE.md or missing repo rules & hooks" --> D["shifulegend/claude-ready<br/>(MIT · ★119 · Read-Only Audit + Path-Scoped .claude/rules/ + Hooks)"]
    B -- "Opaque CLI agent turns needing live reasoning view & mid-turn cut-in" --> E["duzhenxun/pop-agent<br/>(MIT · ★163 · 5-Engine Zero-DB Local Web UI + Mid-Turn Steering)"]
    B -- "Multi-module projects needing PM decomposition & Claude/Codex cross-review" --> F["Motaghi/yggdrasil<br/>(MIT · ★103 · PRINCE2 Stage Gates + Cross-Family Paired Reviewer)"]
    B -- "Blind spots across open PRs, merge queues, slow CI chains & active agents" --> G["theexperiencecompany/inflight<br/>(★105 · Live PR-to-Prod Rail + Agent Timeline + p90 Forecasts)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph Day0_Setup["1. Repo Readiness & Guardrail Scaffolding"]
        CR["shifulegend/claude-ready (MIT)<br/>Read-Only Audit · Lean CLAUDE.md · Path-Scoped .claude/rules/"]
    end

    subgraph Interactive_Dev["2. 5-Engine Glass-Box Mid-Turn Steering"]
        CR --> POP["duzhenxun/pop-agent (MIT · 127.0.0.1:9090)<br/>pi / Codex / Claude / OpenCode / DSH · Live Thinking + Cut-In"]
    end

    subgraph Multi_Agent["3. PRINCE2 Conductor & Cross-Family Review"]
        POP --> YGG["Motaghi/yggdrasil v1.1.2 (MIT)<br/>L1 Session · PM/Lead/Worker + Cross-Family Reviewer · Tracker"]
    end

    subgraph Prod_Timeline["4. Live PR-to-Production Timeline Wall"]
        YGG --> INF["theexperiencecompany/inflight<br/>PR Lifecycle Rail · Local Agent Bar · Dashed ETA + p90 Amber Alert"]
    end
```

### 3.3 End-to-End Repo Scaffolding, Cross-Family Review & PR Timeline Sequence

```mermaid
sequenceDiagram
    participant Arch as Solution Architect / Tech Lead
    participant Ready as shifulegend/claude-ready
    participant Pop as duzhenxun/pop-agent (127.0.0.1)
    participant Ygg as Motaghi/yggdrasil (Claude + Codex)
    participant Inflight as theexperiencecompany/inflight

    Arch->>Ready: 1. Run /claude-ready for read-only manifest & config gap audit
    Ready-->>Arch: 2. Scaffold lean CLAUDE.md, path-scoped .claude/rules/ & .env* protection hooks
    Arch->>Ygg: 3. Launch multi-module initiative in L1 session with PRINCE2 approval gates
    Ygg->>Pop: 4. Workers execute in git worktrees; engineer monitors & cuts in mid-turn via pop-agent
    Ygg->>Ygg: 5. Cross-family Reviewer (Codex reviewing Claude) runs tests & logs to Tracker
    Ygg->>Inflight: 6. Push verified stacked PRs into CI checks and Merge Queue
    Inflight-->>Arch: 7. Render live PR rail, agent activity bar, longest job chain & "live in 33m" ETA
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `theexperiencecompany/inflight` (`★ 105`) | `Motaghi/yggdrasil` (`★ 103`) | `duzhenxun/pop-agent` (`★ 163`) | `shifulegend/claude-ready` (`★ 119`) | Managed Cloud PaaS (GitHub Copilot Agent + Merge Queue + Delivery Plans) | Commercial Engineering Analytics + Multi-Agent SaaS (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Live PR-to-production & active agent timeline board | PRINCE2 stage-gated multi-agent conductor (`v1.1.2`) | Zero-DB 5-engine local web UI with mid-turn steering | One-command `/claude-ready` repo audit & config scaffolder | Cloud-hosted PR coding agents & native merge queue | Per-seat engineering velocity & cloud agent SaaS |
| **Key Differentiator** | **Unifies PR stage rails, p90 slow alerts, live ETAs & local agent bars** | **Single L1 chat + PM/Lead/Worker + cross-family model review** | **Reads native JSONL on disk; cuts in mid-turn across 5 engines** | **Eliminates `>200`-line bloat; extracts fastest test commands** | Zero local setup; integrated enterprise RBAC | High per-seat fees; blind to local CLI agent sessions |
| **License** | `NONE` (internal reference only) | `MIT` | `MIT` | `MIT` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$308.00/mo` combined** (`$68.00` dashboard host + `2.4h` ops) | Included in `$308.00/mo` stack | Included in `$308.00/mo` stack | Included in `$308.00/mo` stack | `~$2,420.00/mo` (Enterprise seats + CI/Queue minutes) | **`$9,470.00/mo`** (`$5,120.00` SaaS seats + `43.5h` reruns/triage) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person AI Software Engineering Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial Engineering Delivery Intelligence SaaS + Commercial Multi-Agent Orchestration Seats + Manual Merge-Queue Babysitting, Full-Turn Agent Derailment Reruns & Manual Repo Config Authoring)**: **`$5,120.00`** monthly SaaS subscriptions + **`43.5h × $100.00/h = $4,350.00`** engineering triage, rerun, and setup labor = **`$9,470.00/mo`**.
>   - **Path C (Self-Hosted `theexperiencecompany/inflight` + `Motaghi/yggdrasil` + `duzhenxun/pop-agent` + `shifulegend/claude-ready` Stack)**: **`$68.00`** shared internal dashboard compute + **`2.4h × $100.00/h = $240.00`** stage-gate and rule template maintenance = **`$308.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,162.00/mo`** (**`96.75%`** TCO reduction).

| Evaluation Path | Engineering Analytics / Orchestration SaaS & Compute | Queue Triage, Full-Turn Rerun & Config Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Delivery Dashboards + Multi-Agent SaaS + Blind Terminal Runs** | `$5,120.00` | `43.5h` (`$4,350.00`) | **`$9,470.00`** | Baseline | Expensive per-seat meters; derailed turns waste full context windows |
| **Path B: Raw GitHub Actions Tabs + Single-Agent CLI + Bloated `CLAUDE.md` Copies** | `$1,310.00` | `18.8h` (`$1,880.00`) | **`$3,190.00`** | `-$6,280.00` (`-66.31%`) | No cross-family peer review, mid-turn steering, or live deploy ETA rails |
| **Path C: `inflight` + `yggdrasil` + `pop-agent` + `claude-ready` Stack** | **`$68.00`** | **`2.4h` (`$240.00`)** | **`$308.00`** | **`-$9,162.00` (`-96.75%`)** | **1-cmd repo setup + 5-engine mid-turn cut-in + PRINCE2 review + PR ETA wall** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Standardize Repo Onboarding with `/claude-ready`**: Run `shifulegend/claude-ready` in read-only audit mode across active repositories to refactor `>200`-line `CLAUDE.md` files into path-scoped `.claude/rules/` and enforce `.env*` read restrictions.
- [ ] **Enforce Loopback Security on `pop-agent`**: Keep `duzhenxun/pop-agent` bound to `127.0.0.1:9090` on developer workstations and use mid-turn cut-ins to correct agent reasoning before wrong edits propagate.
- [ ] **Configure Cross-Family Model Review in `yggdrasil`**: Set up `Motaghi/yggdrasil` so worker branches authored by one model family (e.g., Claude Code) are independently tested and reviewed by another family (e.g., OpenAI Codex) prior to stage-gate approval.
- [ ] **Deploy `inflight` strictly as an Internal Read-Only Telemetry Board**: Because `theexperiencecompany/inflight` has `NONE` license metadata, run it strictly as an internal read-only PR/queue dashboard and never bundle it into external customer deliverables.
