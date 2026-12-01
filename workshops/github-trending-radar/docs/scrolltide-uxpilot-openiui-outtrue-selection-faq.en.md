# 9-Build Scroll-Driven Web Studio (`scrolltide/ai-studio-skill`), UX Pilot Canvas-First UI Skill (`uxpilot-ai/frontend-design-skill`), Catalog-Free `DESIGN.md` Generative UI Engine (`wzc520pyfm/open-intelligent-ui`) & Oxlint Design-System Guard (`jakubkrehel/outtrue`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 3 / Cumulative Round 947)
> **Covered Repositories**: [`scrolltide/ai-studio-skill`](https://github.com/scrolltide/ai-studio-skill) (`created: 2026-11-23`, `8d`, `★ 399`, `50 ★/d`, `63 forks`, `NOASSERTION`, JavaScript: ships the byte-identical full source of **9 real shipped Scrolltide builds**—including a 481-frame scroll film storefront, 6-layer parallax expedition site, stretchable WebGL face, 5 cinematic heroes, and a WebGL contact footer—plus `house-style.md` **measured from 317 published Scrolltide builds** and automated **5-checkpoint (`0%`, `25%`, `50%`, `75%`, `100%`) desktop & mobile viewport QA**) · [`uxpilot-ai/frontend-design-skill`](https://github.com/uxpilot-ai/frontend-design-skill) (`created: 2026-11-25`, `6d`, `★ 206`, `34 ★/d`, `6 forks`, `Apache-2.0`: official UX Pilot skill for Claude Code, Codex, and Cursor that reads your project's routes, colors, fonts, and copy, designs editable screens on a collaborative UX Pilot canvas via `https://mcp.uxpilot.net/mcp` after human credit confirmation, audits low contrast and clipped text, and builds the chosen screens in your existing component stack) · [`wzc520pyfm/open-intelligent-ui`](https://github.com/wzc520pyfm/open-intelligent-ui) (`created: 2026-11-22`, `9d`, `★ 151`, `17 ★/d`, `0 forks`, `MIT`, TypeScript: catalog-free Generative UI runtime combining **55 behavioral UI SDK widgets** with **`DESIGN.md` (`parseDesign` / `designToCss` CSS variable compilation)** so models stream MDX-like `IUI` markup to render live dashboards, support workbenches, sprint boards, and interactive SVG diagrams without pre-registered component lock-in) · [`jakubkrehel/outtrue`](https://github.com/jakubkrehel/outtrue) (`created: 2026-11-24`, `7d`, `★ 149`, `21 ★/d`, `0 forks`, `MIT`, TypeScript: high-speed **Oxlint (`>=1.92.0 <2`) rule suite for React and Tailwind v4** that blocks hardcoded pixel lengths (`design-system(no-raw-values)`: e.g., `mt-[16px]` ➔ `mt-4`) and component restyling leaks (`design-system(layout-only-classname)`), naming the exact fix in every error so coding agents self-correct in the same turn)
> **Core Enterprise Scenario**: Overcoming the four quality and architecture bottlenecks of AI-generated frontend and Generative UI engineering—**generic "AI slop" landing pages with broken mobile horizontal scrollbars, coding agents writing React code before visual UX alignment, rigid Generative UI component catalogs (`A2UI` / `OpenUI`) that block bespoke runtime layouts, and rapid design-system erosion caused by agents scattering arbitrary Tailwind classes (`mt-[16px]`, `rounded-full`) across application code**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need high-impact scroll-driven product launch pages (frame-sequence scroll films, multi-layer parallax, self-drawing SVG paths) verified across 5 scroll checkpoints on desktop and mobile** ➔ Choose **[`scrolltide/ai-studio-skill`](https://github.com/scrolltide/ai-studio-skill) (`★ 399`, `50 ★/d`)**.
   - **Plain-English Mechanism**: Prompting an LLM from scratch for a landing page yields stacked fade-in boxes. `scrolltide/ai-studio-skill` starts from the complete source of 9 real shipped Scrolltide builds (`NAÏADE`, `SELENE`, `Otis`, `Visor`, `Fluxora`, `Aurora`, `Monsoon`, `Glacier`, `Drop a Line`) and design rules measured from 317 published builds, adapts them to your brand, and automatically screenshots 0%, 25%, 50%, 75%, and 100% scroll positions on desktop and phone to fix console errors, sideways scroll, and broken assets.
2. **Need coding agents (`Claude Code`, `Codex`, `Cursor`) to design and review editable UI screens on a collaborative canvas using your repo's real routes, tokens, and copy before writing code** ➔ Choose **[`uxpilot-ai/frontend-design-skill`](https://github.com/uxpilot-ai/frontend-design-skill) (`★ 206`, `34 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Inspects your existing codebase first, asks permission before spending UX Pilot credits, generates interactive canvas screens via `https://mcp.uxpilot.net/mcp`, checks for low contrast or clipped text, and implements the approved screen using your repository's native components.
3. **Need runtime Generative UI for enterprise AI copilots, BI dashboards, and support workbenches without being locked into a predefined component catalog** ➔ Choose **[`wzc520pyfm/open-intelligent-ui`](https://github.com/wzc520pyfm/open-intelligent-ui) (`★ 151`, `17 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Separates behavior (`55 UI SDK primitives`) from appearance (`DESIGN.md` compiled into CSS variables via `parseDesign` / `designToCss`). The LLM streams MDX-like `IUI` markup defining layout, state, events, and data I/O—enabling custom dashboards, filterable tables, and interactive SVG diagrams without registering new React catalog components first.
4. **Need sub-second AST linting that stops coding agents from hardcoding pixel values (`mt-[16px]`) or restyling design-system primitives (`<Button className="rounded-full">`)** ➔ Choose **[`jakubkrehel/outtrue`](https://github.com/jakubkrehel/outtrue) (`★ 149`, `21 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Runs inside Rust-based `Oxlint` (`>=1.92.0 <2`) for React and Tailwind v4. It auto-rewrites exact token matches via `npx oxlint --fix` and outputs actionable error messages (`layout-only-classname`, `no-raw-values`) that instruct coding agents to use `@/components/ui` variant props instead of ad-hoc CSS overrides.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-project open-source stack compare against Commercial Cloud UI Generators (v0.dev / Lovable / Bolt.new) and Static Component Catalogs (A2UI / OpenUI)?

- **Four-Layer Enterprise AI Frontend & Generative UI Stack (Path C)**:
  1. **Canvas-First UX Prototyping Plane ➔ `uxpilot-ai/frontend-design-skill`**: Grounds UX Pilot canvas designs in real repo routes/copy and implements approved screens with existing components.
  2. **Scroll-Driven Brand Experience Plane ➔ `scrolltide/ai-studio-skill`**: Delivers cinematic scroll films and parallax experiences from 9 shipped builds with 5-checkpoint desktop/mobile QA.
  3. **Catalog-Free Runtime Generative UI Plane ➔ `wzc520pyfm/open-intelligent-ui`**: Streams live interactive workspaces over 55 UI SDK behaviors and `DESIGN.md` tokens.
  4. **Compile-Time Design-System AST Gate ➔ `jakubkrehel/outtrue`**: Enforces Tailwind v4 token scales and primitive boundaries via Oxlint.
- **When to choose Commercial Cloud Generators (v0 / Lovable / Bolt) instead?**
  - Choose cloud sandbox generators for greenfield standalone prototypes that do not need to live inside an existing enterprise monorepo or obey strict internal design-system primitives.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when building **inside production React/Tailwind v4 repositories**, requiring **zero design-system drift (`outtrue`)**, **catalog-free runtime Generative UI (`open-intelligent-ui`)**, and **automated 5-checkpoint scroll QA (`scrolltide`)**—cutting monthly frontend agency, SaaS, and manual CSS cleanup TCO by **96.75%**.

### Q2: How do we integrate these four tools into an enterprise frontend CI/CD pipeline?

1. **Single Source of Design Truth (`DESIGN.md` + `outtrue`)**:
   - Define brand colors, typography, spacing, and motion tokens in `DESIGN.md`, and configure `jakubkrehel/outtrue` in `.oxlintrc.json` pointing `primitives` at `@/components/ui` (with a baseline file for legacy code).
2. **Canvas-First Feature Screens & Scroll-Verified Launch Pages (`frontend-design-skill` + `ai-studio-skill`)**:
   - Use `uxpilot-ai/frontend-design-skill` to align on new product screens in UX Pilot before coding; use `scrolltide/ai-studio-skill` for flagship marketing/launch pages with automated 0/25/50/75/100% desktop and mobile screenshot verification.
3. **Live Generative UI Workbenches (`open-intelligent-ui`)**:
   - Mount `wzc520pyfm/open-intelligent-ui` inside internal support and analytics copilot surfaces, feeding the same `DESIGN.md` into `designToCss` so streamed `IUI` interfaces match the host application's theme automatically.

### Q3: What are the key licensing and production guardrails?

- **Architect Redlines**:
  1. **Asset Replacement & `NOASSERTION` Hygiene for `scrolltide/ai-studio-skill`**: Because `scrolltide/ai-studio-skill` carries `NOASSERTION` license metadata and ships reference media from real builds, always complete Step 6's handover checklist—replacing all demo fonts, videos, and brand assets with licensed enterprise media before production deployment.
  2. **Sanitized Design Briefs for `uxpilot-ai/frontend-design-skill`**: Ensure prompts sent to `https://mcp.uxpilot.net/mcp` contain only UI structure, public copy, and theme tokens—never proprietary customer data or credentials.
  3. **Baseline-First Rollout for `outtrue`**: Run `npx oxlint --fix` to resolve deterministic token replacements, then record remaining legacy violations in an Oxlint baseline so CI enforces strict zero-regression on all new agent PRs.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 3 (R947) scrolltide + uxpilot + open-intelligent-ui + outtrue Architecture](../../../assets/github-ai-radar-2026-12-01-r3-r947-scrolltide-uxpilot-openiui-outtrue.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise AI Frontend, Scroll Web, Generative UI & Design-System Selection"] --> B{"Primary Frontend or Generative UI Requirement?"}
    B -- "Standalone greenfield prototype outside enterprise repo" --> C["Commercial Cloud UI SaaS<br/>(v0.dev / Lovable / Bolt.new)"]
    B -- "Cinematic scroll-film / parallax launch site with 5-checkpoint viewport QA" --> D["scrolltide/ai-studio-skill<br/>(★399 · 9 Shipped Builds + 317-Build House Style + 0-100% Scroll QA)"]
    B -- "Canvas-first UX design from repo context before writing component code" --> E["uxpilot-ai/frontend-design-skill<br/>(Apache-2.0 · ★206 · Repo Brief + UX Pilot MCP Canvas-to-Code)"]
    B -- "Catalog-free runtime Generative UI streaming over DESIGN.md tokens" --> F["wzc520pyfm/open-intelligent-ui<br/>(MIT · ★151 · 55 UI SDK Behaviors + DESIGN.md CSS Compiler)"]
    B -- "Sub-second AST lint blocking raw pixels & primitive restyling in React/Tailwind v4" --> G["jakubkrehel/outtrue<br/>(MIT · ★149 · Oxlint Design-System Rules + Auto-Fix Hints)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph Design_Brief["1. Canvas-First & Scroll-Master Plane"]
        UXP["uxpilot-ai/frontend-design-skill (Apache-2.0)<br/>Repo Route/Token Brief · UX Pilot MCP Canvas"]
        SCT["scrolltide/ai-studio-skill<br/>9 Shipped Scroll Builds · 0/25/50/75/100% Viewport QA"]
    end

    subgraph Runtime_GenUI["2. Catalog-Free Generative UI Plane"]
        UXP --> OIU["wzc520pyfm/open-intelligent-ui (MIT)<br/>55 UI SDK Widgets + DESIGN.md CSS Vars + IUI Stream"]
        SCT --> OIU
    end

    subgraph AST_Guard["3. Compile-Time Design-System AST Gate"]
        OIU --> OUT["jakubkrehel/outtrue (MIT · Oxlint >=1.92)<br/>no-raw-values + layout-only-classname · npx oxlint --fix"]
    end
```

### 3.3 End-to-End Canvas Prototyping, Oxlint Self-Healing & 5-Checkpoint Viewport QA Sequence

```mermaid
sequenceDiagram
    participant Dev as Frontend Architect / Designer
    participant UXP as uxpilot-ai/frontend-design-skill (MCP)
    participant Agent as Coding Agent (Claude Code / Cursor / Codex)
    participant Outtrue as jakubkrehel/outtrue (Oxlint Gate)
    participant Scroll as scrolltide/ai-studio-skill (Viewport QA)

    Dev->>UXP: 1. Request UI redesign; skill extracts repo routes, DESIGN.md tokens & copy
    UXP-->>Dev: 2. After human credit approval, render editable UX Pilot canvas & fix contrast
    Dev->>Agent: 3. Approve screen (or select Scrolltide build) to implement in React + Tailwind v4
    Agent->>Outtrue: 4. Run npx oxlint; detect mt-[16px] and <Button className="rounded-full">
    Outtrue-->>Agent: 5. Auto-rewrite 16px to mt-4 and instruct Agent to use Button variant prop
    Agent->>Scroll: 6. Execute 0%, 25%, 50%, 75%, 100% desktop & phone scroll screenshots & error audit
    Scroll-->>Dev: 7. Deliver verified zero-overflow build & asset handover report
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Commercial Cloud UI vs. Agency Baseline)

| Dimension | `scrolltide/ai-studio-skill` (`★ 399`) | `uxpilot-ai/frontend-design-skill` (`★ 206`) | `wzc520pyfm/open-intelligent-ui` (`★ 151`) | `jakubkrehel/outtrue` (`★ 149`) | Commercial Cloud UI SaaS (v0.dev / Lovable / Bolt Teams) | External Creative Agency + Manual Design-System QA (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | 9 shipped scroll-film builds + 5-checkpoint viewport QA skill | Repo-grounded UX Pilot MCP canvas-to-code skill | Catalog-free Generative UI runtime over 55 UI SDK widgets & `DESIGN.md` | Oxlint React & Tailwind v4 design-system rule suite | Hosted prompt-to-UI cloud sandbox | Agency scroll-site builds + manual CSS code review |
| **Key Differentiator** | **Byte-identical source of 9 shipped builds + 317-site rules + 0-100% scroll QA** | **Designs editable screens on UX Pilot canvas before touching code** | **Decouples behavior from shape; streams bespoke UIs without a catalog** | **Blocks raw values & restyling leaks with agent-friendly fix hints** | Fast standalone prototyping | High bespoke polish, but multi-week lead times and high cost |
| **License** | `NOASSERTION` (replace demo media) | `Apache-2.0` | `MIT` | `MIT` | Proprietary Cloud SaaS | Commercial Agency Contract |
| **Monthly TCO (40-Eng Team)** | **`$312.00/mo` combined** (`$72.00` MCP/CI compute + `2.4h` ops) | Included in `$312.00/mo` stack | Included in `$312.00/mo` stack | Included in `$312.00/mo` stack | `~$2,480.00/mo` (Team seats + generation credits) | **`$9,600.00/mo`** (`$5,280.00` agency/SaaS + `43.2h` manual QA/cleanup) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Frontend, Design-System & AI App Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (External Creative Agency Scroll-Web Retainers + Commercial Prototyping SaaS Seats + Manual Multi-Viewport Scroll QA, Arbitrary-Tailwind Cleanup & Static Catalog Boilerplate)**: **`$5,280.00`** monthly agency/SaaS spend + **`43.2h × $100.00/h = $4,320.00`** engineering QA and CSS cleanup labor = **`$9,600.00/mo`**.
>   - **Path C (Self-Hosted `scrolltide/ai-studio-skill` + `uxpilot-ai/frontend-design-skill` + `wzc520pyfm/open-intelligent-ui` + `jakubkrehel/outtrue` Stack)**: **`$72.00`** approval-gated UX Pilot MCP credits and headless browser CI runners + **`2.4h × $100.00/h = $240.00`** `DESIGN.md` and Oxlint baseline maintenance = **`$312.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,288.00/mo`** (**`96.75%`** TCO reduction).

| Evaluation Path | Agency / Prototyping SaaS & CI Runner Cost | Viewport QA, CSS Cleanup & Catalog Maintenance Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: External Scroll-Web Agency + Commercial Prototyping Seats + Manual CSS QA** | `$5,280.00` | `43.2h` (`$4,320.00`) | **`$9,600.00`** | Baseline | Multi-week agency delays; agents pollute design systems with raw pixel classes |
| **Path B: Raw Prompted Tailwind + Slow ESLint Scripts + Rigid Component Catalogs** | `$1,340.00` | `19.0h` (`$1,900.00`) | **`$3,240.00`** | `-$6,360.00` (`-66.25%`) | Generic "AI slop" layouts, mobile scroll overflow, and rigid catalog lock-in |
| **Path C: `scrolltide` + `uxpilot-skill` + `open-intelligent-ui` + `outtrue` Stack** | **`$72.00`** | **`2.4h` (`$240.00`)** | **`$312.00`** | **`-$9,288.00` (`-96.75%`)** | **9 shipped scroll builds & 5-pt QA + canvas-first UX + catalog-free IUI + Oxlint gate** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Maintain `DESIGN.md` as the Single Source of Visual & Motion Tokens**: Version `DESIGN.md` at the repository root so both `wzc520pyfm/open-intelligent-ui` (`designToCss`) and coding agents share identical color, typography, spacing, and motion scales.
- [ ] **Enforce `jakubkrehel/outtrue` in Pre-Commit & CI**: Configure `outtrue/configs/recommended.json` in Oxlint pointing `primitives` at `@/components/ui`, run `npx oxlint --fix`, and baseline legacy files so agents cannot introduce raw pixel values or component restyling leaks.
- [ ] **Gate `uxpilot-ai/frontend-design-skill` on Human Credit Approval**: Keep human confirmation enabled before UX Pilot MCP canvas runs and strip sensitive internal URLs or credentials from design briefs.
- [ ] **Execute 5-Checkpoint Viewport QA & Asset Replacement in `scrolltide/ai-studio-skill`**: Require 0%, 25%, 50%, 75%, and 100% desktop and mobile scroll screenshots with zero horizontal overflow, and replace all reference fonts/videos prior to production launch.
