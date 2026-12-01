# Blender-Proxy Film Director (`memoryoffish/film-director-skill-plugin`), 20-Direction 3D WebGPU World-Taste (`StarKnightt/world-taste`), 3.9s Warm Xcode Worktree Build Slots (`ertembiyik/xcslot`) & 11-Skill YouTube Outlier Research Suite (`Mohcen56/ytb-research-skills`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 9 / Cumulative Round 953)
> **Covered Repositories**: [`memoryoffish/film-director-skill-plugin`](https://github.com/memoryoffish/film-director-skill-plugin) (`created: 2026-11-22`, `9d`, `★ 144`, `16 ★/d`, `22 forks`, `Apache-2.0`, Python: "Agent as Director" skill and plugin that models the scene's **3D greybox proxy world in Blender first** to lock character blocking, camera angles, and door swing directions, applies **8 cinematic cut transitions**—occlusion wipe, doorway pass, push-through, flash-white, match cut, medium transition—and layers J/L-cut cross-seam audio with per-segment loudness normalization) · [`StarKnightt/world-taste`](https://github.com/StarKnightt/world-taste) (`created: 2026-11-17`, `14d`, `★ 148`, `11 ★/d`, `16 forks`, `MIT`, JavaScript: art-direction and browser verification skill for `Three.js`, `React Three Fiber`, and `WebGPU` 3D worlds, bundling **20 quantified art directions** with exact numerical parameters for sun angle, sun color, fog, exposure, and palette, a starter kit of WebGPU terrain/water/sky modules, and an iterative fixed-camera browser screenshot loop that diffs renders side-by-side against real reference photos on a contact sheet) · [`ertembiyik/xcslot`](https://github.com/ertembiyik/xcslot) (`created: 2026-11-23`, `8d`, `★ 142`, `18 ★/d`, `8 forks`, `MIT`, TypeScript: warm Xcode build slot manager for parallel coding agents on macOS that mirrors new `git worktree` checkouts into fixed-path warm `DerivedData` slots, turning cold `85 s` builds of 1,510 Swift files into **`3.9 s` incremental builds (`21.8×` faster, `anonymized_reported`)** while rewriting compiler diagnostic paths back to the worktree) · [`Mohcen56/ytb-research-skills`](https://github.com/Mohcen56/ytb-research-skills) (`created: 2026-11-18`, `13d`, `★ 127`, `10 ★/d`, `19 forks`, `MIT`, Python: **11-skill local YouTube and short-form video intelligence toolkit**—including `outlier-pulse`, `breakout-detector`, `hook-machine`, `video-breakdown`, and `channel-analysis`—that detects competitor outlier videos, grades hooks, and syncs timestamped breakdowns to Canva using a free YouTube API key)
> **Core Enterprise Scenario**: Solving four high-cost bottlenecks across digital media production, 3D web experiences, and parallel iOS agent engineering—**producing video scripts without data on which competitor hooks actually outperform channel baselines, multi-shot AI videos suffering from broken spatial continuity and abrupt cuts, flat-lit "plastic" Three.js/WebGPU scenes, and parallel iOS coding agents triggering 85-second cold Xcode rebuilds on every new `git worktree`**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need coding agents to direct multi-shot short films with locked 3D spatial continuity, 8 professional cut transitions, and cross-seam J/L-cut audio engineering** ➔ Choose **[`memoryoffish/film-director-skill-plugin`](https://github.com/memoryoffish/film-director-skill-plugin) (`★ 144`, `22 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Instead of hoping text-to-video models keep room geometry consistent across cuts, the agent first builds a 3D greybox proxy stage in Blender (locking character positions, camera lenses, and door directions), feeds the proxy renders as structural references, applies 8 classic film transitions, and normalizes multi-track dialogue/ambience/SFX/music across cuts.
2. **Need coding agents to build Three.js, React Three Fiber, or WebGPU 3D browser worlds with real-world lighting, atmospheric fog, and automated reference-photo contact-sheet verification** ➔ Choose **[`StarKnightt/world-taste`](https://github.com/StarKnightt/world-taste) (`★ 148`, `16 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Replaces "flat green light and plastic water" with 20 numerical art-direction presets (sun angle, color temperature, fog, exposure), reusable WebGPU modules, and a strict subsystem-by-subsystem browser loop that screenshots fixed cameras next to real reference photographs until the contact sheet has zero must-fix flags.
3. **Need parallel iOS/macOS coding agents working in separate `git worktree`s to share warm Xcode build caches (`3.9 s` incremental builds instead of `85 s` cold rebuilds)** ➔ Choose **[`ertembiyik/xcslot`](https://github.com/ertembiyik/xcslot) (`★ 142`, `18 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Xcode invalidates its build cache whenever the project path changes, so every new agent worktree normally compiles from scratch. Prefixing `xcslot xcodebuild ...` mirrors the worktree into a free fixed-path warm slot, runs an incremental build (`85 s ➔ 3.9 s` on 1,510 Swift files in `IceCubesApp`, `anonymized_reported`), and maps compiler output paths back to the original worktree.
4. **Need a local 11-skill suite that identifies competitor YouTube/short-form outlier videos, performs frame-by-frame hook breakdowns, and syncs structured research tables to Canva** ➔ Choose **[`Mohcen56/ytb-research-skills`](https://github.com/Mohcen56/ytb-research-skills) (`★ 127`, `19 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Uses a free YouTube API key and 11 specialized skills (`outlier-pulse`, `breakout-detector`, `hook-machine`, `video-breakdown`, `bullseye`, `about-me`, `script`) to find videos outperforming their channel average, extract winning hook rubrics, and write voice-matched scripts.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-project open-source stack compare against Commercial Cloud Equivalents (Runway/Sora Standalone + 3D Agency Retainers + Xcode Cloud Concurrent Plans + VidIQ/TubeBuddy Enterprise)?

- **Four-Pillar Creative Direction, 3D Web & Mobile Velocity Stack (Path C)**:
  1. **Outlier Video & Hook Intelligence Plane ➔ `Mohcen56/ytb-research-skills`**: Identifies statistical outlier videos and frame-by-frame hook mechanics across 11 skills.
  2. **Blender-Proxy Film Direction Plane ➔ `memoryoffish/film-director-skill-plugin`**: Enforces 3D spatial continuity via Blender greybox proxies and 8 cut transitions.
  3. **Reference-Verified 3D WebGPU Plane ➔ `StarKnightt/world-taste`**: Builds and verifies 3D browser worlds against 20 numerical lighting presets and reference photos.
  4. **Warm Worktree Xcode Build Plane ➔ `ertembiyik/xcslot`**: Eliminates cold `xcodebuild` penalties across parallel iOS agent worktrees (`85 s ➔ 3.9 s`).
- **When to choose Commercial Cloud Services instead?**
  - Choose **Xcode Cloud** when your team has no local Apple Silicon build hosts and only builds single release branches asynchronously.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when running **parallel local/Mac-cluster coding agents across multiple `git worktree`s (`xcslot`)**, producing **spatially coherent multi-shot brand films (`film-director-skill-plugin`)**, building **photorealistic/stylized WebGPU product worlds (`world-taste`)**, and running **automated competitor outlier video research (`ytb-research-skills`)**—saving **96.88%** in monthly agency, cloud CI, and SaaS TCO.

### Q2: How do we integrate these four tools into an enterprise engineering and creative pipeline?

1. **Data-Driven Hook Research & Blender Greybox Pre-Viz (`ytb-research-skills` ➔ `film-director-skill-plugin`)**:
   - Run `outlier-pulse` and `hook-machine` to extract winning narrative structures into Canva; feed the approved script into `film-director-skill-plugin` to generate a Blender 3D greybox proxy stage before rendering final shots and J/L-cut audio.
2. **Reference-Diffed 3D Web Worlds & Sub-4s iOS Worktree Builds (`world-taste` + `xcslot`)**:
   - Web agents build interactive 3D showcases subsystem by subsystem under `world-taste`'s contact-sheet browser gate, while iOS agents wrap all build commands with `xcslot xcodebuild` so every new worktree compiles incrementally in seconds.

### Q3: What are the key engineering and IP guardrails?

- **Architect Redlines**:
  1. **Bound Warm-Slot Disk Allocation in `xcslot`**: Each warm Xcode slot holds a full `DerivedData` cache; cap the slot count in `.xcslot.json` to match your active parallel agent count (e.g., `3–4` slots per Mac host) to prevent SSD exhaustion.
  2. **Reference-Only Photo Usage in `world-taste`**: Use reference photographs strictly for side-by-side lighting/fog/exposure comparison on internal contact sheets; never ship third-party reference images as production textures.
  3. **Filter Audio Assets to `CC0` in `film-director-skill-plugin`**: Restrict automated Freesound lookups to `CC0` (public domain) licenses for commercial video releases.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 9 (R953) film-director + world-taste + xcslot + ytb-research-skills Architecture](../../../assets/github-ai-radar-2026-12-01-r9-r953-filmdirector-worldtaste-xcslot-ytbresearch.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise AI Film Direction, 3D WebGPU Taste, Warm Xcode Slots & Video Outlier Selection"] --> B{"Primary Creative or Mobile Engineering Bottleneck?"}
    B -- "Low-frequency single-branch cloud iOS builds" --> C["Commercial Cloud Services<br/>(Xcode Cloud + VidIQ Enterprise)"]
    B -- "Multi-shot AI videos losing room geometry, camera continuity & audio sync" --> D["memoryoffish/film-director-skill-plugin<br/>(Apache-2.0 · ★144 · Blender Greybox Proxy + 8 Cuts + J/L-Cut Audio)"]
    B -- "Flat-lit plastic Three.js / WebGPU scenes lacking reference-photo QA" --> E["StarKnightt/world-taste<br/>(MIT · ★148 · 20 Numerical Lighting Directions + Browser Contact-Sheet Diff)"]
    B -- "Parallel iOS agent git worktrees triggering 85s cold Xcode rebuilds" --> F["ertembiyik/xcslot<br/>(MIT · ★142 · Fixed-Path Warm Build Slots · 85s ➔ 3.9s Incremental Build)"]
    B -- "Identifying competitor YouTube outlier videos & grading hooks locally" --> G["Mohcen56/ytb-research-skills<br/>(MIT · ★127 · 11-Skill Outlier Detector, Frame Breakdown & Canva Sync)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph Growth_Lab["1. 11-Skill Outlier & Hook Intelligence Plane"]
        YTB["Mohcen56/ytb-research-skills (MIT)<br/>outlier-pulse + breakout-detector + hook-machine"]
    end

    subgraph Cinema_3D["2. Blender-Proxy Cinema & 3D WebGPU Taste Plane"]
        YTB --> DIR["memoryoffish/film-director-skill-plugin (Apache-2.0)<br/>Blender 3D Proxy Stage · 8 Cut Transitions · J/L-Cut Audio"]
        YTB --> WLD["StarKnightt/world-taste (MIT)<br/>20 Numerical Art Directions · WebGPU Kit · Contact-Sheet Gate"]
    end

    subgraph Mobile_Build["3. Sub-4s Parallel Xcode Worktree Plane"]
        WLD --> XCS["ertembiyik/xcslot (MIT)<br/>Fixed-Path Warm DerivedData Slots · 85s ➔ 3.9s Build · Path Rewrite"]
    end
```

### 3.3 End-to-End Outlier Research, Blender Proxy Direction, 3D Contact-Sheet QA & Warm Xcode Build Sequence

```mermaid
sequenceDiagram
    participant Team as Creative Director / 3D & iOS Engineer
    participant YTB as ytb-research-skills (11 Skills)
    participant Dir as film-director-skill-plugin (Blender)
    participant World as StarKnightt/world-taste (WebGPU)
    participant Slot as ertembiyik/xcslot (Warm Xcode Slots)

    Team->>YTB: 1. Run outlier-pulse & hook-machine across competitor channels
    YTB-->>Team: 2. Populate Canva table with breakout scores, frame breakdowns & script hooks
    Team->>Dir: 3. Build Blender 3D greybox proxy stage to lock blocking, then cut 8-transition film
    Team->>World: 4. Build WebGPU subsystems under 20 lighting presets & verify browser contact sheet
    Team->>Slot: 5. Run xcslot xcodebuild across parallel iOS agent git worktrees
    Slot-->>Team: 6. Mirror into warm slot, complete 1,510-file build in 3.9s & map diagnostic paths
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Stack vs. Commercial Cloud vs. Legacy Baseline)

| Dimension | `film-director-skill-plugin` (`★ 144`) | `StarKnightt/world-taste` (`★ 148`) | `ertembiyik/xcslot` (`★ 142`) | `Mohcen56/ytb-research-skills` (`★ 127`) | Commercial Cloud Stack (Xcode Cloud + Video SaaS + 3D Agency) | Unproxied Prompts + Cold Worktree `xcodebuild` (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Blender greybox proxy + 8-cut transition + J/L-cut audio director | 20-direction numerical lighting & reference-diffed 3D WebGPU skill | Fixed-path warm Xcode build slot manager for git worktrees | 11-skill local YouTube outlier detector, hook grader & script writer | Metered cloud Mac CI, paid video analytics & external 3D contractors | Disjointed video clips, flat 3D scenes & 85s cold Xcode rebuilds |
| **Key Differentiator** | **Locks 3D spatial continuity in Blender before rendering shots** | **Browser contact-sheet diffing against real reference photos** | **Turns 85s cold worktree builds into 3.9s incremental builds (`21.8×`)** | **Finds channel-beating outlier videos & syncs breakdowns to Canva** | Zero local Mac or Blender setup | High cloud Mac minute burn and multi-day creative rework |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | Proprietary Cloud / Agency | Ad-Hoc Workflows |
| **Monthly TCO (40-Eng Team)** | **`$300.00/mo` combined** (`$64.00` headless check + `2.36h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | `~$2,620.00/mo` (Cloud Mac minutes + analytics seats) | **`$9,600.00/mo`** (`$5,250.00` agency/CI + `43.5h` wait/rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person 3D/Video Creative, iOS Engineering & Growth Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`; upstream `xcslot` `85 s ➔ 3.9 s` build benchmark is `anonymized_reported`).
> - **Closed-Form Formula**:
>   - **Path A (External 3D/Video Pre-Viz Retainers + Cloud Mac CI Minutes for Cold Worktree Builds + Commercial Video Analytics SaaS + Engineering Wait Time on Cold Xcode Builds, 3D Lighting Rework & Manual Video Breakdowns)**: **`$5,250.00`** monthly SaaS, CI, and agency spend + **`43.5h × $100.00/h = $4,350.00`** engineering and creative labor = **`$9,600.00/mo`**.
>   - **Path C (Self-Hosted `memoryoffish/film-director-skill-plugin` + `StarKnightt/world-taste` + `ertembiyik/xcslot` + `Mohcen56/ytb-research-skills` Stack)**: **`$64.00`** headless browser/Blender validation compute + **`2.36h × $100.00/h = $236.00`** warm-slot and preset maintenance = **`$300.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,300.00/mo`** (**`96.88%`** TCO reduction).

| Evaluation Path | Creative / Mac-CI / Analytics SaaS & Compute Cost | Cold Build Wait, 3D Fix & Video Breakdown Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: External 3D/Video Retainers + Cloud Mac Cold Builds + Analytics SaaS** | `$5,250.00` | `43.5h` (`$4,350.00`) | **`$9,600.00`** | Baseline | 85s+ cold Xcode builds per worktree; multi-day 3D/video agency iterations |
| **Path B: Unproxied Video Prompts + Freehand Three.js + Local Cold `xcodebuild`** | `$1,310.00` | `18.7h` (`$1,870.00`) | **`$3,180.00`** | `-$6,420.00` (`-66.88%`) | Broken shot continuity, flat plastic 3D lighting & slow worktree loops |
| **Path C: `film-director` + `world-taste` + `xcslot` + `ytb-research-skills`** | **`$64.00`** | **`2.36h` (`$236.00`)** | **`$300.00`** | **`-$9,300.00` (`-96.88%`)** | **Blender greybox continuity + 20-style 3D gate + 3.9s Xcode slots + 11-skill lab** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Require Blender Greybox Proxy Sign-Off in `film-director-skill-plugin`**: Generate and verify 3D proxy blocking and camera angles in Blender before dispatching expensive video diffusion renders.
- [ ] **Enforce Zero-Must-Fix Contact Sheets in `world-taste`**: Require side-by-side browser screenshots vs. reference photos across every subsystem (terrain, sky, water, foliage) prior to merging 3D web features.
- [ ] **Wrap Parallel Agent iOS Builds with `xcslot xcodebuild`**: Configure `.xcslot.json` with bounded warm slot counts and Tuist/SwiftPM generators on macOS build hosts.
- [ ] **Automate Weekly Competitor Outlier Sweeps with `ytb-research-skills`**: Run `outlier-pulse` and `hook-machine` weekly using a free YouTube Data API key to keep creative hook rubrics grounded in current data.
