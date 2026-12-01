# Frame-Verified Engine Rebuilder (`erkamyaman/rea-games`), Self-Hosted Inpainting & 31-Language Video Studio (`xuliang2024/video-watermark-remover`), 3-Role Domain Product Research Skill (`Cindyzhan1/domain-aware-product-research-skill`) & Visual Active-Recall Whiteboard (`Tasihi89/vibe-learning`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 12 / Cumulative Round 956)
> **Covered Repositories**: [`erkamyaman/rea-games`](https://github.com/erkamyaman/rea-games) (`created: 2026-11-25`, `6d`, `★ 621`, `104 ★/d`, `130 forks`, `MIT`, JavaScript: behavior-spec (`GAME.md`) reverse-engineering and cross-engine rebuild harness for Claude Code and Codex that ports interactive apps and games to Web, Rust, or Godot and **proves frame-by-frame state or draw-call equivalence across `806,152` recorded inputs across 9 verified games**) · [`xuliang2024/video-watermark-remover`](https://github.com/xuliang2024/video-watermark-remover) (`created: 2026-11-24`, `7d`, `★ 569`, `81 ★/d`, `73 forks`, `Apache-2.0`, TypeScript/Python: **CleanFrame (净影)** self-hosted FastAPI 0.115+ & React 18.3 studio for AI video watermark/logo inpainting, hardcoded subtitle removal, and **31-language video translation, dubbing, and subtitle burn-in**, featuring both `Live` Volcengine LAS/TOS execution and zero-cost `Local Mock` testing) · [`Cindyzhan1/domain-aware-product-research-skill`](https://github.com/Cindyzhan1/domain-aware-product-research-skill) (`created: 2026-11-19`, `12d`, `★ 396`, `33 ★/d`, `42 forks`, `MIT`: `agentskills.io`-compliant research partner that uncovers unknown business rules, hidden sub-features, dependencies, and edge cases across **Designer, Product Manager, and Developer perspectives**, integrating Figma/FigJam/Miro boards into an interactive **Research Explorer HTML**) · [`Tasihi89/vibe-learning`](https://github.com/Tasihi89/vibe-learning) (`created: 2026-11-18`, `13d`, `★ 344`, `26 ★/d`, `33 forks`, `MIT`, HTML/Node: local-first visual learning workbench on `127.0.0.1:4178` that explains complex systems through multi-page step-by-step diagrams, inline text-selection side threads, and **Feynman Active-Recall visual diffing**—drawing the learner's restated mental model beside the ground-truth diagram)
> **Core Enterprise Scenario**: Solving four high-cost delivery bottlenecks across interactive software modernization, global video localization, vertical product discovery, and technical architecture onboarding—**porting interactive Web/Canvas/legacy apps to new engines without frame-level behavioral verification, paying steep per-minute SaaS fees or leaking unreleased footage to erase hardcoded subtitles and dub 31 languages, missing domain-specific edge cases when entering unfamiliar verticals (finance, healthcare, industrial), and passive documentation reading that leaves engineers with flawed mental models**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need to migrate interactive applications, simulations, or games across engines (`Web`, `Rust`, `Godot`) and mathematically prove that the rebuild matches the original on every single frame** ➔ Choose **[`erkamyaman/rea-games`](https://github.com/erkamyaman/rea-games) (`★ 621`, `104 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Extracts an open behavior specification (`GAME.md`), rebuilds the application in the target engine, and replays deterministic seeded input recordings—verified across **9 games and `806,152` recorded inputs** (matching internal state on every frame across `104,208` frames in `Blocks` and `1,800` steps in `Dino`, or matching all `1,140` draw-call steps in `Canvas Bird` when internal state is private).
2. **Need a self-hosted, intranet-safe studio (`Apache-2.0`) that erases video watermarks and hardcoded subtitles via AI video inpainting and produces 31-language translated/dubbed videos** ➔ Choose **[`xuliang2024/video-watermark-remover`](https://github.com/xuliang2024/video-watermark-remover) (CleanFrame, `★ 569`, `81 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Deploys via `docker compose up -d` (FastAPI 0.115+ backend + React 18.3/TypeScript 5.6 frontend) with 19 configurable environment variables, supporting zero-cost `Local Mock` integration testing and `Live` Volcengine LAS/TOS video inpainting + 31-language translation/dubbing while keeping raw media inside your corporate network.
3. **Need an `agentskills.io` skill that systematically uncovers "unknown unknowns"—hidden business rules, dependencies, and edge cases—when designing products in unfamiliar enterprise domains** ➔ Choose **[`Cindyzhan1/domain-aware-product-research-skill`](https://github.com/Cindyzhan1/domain-aware-product-research-skill) (`★ 396`, `33 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Analyzes unfamiliar verticals (futures trading, clinical workflows, enterprise ERP) through **Designer, Product Manager, and Developer lenses**, incorporates annotated Figma/FigJam/Miro screenshots and competitor UI references, and compiles an interactive **Research Explorer HTML** before code is written.
4. **Need a local macOS visual learning studio (`127.0.0.1:4178`) that teaches complex architectures via step-by-step progressive diagrams and verifies comprehension through Feynman active-recall diagram diffing** ➔ Choose **[`Tasihi89/vibe-learning`](https://github.com/Tasihi89/vibe-learning) (`★ 344`, `26 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Draws one conceptual change per page alongside plain-language explanations, supports inline selection follow-up threads, and lets engineers explain the system back in their own words—drawing their mental model next to the correct architecture diagram to expose gaps immediately.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-project open-source stack compare against Commercial SaaS Equivalents (Manual Engine Rewrites + Commercial Video Localization SaaS [HeyGen/Rask AI] + External Vertical UX Agencies)?

- **Four-Layer Enterprise Modernization, Localization, Discovery & Onboarding Stack (Path C)**:
  1. **3-Role Domain Discovery Plane ➔ `domain-aware-product-research-skill`**: Generates interactive Research Explorer HTML maps of domain rules and edge cases.
  2. **Visual Active-Recall Onboarding Plane ➔ `Tasihi89/vibe-learning`**: Builds and verifies engineer mental models via step-by-step diagrams on `127.0.0.1:4178`.
  3. **Frame-Verified Engine Rebuild Plane ➔ `erkamyaman/rea-games`**: Proves frame-by-frame equivalence across `806,152` recorded steps via `GAME.md` specs.
  4. **Self-Hosted Video Inpainting & 31-Lang Dubbing Plane ➔ `xuliang2024/video-watermark-remover`**: Runs CleanFrame inside Docker for hardcoded subtitle removal and 31-language localization.
- **When to choose Commercial Cloud SaaS instead?**
  - Choose hosted pay-per-clip SaaS (such as `erasevid.com` or HeyGen) when localizing a handful of public marketing clips without Docker infrastructure.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when you need **provable frame-exact interactive software migration (`rea-games`)**, **high-volume intranet-hosted subtitle inpainting and 31-language localization (`CleanFrame`)**, and **structured vertical domain discovery + active-recall onboarding**—saving **96.91%** in monthly localization SaaS, consulting, and manual QA TCO.

### Q2: How do we integrate these four tools into an enterprise product and localization lifecycle?

1. **Vertical Domain Discovery & Mental-Model Alignment (`domain-aware-product-research-skill` + `vibe-learning`)**:
   - Generate a 3-role Research Explorer HTML with `domain-aware-product-research-skill` to surface hidden domain constraints, and onboard engineers onto the target architecture using `vibe-learning`'s active-recall diagram comparison.
2. **Deterministic Interactive Engine Migration (`rea-games`)**:
   - Capture legacy application behavior in `GAME.md` and run automated seeded input recordings in CI to verify 100% frame/draw-call parity across Web, Rust, or Godot targets.
3. **Batch Multi-Language Video Localization (`video-watermark-remover`)**:
   - Validate pipeline integrations against CleanFrame's `Local Mock` mode in CI, then run batch hardcoded-subtitle inpainting and 31-language dubbing in self-hosted Docker containers.

### Q3: What are the key IP, compliance, and security guardrails?

- **Architect Redlines**:
  1. **Authorized Media Only in CleanFrame**: Restrict `xuliang2024/video-watermark-remover` strictly to enterprise-owned videos or licensed localization masters (e.g., removing burned-in source-language subtitles before burning 31 target languages); never strip third-party copyright attributions.
  2. **Clean-Room `GAME.md` Specs & Original Art in `rea-games`**: Rebuild interactive software from behavioral `GAME.md` specifications and original/procedural art assets rather than copying proprietary third-party sprites.
  3. **Preserve Project-Scoped File Boundaries in `vibe-learning`**: Keep `Tasihi89/vibe-learning` restricted to its default `~/.vibe-learning/<project>/` directory with shell execution disabled unless explicitly authorized for local codebase walkthroughs.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 12 (R956) rea-games + video-watermark-remover + domain-aware-product-research-skill + vibe-learning Architecture](../../../assets/github-ai-radar-2026-12-01-r12-r956-reagames-cleanframe-domainresearch-vibelearning.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Frame-Exact Rebuild, Video Inpainting/Dubbing, Domain UX & Visual Learning Selection"] --> B{"Primary Engineering, Content or Onboarding Bottleneck?"}
    B -- "One-off public clip translation with zero Docker ops" --> C["Commercial Cloud Video SaaS<br/>(EraseVid Cloud / HeyGen)"]
    B -- "Porting interactive apps/games to Web/Rust/Godot with frame-by-frame proof" --> D["erkamyaman/rea-games<br/>(MIT · ★621 · GAME.md Spec + 806,152 Recorded Inputs Equivalence Gate)"]
    B -- "Self-hosted batch hardcoded-subtitle inpainting & 31-language dubbing" --> E["xuliang2024/video-watermark-remover<br/>(Apache-2.0 · ★569 · CleanFrame FastAPI+React Docker + Live/Mock Modes)"]
    B -- "Uncovering unknown domain rules & edge cases across PM/Design/Dev lenses" --> F["Cindyzhan1/domain-aware-product-research-skill<br/>(MIT · ★396 · Figma/Miro Ingestion + Interactive Research Explorer HTML)"]
    B -- "Step-by-step whiteboard diagrams & Feynman active-recall mental-model diffing" --> G["Tasihi89/vibe-learning<br/>(MIT · ★344 · Local 127.0.0.1:4178 Progressive Diagrams + Active Recall)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph Domain_Explore["1. 3-Role Domain Discovery Plane"]
        DPR["Cindyzhan1/domain-aware-product-research-skill (MIT)<br/>Designer/PM/Dev Lenses · Figma/Miro · Research Explorer HTML"]
    end

    subgraph Visual_Learn["2. Visual Active-Recall Onboarding Plane"]
        DPR --> VBL["Tasihi89/vibe-learning (MIT · 127.0.0.1:4178)<br/>Progressive Whiteboard · Selection Q&A · Active-Recall Diff"]
    end

    subgraph Frame_Rebuild["3. Frame-Exact Engine Rebuild Plane"]
        VBL --> REA["erkamyaman/rea-games (MIT)<br/>GAME.md Spec · Web/Rust/Godot · 806,152-Step Frame/Draw Gate"]
    end

    subgraph Video_Global["4. Self-Hosted Video Localization Plane"]
        REA --> CLF["xuliang2024/video-watermark-remover (Apache-2.0)<br/>Docker CleanFrame · Subtitle Inpainting + 31-Lang Dubbing"]
    end
```

### 3.3 End-to-End Domain Discovery, Active-Recall Onboarding, Frame-Exact Migration & 31-Lang Video Sequence

```mermaid
sequenceDiagram
    participant Team as Solution Architect / Product & Eng Team
    participant Domain as domain-aware-product-research-skill
    participant Vibe as Tasihi89/vibe-learning (127.0.0.1:4178)
    participant Rea as erkamyaman/rea-games (GAME.md)
    participant Clean as CleanFrame (video-watermark-remover)

    Team->>Domain: 1. Input unfamiliar vertical brief & Figma/Miro boards
    Domain-->>Team: 2. Output interactive Research Explorer HTML with 3-role edge cases
    Team->>Vibe: 3. Study step-by-step state diagrams & submit Feynman active-recall explanation
    Vibe-->>Team: 4. Render learner mental-model diagram beside ground truth to resolve gaps
    Team->>Rea: 5. Rebuild legacy interactive module from GAME.md & replay 100k+ seeded steps
    Rea-->>Team: 6. Certify 100% frame-by-frame state and draw-call equivalence
    Team->>Clean: 7. Erase burned-in source subtitles & dub demo videos into 31 languages in Docker
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Stack vs. Commercial SaaS vs. Legacy Baseline)

| Dimension | `erkamyaman/rea-games` (`★ 621`) | `video-watermark-remover` (`★ 569`) | `domain-aware-product-research-skill` (`★ 396`) | `Tasihi89/vibe-learning` (`★ 344`) | Commercial SaaS Stack (HeyGen/Rask AI + Domain Consulting) | Unverified Porting + FFmpeg Blur Boxes + Static Docs (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | `GAME.md` behavior-spec & frame-exact cross-engine rebuilder | Self-hosted AI video watermark/subtitle inpainting & 31-lang studio | 3-role vertical domain discovery & Research Explorer HTML generator | Local `127.0.0.1:4178` progressive diagram & active-recall tutor | Metered cloud video localization & external domain consultants | Manual playtesting, ugly blur overlays & passive text reading |
| **Key Differentiator** | **Proves frame-by-frame equivalence across `806,152` recorded inputs** | **Apache-2.0 Docker self-hosting + `Live`/`Local Mock` modes** | **Surfaces "unknown unknowns" across Designer, PM & Dev lenses** | **Draws the learner's restated mental model to diff against truth** | Zero local container setup | High per-minute video SaaS bills and subtle state drift bugs |
| **License** | `MIT` | `Apache-2.0` | `MIT` | `MIT` | Proprietary SaaS / Consulting | Ad-Hoc Workflows |
| **Monthly TCO (40-Eng Team)** | **`$300.00/mo` combined** (`$65.00` Docker/replay + `2.35h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | `~$2,720.00/mo` (Per-minute video SaaS + consulting) | **`$9,700.00/mo`** (`$5,360.00` SaaS/consulting + `43.4h` manual QA) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Interactive Migration, Video Localization & Product UX Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial Per-Minute Video Localization/Inpainting SaaS + External Vertical Domain UX Consulting + Manual Cross-Engine Playtesting, Frame-by-Frame Subtitle Cleanup & Slow Engineer Onboarding)**: **`$5,360.00`** monthly SaaS and consulting spend + **`43.4h × $100.00/h = $4,340.00`** engineering and design labor = **`$9,700.00/mo`**.
>   - **Path C (Self-Hosted `erkamyaman/rea-games` + `xuliang2024/video-watermark-remover` + `Cindyzhan1/domain-aware-product-research-skill` + `Tasihi89/vibe-learning` Stack)**: **`$65.00`** self-hosted Docker CleanFrame and headless replay runner compute + **`2.35h × $100.00/h = $235.00`** `GAME.md` and Research Explorer maintenance = **`$300.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,400.00/mo`** (**`96.91%`** TCO reduction).

| Evaluation Path | Video Localization SaaS / Consulting & Compute Cost | Migration QA, Subtitle Erase & Discovery Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Per-Minute Video SaaS + Domain Consulting + Manual QA** | `$5,360.00` | `43.4h` (`$4,340.00`) | **`$9,700.00`** | Baseline | Expensive per-minute video localization; manual playtests miss state drift |
| **Path B: Unverified LLM Rewrites + FFmpeg Blur Boxes + Generic Chat** | `$1,330.00` | `18.7h` (`$1,870.00`) | **`$3,200.00`** | `-$6,500.00` (`-67.01%`) | Physics/state divergence on rebuilds; blur boxes ruin localized video UX |
| **Path C: `rea-games` + `CleanFrame` + `domain-research` + `vibe-learning`** | **`$65.00`** | **`2.35h` (`$235.00`)** | **`$300.00`** | **`-$9,400.00` (`-96.91%`)** | **806k-step frame parity + 31-lang video studio + 3-role explorer + active recall** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Require Seeded Frame/Draw-Call Parity in `rea-games`**: Author an open `GAME.md` specification and verify 100% frame-by-frame equivalence on recorded input streams before signing off on cross-engine migrations.
- [ ] **Self-Host CleanFrame (`video-watermark-remover`) with `Local Mock` CI Tests**: Run integration tests in `Local Mock` mode and restrict production Volcengine LAS inpainting/dubbing runs to enterprise-owned media assets.
- [ ] **Deliver 3-Role Research Explorer HTML via `domain-aware-product-research-skill`**: Review Designer, PM, and Developer edge-case matrices before freezing requirements in unfamiliar verticals.
- [ ] **Verify Complex System Onboarding with `vibe-learning` Active Recall**: Have engineers complete a visual active-recall restatement on `127.0.0.1:4178` before modifying core state-machine modules.
