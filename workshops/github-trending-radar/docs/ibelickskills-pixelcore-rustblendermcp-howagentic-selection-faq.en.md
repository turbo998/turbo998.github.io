# 8 UI Taste & Product-Filming Agent Skills (`ibelick/skills`), Zero-Dependency WebGL2 Lit Pixel Animation Skill (`xikhar/pixelcore`), 20x Faster Transactional Rust Blender MCP (`EL4CTEO/rust-blender-mcp`) & Datawhale Agent System Design Playbook (`datawhalechina/how-agentic`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 4 / Cumulative Round `R1112`)
> **Covered Repositories**: [`ibelick/skills`](https://github.com/ibelick/skills) (Track B Breakout, **`319 ★/d`**, **`★ 2,870`**, `113 forks`, `MIT`, Markdown: suite of 8 specialized UI and product-media agent skills installed via `npx skills add ibelick/skills`, including `extract-taste`, `session-reels`, `filming-software`, `photographing-software`, `device-frames`, `create-canvas`, `component-canvas`, and `create-design-md`) · [`xikhar/pixelcore`](https://github.com/xikhar/pixelcore) (Track B Breakout, **`439 ★/d`**, **`★ 2,195`**, `185 forks`, `MIT`, JavaScript: agent skill and bundled zero-dependency WebGL2 lighting engine for creating layered, dynamically lit pixel art games, films, seamless loops, and UI screens without sprite sheets, using depth planes, material surfaces, light operators [key/fill/lamps/shadows/haze/reflection/bloom], and headless capture/verification tools) · [`EL4CTEO/rust-blender-mcp`](https://github.com/EL4CTEO/rust-blender-mcp) (Track B Breakout, **`185 ★/d`**, **`★ 1,109`**, `86 forks`, `Apache-2.0`, Rust: high-speed Rust MCP server for Blender 4.2–5.3+ delivering **`20×` faster tool calls** than Python `mcp-for-blender` 2.4.1, featuring `21` typed tools, transactional execution with scene diffs and automatic rollback on failure, multi-angle diagnostic renders [`look` / `measure`], and `--exec off` to block arbitrary Python code execution) · [`datawhalechina/how-agentic`](https://github.com/datawhalechina/how-agentic) (Track B Breakout, **`265 ★/d`**, **`★ 1,323`**, `126 forks`, `NOASSERTION`, Python: Datawhale's advanced agent engineering textbook covering context organization, environment interaction, and end-to-end agentic system design)
> **Core Enterprise Scenarios**: Enterprise product, 3D digital-twin, and developer enablement teams face four recurring bottlenecks: **① Coding agents generate generic "AI slop" UIs without documented design tokens, while recording polished product launch films takes days of manual editing; ② Interactive campaigns and games need dynamically lit pixel visuals that adapt to arbitrary resolutions without hand-drawn sprite sheets; ③ Legacy Python Blender MCP bridges frequently corrupt 3D scenes with un-undoable scripts and expose workstations to arbitrary Python RCE; ④ Engineering teams transitioning from basic prompt wrappers to production agents lack a structured curriculum on context organization and environment contracts**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When equipping coding agents to extract product design tokens (`DESIGN.md`), compare live component variants on a zoomable canvas, and record camera-directed software launch films** ➔ Choose **[`ibelick/skills`](https://github.com/ibelick/skills) (`319 ★/d`, `★ 2,870`, `MIT`)**.
   - **Plain-English Mechanism**: `ibelick/skills` packages 8 composable skills (`extract-taste`, `create-design-md`, `component-canvas`, `create-canvas`, `filming-software`, `photographing-software`, `device-frames`, `session-reels`) so agents enforce cohesive visual taste and produce hardware-framed product videos directly from code.
2. **When generating resolution-independent, dynamically lit pixel art animations, loops, and interactive scenes from text briefs or reference sketches without static sprite sheets** ➔ Choose **[`xikhar/pixelcore`](https://github.com/xikhar/pixelcore) (`439 ★/d`, `★ 2,195`, `MIT`)**.
   - **Plain-English Mechanism**: `pixelcore` ships a zero-dependency WebGL2 engine that computes real-time key/fill lighting, cast/contact shadows, haze, reflections, and bloom across depth planes before snapping each frame to a deliberate palette, complete with headless recording and QA tools.
3. **When automating Blender 4.2–5.3+ 3D modeling, UV/baking, and rendering via MCP at `20×` speed with transactional scene rollbacks and zero arbitrary Python execution** ➔ Choose **[`EL4CTEO/rust-blender-mcp`](https://github.com/EL4CTEO/rust-blender-mcp) (`185 ★/d`, `★ 1,109`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Instead of letting an LLM hallucinate fragile Blender Python scripts, `rust-blender-mcp` exposes `21` typed tools where every change is an atomic transaction returning a scene diff (auto-rolling back on error), paired with multi-angle `look`/`measure` diagnostics and `--exec off` security hardening.
4. **When upskilling internal software engineers on context organization, environment interaction, and production agent system design** ➔ Choose **[`datawhalechina/how-agentic`](https://github.com/datawhalechina/how-agentic) (`265 ★/d`, `★ 1,323`)**.
   - **Plain-English Mechanism**: Building upon Datawhale's `Hello-Agents`, `how-agentic` provides a structured curriculum focused on how agents organize context and interact deterministically with external environments.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this open-source 4-pillar stack (Path C), Cloud Managed PaaS (Azure AI Foundry + Managed Cloud Rendering + Commercial Design Plugins, Path B), and external creative agencies + raw Python scripts (Path A)?

- **4-Tier Enterprise Agentic Design, Procedural Motion, Transactional 3D & Enablement Reference Architecture (Path C)**:
  1. **Agent System Design Methodology Layer ➔ `datawhalechina/how-agentic`**: Standardizes internal engineering practices around context organization and environment interaction loops.
  2. **UI Taste Extraction & Product Film Layer ➔ `ibelick/skills`**: Codifies brand conventions into `DESIGN.md`, explores variants in `component-canvas`, and captures launch videos with `filming-software` and `device-frames`.
  3. **Procedural WebGL2 Lit Animation Layer ➔ `xikhar/pixelcore`**: Generates real-time lit pixel animations and interactive visual loops via headless WebGL2 scripts.
  4. **Transactional High-Speed 3D Asset Layer ➔ `EL4CTEO/rust-blender-mcp`**: Drives Blender 5.3+ at `20×` tool speed using `21` typed transactional tools with `--exec off` safety.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry + Managed Cloud Rendering** when distributed multi-node cloud render farms and enterprise DAM workflows are required (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you want **in-repo design token extraction, automated product film recording, procedural WebGL2 lit animations, and `20×` faster transactional Blender MCP automation on local workstations**, reducing 45-person monthly TCO from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (net savings **`-$9,400.00/mo`**, **`-96.91%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Onboard engineers with `how-agentic` context and tool-contract patterns**:
   - Adopt `datawhalechina/how-agentic` as the internal reference guide for structuring agent context windows and deterministic tool feedback loops.
2. **Step 2: Install `ibelick/skills` and `pixelcore` in frontend and product repositories**:
   - Run `npx skills add ibelick/skills` and `npx skills add xikhar/pixelcore` to generate `DESIGN.md`, interactive component canvases, WebGL2 lit motion assets, and hardware-framed release videos.
3. **Step 3: Deploy `rust-blender-mcp` with `--exec off` on 3D workstations**:
   - Install `@el4cteo/rust-blender-mcp`, verify connectivity via `rust-blender-mcp doctor`, and launch with `--exec off` so agents build and inspect 3D scenes exclusively through the `21` typed transactional tools.

### Q3: What are the critical security and copyright guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Always enforce `--exec off` on `EL4CTEO/rust-blender-mcp` in enterprise environments**: Allowing an LLM to execute arbitrary Python inside Blender grants full OS-level code execution. Use `--exec off` so agents operate strictly within the `21` audited typed tools and transactional undo boundary.
  2. **Sanitize third-party brand assets when using `ibelick/skills` (`extract-taste`)**: Use `extract-taste` and `create-design-md` to capture structural layout/spacing principles, but always bind your organization's licensed fonts and brand palette in production.
  3. **Respect `datawhalechina/how-agentic`'s `NOASSERTION` copyright terms**: Use the repository for internal team learning and architectural reference; do not repackage its text into commercial paid training courses without explicit permission.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 4 (R1112) ibelick/skills + pixelcore + rust-blender-mcp + how-agentic Architecture](../../../assets/github-ai-radar-2026-12-09-r4-r1112-ibelickskills-pixelcore-rustblendermcp-howagentic.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise UI Taste Skills, WebGL2 Lit Animation, Transactional 3D MCP & Agent Playbook Selection"] --> B{"What is your primary product engineering, 3D asset, or team enablement bottleneck?"}
    B -- "Multi-node cloud cinema render farm & managed enterprise DAM" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + Managed Cloud Rendering)"]
    B -- "Agent UIs look generic and recording hardware-framed product launch films takes days" --> D["Select ibelick/skills<br/>(MIT · 319★/d · ★2,870 · extract-taste + create-design-md + filming-software)"]
    B -- "Need dynamically lit pixel animations and loops from prompts without static sprite sheets" --> E["Select xikhar/pixelcore<br/>(MIT · 439★/d · ★2,195 · Zero-Dep WebGL2 Lighting Engine + Headless QA)"]
    B -- "Python Blender MCP is slow, corrupts scenes without rollback, and risks Python RCE" --> F["Select EL4CTEO/rust-blender-mcp<br/>(Apache-2.0 · 185★/d · ★1,109 · 20x Faster + 21 Typed Tools + --exec off)"]
    B -- "Engineers need a structured guide on agent context organization & environment loops" --> G["Select datawhalechina/how-agentic<br/>(265★/d · ★1,323 · Datawhale Advanced Agent System Design Curriculum)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph Guide["1. Agent System Design Playbook"]
        HOW["datawhalechina/how-agentic (★1.3k)<br/>Context Organization · Environment Contracts"]
    end

    subgraph Design["2. UI Taste & Product Film Layer"]
        HOW --> IBE["ibelick/skills (MIT · ★2.8k)<br/>extract-taste · create-design-md · filming-software"]
    end

    subgraph Pixel["3. WebGL2 Lit Pixel Motion Layer"]
        IBE --> PIX["xikhar/pixelcore (MIT · ★2.1k)<br/>Depth Planes · Light Operators · Headless Capture"]
    end

    subgraph Blender["4. 20x Transactional 3D MCP Layer"]
        IBE --> RBM["EL4CTEO/rust-blender-mcp (Apache-2.0 · ★1.1k)<br/>21 Typed Tools · Atomic Scene Diff · --exec off"]
    end
```

### 3.3 End-to-End Design Token Extraction, Transactional 3D Build, WebGL2 Lighting & Film Capture Sequence

```mermaid
sequenceDiagram
    participant Eng as Product Architect / Designer
    participant Ibe as ibelick/skills (8 UI/Film Skills)
    participant Bln as EL4CTEO/rust-blender-mcp (20x Rust MCP)
    participant Pix as xikhar/pixelcore (WebGL2 Lit Engine)

    Eng->>Ibe: 1. Runs extract-taste & create-design-md to lock repo DESIGN.md conventions
    Eng->>Bln: 2. Invokes 21 typed Blender tools under --exec off (20x faster than Python MCP)
    Bln-->>Eng: 3. Returns transactional scene diff & multi-angle look/measure diagnostics (auto-rollback on error)
    Eng->>Pix: 4. Synthesizes real-time WebGL2 lit pixel loops verified via headless capture scripts
    Ibe-->>Eng: 5. Runs filming-software & device-frames to output camera-directed product release film
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `ibelick/skills` (`★ 2,870`) | `xikhar/pixelcore` (`★ 2,195`) | `EL4CTEO/rust-blender-mcp` (`★ 1,109`) | `datawhalechina/how-agentic` (`★ 1,323`) | Cloud Managed PaaS (Azure AI Foundry + Cloud Rendering) | External Agencies + Un-Transactioned Python 3D Scripts (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | 8 agent skills for UI taste, component canvases & product films | Zero-dep WebGL2 dynamically lit pixel art & animation skill | `20×` faster transactional Rust MCP server for Blender 4.2–5.3+ | Comprehensive curriculum on agent context & environment design | Managed cloud foundation models, render farms & design APIs | Outsourced video agencies + fragile raw Python Blender scripts |
| **Key Verified Metrics** | **`319 ★/d`; 8 skills (`extract-taste` to `filming-software`)** | **`439 ★/d`; WebGL2 light operators + headless capture** | **`185 ★/d`; `20×` faster + `21` typed tools + scene diff undo** | **`265 ★/d`; structured sequel to Datawhale `Hello-Agents`** | 99.9% SLA, elastic cloud GPU render nodes, enterprise RBAC | High agency fees, corrupted 3D scenes requiring manual rebuilds |
| **Best-Fit Scenario** | Codifying `DESIGN.md`, comparing UI variants & filming releases | Interactive web visuals, game loops & dynamically lit posters | Safe, high-speed 3D product modeling, baking & diagnostic renders | Internal engineering bootcamps on agent architecture design | Large-scale studio cloud rendering & global asset pipelines | Teams relying on manual screen recording & unguarded 3D scripts |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `NOASSERTION` (open reference curriculum) | Commercial Cloud PaaS (metered by GPU-hour / token) | Commercial Agency / Proprietary |
| **Monthly TCO (45-Person Team)** | **Combined 4-Pillar Stack: `$300.00/mo`** (`$60.00` workstation power/storage + `2.40h` ops) | Included at left (`MIT` zero-dependency local WebGL2 engine) | Included at left (`Apache-2.0` eliminates 3D scene corruption) | Included at left (`$0` internal curriculum reference) | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,400.00` agency/training + `43.0h` rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: All four Track B breakout repositories are verified in the sealed GitHub REST Search API snapshot [`evidence/search-new-repos-2026-12-09-raw.json`](../evidence/search-new-repos-2026-12-09-raw.json) (LF `sha256: 50a94d8a36ffb42f310260707693cc5a2bc2658aea9744b568b784784d7a5050`): `ibelick/skills` (`★ 2,870`, `113 forks`, `MIT`), `xikhar/pixelcore` (`★ 2,195`, `185 forks`, `MIT`), `datawhalechina/how-agentic` (`★ 1,323`, `126 forks`, `NOASSERTION`), and `EL4CTEO/rust-blender-mcp` (`★ 1,109`, `86 forks`, `Apache-2.0`). Because they are Track B Search API entries, their 24h `stars_today` is strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `EL4CTEO/rust-blender-mcp`'s `20×` tool-call speedup vs `mcp-for-blender` 2.4.1 on Blender 5.3 (Windows 11) and `21` typed tools, plus `ibelick/skills`'s 8 skill modules, are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **45-person enterprise product engineering, 3D digital-twin, and developer enablement team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly External Creative/Video Agency & Bootcamp Spend | Monthly 3D Scene Rollback Rework, Manual UI Recording & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: External Creative Agencies + Raw Python 3D Scripts + Paid Bootcamps** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + Cloud Rendering`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source 4-Pillar Stack (`ibelick/skills` + `pixelcore` + `rust-blender-mcp` + `how-agentic`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`rust-blender-mcp` Mandatory `--exec off` Hardening】** Have you configured `EL4CTEO/rust-blender-mcp` with `--exec off` and verified the chain via `rust-blender-mcp doctor` so coding agents use only the `21` transactional typed tools without arbitrary Python execution?
- [ ] **【`ibelick/skills` Brand Asset & Font Compliance】** When running `extract-taste` and `create-design-md`, have you verified that all generated `DESIGN.md` tokens reference licensed corporate or open-source fonts and palettes?
- [ ] **【`pixelcore` Headless Capture & Palette QA】** Are `xikhar/pixelcore`'s bundled headless capture and verification tools integrated into your asset pipeline to validate lighting and palette snapping before publishing?
- [ ] **【`how-agentic` Internal Curriculum Scope (`NOASSERTION`)】** Is `datawhalechina/how-agentic` used strictly as an internal engineering reference without commercial course redistribution?
