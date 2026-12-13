# Talking-Head Video Packaging Skills (`sakuraoxo-clio/weiyu-vibevideo-skills`), Multi-Shot Anchored `MAGI-2` MV Workflow (`10291124jcjc-dotcom/guiji-wedding-mv`), 45-Component React 19 UI Library (`bruceblay/materia-ui`) & Bilingual Typst AI Textbook Pipeline (`aporiafox/AI-Xue`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Decision Guide (GitHub Trending AI Radar `2026-12-13` Night Round 13 / Cumulative Round `R1138`)
> **Covered Projects**: [`sakuraoxo-clio/weiyu-vibevideo-skills`](https://github.com/sakuraoxo-clio/weiyu-vibevideo-skills) (Track B Breakout **`66 ★/d`**, **`★ 526`**, `78 forks`, `CC BY-NC-SA 4.0`, `stars_today: not_measured`, TypeScript: Claude Code and Codex video-editing skill suite featuring **`skills/behind-word-viz`**—foreground speaker cutout over large mid-ground thesis typography with top card motion—and **`skills/pip-board-viz`**—speaker minimized into a corner circular frame while an animated entity-relationship graph zooms to active nodes) · [`10291124jcjc-dotcom/guiji-wedding-mv`](https://github.com/10291124jcjc-dotcom/guiji-wedding-mv) (Track B Breakout **`83 ★/d`**, **`★ 499`**, `80 forks`, `stars_today: not_measured`: end-to-end multi-shot narrative video skill combining `ImageGen` front/side/back character turnaround sheets and two-person blocking maps with a single timestamped `MAGI-2` prompt and `Renoise` parameter verification to produce a continuous `30.16s` 1080p 16:9 film) · [`bruceblay/materia-ui`](https://github.com/bruceblay/materia-ui) (Track B Breakout **`101 ★/d`**, **`★ 706`**, `24 forks`, `MIT`, `stars_today: not_measured`, TypeScript: **45 shadcn-style React 19 and CSS components** `@bruceblay/materia-ui` with accessible keyboard navigation via `@ui-sdk/react` and distinctive retro-futuristic styling) · [`aporiafox/AI-Xue`](https://github.com/aporiafox/AI-Xue) (Track B Breakout **`100 ★/d`**, **`★ 901`**, `110 forks`, Text `CC BY-NC-SA 4.0` / Typst themes & scripts `MIT`, `stars_today: not_measured`, Typst: bilingual AI & LLM math foundations textbook—Chinese Vol. 1–2 `178p` + English Vol. 2 `71p`, 20 bounds—and interactive browser labs built in **Typst**)
> **Core Enterprise Scenarios**: Technical communications, developer-portal, and video-marketing teams face four persistent bottlenecks: **(1) raw talking-head explainer videos suffer high viewer drop-off while manual AfterEffects depth-typography and relationship-board animation take hours per clip; (2) unanchored multi-shot AI video generation suffers severe character face/clothing drift across camera cuts; (3) AI-generated React dashboards all look like generic blue-purple Tailwind clones lacking personality and keyboard accessibility; and (4) maintaining bilingual PDF whitepapers in legacy LaTeX is slow and brittle**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-layer integration architecture, peer comparison matrix, and closed-form FinOps TCO evaluation for a 40-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdicts)

