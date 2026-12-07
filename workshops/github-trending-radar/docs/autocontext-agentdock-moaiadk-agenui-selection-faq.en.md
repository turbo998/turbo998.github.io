# Recursive Self-Improving Playbook Harness (`greyhaven-ai/autocontext`), Multi-Device MCP Runtime (`uvwt/agentdock`), SPEC-Driven Factory Mode & `Claude×GLM` Harness (`modu-ai/moai-adk`) & 120fps Native iOS/Android/HarmonyOS A2UI Renderer (`AGenUI/AGenUI`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 34 / Cumulative Round `R1098`)
> **Covered Repositories**: [`greyhaven-ai/autocontext`](https://github.com/greyhaven-ai/autocontext) (**`★ 1,333`**, `112 forks`, `Apache-2.0`, Python: recursive self-improving agent harness [`uv tool install autocontext==0.19.1`] that runs agent goals against evaluations, retains verified lessons, discards dead ends, and outputs reusable **playbooks, traces, reports, datasets, and local-model training artifacts** gated by a separate Confirmation Gate) · [`uvwt/agentdock`](https://github.com/uvwt/agentdock) (**`★ 1,313`**, `174 forks`, `Apache-2.0`, Go: secure multi-device MCP runtime [`ghcr.io/uvwt/agentdock`] connecting ChatGPT, Claude, or Codex from a single conversation to local Macs, LAN servers, cloud VPS hosts, and containers for controlled file, command, Git, Skill, and browser operations without burning dedicated cloud coding quotas) · [`modu-ai/moai-adk`](https://github.com/modu-ai/moai-adk) (**`★ 1,266`**, `223 forks`, `Apache-2.0`, Go: single-binary zero-dependency SPEC-driven [`plan/run/sync`] harness for Claude Code supporting 16 languages, **TRUST 5** quality gates, **`v3.2 Factory Mode`** [1 queue-watching Leader `moai cc -f` / `moai glm -f` + N numbered worker Lanes `-l` carrying whole cards through `plan -> run -> sync` with up to 10 worktree-isolated `Agent()` subagents per lane], and **`Claude × GLM` multi-LLM cost control**) · [`AGenUI/AGenUI`](https://github.com/AGenUI/AGenUI) (**`★ 1,262`**, `177 forks`, `Apache-2.0`, C++: Amap [`genui.amap.com`] open-source **`120 fps` native Generative UI SDK [`v1.10.0`]** for **iOS `13+`, Android `API 21+`, and HarmonyOS NEXT `API 17+`**, fully implementing Google's **`A2UI v0.9` protocol** [`github.com/google/A2UI`] over a shared C++ core engine)
> **Core Enterprise Scenarios**: Enterprise engineering and mobile AI teams face four recurring bottlenecks: **(1) agents repeatedly hit the same dead ends across runs because successful trajectories are never distilled into validated playbooks or fine-tuning datasets; (2) coordinating code changes across a local laptop, a LAN build host, and a cloud staging container requires manual SSH juggling or consumes expensive cloud coding quotas; (3) long SPEC sessions bloat a single context window until `/clear` wipes critical state or single-account 429 rate limits halt progress; and (4) WebView-based mobile generative UI stutters during streaming and forces teams to maintain three separate card engines for iOS, Android, and HarmonyOS NEXT**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To turn repeated agent runs into a self-improving flywheel that keeps verified lessons, discards dead ends, and emits reusable playbooks, datasets, and training artifacts** ➔ Select **[`greyhaven-ai/autocontext`](https://github.com/greyhaven-ai/autocontext) (`★ 1,333`, `112 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Evaluates candidate strategies on bounded practice budgets and enforces a separate confirmation gate before promoting playbooks or checkpoints to the next iteration.
2. **To give ChatGPT, Claude, or Codex secure, controlled MCP access to local machines, LAN hosts, remote servers, and containers from a single conversation** ➔ Select **[`uvwt/agentdock`](https://github.com/uvwt/agentdock) (`★ 1,313`, `174 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Multi-instance Go MCP runtime covering file, command, Git, Skill, and browser execution across devices in the real environment without consuming dedicated cloud coding quotas.
3. **To run parallel SPEC-driven `plan -> run -> sync` cards across isolated worker lanes (`v3.2 Factory Mode`) with `TRUST 5` quality gates and `Claude × GLM` multi-LLM cost routing** ➔ Select **[`modu-ai/moai-adk`](https://github.com/modu-ai/moai-adk) (`★ 1,266`, `223 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Uses a cheap queue-watching leader (`moai glm -f`) and numbered worker lanes (`moai cc -l` / `moai glm -l`) that carry one card end-to-end in isolated Git worktrees and clear context cleanly before taking the next card.
4. **To render streaming LLM Generative UI at `120 fps` using native system controls across iOS (`13+`), Android (`API 21+`), and HarmonyOS NEXT (`API 17+`) via Google's `A2UI v0.9` protocol** ➔ Select **[`AGenUI/AGenUI`](https://github.com/AGenUI/AGenUI) (`★ 1,262`, `177 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Shared C++ core engine paired with native iOS/Android/HarmonyOS rendering layers (`v1.10.0`) that incrementally draw interactive cards, forms, lists, and media players as LLM tokens stream in.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Fleet Manager + Managed Eval Studio + Hosted Mobile BFF, Path B), and Repeated Dead-Ends + Manual Multi-Host SSH + Context-Bloated Sessions + Tri-Platform Mobile Rewrites (Path A)?

- **Four-Layer Open-Source SPEC Factory Lane Orchestration, Multi-Device MCP Execution, Autocontext Playbook Flywheel & Native 120fps Mobile A2UI Stack (Path C)**:
  1. **SPEC Factory Lane & `Claude × GLM` Cost-Control Layer ➔ `modu-ai/moai-adk`**: Dispatches backlog cards from a lightweight GLM leader (`moai glm -f`) to isolated Claude/GLM worker lanes (`plan -> run -> sync`) with `TRUST 5` quality gates.
  2. **Multi-Device Controlled MCP Execution Layer ➔ `uvwt/agentdock`**: Executes file, Git, shell, Skill, and browser operations across local workstations, LAN servers, and cloud containers from one session.
  3. **Recursive Evaluation & Playbook Distillation Layer ➔ `greyhaven-ai/autocontext`**: Evaluates task runs, prunes dead ends, and persists verified playbooks and datasets behind a confirmation gate.
  4. **Tri-Platform Native `120 fps` Generative UI Layer ➔ `AGenUI/AGenUI`**: Renders streaming `A2UI v0.9` component payloads natively across iOS, Android, and HarmonyOS NEXT.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Fleet Manager + Managed Eval Studio + Hosted Mobile BFF** when all workloads run on homogeneous cloud VMs and mobile apps only embed static WebViews (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you need **`moai-adk` Factory Mode lanes (`Claude × GLM`), multi-host `AgentDock` MCP orchestration, `autocontext` recursive playbook distillation, and `120 fps` native iOS/Android/HarmonyOS `A2UI v0.9` rendering (`AGenUI`)**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four components integrate into an enterprise engineering and mobile AI delivery pipeline?

1. **Stage 1 — Factory Mode SPEC Queue & Lane Dispatch (`modu-ai/moai-adk`)**:
   - Queue feature cards via `/moai gtd`; the `moai glm -f` leader assigns each card whole to an available `moai cc -l` lane that spawns up to 10 worktree-isolated `Agent()` subagents across `plan -> run -> sync`.
2. **Stage 2 — Cross-Machine Execution & Playbook Distillation (`uvwt/agentdock` + `greyhaven-ai/autocontext`)**:
   - Agents operate local dev machines and remote staging containers through `AgentDock` MCP while `autocontext` scores outcomes and updates verified playbooks for future runs.
3. **Stage 3 — Streaming Native Mobile Delivery (`AGenUI/AGenUI`)**:
   - Backend agents stream Google `A2UI v0.9` component trees to iOS, Android, and HarmonyOS NEXT clients powered by `AGenUI`'s shared C++ core at `120 fps`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Never Open Guessed SQLite Paths Directly in `modu-ai/moai-adk`**: Always query `moai paths`, `moai todo list --json`, and `moai factory status` instead of running `sqlite3` on guessed paths (which creates empty files and breaks WAL state); bring up the first `-l` lane and verify output before launching additional lanes.
  2. **Keep Practice Selection and the Confirmation Gate Strictly Separate in `greyhaven-ai/autocontext`**: Ensure candidate playbooks and weight/context edits are frozen before running the final confirmation gate so search noise never leaks into production playbooks.
  3. **Wire the Shared `ImageLoader` on iOS in `AGenUI/AGenUI` (`v1.10.0+`)**: Register your host app's `ImageLoader` so background and local asset loads obey host caching/cropping policies and cancel cleanly on component deallocation.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 34 (R1098) Autocontext + AgentDock + MoAI-ADK + AGenUI Architecture](../../../assets/github-ai-radar-2026-12-07-r34-r1098-autocontext-agentdock-moaiadk-agenui.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Recursive Playbook Harness, Multi-Host MCP, SPEC Factory Lanes & Native Mobile A2UI Selection"] --> B{"What is your primary architectural bottleneck?"}
    B -- "Cloud-only homogeneous VMs & simple mobile WebViews" --> C["Select Cloud Managed PaaS<br/>(Cloud Fleet Manager + Managed Eval Studio + Mobile WebView BFF)"]
    B -- "Distill verified playbooks, traces & datasets across recursive agent runs" --> D["Select greyhaven-ai/autocontext<br/>(Apache-2.0 · ★1,333 · v0.19.1 · Practice Search + Confirmation Gate)"]
    B -- "Operate local Mac, LAN host, cloud VPS & containers from one MCP chat" --> E["Select uvwt/agentdock<br/>(Apache-2.0 · ★1,313 · Multi-Device Go MCP Runtime · Saves Cloud Quota)"]
    B -- "Run SPEC plan->run->sync across Leader + N Lanes with Claude×GLM cost control" --> F["Select modu-ai/moai-adk<br/>(Apache-2.0 · ★1,266 · v3.2 Factory Mode · TRUST 5 & Isolated Worktrees)"]
    B -- "Render Google A2UI v0.9 streaming Generative UI natively at 120fps on iOS/Android/HarmonyOS" --> G["Select AGenUI/AGenUI<br/>(Apache-2.0 · ★1,262 · Amap v1.10.0 · Shared C++ Core Engine)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Factory["1. MoAI v3.2 SPEC Factory Lanes"]
        MOAI["modu-ai/moai-adk (★1.2k · Apache-2.0)<br/>GLM Leader + Claude Lanes · plan➔run➔sync · TRUST 5"]
    end

    subgraph MultiHost["2. AgentDock Multi-Device MCP"]
        MOAI --> DOCK["uvwt/agentdock (★1.3k · Apache-2.0)<br/>Local Mac + LAN Server + Cloud VPS &amp; Containers"]
    end

    subgraph Evolution["3. Autocontext Recursive Flywheel"]
        DOCK --> AUTO["greyhaven-ai/autocontext (★1.3k · Apache-2.0)<br/>Practice Eval + Confirmation Gate ➔ Playbooks &amp; Datasets"]
    end

    subgraph MobileUI["4. AGenUI 120fps Native Mobile Renderer"]
        AUTO --> AGEN["AGenUI/AGenUI (★1.2k · Apache-2.0)<br/>C++ Core · Google A2UI v0.9 ➔ iOS / Android / HarmonyOS"]
    end
```

### 3.3 End-to-End `MoAI` Factory Dispatch, `AgentDock` Multi-Host Execution, `Autocontext` Playbook Gate & `AGenUI` 120fps Streaming Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer / Mobile User
    participant Moai as modu-ai/moai-adk (Leader moai glm -f + Lanes)
    participant Dock as uvwt/agentdock (Multi-Device MCP Runtime)
    participant Auto as greyhaven-ai/autocontext (Eval & Playbook Engine)
    participant Agen as AGenUI/AGenUI (iOS/Android/HarmonyOS 120fps)

    Eng->>Moai: 1. Enqueue SPEC card (/moai gtd); GLM Leader assigns whole card to free Claude Lane
    Moai->>Dock: 2. Lane subagents execute plan -> run -> sync across local Mac & remote VPS via AgentDock MCP
    Dock->>Auto: 3. Autocontext evaluates traces, prunes dead ends & promotes verified Playbook via Confirmation Gate
    Auto->>Agen: 4. Stream Google A2UI v0.9 JSON to AGenUI C++ core for 120fps native rendering on iOS/Android/HarmonyOS
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `greyhaven-ai/autocontext` (`★ 1,333`) | `uvwt/agentdock` (`★ 1,313`) | `modu-ai/moai-adk` (`★ 1,266`) | `AGenUI/AGenUI` (`★ 1,262`) | Cloud Managed PaaS (`Cloud Fleet + Eval Studio`) | Dead-End Loops + Manual SSH + 3-OS UI Rewrites (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Recursive self-improving agent harness emitting playbooks & datasets | Secure multi-device MCP runtime across local PCs, servers & containers | SPEC-driven `plan/run/sync` Factory Mode & `Claude×GLM` Go harness | Native `120 fps` `A2UI v0.9` Generative UI renderer for iOS/Android/HarmonyOS | Cloud VM manager, hosted eval dashboard & mobile WebView wrapper | Unlearned agent retries, manual SSH copy-paste, bloated contexts & 3x UI code |
| **Key Quantified Metric** | **`★ 1,333`; `v0.19.1` Playbooks + separate Confirmation Gate** | **`★ 1,313`; `1` chat controls N hosts/containers + `0` cloud quota burn** | **`★ 1,266`; `v3.2` `1` Leader + `N` Lanes × `10` worktree subagents** | **`★ 1,262`; `3` native mobile OSes (`iOS/Android/HarmonyOS`) at `120 fps`** | 99.9% SLA, cloud-hosted console | 429 rate-limit stalls, context bloat & lagging mobile WebViews |
| **Best-Fit Scenario** | Turning recurring agent tasks into validated playbooks & SFT datasets | Operating local dev machines, LAN servers & cloud VPS from one AI chat | Parallel SPEC card execution with automatic per-card context clearing | High-frame-rate streaming Generative UI across iOS, Android & HarmonyOS NEXT | Homogeneous cloud-only web workloads | Teams repeating agent mistakes and maintaining 3 separate mobile UI stacks |
| **License** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS + Manual Rewrites |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` relay/eval node + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,500.00/mo`** (`$5,250.00` SaaS/quotas + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`greyhaven-ai/autocontext` `★ 1,333`, `uvwt/agentdock` `★ 1,313`, `modu-ai/moai-adk` `★ 1,266`, and `AGenUI/AGenUI` `★ 1,262`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `greyhaven-ai/autocontext`'s (`v0.19.1`) playbook/dataset generation and confirmation gates, `uvwt/agentdock`'s multi-device MCP orchestration, `modu-ai/moai-adk`'s (`v3.2`) Factory Mode (`Leader + N Lanes`, up to `10` `Agent()` subagents per lane, `TRUST 5` gates, `Claude×GLM` routing, `16` languages), and `AGenUI/AGenUI`'s (`v1.10.0`) shared C++ core, Google `A2UI v0.9` implementation, and `120 fps` native rendering across iOS `13+`, Android `API 21+`, and HarmonyOS NEXT `API 17+` are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise self-improving agent, multi-host MCP, SPEC factory, and mobile A2UI team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Frontier Quota Overages, Bastion SaaS & Mobile Tooling Spend | Monthly Dead-End Retries, Multi-Host SSH Ops & 3-OS UI Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Dead-End Retries + Manual SSH + Context Bloat + 3-OS Rewrites** | `$5,250.00` | `42.5h` | `$4,250.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Fleet + Eval Studio + Mobile BFF`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`autocontext` + `agentdock` + `moai-adk` + `AGenUI`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`greyhaven-ai/autocontext` Practice vs. Confirmation Gate Separation]** Run `autocontext` (`0.19.1`) with strict separation between practice search budgets and the confirmation gate before promoting playbooks or datasets.
- [ ] **[`uvwt/agentdock` Code-Signed Multi-Device MCP Scoping]** Deploy signed `AgentDock` binaries/containers across local machines, LAN hosts, and cloud VPS instances with per-host filesystem and command boundaries.
- [ ] **[`modu-ai/moai-adk` `v3.2 Factory Mode` Leader/Lane Topology & CLI Inspection]** Use `moai glm -f` for the queue-watching leader and `moai cc -l` for worker lanes, inspecting state exclusively via `moai paths` and `moai factory status`.
- [ ] **[`AGenUI/AGenUI` Google `A2UI v0.9` Streaming & Shared `ImageLoader`]** Standardize mobile generative UI payloads on `A2UI v0.9` and wire `AGenUI` (`v1.10.0+`) with the host `ImageLoader` across iOS, Android, and HarmonyOS NEXT.
