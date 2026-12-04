# Voice Deepfake & PII Redaction MCP (`modulate-ai/velma-mcp`), Lean 4 Formally Verified UI & 54-Tool MCP Platform (`wieslawsoltes/LeanUI`), 7-Event Onion Middleware Hooks (`846652073ab-eng/agent-event-hooks`) & Shadow-Mode Behavioral Drift Gate (`vladduucckk/shadow-agent`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-04 Night Round 8 / Cumulative Round 996)
> **Covered Repositories**: [`modulate-ai/velma-mcp`](https://github.com/modulate-ai/velma-mcp) (`created: 2026-11-21`, `13d`, **`★ 56`**, `MIT`, Python: official Modulate **Velma Voice AI** 12-tool `stdio` MCP server, paired with [`modulate-ai/velma-skills`](https://github.com/modulate-ai/velma-skills) (`★ 54`), enabling Claude Desktop, Claude Code, Cursor, and Windsurf to check audio for **deepfake voices or AI music**, **redact PII**, transcribe, and detect emotion, accent, language, and sound events) · [`wieslawsoltes/LeanUI`](https://github.com/wieslawsoltes/LeanUI) (`created: 2026-11-29`, `5d`, **`★ 57`**, **`11 ★/d`**, `10 forks`, `MIT`, TypeScript & Lean 4.14 WASM/Native: formally verified visual application framework, Lean 4 compiler, 5-target CodeGen engine, **54-tool MCP & ACP v2 agentic platform**, and 2D/3D visual docking IDE built from **208 typed node kinds**—`63` Tier 0 atomic primitives + `145` `O(1)` composites—for views, shaders, data, and industrial control systems) · [`846652073ab-eng/agent-event-hooks`](https://github.com/846652073ab-eng/agent-event-hooks) (`created: 2026-12-02`, `2d`, **`★ 58`**, **`29 ★/d`**, `30 forks`, `MIT`, JavaScript / Node >= 20: zero-dependency runtime onion middleware (`v0.5.2`) providing `before` / `after` / `observe` hooks across **7 lifecycle events and 6 action primitives** via YAML rules, execution hard gates, and optional **refusal folding (`fold.js` with `F1 = 0.933`)** without modifying host agent code) · [`vladduucckk/shadow-agent`](https://github.com/vladduucckk/shadow-agent) (`created: 2026-12-01`, `3d`, **`★ 38`**, **`13 ★/d`**, `MIT`, Python: shadow-mode behavioral drift comparison engine where the production **Primary** agent acts normally while a candidate **Shadow** preset dry-runs in parallel with zero side effects—mapping tool, risk, cost, and escalation drift before promoting a new prompt, skill, or model)
> **Core Enterprise Scenario**: Solving four production reliability bottlenecks—**detecting deepfake audio fraud and redacting PII before transcripts enter LLM memory, building formally verified industrial HMI/data UIs without fragile freehand React code, attaching runtime guardrails and refusal folding without forking host agent codebases, and preventing black-box agent preset promotions from causing production incidents**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need coding and support agents to inspect voice recordings for deepfake voices or AI music, redact PII, and analyze emotion/sound events through 12 standard MCP tools** ➔ Choose **[`modulate-ai/velma-mcp`](https://github.com/modulate-ai/velma-mcp) + [`velma-skills`](https://github.com/modulate-ai/velma-skills) (`★ 56 + ★ 54`, `MIT`)**.
   - **Plain-English Mechanism**: Wraps Modulate's Velma batch API into a 12-tool local `stdio` MCP server (and companion `SKILL.md` repo) so agents screen inbound customer/executive audio for synthetic voice cloning and strip PII before storing transcripts.
2. **Need a formally verified 2D/3D visual application and industrial control (HMI) framework with a Lean 4.14 compiler, 208 typed node kinds, 5-target CodeGen, and a 54-tool MCP / ACP v2 agent interface** ➔ Choose **[`wieslawsoltes/LeanUI`](https://github.com/wieslawsoltes/LeanUI) (`★ 57`, `11 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Replaces error-prone freehand UI code generation with 208 typed nodes (`63` Tier 0 atomic primitives + `145` `O(1)` composites) verified by Lean 4.14 (WASM + Native) and controllable by agents over 54 MCP tools and ACP v2.
3. **Need a zero-dependency Node.js onion-middleware layer (`before` / `after` / `observe`) that attaches YAML guardrails and `0.933 F1` refusal folding across 7 agent lifecycle events without touching host source code** ➔ Choose **[`846652073ab-eng/agent-event-hooks`](https://github.com/846652073ab-eng/agent-event-hooks) (`★ 58`, `29 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Wraps any agent runtime in a programmable skin (`v0.5.2`)—rewriting system context, enforcing hard execution gates, triggering deferred actions, and folding past refusal turns (`fold.js`, `F1 = 0.933`) so earlier refusals don't poison subsequent turns.
4. **Need a CI and pre-promotion gate that dry-runs a new agent preset (prompt, skill, model, temperature) in shadow mode alongside your production agent on real tasks and diffs behavioral drift** ➔ Choose **[`vladduucckk/shadow-agent`](https://github.com/vladduucckk/shadow-agent) (`★ 38`, `13 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Runs **Primary** (which acts) and **Shadow** (which dry-runs without side effects) on the same brief and workspace, surfacing exact divergences in tool calls, risk posture, token cost, and completion/escalation decisions before promotion.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this 100% MIT four-repo stack compare against Managed Cloud PaaS (Azure AI Speech + Power Apps + Azure App Configuration) and Commercial SaaS?

- **Four-Layer Open-Source Voice Forensics, Runtime Onion Hooks, Shadow Promotion Gate & Formally Verified UI Stack (Path C)**:
  1. **Voice Deepfake & PII Redaction Plane ➔ `modulate-ai/velma-mcp`**: Screens audio for synthetic voices and redacts PII across 12 MCP tools.
  2. **Non-Invasive Runtime Onion Hook Plane ➔ `846652073ab-eng/agent-event-hooks`**: Enforces 7-event YAML guardrails and `0.933 F1` refusal folding.
  3. **Zero-Side-Effect Shadow Promotion Plane ➔ `vladduucckk/shadow-agent`**: Diffs candidate vs. production agent decisions on live task briefs before rollout.
  4. **Lean 4 Verified Visual & Industrial UI Plane ➔ `wieslawsoltes/LeanUI`**: Compiles 208 typed nodes verified by Lean 4.14 across 5 targets via 54 MCP tools.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **Azure AI Speech + Power Apps** when your workload only needs standard cloud speech-to-text transcription and simple CRUD business forms.
  - Choose **Self-Hosted MIT Stack (Path C)** when you require **voice deepfake detection**, **non-invasive 7-event agent hooks with refusal folding**, **shadow-mode behavioral drift gating**, and **Lean 4 formally verified 2D/3D industrial UIs**—reducing monthly TCO by **96.88%**.

### Q2: How do we integrate these four projects into an enterprise production pipeline?

1. **Voice Security Ingestion & Runtime Hook Enforcement (`velma-mcp` + `agent-event-hooks`)**:
   - Audio inputs pass through `modulate-ai/velma-mcp` for deepfake verification and PII redaction; the agent runtime wraps tool and model turns with `846652073ab-eng/agent-event-hooks` (`before`/`after`/`observe`) to enforce YAML boundaries and fold historical refusals.
2. **Shadow-Gated Promotion & Formally Verified UI Synthesis (`shadow-agent` + `LeanUI`)**:
   - Candidate agent presets run in `vladduucckk/shadow-agent` dry-run mode beside production Primary to verify zero dangerous tool drift before promotion; UI and HMI changes are composed via `wieslawsoltes/LeanUI`'s 54 MCP tools and verified by the Lean 4.14 compiler.

### Q3: What are the key production guardrails for enterprise architects?

- **Architect Redlines**:
  1. **Quarantine Deepfake-Flagged Audio Before Downstream Agent Execution**: Configure `velma-mcp` workflows to halt automated transaction execution whenever voice deepfake confidence crosses your fraud threshold.
  2. **Pin `agent-event-hooks` Release Tags (`#v0.5.2`) & Audit YAML Rules in Git**: Version-control all 7-event YAML hook manifests and test refusal-folding thresholds against domain-specific safety policies.
  3. **Enforce Strict Dry-Run Tool Sandboxing on the `shadow-agent` Candidate Path**: Guarantee that the Shadow preset only invokes mocked/read-only tool adapters so parallel evaluation never mutates production state twice.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 8 (R996) velma-mcp + LeanUI + agent-event-hooks + shadow-agent Architecture](../../../assets/github-ai-radar-2026-12-04-r8-r996-velmamcp-leanui-eventhooks-shadowagent.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Voice Forensics MCP, Verified UI, Lifecycle Hooks & Shadow Gate Selection"] --> B{"Primary Bottleneck in Multimodal Security, UI & Agent Releases?"}
    B -- "Basic cloud speech-to-text & simple internal CRUD forms" --> C["Managed Cloud PaaS<br/>(Azure AI Speech + Power Apps + App Configuration)"]
    B -- "Need voice deepfake detection, PII redaction & emotion analysis over MCP" --> D["modulate-ai/velma-mcp + velma-skills<br/>(MIT · ★56+★54 · 12-Tool Voice Deepfake, PII & Acoustic Event MCP)"]
    B -- "Need formally verified 2D/3D & industrial HMI UIs with 54 MCP tools" --> E["wieslawsoltes/LeanUI<br/>(MIT · ★57 · Lean 4.14 Compiler + 208 Typed Nodes + 54-Tool MCP/ACP v2)"]
    B -- "Need non-invasive 7-event YAML hooks & refusal folding without host forks" --> F["846652073ab-eng/agent-event-hooks<br/>(MIT · ★58 · Zero-Dep Onion Middleware + YAML Gates + 0.933 F1 Fold)"]
    B -- "Need zero-side-effect shadow diffing before promoting a new agent preset" --> G["vladduucckk/shadow-agent<br/>(MIT · ★38 · Primary Acts + Shadow Dry-Runs Behavioral Drift Gate)"]
```

### 3.2 End-to-End Enterprise Production Reference Architecture

```mermaid
flowchart LR
    subgraph Voice["1. Voice Deepfake & PII Redaction Plane"]
        VEL["modulate-ai/velma-mcp (MIT · 12 Tools)<br/>Deepfake Voice/Music Check · PII Redaction · Emotion Analysis"]
    end

    subgraph Hooks["2. 7-Event Onion Middleware Hook Plane"]
        VEL --> AHOOK["846652073ab-eng/agent-event-hooks (MIT · v0.5.2)<br/>before / after / observe · YAML Hard Gates · fold.js (F1=0.933)"]
    end

    subgraph Shadow["3. Shadow-Mode Behavioral Drift Plane"]
        AHOOK --> SHAD["vladduucckk/shadow-agent (MIT · Python)<br/>Primary Acts vs. Shadow Dry-Runs · Tool/Risk/Cost Drift Map"]
    end

    subgraph UI["4. Lean 4 Verified Visual & Industrial UI Plane"]
        SHAD --> LEAN["wieslawsoltes/LeanUI (MIT · Lean 4.14 + TS)<br/>208 Typed Nodes · 54-Tool MCP & ACP v2 · 5-Target CodeGen"]
    end
```

### 3.3 End-to-End Voice Screening, Onion Hook Filtering, Shadow Drift Verification & LeanUI Compilation Sequence

```mermaid
sequenceDiagram
    participant Ops as Architect / Release Engineer
    participant Velma as modulate-ai/velma-mcp (12 Tools)
    participant Hook as agent-event-hooks (7 Lifecycle Events)
    participant Shad as vladduucckk/shadow-agent (Drift Gate)
    participant Lean as wieslawsoltes/LeanUI (Lean 4.14 + 54 MCP)

    Ops->>Velma: 1. Screen inbound recording for deepfake voice & redact PII via MCP
    Velma->>Hook: 2. Pass sanitized transcript into runtime with YAML hard gates & refusal folding
    Hook->>Shad: 3. Run production Primary alongside dry-run Shadow preset on real task brief
    Shad-->>Ops: 4. Emit behavioral drift map (tools, risk, cost) & approve promotion
    Ops->>Lean: 5. Compose 208 typed UI nodes via 54 MCP tools & verify with Lean 4.14 compiler
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `modulate-ai/velma-mcp` (`★ 56`) | `wieslawsoltes/LeanUI` (`★ 57`) | `846652073ab-eng/agent-event-hooks` (`★ 58`) | `vladduucckk/shadow-agent` (`★ 38`) | Managed Cloud PaaS (Azure Speech + Power Apps) | Commercial Voice/HMI SaaS + Blind Promotions (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | 12-tool voice deepfake, PII redaction & emotion MCP | Lean 4.14 verified 208-node UI framework & 54-tool MCP | Zero-dep 7-event onion middleware & refusal folder | Primary vs. dry-run Shadow behavioral drift gate | Cloud transcription & low-code business apps | Proprietary voice/HMI licenses + unverified rollouts |
| **Key Differentiator** | **Detects deepfake voice/music & redacts PII in 1 MCP** | **Lean 4.14 formal compiler + 54 MCP tools + 5 targets** | **Zero host edits; YAML hard gates + `0.933 F1` refusal fold** | **Maps real-traffic tool/risk/cost drift with 0 side effects** | Managed cloud SLAs & simple form builders | High seat costs; static evals miss risky production drift |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$290.00/mo` combined** (`$58.00` API/CI infra + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | `~$2,520.00/mo` (Speech API + low-code seats) | **`$9,300.00/mo`** (`$5,120.00` SaaS + `41.8h` rollback rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Voice Security, Industrial UI & Agent Release Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial Voice Forensics & Industrial HMI Seats + Invasive Host Agent Forks for Custom Hooks + Production Rollback Rework from Blind Agent Preset Promotions)**: **`$5,120.00`** monthly SaaS spend + **`41.8h × $100.00/h = $4,180.00`** rollback, merge-conflict, and UI debugging labor = **`$9,300.00/mo`**.
>   - **Path C (`modulate-ai/velma-mcp` + `wieslawsoltes/LeanUI` + `846652073ab-eng/agent-event-hooks` + `vladduucckk/shadow-agent` 100% `MIT` Stack)**: **`$58.00`** API and CI runner compute + **`2.32h × $100.00/h = $232.00`** hook and shadow-gate ops = **`$290.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,010.00/mo`** (**`96.88%`** TCO reduction).

| Evaluation Path | Voice, HMI & Release SaaS / Infra Cost | Rollback Triage, Fork Maintenance & UI Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Voice/HMI SaaS + Host Forks + Blind Preset Rollouts** | `$5,120.00` | `41.8h` (`$4,180.00`) | **`$9,300.00`** | Baseline | Host forks break on upgrades; blind preset switches cause prod rollbacks |
| **Path B: DIY Whisper + Regex PII + Freehand React HMI + Spot-Check Evals** | `$1,290.00` | `18.0h` (`$1,800.00`) | **`$3,090.00`** | `-$6,210.00` (`-66.77%`) | Regex misses spoken PII & deepfakes; freehand HMI lacks formal proofs |
| **Path C: `velma-mcp` + `LeanUI` + `event-hooks` + `shadow-agent` Stack** | **`$58.00`** | **`2.32h` (`$232.00`)** | **`$290.00`** | **`-$9,010.00` (`-96.88%`)** | **12-tool voice forensics + Lean 4 UI + 7-event hooks + shadow gate** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Screen High-Risk Voice Workflows with `modulate-ai/velma-mcp`**: Run deepfake voice detection and PII redaction before persisting customer audio transcripts.
- [ ] **Attach `846652073ab-eng/agent-event-hooks` (`v0.5.2`) via Declarative YAML**: Configure `before`/`after`/`observe` lifecycle gates and `fold.js` refusal folding without patching upstream agent binaries.
- [ ] **Gate Agent Prompt/Skill/Model Promotions with `vladduucckk/shadow-agent`**: Require a clean Primary-vs-Shadow behavioral drift report on real task briefs before switching production defaults.
- [ ] **Build Mission-Critical Views and HMIs with `wieslawsoltes/LeanUI`**: Leverage the 208 typed nodes, Lean 4.14 formal compiler, and 54 MCP tools for deterministic multi-target UI code generation.