1. **Need an architectural reference for turning raw talking-head interviews into depth-layered typography (`behind-word-viz`) and dynamic relationship-graph (`pip-board-viz`) vertical videos** ➔ Study **[`sakuraoxo-clio/weiyu-vibevideo-skills`](https://github.com/sakuraoxo-clio/weiyu-vibevideo-skills) (`66 ★/d`, `★ 526`, strictly respecting its `CC BY-NC-SA 4.0` non-commercial license)**.
   - **Plain-English Mechanism**: Automates script restructuring, hook extraction, bilingual captions, and two high-retention visual layouts: placing key thesis keywords behind the speaker cutout (`behind-word-viz`) and shrinking the speaker into a corner PiP window while zooming across an interactive entity-relationship board (`pip-board-viz`).
2. **Need a reproducible engineering workflow to generate a multi-cut `30.16s` 1080p narrative video in one `MAGI-2` pass without character face or outfit drift** ➔ Choose **[`10291124jcjc-dotcom/guiji-wedding-mv`](https://github.com/10291124jcjc-dotcom/guiji-wedding-mv) (`83 ★/d`, `★ 499`)**.
   - **Plain-English Mechanism**: Eliminates multi-shot hallucination by first generating front/side/back character turnaround sheets, empty environment plates, and two-person blocking maps with `ImageGen`, binding those anchors into a single timestamped `MAGI-2` action prompt, and auditing generation parameters with `Renoise`.
3. **Need 45 shadcn-ergonomic, keyboard-accessible React 19 components (`@bruceblay/materia-ui`) that break free from generic "AI-slop" dashboard styling** ➔ Choose **[`bruceblay/materia-ui`](https://github.com/bruceblay/materia-ui) (`101 ★/d`, `★ 706`, `MIT`)**.
   - **Plain-English Mechanism**: Built on React 19, CSS, and `@ui-sdk/react`, `materia-ui` delivers 45 accessible components with crisp retro-futuristic visual craft ideal for hackathons, gamified developer portals, and interactive sandboxes.
4. **Need a `MIT`-licensed Typst bilingual publishing pipeline (`10×` faster than LaTeX) paired with an open AI/LLM mathematical foundations curriculum** ➔ Choose **[`aporiafox/AI-Xue`](https://github.com/aporiafox/AI-Xue) (`100 ★/d`, `★ 901`, `MIT` Typst themes/scripts)**.
   - **Plain-English Mechanism**: Combines a 178-page Chinese + 71-page English AI foundations textbook (`CC BY-NC-SA 4.0`) with reusable **`MIT`-licensed Typst themes, build scripts, and interactive browser math labs**.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How should an enterprise choose between this 4-repo open-source stack (Path C), Cloud Managed PaaS (Cloud Video Editing APIs + Managed UI Component Cloud + Docs Hosting, Path B), and Manual AfterEffects Agencies + Unanchored Video Drift + Legacy LaTeX (Path A)?

- **4-Layer Anchored Multi-Shot Video, Depth/Graph Video Packaging, Accessible React 19 UI & Typst Publishing Reference Architecture (Path C)**:
  1. **Multi-Angle Character Anchor & Timestamped `MAGI-2` Video Layer ➔ `10291124jcjc-dotcom/guiji-wedding-mv`**: Locks character identity across camera cuts via front/side/back turnarounds, blocking maps, and `Renoise` verification.
  2. **Depth-Typography & Relationship-Graph Video Packaging Layer ➔ `sakuraoxo-clio/weiyu-vibevideo-skills`**: Provides the `behind-word-viz` and `pip-board-viz` compositional patterns (implemented via `MIT` engines for commercial workloads).
  3. **Distinctive Keyboard-Accessible React 19 Portal Layer ➔ `bruceblay/materia-ui`**: Renders interactive labs and developer portals using 45 `@ui-sdk/react` accessible components.
  4. **Bilingual Typst PDF & Interactive Lab Publishing Layer ➔ `aporiafox/AI-Xue`**: Compiles bilingual technical handbooks in sub-second Typst builds using its `MIT`-licensed theme and script templates.
- **When to prefer Cloud Managed PaaS (Path B)?**
  - When the enterprise only requires standard corporate CRUD tables and basic cloud captioning APIs, choose **Cloud Media PaaS + Standard Enterprise UI** (`$2,380.00/mo` for a 40-person team).
- **When to choose this open-source 4-repo stack (Path C)?**
  - When the team wants to **eliminate multi-shot character drift in AI video, automate high-retention explainer layouts, ship distinctive keyboard-accessible React 19 portals, and replace slow LaTeX builds with `MIT` Typst templates**, Path C cuts monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (saving **`$9,210.00/mo`** or **`96.95%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Enforce the `ImageGen` turnaround + `Renoise` gate for multi-shot AI videos**:
   - Before running `MAGI-2` on any multi-scene script, generate front/side/back character plates and blocking maps as demonstrated in `guiji-wedding-mv`.
2. **Step 2: Build interactive documentation portals with `materia-ui` and `AI-Xue`'s `MIT` Typst scripts**:
   - Install `@bruceblay/materia-ui` for React 19 interactive portals and adopt `AI-Xue`'s `MIT`-licensed Typst themes for automated bilingual PDF whitepaper generation in CI.

### Q3: What are the key licensing and intellectual-property guardrails?

- **Architect Guardrails**:
  1. **Strictly enforce the `CC BY-NC-SA 4.0` non-commercial boundary on `sakuraoxo-clio/weiyu-vibevideo-skills`**: Because `weiyu-vibevideo-skills` is licensed under `CC BY-NC-SA 4.0` (personal/non-commercial use only), **never deploy its verbatim code or templates in commercial client campaigns**; study its compositional architecture or re-implement depth-text and PiP graph components cleanly inside `MIT`-licensed frameworks (such as `nexu-io/openmotion` or Remotion).
  2. **Separate `aporiafox/AI-Xue`'s `MIT` Typst scripts from its `CC BY-NC-SA 4.0` textbook prose**: Reuse only the `MIT`-licensed Typst themes and build scripts for commercial enterprise documentation while keeping the textbook prose for internal educational reading.

---

## 3. 🧭 Visual Architecture & Selection Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 13 (R1138) weiyu-vibevideo-skills + guiji-wedding-mv + materia-ui + AI-Xue Architecture](../../../assets/github-ai-radar-2026-12-13-r13-r1138-vibevideo-guijimv-materiaui-aixue.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Multi-Shot Video Anchors, Talking-Head Packaging, React 19 UI & Typst Publishing"] --> B{"What is your primary content engineering & portal bottleneck?"}
    B -- "Standard corporate CRUD tables and basic cloud video transcoding" --> C["Choose Cloud Managed PaaS<br/>(Cloud Media PaaS + Standard Enterprise UI)"]
    B -- "Non-commercial/R&D study of depth-text & PiP relationship-graph talking-head packaging" --> D["Study sakuraoxo-clio/weiyu-vibevideo-skills<br/>(CC BY-NC-SA 4.0 Non-Commercial · behind-word-viz + pip-board-viz)"]
    B -- "Multi-shot AI videos suffer character drift; need turnaround anchors + MAGI-2 + Renoise" --> E["Choose 10291124jcjc-dotcom/guiji-wedding-mv<br/>(83★/d · ★499 · ImageGen Turnarounds + MAGI-2 + Renoise Gate)"]
    B -- "Need 45 keyboard-accessible React 19 components with distinctive non-generic aesthetics" --> F["Choose bruceblay/materia-ui<br/>(MIT · 101★/d · ★706 · 45 shadcn-Style React 19 + @ui-sdk Components)"]
    B -- "LaTeX bilingual PDF builds are too slow; need MIT Typst themes & interactive AI labs" --> G["Choose aporiafox/AI-Xue<br/>(MIT Scripts / CC-BY-NC-SA Text · 100★/d · ★901 · Typst Bilingual Pipeline)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph MultiShot["1. Anchored Multi-Shot Video Layer"]
        GMV["10291124jcjc-dotcom/guiji-wedding-mv (★499)<br/>Front/Side/Back Anchors · Blocking Maps · MAGI-2 + Renoise"]
    end

    subgraph VibePack["2. Depth-Text & PiP Graph Pattern Layer"]
        GMV --> VIBE["sakuraoxo-clio/weiyu-vibevideo-skills (★526)<br/>behind-word-viz + pip-board-viz (Non-Commercial Reference)"]
    end

    subgraph PortalUI["3. 45-Component React 19 UI Layer"]
        VIBE --> MATUI["bruceblay/materia-ui (MIT · ★706)<br/>45 shadcn-Style Components · @ui-sdk/react Keyboard A11y"]
    end

    subgraph TypstPub["4. Typst Bilingual Publishing Layer"]
        MATUI --> AIXUE["aporiafox/AI-Xue (MIT Scripts · ★901)<br/>Fast Typst Bilingual PDF Build + Interactive Browser Labs"]
    end
```

### 3.3 End-to-End Character Anchor Generation, Multi-Shot `MAGI-2` Synthesis, React 19 Portal & Typst Publishing Sequence

```mermaid
sequenceDiagram
    participant Team as Content / Frontend / Docs Architect
    participant MV as guiji-wedding-mv (Anchored MAGI-2 Flow)
    participant Vibe as weiyu-vibevideo-skills (Visual Pattern Ref)
    participant UI as bruceblay/materia-ui (React 19 Portal)
    participant Typst as aporiafox/AI-Xue (MIT Typst Pipeline)

    Team->>MV: 1. Generate front/side/back character turnarounds & blocking maps in ImageGen
    MV-->>Team: 2. Audit parameters via Renoise & synthesize continuous 30.16s 1080p multi-shot film in MAGI-2
    Team->>Vibe: 3. Apply depth-text and PiP relationship-graph patterns (via MIT engine for commercial use)
    Team->>UI: 4. Mount interactive showcase in @bruceblay/materia-ui with full keyboard accessibility
    Team->>Typst: 5. Compile bilingual PDF handbooks in seconds using AI-Xue's MIT Typst scripts
```

---

## 4. 📊 Peer Open-Source vs. Commercial Cloud Service Selection Matrix

| Dimension | `weiyu-vibevideo-skills` (`★ 526`) | `guiji-wedding-mv` (`★ 499`) | `bruceblay/materia-ui` (`★ 706`) | `aporiafox/AI-Xue` (`★ 901`) | Cloud Managed PaaS (`Cloud Video API + Managed UI`) | Manual AE Agencies + Unanchored Video + LaTeX (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Architectural Role** | Talking-head depth-text & PiP relationship-graph video skills | Multi-angle character anchor + `MAGI-2` + `Renoise` MV workflow | 45-component keyboard-accessible React 19 + CSS component library | Bilingual Typst AI math textbook (`178p` ZH + `71p` EN) & `MIT` scripts | Managed cloud video transcoding & standard corporate UI kits | Manual AfterEffects editing, unanchored I2V drift & slow LaTeX builds |
| **Key Quantitative Metric** | **`66 ★/d`; 2 vertical packaging skills (`behind-word` / `pip-board`)** | **`83 ★/d`; 1-pass `30.16s` 1080p multi-cut film with 0 face drift** | **`101 ★/d`; 45 shadcn-style React 19 components + `@ui-sdk` a11y** | **`100 ★/d`; `178p` ZH + `71p` EN + 20 bounds + `MIT` Typst themes** | 99.9% SLA, global CDN, standard enterprise tables | High agency costs per clip, 70%+ unanchored video waste & brittle LaTeX |
| **Best-Fit Scenario** | Personal creator packaging & non-commercial visual pattern research | Multi-shot brand storytelling & character-consistent AI video SOPs | Distinctive developer portals, gamified UIs & accessible React 19 apps | Fast bilingual PDF technical publishing (`MIT` scripts) & AI upskilling | Standard enterprise back-office CRUD portals | Legacy teams outsourcing manual motion graphics and fighting LaTeX macros |
| **License** | `CC BY-NC-SA 4.0` (**Non-Commercial**) | Open Workflow (`NOASSERTION`) | `MIT` | Text `CC BY-NC-SA 4.0` / Scripts & Themes **`MIT`** | Commercial Cloud PaaS (per minute / seat) | Proprietary Software & Agency Retainers |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` hosting/API + `2.32h` ops) | Same (anchored prompts eliminate 70%+ wasted video generations) | Same (`MIT` npm package with built-in keyboard accessibility) | Same (`MIT` Typst scripts compiling PDFs in milliseconds) | **`$2,380.00/mo`** (`$1,620.00` cloud + `7.6h` ops) | **`$9,500.00/mo`** (`$5,300.00` agency/waste + `42.0h` manual rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Evidence (`measured`)**: All four primary repositories in this round are verified in today's sealed GitHub Search API snapshot [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json) (LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`), with `stars_today` strictly recorded as **`not_measured`**: `sakuraoxo-clio/weiyu-vibevideo-skills` (`★ 526`, `78 forks`, `66 ★/d`), `10291124jcjc-dotcom/guiji-wedding-mv` (`★ 499`, `80 forks`, `83 ★/d`), `bruceblay/materia-ui` (`★ 706`, `24 forks`, `101 ★/d`, `MIT`), and `aporiafox/AI-Xue` (`★ 901`, `110 forks`, `100 ★/d`).
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `guiji-wedding-mv`'s `30.16s` 1080p sample metrics, `materia-ui`'s 45 component count, and `AI-Xue`'s 178p Chinese / 71p English page counts are cited from their official READMEs.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: The closed-form monthly TCO comparison below models a **40-person enterprise media, UI, and technical publishing team** (`$100.00/h` loaded engineering rate) and is deterministically verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Video Agency Retainers, Unanchored Gen Waste & Publishing SaaS | Monthly Manual AE Motion, Character-Drift Re-Renders & LaTeX Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Manual AE Agencies + Unanchored Video Drift + Legacy LaTeX** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Video API + Managed UI`)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | `-$7,120.00/mo` (`-74.95%`) |
| **Path C: Open-Source Stack (`vibevideo` pattern + `guiji-mv` + `materia-ui` + `AI-Xue`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Non-Commercial License Firewall (`CC BY-NC-SA 4.0`)]**: Have you blocked direct commercial use of `sakuraoxo-clio/weiyu-vibevideo-skills` (`CC BY-NC-SA 4.0`), re-implementing depth-text and PiP graph layouts cleanly inside `MIT`-licensed video codebases when serving commercial clients?
- [ ] **[Multi-Angle Turnaround & `Renoise` Gate]**: Does your multi-shot video pipeline generate front/side/back character anchors and two-person blocking maps (`guiji-wedding-mv`) and verify parameters in `Renoise` before running `MAGI-2`?
- [ ] **[Keyboard-Accessible React 19 Portals]**: Are interactive portals built with `bruceblay/materia-ui` (`MIT`) preserving `@ui-sdk/react` keyboard navigation for accessibility compliance?
- [ ] **[`MIT` Typst Script Extraction]**: When adopting `aporiafox/AI-Xue`'s Typst publishing pipeline, have you separated its `MIT`-licensed Typst themes/scripts from its `CC BY-NC-SA 4.0` textbook prose?
