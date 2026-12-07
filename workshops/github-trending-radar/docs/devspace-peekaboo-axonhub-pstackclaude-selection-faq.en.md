# Cross-Agent Local Delegation Bridge (`Waishnav/devspace`), Focus-Safe macOS 15+ Window-Pinned UI Automation & MCP (`openclaw/Peekaboo`), Zero-Code Any-SDK Go AI Gateway (`looplj/axonhub`) & Pre-Translated 10+ Harness Formal Verification Skill Stack (`michael-denyer/pstack-claude`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 15 / Cumulative Round `R1079`)
> **Covered Repositories**: [`Waishnav/devspace`](https://github.com/Waishnav/devspace) (**`★ 5,590`**, `643 forks`, `MIT`, TypeScript: agent-agnostic local bridge connecting MCP hosts [`ChatGPT`, `Claude`, `Grok Bot`, `OpenClaw`, `Hermes`] to local coding agents [`Codex`, `Claude Code`, `OpenCode`, `Pi`, `Cursor`, `Copilot`, `Grok Build`] with cross-agent subagent delegation, isolated Git worktrees for parallel writers, interactive diff review cards, and **zero hidden agent loop or cloud service**) · [`openclaw/Peekaboo`](https://github.com/openclaw/Peekaboo) (**`★ 5,582`**, `426 forks`, `MIT`, Swift 6.2: OpenClaw's macOS 15+ CLI, menu-bar app, and MCP server [`v4.9.11` / `@steipete/peekaboo`] for screen capture, structured JSON accessibility maps with opaque element IDs, and `--window-id`-pinned background UI automation that **delivers semantic clicks and typing without stealing foreground focus**, requiring explicit `--allow-foreground` consent for foreground actions) · [`looplj/axonhub`](https://github.com/looplj/axonhub) (**`★ 5,525`**, `784 forks`, `Apache-2.0`, Go: all-in-one AI gateway translating any SDK [`OpenAI SDK`, `Anthropic SDK`, `Gemini SDK`] to `100+` LLMs across `10+` providers with **zero code changes**, `<100ms` automatic health failover, thread-level request timeline tracing, enterprise RBAC/quotas, and per-request input/output/cached token cost tracking) · [`michael-denyer/pstack-claude`](https://github.com/michael-denyer/pstack-claude) (**`★ 5,345`**, `517 forks`, `MIT`, JavaScript: `npx open-pstack` port of Lauren Tan's `pstack` skill stack across **10+ harnesses** [`Antigravity`, `Claude Code`, `Codex`, `Copilot`, `DeepSeek Harness`, `Gemini`, `Grok Build`, `Kimi Code`, `MiniMax Code`, `Muse`, `Pi`] that **pre-translates Cursor skill names at install time** to save runtime tokens, adds a `SessionStart` hook routing to `poteto-mode`, and includes `/create-formal-verification-skill` for TLA+, Lean, and Kani Rust proofs)
> **Core Enterprise Scenarios**: Enterprise engineering organizations operating multiple AI coding harnesses and macOS client apps face four recurring bottlenecks: **(1) conversational hosts (`ChatGPT`, `Claude`, `Hermes`) cannot safely delegate coding and review subtasks to local CLI subscriptions (`Codex`, `Claude Code`, `Copilot`) across isolated Git worktrees without routing source code through third-party cloud relays; (2) macOS UI automation scripts steal window focus or send blind `Cmd-W` chords that close the wrong hidden window; (3) teams mixing OpenAI and Anthropic SDKs across services must rewrite application code whenever switching model providers; and (4) standard unit tests miss concurrency race conditions while upstream Cursor `pstack` installs waste runtime tokens asking Claude Code to translate tool names on the fly**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To connect conversational MCP hosts (`ChatGPT`, `Claude`, `Hermes`, `OpenClaw`) to your real local checkout and let local coding CLIs (`Codex`, `Claude Code`, `Copilot`, `OpenCode`) delegate to each other as subagents in isolated Git worktrees** ➔ Select **[`Waishnav/devspace`](https://github.com/Waishnav/devspace) (`★ 5,590`, `643 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Runs 100% locally with zero hidden agent loops or cloud services—your top-level agent stays in charge while delegating parallel implementation or cross-review tasks to existing CLI subscriptions in separate Git worktrees.
2. **To automate macOS 15+ native apps and browsers in the background by pinning actions to an exact `--window-id` and opaque accessibility element IDs without stealing foreground focus** ➔ Select **[`openclaw/Peekaboo`](https://github.com/openclaw/Peekaboo) (`★ 5,582`, `426 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Built in Swift 6.2 (`v4.9.11`), `Peekaboo` maps running apps via `peekaboo see --app <App> --json`, delivers semantic clicks and typed input in the background to a pinned `--window-id`, closes windows via their own close button rather than blind `Cmd-W` chords, and requires explicit `--allow-foreground` consent before taking focus.
3. **To call `100+` LLMs from any SDK (`OpenAI`, `Anthropic`, `Gemini`) with zero code changes, `<100ms` automatic failover, thread-level timeline tracing, and cached-token cost accounting** ➔ Select **[`looplj/axonhub`](https://github.com/looplj/axonhub) (`★ 5,525`, `784 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Go-based protocol translation gateway that lets OpenAI SDK callers invoke Claude or Anthropic SDK callers invoke GPT transparently while enforcing enterprise RBAC, quotas, and granular input/output/cache token billing.
4. **To install pre-translated `pstack` workflows (`poteto-mode`) and formal verification skills (`/create-formal-verification-skill` for TLA+, Lean, and Rust Kani) across 10+ coding harnesses without runtime token translation waste** ➔ Select **[`michael-denyer/pstack-claude`](https://github.com/michael-denyer/pstack-claude) (`★ 5,345`, `517 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `npx open-pstack` detects every coding harness on your `PATH`, translates Cursor-specific skill names **before installation** (eliminating runtime token overhead and mapping errors), attaches a `SessionStart` hook for `poteto-mode`, and generates reusable formal verification skills for concurrency invariants.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud API Gateway + Cloud Coding Workspaces, Path B), and Commercial Multi-Model Gateways + Cloud Dev VMs (Path A)?

- **Four-Layer Open-Source Any-SDK Gateway, Cross-Agent Worktree Delegation, Pre-Translated Formal Verification Skills & macOS Background UIA Stack (Path C)**:
  1. **Zero-Code Any-SDK Gateway & `<100ms` Failover Layer ➔ `looplj/axonhub`**: Unifies OpenAI, Anthropic, and Gemini SDK traffic across `100+` models with thread-level tracing and cached-token cost tracking.
  2. **Local Cross-Agent Delegation & Git Worktree Layer ➔ `Waishnav/devspace`**: Lets top-level MCP hosts and local coding CLIs (`Codex`, `Claude Code`, `Copilot`, `OpenCode`) delegate subtasks across isolated Git worktrees.
  3. **Install-Time `pstack` & Formal Verification Layer ➔ `michael-denyer/pstack-claude`**: Routes tasks through `poteto-mode` at `SessionStart` and proves concurrency invariants via `/create-formal-verification-skill` (`TLA+`, `Lean`, `Kani`).
  4. **macOS 15+ Window-Pinned Background Verification Layer ➔ `openclaw/Peekaboo`**: Verifies macOS desktop and browser UIs in the background via `--window-id` without interrupting the developer's active window.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud API Gateway + Cloud Hosted Coding Workspaces** when your engineering team develops exclusively inside cloud Linux containers and does not need local multi-CLI delegation or macOS desktop UI verification (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **zero-code cross-SDK model switching, local multi-agent Git worktree delegation, pre-translated `pstack` + TLA+/Kani formal verification across 10+ harnesses, and focus-safe macOS 15+ background UI automation**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise engineering workflow?

1. **Stage 1 — Protocol-Unified AI Gateway (`looplj/axonhub`)**:
   - Deploy `axonhub` via Docker so every coding harness (`Claude Code`, `Codex`, `OpenCode`, `DeepSeek Harness`) routes its native OpenAI or Anthropic SDK traffic through a single RBAC-governed gateway with `<100ms` failover.
2. **Stage 2 — Pre-Translated Skills & Formal Verification (`michael-denyer/pstack-claude`)**:
   - Run `npx open-pstack` across engineer workstations to install pre-translated `pstack` skills, `poteto-mode` session hooks, and `/create-formal-verification-skill` into all detected harnesses.
3. **Stage 3 — Subagent Worktree Delegation & Background macOS Verification (`devspace` + `Peekaboo`)**:
   - Use `Waishnav/devspace` to let the orchestrating agent delegate coding and review tasks across isolated Git worktrees, then verify the running macOS app in the background with `openclaw/Peekaboo` pinned to `--window-id`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Pin Exact `--window-id`s and Fresh Non-Dialog Snapshots in `openclaw/Peekaboo`**: Never let background agents send targetless key chords (`Cmd-W`); always inspect window IDs (`peekaboo window list --app <App> --json`) and pin actions with `--window-id` so automation stays in the background without stealing focus or closing the wrong window.
  2. **Install Pre-Translated `open-pstack` Rather Than Upstream Runtime-Translated Skills**: Upstream Cursor `pstack` requires Claude Code to translate Cursor tool names at runtime on every turn; always use `michael-denyer/pstack-claude` (`npx open-pstack`) so translation happens deterministically once at install time.
  3. **Isolate Parallel Writers via `Waishnav/devspace` Git Worktrees**: Whenever an orchestrator delegates concurrent code modifications to multiple subagents (`Codex` + `Claude Code`), enforce per-writer Git worktree isolation in `devspace` before surfacing the diff review card.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 15 (R1079) DevSpace + OpenClaw Peekaboo + AxonHub + pstack-claude Architecture](../../../assets/github-ai-radar-2026-12-07-r15-r1079-devspace-peekaboo-axonhub-pstackclaude.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Local Agent Delegation, macOS Background UIA, Any-SDK Gateway & Formal Verification Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Cloud-only Linux containers without local CLI delegation or macOS UI verification" --> C["Select Cloud Managed PaaS<br/>(Cloud API Gateway + Cloud Hosted Coding Workspaces)"]
    B -- "Bridge ChatGPT/Claude/Hermes to local checkout & delegate across Codex/CC worktrees" --> D["Select Waishnav/devspace<br/>(MIT · ★5,590 · Zero-Cloud Local MCP Bridge & Subagent Delegation)"]
    B -- "Automate macOS 15+ apps in background pinned to --window-id without stealing focus" --> E["Select openclaw/Peekaboo<br/>(MIT · ★5,582 · Swift 6.2 v4.9.11 Background UIA & DevTools MCP)"]
    B -- "Call 100+ LLMs from any SDK with zero code changes, <100ms failover & cost tracing" --> F["Select looplj/axonhub<br/>(Apache-2.0 · ★5,525 · Go Any-SDK Gateway, RBAC & Token Ledger)"]
    B -- "Install pre-translated pstack poteto-mode & TLA+/Lean/Kani proofs across 10+ harnesses" --> G["Select michael-denyer/pstack-claude<br/>(MIT · ★5,345 · npx open-pstack Install-Time Translation & Proofs)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Gateway["1. Zero-Code Any-SDK Gateway"]
        AXON["looplj/axonhub (Apache-2.0 · ★5.5k)<br/>Any SDK ➔ 100+ LLMs · &lt;100ms Failover · Cached Token Ledger"]
    end

    subgraph Delegation["2. Cross-Agent Worktree Bridge"]
        AXON --> DEV["Waishnav/devspace (MIT · ★5.5k)<br/>MCP Host Tunnel · Codex/Claude Code/Copilot Subagent Worktrees"]
    end

    subgraph Skills["3. Pre-Translated pstack &amp; Proofs"]
        DEV --> PST["michael-denyer/pstack-claude (MIT · ★5.3k)<br/>open-pstack across 10+ Harnesses · poteto-mode · TLA+/Lean/Kani"]
    end

    subgraph MacOSQA["4. macOS Background UIA &amp; MCP"]
        PST --> PEEK["openclaw/Peekaboo (MIT · ★5.5k)<br/>Swift 6.2 v4.9.11 · --window-id Background Input · DevTools 1.15"]
    end
```

### 3.3 End-to-End Cross-SDK Routing, Subagent Worktree Delegation, Formal Verification & macOS Background Verification Sequence

```mermaid
sequenceDiagram
    participant Host as Architect / Conversational Host (ChatGPT / Claude / Hermes)
    participant Dev as Waishnav/devspace (Local Worktree Bridge)
    participant Pst as michael-denyer/pstack-claude (poteto-mode & Formal Verify)
    participant Axon as looplj/axonhub (Go Any-SDK Gateway)
    participant Peek as openclaw/Peekaboo (macOS Background UIA)

    Host->>Dev: 1. Dispatch concurrent feature implementation & macOS client verification
    Dev->>Pst: 2. Spawn Claude Code & Codex subagents in isolated Git worktrees (SessionStart -> poteto-mode)
    Pst->>Axon: 3. Route native OpenAI/Anthropic SDK calls through AxonHub with <100ms failover & cost logging
    Pst->>Pst: 4. Run /create-formal-verification-skill (TLA+/Lean/Kani) on critical concurrency state
    Dev->>Peek: 5. Verify running macOS app in background pinned to --window-id & return diff review card
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `Waishnav/devspace` (`★ 5,590`) | `openclaw/Peekaboo` (`★ 5,582`) | `looplj/axonhub` (`★ 5,525`) | `michael-denyer/pstack-claude` (`★ 5,345`) | Cloud Managed PaaS (`Cloud Gateway + Cloud DevBox`) | Commercial Gateway SaaS + Cloud VMs (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Agent-agnostic local MCP bridge & cross-CLI subagent worktree delegator | macOS 15+ window-pinned background UI automation CLI, app & MCP | Go any-SDK to `100+` LLM protocol gateway, tracer & cost controller | Pre-translated `pstack` & formal verification skill stack for 10+ harnesses | Managed cloud API gateway & cloud container workspaces | Metered commercial AI gateway SaaS + remote cloud VMs |
| **Key Quantified Metric** | **`★ 5,590`; `7+` coding CLIs as subagents + Git worktrees** | **`★ 5,582`; Swift 6.2 `v4.9.11` background `--window-id` pinning** | **`★ 5,525` (`784 forks`); `100+` LLMs & `<100ms` auto-failover** | **`★ 5,345`; `10+` harnesses + install-time skill translation** | 99.9% SLA, managed IAM, elastic cloud Linux containers | SDK lock-in rewrites, focus-stealing UI flakiness, no TLA+/Kani |
| **Best-Fit Scenario** | Letting ChatGPT/Claude/Hermes orchestrate local Codex & Claude Code | Focus-safe background macOS 15+ app & browser UI verification | Zero-code SDK switching, thread-level tracing & cached-token FinOps | Running `poteto-mode` & TLA+/Lean/Kani proofs across 10+ harnesses | Cloud-only Linux web engineering teams | Teams paying commercial gateway markups and manual QA hours |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` Go gateway pod + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,400.00` SaaS/VMs + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`Waishnav/devspace` `★ 5,590`, `openclaw/Peekaboo` `★ 5,582`, `looplj/axonhub` `★ 5,525`, and `michael-denyer/pstack-claude` `★ 5,345`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `Waishnav/devspace`'s cross-agent subagent delegation and Git worktree isolation, `openclaw/Peekaboo` `v4.9.11`'s `--window-id` background delivery and Chrome DevTools MCP `1.15.0`, `looplj/axonhub`'s `<100ms` automatic failover across `100+` LLMs, and `michael-denyer/pstack-claude`'s install-time Cursor skill translation and `/create-formal-verification-skill` are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise multi-harness AI engineering and macOS QA team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Gateway SaaS & Cloud VM Spend | Monthly SDK Rewrite, Focus-Stealing UI Flakiness & Concurrency Triage Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Gateway SaaS + Cloud Dev VMs + Manual Triage** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud API Gateway + Cloud Workspaces`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`devspace` + `Peekaboo` + `axonhub` + `pstack-claude`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`devspace` Parallel Subagent Git Worktree Isolation]** Ensure parallel coding subagents delegated through `Waishnav/devspace` operate in isolated Git worktrees and surface diff review cards before merging.
- [ ] **[`Peekaboo` `--window-id` Background Pinning & Explicit Foreground Consent]** Pin all macOS 15+ UI automation runs in `openclaw/Peekaboo` to an explicit `--window-id` with fresh snapshots, requiring `--allow-foreground` only when focus changes are intentional.
- [ ] **[`axonhub` Any-SDK Protocol Translation & `<100ms` Failover]** Route heterogeneous OpenAI, Anthropic, and Gemini SDK clients through `looplj/axonhub` with `<100ms` automatic health failover and cached-token cost tracking enabled.
- [ ] **[`open-pstack` Install-Time Translation & Formal Verification Skills]** Deploy `michael-denyer/pstack-claude` via `npx open-pstack` to pre-translate Cursor skills at install time and run `/create-formal-verification-skill` on concurrency-sensitive modules.
