# Official Google ADK for TypeScript (`google/adk-js`), 2-Way Visual & TypeScript Agent Builder (`inkeep/agents`), YAML Agent Koordination Topology (`nrslib/takt`) & 5-Surface Adaptive Browser Review UI (`tomasz-tomczyk/crit`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 32 / Cumulative Round `R1096`)
> **Covered Repositories**: [`google/adk-js`](https://github.com/google/adk-js) (**`★ 1,518`**, `278 forks`, `Apache-2.0`, TypeScript: official Google code-first **Agent Development Kit [ADK] for TypeScript** [`npm: @google/adk`] shipping **ESM, CommonJS, and browser web bundles**, **Zod v3 and v4 compile-time tool schemas**, sequential/parallel/loop/routed multi-agent workflows, **A2A protocol** delegation, and `adk create / run / web / deploy cloud_run` CLI commands) · [`inkeep/agents`](https://github.com/inkeep/agents) (**`★ 1,507`**, `185 forks`, TypeScript: multi-agent platform with **full 2-way sync between a No-Code Visual Builder and a code-first TypeScript SDK [`@inkeep/agents-sdk`]**, MCP credential management, dynamic chat UI components, MCP/A2A/Vercel SDK API triggers, and OpenTelemetry traces) · [`nrslib/takt`](https://github.com/nrslib/takt) (**`★ 1,503`**, `122 forks`, `MIT`, TypeScript: **TAKT Agent Koordination Topology** CLI defining repeatable `plan -> implement -> review -> fix` loops, step-specific personas/policies/knowledge/output contracts, human checkpoints, and isolated Git worktrees in YAML across `Claude Code`, `Claude SDK`, `Codex SDK`, `OpenCode SDK`, and `Pi SDK`) · [`tomasz-tomczyk/crit`](https://github.com/tomasz-tomczyk/crit) (**`★ 1,389`**, `146 forks`, `MIT`, Go: single-binary local browser review tool [`brew install crit`] providing adaptive click-to-comment UIs across **5 output surfaces**—**`crit plan.md` [Markdown], `crit` [Git diffs], `crit http://localhost:3000` [live proxied web app], `crit landing.html` [static HTML], and `crit arch.excalidraw` [comments pinned directly to Excalidraw shapes]**)
> **Core Enterprise Scenarios**: Enterprise full-stack TypeScript, product-engineering collaboration, and agentic workflow teams face four recurring bottlenecks: **(1) non-technical domain experts prototype agents in no-code canvases that engineers must rewrite from scratch in TypeScript because there is no 2-way sync; (2) full-stack TypeScript teams want an official Google ADK that runs in both Node.js and the browser with Zod v3/v4 type inference and A2A support; (3) developers waste hours manually babysitting `plan -> implement -> review -> fix` loops across coding CLIs without step-scoped output contracts; and (4) reviewing an agent's Excalidraw architecture diagram or running `localhost:3000` web app via plain text prompts forces awkward verbal descriptions instead of clicking the exact shape or DOM element**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To build code-first TypeScript multi-agent systems that run in both Node.js and the browser with Zod v3/v4 tool schemas, A2A delegation, and one-command Cloud Run deployment** ➔ Select **[`google/adk-js`](https://github.com/google/adk-js) (`★ 1,518`, `278 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Official Google `@google/adk` package supporting sequential, parallel, loop, and routed agent hierarchies, built-in Google Search/Maps/Vertex AI Search/MCP tools, and interactive `adk web` debugging.
2. **To let non-technical domain teams and TypeScript engineers co-author the exact same multi-agent system with full 2-way sync between a drag-and-drop Visual Builder and `@inkeep/agents-sdk`** ➔ Select **[`inkeep/agents`](https://github.com/inkeep/agents) (`★ 1,507`, `185 forks`, TypeScript)**.
   - **Plain-English Mechanism**: Edits in the visual canvas update TypeScript code and vice versa, backed by MCP credential management, A2A/MCP/Vercel SDK triggers, and OpenTelemetry observability.
3. **To automate `plan -> implement -> review -> fix` coding loops in YAML with step-scoped personas, policies, output contracts, human checkpoints, and isolated Git worktrees** ➔ Select **[`nrslib/takt`](https://github.com/nrslib/takt) (`★ 1,503`, `122 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `TAKT` orchestrates `Claude Code`, `Claude SDK`, `Codex SDK`, `OpenCode SDK`, and `Pi SDK` through explicit phase transitions and output contracts so you stop babysitting coding agents.
4. **To review an agent's Markdown plans, Git diffs, live `localhost:3000` web apps, static HTML, and `.excalidraw` diagrams in the browser by clicking exact lines, elements, or shapes to leave inline comments** ➔ Select **[`tomasz-tomczyk/crit`](https://github.com/tomasz-tomczyk/crit) (`★ 1,389`, `146 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Single Go binary (`brew install crit`) that adapts its review canvas to the artifact type—including proxying live localhost servers and pinning comments directly onto Excalidraw diagram shapes.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Studio Low-Code Builder + Managed Cloud Run, Path B), and Disconnected No-Code Prototypes + Manual Loop Babysitting + Verbal UI Feedback (Path A)?

- **Four-Layer Open-Source 2-Way Visual/TS Agent Builder, Official Google TS/A2A Runtime, TAKT YAML Workflow Topology & Crit 5-Surface Adaptive Review Stack (Path C)**:
  1. **Cross-Functional 2-Way Sync Authoring Layer ➔ `inkeep/agents`**: Synchronizes drag-and-drop visual agent graphs with version-controlled `@inkeep/agents-sdk` TypeScript code.
  2. **Browser & Node.js TypeScript Multi-Agent Runtime Layer ➔ `google/adk-js`**: Executes Zod-validated tools and sequential/parallel/loop/A2A agent workflows via `@google/adk`.
  3. **YAML Phase-Contract & Fix-Loop Orchestration Layer ➔ `nrslib/takt`**: Runs `plan -> implement -> review -> fix` workflows in isolated Git worktrees with step-scoped personas and output contracts.
  4. **5-Surface Adaptive Human Review Layer ➔ `tomasz-tomczyk/crit`**: Renders inline click-to-comment review UIs for `plan.md`, Git diffs, live `localhost:3000` apps, static HTML, and `.excalidraw` architecture diagrams.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Studio Low-Code Builder + Managed Cloud Run** when non-technical teams build standalone FAQ bots that never need TypeScript SDK sync or Git worktree automation (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **bidirectional Visual Builder `<->` TypeScript SDK sync (`Inkeep`), official browser/server `@google/adk`, repeatable YAML `plan->fix` topologies (`TAKT`), and pinned visual comments on live web apps and Excalidraw diagrams (`Crit`)**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise product and engineering workflow?

1. **Stage 1 — Collaborative Agent Design (`inkeep/agents` + `google/adk-js`)**:
   - Product managers sketch sub-agent flows in `Inkeep`'s Visual Builder while engineers refine Zod v3/v4 tool schemas and A2A integrations in `@inkeep/agents-sdk` and `@google/adk`.
2. **Stage 2 — Automated YAML Implementation Loop (`nrslib/takt`)**:
   - Queue feature tasks in `TAKT` so `Claude Code`, `Codex SDK`, or `Pi SDK` executes `plan -> implement -> review -> fix` steps inside isolated Git worktrees.
3. **Stage 3 — Multi-Surface Visual Sign-Off (`tomasz-tomczyk/crit`)**:
   - At `TAKT` human checkpoints, open `crit plan.md`, `crit arch.excalidraw`, `crit http://localhost:3000`, and `crit` (Git diff) to pin contextual review comments directly onto shapes, DOM elements, and code lines for the agent to resolve.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Enforce Compile-Time and Runtime Tool Validation with Zod v3/v4 in `google/adk-js`**: Always define tool parameters using Zod schemas in `@google/adk` so invalid LLM tool arguments are caught deterministically before execution.
  2. **Bound `nrslib/takt` `review -> fix` Loops with Explicit Output Contracts and Retry Caps**: Configure strict step-specific output contracts and maximum loop counts in `TAKT` YAML definitions so failing tests escalate to a human checkpoint rather than looping indefinitely.
  3. **Use `crit arch.excalidraw` and `crit http://localhost:3000` for Spatial/UI Feedback**: Instead of describing visual defects in chat prose, pin comments directly on Excalidraw shapes and proxied localhost DOM elements via `crit` so the coding agent receives exact target coordinates/selectors.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 32 (R1096) Google ADK JS + Inkeep Agents + TAKT + Crit Architecture](../../../assets/github-ai-radar-2026-12-07-r32-r1096-adkjs-inkeepagents-takt-crit.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Google TS ADK, 2-Way Visual/TS Builder, YAML Fix-Loop Topology & 5-Surface Review Selection"] --> B{"What is your primary collaboration & workflow requirement?"}
    B -- "Non-technical standalone bots without TypeScript Git CI/CD" --> C["Select Cloud Managed PaaS<br/>(Cloud Studio Low-Code Builder + Managed Cloud Run)"]
    B -- "Code-first TypeScript agents in Node.js & browser with Zod v3/v4 & A2A" --> D["Select google/adk-js<br/>(Apache-2.0 · ★1,518 · Official @google/adk · ESM/CJS/Web + adk web)"]
    B -- "Full 2-way sync between No-Code Visual Builder & TypeScript SDK" --> E["Select inkeep/agents<br/>(★1,507 · Visual Canvas <-> @inkeep/agents-sdk + MCP/A2A/OTel)"]
    B -- "Repeatable YAML plan->implement->review->fix loops in isolated Git worktrees" --> F["Select nrslib/takt<br/>(MIT · ★1,503 · TAKT Topology · Step Personas, Policies & Contracts)"]
    B -- "Pin review comments directly on plan.md, diffs, localhost:3000 & .excalidraw" --> G["Select tomasz-tomczyk/crit<br/>(MIT · ★1,389 · Single Go Binary · 5-Surface Adaptive Review UI)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Builder["1. 2-Way Visual &amp; TS Builder"]
        INKP["inkeep/agents (★1.5k)<br/>No-Code Canvas &lt;-&gt; @inkeep/agents-sdk 2-Way Sync · OTel Traces"]
    end

    subgraph Runtime["2. Google ADK TypeScript Runtime"]
        INKP --> ADKJS["google/adk-js (Apache-2.0 · ★1.5k)<br/>@google/adk · Node.js &amp; Browser · Zod v3/v4 · A2A Protocol"]
    end

    subgraph Topology["3. TAKT YAML Loop Topology"]
        ADKJS --> TAKT["nrslib/takt (MIT · ★1.5k)<br/>plan➔implement➔review➔fix · Step Contracts · Isolated Worktrees"]
    end

    subgraph ReviewUI["4. Crit 5-Surface Adaptive Review"]
        TAKT --> CRIT["tomasz-tomczyk/crit (MIT · ★1.3k)<br/>crit plan.md / diff / localhost:3000 / landing.html / .excalidraw"]
    end
```

### 3.3 End-to-End `Inkeep` 2-Way Sync, `ADK-JS` Execution, `TAKT` Loop Orchestration & `Crit` 5-Surface Review Sequence

```mermaid
sequenceDiagram
    participant PM as Product / Architect (Visual Builder & Crit UI)
    participant Inkp as inkeep/agents (2-Way Visual <-> TS Sync)
    participant Takt as nrslib/takt (YAML Topology Orchestrator)
    participant Adk as google/adk-js (@google/adk Runtime)
    participant Crit as tomasz-tomczyk/crit (5-Surface Review UI)

    PM->>Inkp: 1. Design multi-agent flow on Visual Canvas; auto-sync to @inkeep/agents-sdk TypeScript code
    Inkp->>Takt: 2. Trigger TAKT YAML workflow (plan -> implement -> review -> fix) in isolated Git worktree
    Takt->>Adk: 3. Build & run TypeScript agents with @google/adk (Zod v3/v4 schemas, MCP & A2A)
    Takt->>Crit: 4. Open human checkpoint across plan.md, arch.excalidraw, Git diff & proxied localhost:3000
    PM->>Crit: 5. Click Excalidraw shape & live web element to leave inline comments; TAKT runs targeted fix
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `google/adk-js` (`★ 1,518`) | `inkeep/agents` (`★ 1,507`) | `nrslib/takt` (`★ 1,503`) | `tomasz-tomczyk/crit` (`★ 1,389`) | Cloud Managed PaaS (`Cloud Studio + Cloud Run`) | Disconnected No-Code + Manual Loops + Prose Review (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Official Google TypeScript ADK for Node.js & browser (`@google/adk`) | Multi-agent platform with 2-way Visual Builder `<->` TS SDK sync | YAML `plan->implement->review->fix` workflow topology CLI | 5-surface adaptive browser review UI for plans, diffs, apps & Excalidraw | Cloud-hosted low-code studio & managed container runtime | Throwaway no-code prototypes, manual CLI babysitting & text-only feedback |
| **Key Quantified Metric** | **`★ 1,518`; `ESM/CJS/Web` bundles + `Zod v3/v4` + `A2A`** | **`★ 1,507`; `100%` 2-way Visual `<->` TypeScript SDK sync** | **`★ 1,503`; `4`-phase YAML loop + `5+` coding SDK backends** | **`★ 1,389`; `5` adaptive review surfaces (incl. `.excalidraw` & live web)** | 99.9% SLA, managed cloud hosting | Weeks lost rewriting no-code prototypes, ambiguous UI/diagram feedback |
| **Best-Fit Scenario** | Full-stack TypeScript multi-agent systems on Node.js, web & Cloud Run | Co-authoring customer/internal copilots across PM, support & engineering | Automating multi-step coding, review & fix loops in isolated worktrees | Clicking lines, web elements & Excalidraw shapes to review agent output | Simple non-technical internal chatbots | Teams throwing away no-code prototypes and describing UI bugs in prose |
| **License** | `Apache-2.0` | Open-Source / Source-Available | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` self-hosted pods + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`google/adk-js` `★ 1,518`, `inkeep/agents` `★ 1,507`, `nrslib/takt` `★ 1,503`, and `tomasz-tomczyk/crit` `★ 1,389`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `google/adk-js`'s ESM/CJS/web bundles, Zod v3/v4 support, and A2A delegation, `inkeep/agents`'s 2-way Visual Builder `<->` TypeScript SDK sync, `nrslib/takt`'s YAML `plan->implement->review->fix` worktree loops, and `tomasz-tomczyk/crit`'s 5 adaptive review surfaces (`plan.md`, Git diff, `localhost:3000`, `landing.html`, `arch.excalidraw`) are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise TypeScript agent, 2-way builder, and review team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Low-Code Builder & Review SaaS Spend | Monthly No-Code-to-TS Rewrites, Loop Babysitting & UI Feedback Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Disconnected No-Code + Manual Loop Babysitting + Verbal Feedback** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Studio + Managed Cloud Run`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`adk-js` + `inkeep/agents` + `takt` + `crit`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`google/adk-js` Zod v3/v4 Schema Validation & A2A Delegation]** Use `@google/adk` with Zod v3/v4 schemas for compile-time and runtime tool validation across Node.js and browser deployments.
- [ ] **[`inkeep/agents` Bidirectional Visual Builder `<->` TypeScript SDK Sync]** Enable 2-way sync between `Inkeep`'s Visual Builder and `@inkeep/agents-sdk` in Git so domain experts and engineers collaborate without throwaway prototypes.
- [ ] **[`nrslib/takt` Step-Scoped Contracts & Isolated Worktrees]** Define explicit step personas, policies, output contracts, and retry bounds in `TAKT` YAML workflows.
- [ ] **[`tomasz-tomczyk/crit` 5-Surface Pinned Visual Comments]** Use `crit` to review Markdown plans (`crit plan.md`), Git diffs (`crit`), running web apps (`crit http://localhost:3000`), static HTML, and Excalidraw diagrams (`crit arch.excalidraw`) with pinned inline comments.
