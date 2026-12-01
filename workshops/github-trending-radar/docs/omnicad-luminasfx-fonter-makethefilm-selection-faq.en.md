# Evidence-Driven 2D CAD Drafting & OQA (`Haruhi764/OmniCAD-Skill`), 2,882-Effect Offline Sound Studio (`LuminaBench/lumina-sfx`), Single-Image-to-TTF/OTF Font Compiler (`qianyushen/fonter-skill`) & 57-Line Clock-Synced Code-Film Skill (`JamesDimachkie/make-the-film`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 4 / Cumulative Round 948)
> **Covered Repositories**: [`Haruhi764/OmniCAD-Skill`](https://github.com/Haruhi764/OmniCAD-Skill) (`created: 2026-11-19`, `12d`, `★ 313`, `26 ★/d`, `47 forks`, `MIT`, Python: open-source evidence-driven 2D CAD drafting and Outgoing Quality Assurance (`OQA`) skill `v1.2.0` for coding agents, supporting pure-Python editable `DXF` generation without AutoCAD installed plus native Windows AutoCAD `DWG`/`PDF` plotting, task timeouts, checkpoints, 5 professional drawing inspection classes, and page-by-page print comparison) · [`LuminaBench/lumina-sfx`](https://github.com/LuminaBench/lumina-sfx) (`created: 2026-11-21`, `10d`, `★ 317`, `32 ★/d`, `16 forks`, `NOASSERTION`, TypeScript: offline procedural sound studio `v1.5` for coding agents featuring **2,882 editable sound effects**, multi-perspective spatial audio scenes, and royalty-free commercial `.wav` export with zero external API credits) · [`qianyushen/fonter-skill`](https://github.com/qianyushen/fonter-skill) (`created: 2026-11-17`, `14d`, `★ 282`, `20 ★/d`, `0 forks`, `MIT`, Python: pure-Python single-image-to-font pipeline that turns one reference wordmark image into installable `.otf` + `.ttf` font files (`A-Z`, `a-z`, `0-9`, verified in Adobe Creative Cloud) plus a zero-token Pantone-contrast vector specimen poster without requiring binary `potrace` or ImageMagick) · [`JamesDimachkie/make-the-film`](https://github.com/JamesDimachkie/make-the-film) (`created: 2026-11-29`, `2d`, `★ 150`, `75 ★/d`, `14 forks`, `Apache-2.0`: **57-line `agentskills.io` skill** enabling coding agents to produce short films and motion pieces from a single open brief—authoring custom code renderers across sumi-e ink, 16-bit pixel art, 3D voxels, claymation, volumetric fur, and ray-marched canyons with synthesized audio locked to the exact same clock)
> **Core Enterprise Scenario**: Solving the "non-editable pixel trap" when industrial design, hardware engineering, and brand media teams adopt AI—**replacing uneditable raster CAD hallucinations, bitmap text logos, expensive per-second audio/video generation APIs, and out-of-sync motion graphics with deterministic, parameter-driven `.dxf`/`.dwg` CAD drawings, installable `.otf`/`.ttf` fonts, royalty-free `.wav` spatial audio, and clock-synced code films**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need coding agents to draft editable 2D mechanical/structural drawings (`DXF`, native AutoCAD `DWG`, and `PDF`) backed by 5-class engineering Outgoing Quality Assurance (`OQA`) and page-by-page print verification** ➔ Choose **[`Haruhi764/OmniCAD-Skill`](https://github.com/Haruhi764/OmniCAD-Skill) (`★ 313`, `26 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Raster image models cannot produce manufacturing-ready CAD geometry. `OmniCAD-Skill` (`v1.2.0`) generates editable 2D `DXF` files in pure Python (no AutoCAD required) or drives Windows AutoCAD 2023+ for native `DWG`/`PDF` output, enforcing task timeouts, checkpoints, 5 professional drawing inspection gates, and page-by-page print diffs.
2. **Need an offline sound studio that lets coding agents shape, layer, and export royalty-free `.wav` UI sounds and multi-perspective spatial audio scenes from 2,882 editable effects** ➔ Choose **[`LuminaBench/lumina-sfx`](https://github.com/LuminaBench/lumina-sfx) (`★ 317`, `32 ★/d`)**.
   - **Plain-English Mechanism**: Installed via `npx skills add LuminaBench/lumina-sfx -g`, it gives coding agents 2,882 procedural audio models to synthesize everything from a crisp button click to a binaural storm or cockpit-vs-ground jet pass completely offline—exporting commercial royalty-free `.wav` files with zero API fees.
3. **Need to turn a single original hand-drawn wordmark or reference image into an installable `.otf` + `.ttf` font family (`A-Z`, `a-z`, `0-9`) and a vector specimen poster** ➔ Choose **[`qianyushen/fonter-skill`](https://github.com/qianyushen/fonter-skill) (`★ 282`, `20 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Uses model image generation only once to expand the reference word, then runs a 100% offline pure-Python pipeline (`numpy`, `scipy`, `pillow`, `fonttools`, `potracer`) to flatten, segment (`segment_word.py`), vectorize, normalize kerning/x-height, compile Adobe-ready `.otf`/`.ttf` fonts (`build_family.py`), and render a zero-token Pantone-contrast specimen poster (`make_specimen.py`).
4. **Need a compact 57-line skill that guides coding agents to build multi-style short films with custom code renderers and synthesized audio locked to the same master clock** ➔ Choose **[`JamesDimachkie/make-the-film`](https://github.com/JamesDimachkie/make-the-film) (`★ 150`, `75 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Avoids rigid video templates and drift-prone diffusion clips by having the agent author custom code renderers (sumi-e fluid ink, 3D voxels, ray-marched canyons, claymation) and procedural audio synchronized on a single shared clock.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-skill deterministic asset stack compare against Commercial Generative Cloud APIs (Midjourney + ElevenLabs + Runway/Sora) and Traditional Specialist Outsourcing?

- **Four-Pillar Parametric & Vector Asset Stack (Path C)**:
  1. **Precision 2D CAD & OQA Plane ➔ `Haruhi764/OmniCAD-Skill`**: Produces editable `DXF`/`DWG`/`PDF` drawings verified across 5 OQA inspection classes.
  2. **Bespoke Brand Typography Plane ➔ `qianyushen/fonter-skill`**: Compiles single reference images into installable `.otf`/`.ttf` font families.
  3. **Offline Spatial Audio Synthesis Plane ➔ `LuminaBench/lumina-sfx`**: Shapes and layers 2,882 editable sound effects into royalty-free `.wav` files.
  4. **Clock-Synced Code Cinema Plane ➔ `JamesDimachkie/make-the-film`**: Renders multi-style programmatic films with frame-locked synthesized audio.
- **When to choose Commercial Generative Cloud APIs instead?**
  - Choose cloud diffusion/voice APIs (Azure OpenAI Sora, ElevenLabs, Azure AI Speech) when producing photorealistic human spokesperson videos or natural multi-speaker voiceovers.
  - Choose **Self-Hosted Parametric Skill Stack (Path C)** when your deliverables must be **dimensionally accurate editable CAD files (`.dxf`/`.dwg`)**, **installable system fonts (`.otf`/`.ttf`)**, **zero-royalty procedural UI/spatial audio (`.wav`)**, and **clock-synced programmatic launch films**—saving **96.76%** in monthly stock licensing, API meters, and manual vectorization labor.

### Q2: How do we integrate these four skills into an enterprise engineering and brand pipeline?

1. **Automated 2D CAD Drafting & OQA Gate (`OmniCAD-Skill`)**:
   - Feed mechanical part parameters (shaft diameters, keyways, flange PCDs) into `OmniCAD-Skill` (`v1.2.0`) to generate editable `DXF` files in CI, run the 5-class OQA verification suite, and plot native `DWG`/`PDF` sheets on Windows CAD runners.
2. **In-House Typography & Sound System Generation (`fonter-skill` + `lumina-sfx`)**:
   - Compile designer-approved wordmark sketches into `.otf`/`.ttf` packages via `fonter-skill` and generate matching product UI/spatial sound effects via `lumina-sfx` (`2,882` editable models), versioning all outputs in the repository.
3. **Programmatic Launch Film Production (`make-the-film`)**:
   - Combine custom fonts, spatial `.wav` stems, and `make-the-film`'s 57-line clock-synced renderer pipeline to produce high-impact launch films without external video agency lead times.

### Q3: What are the critical IP, licensing, and safety guardrails?

- **Architect Redlines**:
  1. **Original Artwork Input Policy for `fonter-skill`**: Only feed original in-house lettering sketches or properly licensed brand wordmarks into `qianyushen/fonter-skill`; prohibit cloning third-party commercial fonts without a derivative license.
  2. **No Sound-Pack Redistribution for `lumina-sfx`**: While `LuminaBench/lumina-sfx` grants royalty-free, attribution-free commercial usage for rendered `.wav` outputs in games, apps, and videos, its license strictly prohibits redistributing the 2,882-effect collection as a competing sample library, sound pack, or AI training dataset.
  3. **Licensed Engineer Sign-Off on Manufacturing CAD**: Treat `OmniCAD-Skill`'s 5-class OQA report as an automated pre-check; require a licensed mechanical/structural engineer to sign off on critical tolerances before releasing `DXF`/`DWG` files to CNC or fabrication vendors.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 4 (R948) OmniCAD-Skill + lumina-sfx + fonter-skill + make-the-film Architecture](../../../assets/github-ai-radar-2026-12-01-r4-r948-omnicad-luminasfx-fonter-makethefilm.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 2D CAD, Brand Typography, Spatial Audio & Code-Film Selection"] --> B{"Required Engineering or Media Deliverable Format?"}
    B -- "Photorealistic live-action video or natural human voiceover" --> C["Commercial Multimodal Cloud PaaS<br/>(Azure OpenAI Sora / AI Speech / ElevenLabs)"]
    B -- "Editable 2D DXF/DWG/PDF engineering drawings with 5-class OQA" --> D["Haruhi764/OmniCAD-Skill v1.2.0<br/>(MIT · ★313 · Pure-Python DXF + AutoCAD DWG/PDF + Page-by-Page OQA)"]
    B -- "Offline royalty-free .wav UI & spatial audio from 2,882 editable models" --> E["LuminaBench/lumina-sfx v1.5<br/>(★317 · 2,882 Procedural SFX · Spatial Audio · Zero API Credits)"]
    B -- "Installable .otf/.ttf font family compiled from 1 reference image" --> F["qianyushen/fonter-skill<br/>(MIT · ★282 · Pure-Python Vectorizer + Zero-Token Pantone Specimen)"]
    B -- "Clock-synced multi-style programmatic short film from a 57-line skill" --> G["JamesDimachkie/make-the-film<br/>(Apache-2.0 · ★150 · Sumi-e/Voxel/Ray-Marched Code Film + Synced Audio)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph CAD_Plane["1. Evidence-Driven 2D CAD Plane"]
        CAD["Haruhi764/OmniCAD-Skill v1.2.0 (MIT)<br/>Editable DXF/DWG/PDF · 5-Class OQA & Print Diff"]
    end

    subgraph Brand_Font["2. Image-to-Font Compilation Plane"]
        FONT["qianyushen/fonter-skill (MIT)<br/>Word Segmentation · fonttools/potracer · .otf/.ttf + Specimen"]
    end

    subgraph Audio_Film["3. Offline Spatial SFX & Code Cinema Plane"]
        SFX["LuminaBench/lumina-sfx v1.5<br/>2,882 Editable Effects · Royalty-Free Commercial .wav"]
        FILM["JamesDimachkie/make-the-film (Apache-2.0)<br/>57-Line SKILL.md · Custom Code Renderers + Shared Clock"]
        SFX --> FILM
        FONT --> FILM
    end
```

### 3.3 End-to-End CAD OQA, Font Compilation & Clock-Synced Film Sequence

```mermaid
sequenceDiagram
    participant Eng as Hardware / Brand Engineer
    participant CAD as Haruhi764/OmniCAD-Skill
    participant Font as qianyushen/fonter-skill
    participant SFX as LuminaBench/lumina-sfx
    participant Film as JamesDimachkie/make-the-film

    Eng->>CAD: 1. Submit part dimensions JSON (shaft/flange) with v1.2.0 timeout & checkpoints
    CAD-->>Eng: 2. Output editable DXF/DWG/PDF + 5-class OQA & page-by-page print verification
    Eng->>Font: 3. Provide original in-house brand lettering reference image
    Font-->>Eng: 4. Segment, vectorize & compile installable A-Z/0-9 .otf/.ttf + Pantone poster
    Eng->>SFX: 5. Layer & shape spatial .wav audio stems from 2,882 offline procedural models
    Eng->>Film: 6. Execute 57-line make-the-film skill to render clock-synced code film & audio
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Skills vs. Cloud Generative APIs vs. Traditional Outsourcing)

| Dimension | `Haruhi764/OmniCAD-Skill` (`★ 313`) | `LuminaBench/lumina-sfx` (`★ 317`) | `qianyushen/fonter-skill` (`★ 282`) | `JamesDimachkie/make-the-film` (`★ 150`) | Commercial Multimodal APIs (Midjourney + ElevenLabs + Cloud Video) | Manual CAD Drafting + Font/SFX Licensing + Agency Video (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Evidence-driven 2D editable DXF/DWG/PDF drafting & 5-class OQA | 2,882-effect offline procedural sound studio exporting `.wav` | Single-image-to-installable `.otf`/`.ttf` font compiler | 57-line clock-synced multi-style code-film skill | Metered cloud raster image, audio & video generation | Manual AutoCAD/FontLab work + commercial stock subscriptions |
| **Key Differentiator** | **Pure-Python DXF + native AutoCAD DWG/PDF + page-by-page OQA** | **100% offline, royalty-free commercial `.wav` + spatial audio** | **Pure-Python glyph vectorization & kerning; Adobe CC verified** | **Custom code renderers & synthesized audio on one shared clock** | Strong for photorealistic raster media & human speech | High manual craft, but multi-week turnaround & recurring license fees |
| **License** | `MIT` | Royalty-free outputs (no library resale) | `MIT` | `Apache-2.0` | Metered Commercial API | Commercial Contracts & Seat Licenses |
| **Monthly TCO (40-Eng Team)** | **`$297.00/mo` combined** (`$62.00` local compute + `2.35h` ops) | Included in `$297.00/mo` stack | Included in `$297.00/mo` stack | Included in `$297.00/mo` stack | `~$2,390.00/mo` (High-volume video/audio API burn) | **`$9,160.00/mo`** (`$4,880.00` stock/CAD/API + `42.8h` manual labor) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Industrial Design, Brand Media & Creative Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial CAD / Font / Stock Audio Seat Subscriptions + Metered Generative Video/Audio APIs + Manual 2D CAD Redlining, Glyph Vectorization & Audio-Video Timeline Syncing)**: **`$4,880.00`** monthly licensing and API spend + **`42.8h × $100.00/h = $4,280.00`** engineering and design labor = **`$9,160.00/mo`**.
>   - **Path C (Self-Hosted `Haruhi764/OmniCAD-Skill` + `LuminaBench/lumina-sfx` + `qianyushen/fonter-skill` + `JamesDimachkie/make-the-film` Stack)**: **`$62.00`** shared local render/CAD runner compute + **`2.35h × $100.00/h = $235.00`** OQA and asset review = **`$297.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$8,863.00/mo`** (**`96.76%`** TCO reduction).

| Evaluation Path | Stock / CAD / Video API & Compute Cost | Manual CAD OQA, Font Vectorizing & A/V Sync Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Stock/Font Seats + Metered Video APIs + Manual CAD/Font Work** | `$4,880.00` | `42.8h` (`$4,280.00`) | **`$9,160.00`** | Baseline | Expensive stock/font licenses; raster AI outputs cannot be edited in CAD/Adobe |
| **Path B: Ad-Hoc Python DXF Scripts + Free Sample Packs + Manual FFmpeg Stitching** | `$1,240.00` | `18.2h` (`$1,820.00`) | **`$3,060.00`** | `-$6,100.00` (`-66.59%`) | Missing 5-class CAD OQA gates; audio-video drift across stitched clips |
| **Path C: `OmniCAD-Skill` + `lumina-sfx` + `fonter-skill` + `make-the-film` Stack** | **`$62.00`** | **`2.35h` (`$235.00`)** | **`$297.00`** | **`-$8,863.00` (`-96.76%`)** | **5-class OQA editable CAD + 2,882 offline SFX + `.otf`/`.ttf` compiler + synced film** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Enforce `OmniCAD-Skill` v1.2.0 5-Class OQA & Engineer Sign-Off**: Run automated `DXF`/`DWG`/`PDF` geometry and page-by-page print verification in CI, followed by licensed mechanical engineer approval before manufacturing release.
- [ ] **Verify Original IP Provenance for `fonter-skill` Inputs**: Require documented proof of in-house authorship or derivative licensing for every reference image compiled into `.otf`/`.ttf` fonts.
- [ ] **Guard `lumina-sfx` Library Redistribution Boundaries**: Use rendered `.wav` files freely in commercial applications and videos while restricting raw 2,882-effect library redistribution.
- [ ] **Lock Shared-Clock Audio/Video Verification in `make-the-film`**: Validate frame-accurate audio/video clock alignment across all custom-rendered motion segments before publishing.
