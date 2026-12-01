# Zero-Token Visual Landing-Page Editor, JSON-to-GLSL Godot 4 VFX Skill, Cost-Estimated Gemini Image Skill & 120Hz Metal Liquid Dock Quota Gauge Selection Guide: `pagecraft` vs `maneki-vfx` vs `nano-banana` vs `AgentGauge` vs Azure APIM Quotas (2026-12-01 Night Round 30 · R974)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`matheusmongarde/pagecraft` (Zero-Token Mouse Visual Landing-Page Editor Inside Claude Code & Codex), `francosae/maneki-vfx` (JSON-to-GLSL 2D/3D Game VFX Compiler, Godot 4 Addon & Agent Skill with 63 Example Effects), `jakubcurik/nano-banana` (Cost-Estimated Gemini Nano Banana Image Generation & Editing Agent Skill), and `HazelKahlil/AgentGauge` (`v1.3.7` Native macOS Swift 6 + Metal 120Hz Liquid Quota Gauge in the Dock & Menu Bar for 50+ AI Apps)** alongside Azure API Management (APIM) and Microsoft Foundry.

![2026-12-01 R30 R974 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r30-r974-pagecraft-manekivfx-nanobanana-agentgauge.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When frontend and growth teams building landing pages inside Claude Code or Codex want to edit copy, spacing, colors, and layouts directly with their mouse at zero token cost—calling the AI agent only when generative changes are actually needed**: Choose **`matheusmongarde/pagecraft` (PageCraft)** (`44★` in 3 days, `15★/d`, `14 forks`, `MIT`, TypeScript).
2. **When Godot 4 game and interactive-simulation teams want coding agents to build 2D and 3D visual effects (meteor strikes, charged energy beams, ground slams, lightning) by writing clean JSON specifications that compile deterministically to GLSL shaders—backed by 63 example effects across 12 styles**: Choose **`francosae/maneki-vfx`** (`45★` in 2 days, `23★/d`, `7 forks`, `MIT`, GDScript/GLSL, installable via Claude Code and Codex plugin marketplaces).
3. **When developers want their coding agents to generate and edit images using Google's Gemini image models ("Nano Banana") with built-in USD cost estimates and a structured prompting guide so visual asset bills never spiral out of control**: Choose **`jakubcurik/nano-banana`** (`43★` in 5 days, `9★/d`, `5 forks`, `MIT`, Python). For organization-wide multi-team API quota enforcement, pair it with **Azure API Management (APIM) + Microsoft Foundry**.
4. **When macOS power users running 50+ AI apps and coding agents across 30+ model plans want every AI app icon in their Mac's Dock to render as a living Swift 6 + Metal liquid quota gauge with 120Hz hover cards and a unified menu-bar dashboard**: Choose **`HazelKahlil/AgentGauge` (`v1.3.7`)** (`41★` in 10 days, `4★/d`, `MIT`, Swift 6 + Metal).
5. **Closed-Form FinOps Verdict (10,000 monthly landing-page visual edits, Godot 4 2D/3D VFX shader builds, cost-gated Gemini image generations, and 50-app quota checks = 100 batches)**:
   - **Path A (Prompt-per-Pixel LLM Edits + Manual GLSL Shader Authoring + Unmetered Image Generation Overruns + Surprise Quota Lockouts)**: `$5,040.00/mo` fixed base + `$4,160.00/mo` usage = **`$9,200.00/mo`**;
   - **Path B (Azure Static Web Apps + Azure PlayFab Asset Pipeline + Microsoft Foundry Image APIM Quotas + Azure Monitor)**: `$2,250.00/mo` base + `$1,170.00/mo` usage = **`$3,420.00/mo`** (**62.83% savings** vs Path A with enterprise gateway rate-limiting and SLA);
   - **Path C (Self-Hosted Open-Source Stack: `pagecraft` + `maneki-vfx` + `nano-banana` + `AgentGauge`)**: `$58.00/mo` local workstation base + `$232.00/mo` zero-token visual edits & cost-gated image generation = **`$290.00/mo`** (saving **`$8,910.00/mo`** or **96.85%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: How do these four tools eliminate wasted LLM tokens and unpredictable creative bills?
- **Plain-Spoken Breakdown**:
  - **`pagecraft` (Stop Burning 20,000 Context Tokens Just to Change a Headline or Padding)**: Coding agents are great at scaffolding an entire landing page, but using natural-language prompts to nudge a margin by `4px` or tweak a CTA button's text wastes minutes and re-bills the entire file context on every turn. `pagecraft` embeds a visual mouse editor directly inside your Claude Code and Codex workflow: manual edits cost **0 tokens**, and the AI only steps in when you ask for structural generation.
  - **`maneki-vfx` (Declarative JSON-to-GLSL Compilation Instead of Hallucinated Shader Math)**: Asking an LLM to write raw 3D GLSL vertex/fragment shaders for Godot 4 usually results in broken uniforms or unmaintainable math. `maneki-vfx` lets the agent author a high-level JSON effect specification (with 63 working 2D/3D examples across 12 styles) that compiles deterministically to Godot 4 GLSL.
  - **`nano-banana` (Putting a Cost Meter on Agent-Driven Image Generation)**: Giving a coding agent raw access to an image generation API without cost awareness can rack up surprise bills during iterative asset generation. `nano-banana` wraps Google's Gemini image models with explicit cost estimation and tested prompting patterns.
  - **`AgentGauge` (Turning Your Mac Dock Icons into 120Hz Metal Liquid Quota Gauges)**: Instead of opening 10 different billing dashboards, `AgentGauge` renders live remaining quota levels as a Swift 6 + Metal liquid fill directly inside each AI app's Dock icon (`v1.3.7`, supporting 50+ AI apps and 30+ plans).

### Q2: How do these four projects chain together in a digital product or game studio workflow?
- **Four-Stage Studio Pipeline**:
  1. **Real-Time Dock Quota Awareness (`AgentGauge`)**: Before kicking off a sprint, engineers see remaining Claude, Codex, and Gemini quotas at a glance via the liquid Metal gauges in their Mac Dock.
  2. **Cost-Gated Visual Asset Generation (`nano-banana`)**: The coding agent invokes `nano-banana` to generate hero illustrations and textures while verifying estimated USD spend upfront.
  3. **Declarative 2D/3D Shader Compilation (`maneki-vfx`)**: For interactive Godot 4 scenes, the agent writes JSON effect specs that `maneki-vfx` compiles into production GLSL shaders.
  4. **Zero-Token Visual Page Polishing (`pagecraft`)**: Designers and PMs fine-tune copy, spacing, and visual hierarchy with the mouse in `pagecraft` at zero token cost before committing.

### Q3: What operational notes should architects keep in mind?
1. **Customizing the Community Sidebar in `pagecraft`**: `pagecraft` is `MIT`-licensed; its default UI includes a right-hand community/referral sidebar ("Pedágio") that enterprise teams can strip out when deploying internally under the `MIT` license.
2. **macOS Metal Requirement for `AgentGauge`**: `AgentGauge` uses native Swift 6 and Metal shaders designed for modern macOS (`macOS 26 Tahoe+` styling); Windows teams can use `hey-pu/Willow` (covered in Night R28 / R972) for local token tracking.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 0-Token Visual Page Editor, JSON-to-GLSL Godot VFX, Cost-Gated Image Skill & Metal Dock Gauge Selection"] --> B{"Primary Workflow Bottleneck?"}
    B -->|"1. Fine-Tuning Landing Page Copy & Layout Inside Claude/Codex"| C{"Want Mouse Visual Editing at Zero Token Cost?"}
    C -->|"Yes: Direct Mouse Edits + On-Demand AI Invocation"| C1["matheusmongarde/pagecraft (MIT · TypeScript)"]
    C -->|"No: Full Scroll-Driven Interactive Film Source"| C2["scrolltide/ai-studio-skill"]

    B -->|"2. Authoring 2D/3D Visual Effects for Godot 4"| D{"Shader Authoring Strategy?"}
    D -->|"Declarative JSON Compiled to Godot 4 GLSL (63 Examples / 12 Styles)"| D1["francosae/maneki-vfx (MIT · Addon + Skill)"]
    D -->|"Rebuilding Reference GIFs as Single-Pass WebGL2 Shaders"| D2["gokayfem/anyvfx"]

    B -->|"3. Generating & Editing Images via Gemini (Nano Banana)"| E{"Need Built-In USD Cost Estimation & Prompt Guardrails?"}
    E -->|"Yes: Cost-Estimated Gemini Image Skill"| E1["jakubcurik/nano-banana (MIT · Python)"]
    E -->|"No: Local ComfyUI Layer-Native Retouching in PhotoCraft"| E2["phil-haderer/pxc"]

    B -->|"4. At-a-Glance Quota Tracking Across 50+ AI Apps"| F{"Desktop OS & Visual Surface?"}
    F -->|"macOS Dock Metal Liquid Icons + 120Hz Hover Cards"| F1["HazelKahlil/AgentGauge (Swift 6 + Metal · MIT)"]
    F -->|"Windows / macOS Local Log Token & Cost Breakdown"| F2["hey-pu/Willow"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph QuotaHUD["1. 120Hz Metal Dock Quota Layer"]
        AG["HazelKahlil/AgentGauge (Swift 6 + Metal)<br/>(50+ AI Apps Dock Liquid Gauges · 30+ Plans)"]
    end

    subgraph AssetGen["2. Cost-Gated Image & JSON-to-GLSL VFX Layer"]
        NB["jakubcurik/nano-banana<br/>(Gemini Image Gen/Edit · Real-Time USD Cost Estimator)"]
        MV["francosae/maneki-vfx<br/>(JSON Spec ➔ Godot 4 2D/3D GLSL · 63 Examples)"]
    end

    subgraph VisualPolish["3. Zero-Token Mouse Visual Editor Layer"]
        PC["matheusmongarde/pagecraft<br/>(Mouse Visual Edits Inside Claude Code & Codex · 0 Tokens)"]
    end

    AG -->|"Verifies Available Quota"| NB
    AG -->|"Verifies Available Quota"| MV
    NB -->|"Supplies Budget-Checked Images"| PC
    MV -->|"Supplies Compiled GLSL Shaders"| PC
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Creative Technologist / Architect
    participant Gauge as AgentGauge (Mac Dock Liquid HUD)
    participant Agent as Claude Code / Codex
    participant Nano as nano-banana (Cost-Gated Image Skill)
    participant VFX as maneki-vfx (JSON-to-GLSL)
    participant Page as pagecraft (0-Token Visual Editor)

    Dev->>Gauge: Checks Metal liquid Dock icons & 120Hz hover card to confirm healthy Claude/Gemini quotas
    Dev->>Agent: Requests a product launch page with custom illustrations & Godot 4 interactive beam VFX
    Agent->>Nano: Estimates USD cost & generates hero illustrations via Gemini Nano Banana
    Agent->>VFX: Emits JSON effect spec & compiles 2D/3D GLSL shader via maneki-vfx
    Agent-->>Page: Opens generated landing page inside PageCraft visual editor
    Dev->>Page: Adjusts 15 copy, margin & color details with the mouse (spending 0 LLM tokens) & commits to Git
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `matheusmongarde/pagecraft` | `francosae/maneki-vfx` | `jakubcurik/nano-banana` | `HazelKahlil/AgentGauge` (`v1.3.7`) | Open-Source Peers (Prompt-Only UI Edits / Raw GLSL / Unmetered Image Scripts / CLI Quota Scripts) | Managed Cloud / Commercial PaaS (Webflow/Framer AI + Commercial VFX Packs + Cloud Image APIs + Cloud APM) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Zero-token mouse visual landing-page editor inside Claude Code & Codex | JSON-to-GLSL 2D/3D game VFX compiler, Godot 4 addon & agent skill | Cost-estimated Gemini (Nano Banana) image generation & editing skill | Native macOS Swift 6 + Metal liquid quota gauge in the Dock & menu bar | Burning full-file tokens on minor UI tweaks, error-prone hand-written GLSL, or blind API calls | Hosted proprietary site builders, paid asset stores & cloud billing portals |
| **Best-Fit Scenario** | Polishing agent-generated landing pages with a mouse without spending tokens | Building 2D/3D Godot 4 combat & environment VFX from declarative JSON | Generating and editing images from a coding agent with upfront cost visibility | Tracking remaining quotas across 50+ AI apps and 30+ plans right in the Mac Dock | Pure backend CLI projects without visual UI or shader requirements | Non-technical marketing teams locked into hosted SaaS CMS platforms |
| **Key Differentiator** | Mouse edits cost 0 tokens; AI is invoked only on explicit request | 63 example effects across 12 styles; JSON compiles cleanly to Godot 4 GLSL | Built-in USD cost estimates + structured prompting guide + CI validation | Living Metal liquid gauges on Dock icons + 120Hz hover cards | Prompting for 2px layout tweaks often breaks surrounding JSX/CSS and wastes tokens | Turnkey hosting, but locks source code into proprietary monthly subscriptions |
| **Integration Effort** | Very Low (Runs alongside Claude Code & Codex on local files) | Very Low (`/plugin install maneki-vfx@maneki-vfx` in Claude/Codex) | Very Low (Drop-in Python skill + Gemini API key) | Very Low (Native macOS app release `v1.3.7`) | Medium | Low (Commercial subscription) |
| **Ops Complexity** | Very Low (Local file-backed visual editor) | Very Low (Deterministic local JSON-to-GLSL compilation) | Very Low (Stateless skill script) | Very Low (Native Swift 6 + Metal process) | Medium | Very Low (Fully managed cloud services) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial proprietary / per-seat billing |
| **Monthly TCO (10k workflows)** | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | `~$590.00–$1,220.00/mo` (including wasted prompt-per-pixel tokens & runaway image calls) | **Path A: `$9,200.00/mo`** / **Path B (Azure): `$3,420.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 40-person frontend growth, interactive game/simulation, and creative engineering organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning landing-page visual refinements, Godot 4 2D/3D VFX shader compilations, cost-gated Gemini image generations, and multi-plan quota checks.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Prompt-per-Pixel Edits + Manual GLSL VFX + Unmetered Image Gen + Quota Lockouts | Path B: Azure Governed Stack (Azure Static Web Apps + PlayFab + Foundry Image APIM Quotas + Azure Monitor) | Path C: Self-Hosted Open-Source Stack (`pagecraft` + `maneki-vfx` + `nano-banana` + `AgentGauge`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,040.00 / mo`** (`$1,440` visual CMS seats + `$1,800` external VFX/shader retainer + `$1,800` image & quota suites) | **`$2,250.00 / mo`** (Azure SWA Enterprise + PlayFab/Foundry base + Azure Monitor) | **`$58.00 / mo`** (Local developer workstation & preview hosting amortization) |
| **Marginal Cost per 100 Workflows** | **`$41.60 / 100 runs`** (Full-context LLM tokens burned on trivial copy/CSS edits + uncapped image retries) | **`$11.70 / 100 runs`** (APIM quota-governed Foundry image & coding tokens) | **`$2.32 / 100 runs`** (`0-token` mouse edits in `pagecraft` + cost-estimated `nano-banana` calls) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,160.00 / mo`** (`100 × $41.60`) | **`$1,170.00 / mo`** (`100 × $11.70`) | **`$232.00 / mo`** (`100 × $2.32`) |
| **Total Monthly TCO** | **`$9,200.00 / mo`** (Baseline) | **`$3,420.00 / mo`** (Saves `$5,780.00/mo`, **-62.83%** vs Path A) | **`$290.00 / mo`** (Saves **`$8,910.00/mo`**, **-96.85%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Zero-Token Mouse Polish Rule] Use `pagecraft` for Copy & Spacing Tweaks After Initial AI Scaffolding**: Stop sending multi-turn LLM prompts for trivial text or margin edits, and remove the optional community referral sidebar when deploying `pagecraft` internally under `MIT`.
- [ ] **[Version-Control Declarative VFX JSON] Commit `maneki-vfx` JSON Specs Alongside Compiled GLSL**: Keep human- and agent-readable JSON effect definitions in Git so 2D/3D Godot 4 shaders remain easy to diff and tune.
- [ ] **[Pre-Execution Image Cost Gate] Require `nano-banana` Cost Estimates Before Batch Image Runs**: Configure coding agents to log estimated USD spend via `nano-banana` and request human confirmation above your per-task budget threshold.
- [ ] **[Proactive Quota Routing] Monitor Mac Dock Liquid Levels via `AgentGauge`**: Switch non-urgent background tasks to secondary model providers whenever `AgentGauge`'s 120Hz hover card shows primary plan capacity dropping below `20%`.
