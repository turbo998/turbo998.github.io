# Optical-Verified UI Icon Design Skill (`Jaksenc/icon-design`), Multi-Layer RGBA & 8K Asset SDK (`bunnymarcus/nano-banana-3-api`), Zero-Morphing 60fps 2.5D Parallax Video Skill (`maobao-ai/banana3-25d-parallax`) & On-Device Parallax WebComponent (`antfu/img-auto-parallax`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Decision Guide (GitHub Trending AI Radar `2026-12-13` Night Round 7 / Cumulative Round `R1132`)
> **Covered Projects**: [`Jaksenc/icon-design`](https://github.com/Jaksenc/icon-design) (Track B Breakout **`180 ★/d`**, **`★ 720`**, `44 forks`, `MIT`, `stars_today: not_measured`, Python: unified product-icon skill for Claude Code, Codex, and Cursor that matches an app's existing icon system, fixes off-center toolbar glyphs, audits folders of SVGs, and **verifies optical alignment beside text at actual UI sizes on both light and dark backgrounds** before handing back) · [`bunnymarcus/nano-banana-3-api`](https://github.com/bunnymarcus/nano-banana-3-api) (Track B Breakout **`161 ★/d`**, **`★ 804`**, `134 forks`, `MIT`, `stars_today: not_measured`, Python/Node.js: client SDK and examples for Gemini Nano Banana 3, Nano Banana Pro, and Nano Banana 2.1 supporting **native transparent PNGs, multi-layer RGBA decomposition, vector SVGs, and 8K outputs**) · [`maobao-ai/banana3-25d-parallax`](https://github.com/maobao-ai/banana3-25d-parallax) (Track B Breakout **`268 ★/d`**, **`★ 1,071`**, `111 forks`, `MIT`, `stars_today: not_measured`, Python: Antigravity Agent Skill that turns a single flat image into a **60fps 2.5D parallax reel** using Nano Banana 3 native RGBA layer decomposition—delivering real 3D depth, auto-inpainted background occlusions, and **zero AI morphing**) · [`antfu/img-auto-parallax`](https://github.com/antfu/img-auto-parallax) (Track B Breakout **`83 ★/d`**, **`★ 1,084`**, `50 forks`, `MIT`, `stars_today: not_measured`, TypeScript: authored by Anthony Fu—a drop-in `<img>` WebComponent that brings any static photo to life with on-device depth and parallax effects)
> **Core Enterprise Scenarios**: Enterprise design-system, e-commerce, and digital marketing teams face four high-cost bottlenecks in visual asset automation: **(1) raw LLM-generated SVG icons suffer from inconsistent stroke weights and off-center optical balance next to UI labels; (2) flat image generators force designers to spend hours manually cutting out backgrounds and reconstructing occluded layers in Photoshop; (3) feeding product photos into standard Image-to-Video (I2V) diffusion models melts brand logos and packaging text; and (4) pre-rendering video files for thousands of catalog thumbnails bloats CDN bandwidth and GPU bills**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer integration architecture, peer comparison matrix, and closed-form FinOps TCO evaluation for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdicts)

1. **Need coding agents to draw or audit product SVG icons that match your existing design system and pass optical-alignment checks beside UI text on light and dark backgrounds** ➔ Choose **[`Jaksenc/icon-design`](https://github.com/Jaksenc/icon-design) (`180 ★/d`, `★ 720`, `MIT`)**.
   - **Plain-English Mechanism**: Raw LLMs write syntactically valid SVGs that look lopsided in actual toolbars. `icon-design` inspects your existing icon folder, enforces consistent geometry, and renders a verification sheet beside real UI text at target pixel sizes on light and dark themes before returning the result.
2. **Need a clean Python, Node.js, and cURL SDK to generate native transparent PNGs, decomposed RGBA layers, vector SVGs, and 8K commercial graphics** ➔ Choose **[`bunnymarcus/nano-banana-3-api`](https://github.com/bunnymarcus/nano-banana-3-api) (`161 ★/d`, `★ 804`, `MIT`)**.
   - **Plain-English Mechanism**: Eliminates halo artifacts from secondary background-removal models by invoking Nano Banana 3 / Pro / 2.1's native alpha-channel PNG, multi-layer RGBA, and 8K endpoints directly.
3. **Need to turn one flat product photo into a 60fps 2.5D parallax video reel with auto-inpainted background occlusions and 100% zero AI morphing on brand logos** ➔ Choose **[`maobao-ai/banana3-25d-parallax`](https://github.com/maobao-ai/banana3-25d-parallax) (`268 ★/d`, `★ 1,071`, `MIT`)**.
   - **Plain-English Mechanism**: Diffusion video models hallucinate and warp fine product typography. `banana3-25d-parallax` decomposes the image into native RGBA depth layers, auto-inpaints occluded background regions, and moves a virtual 3D camera at 60fps—preserving pixel-exact product fidelity.
4. **Need a drop-in WebComponent (`<img-auto-parallax>`) that adds interactive 3D depth and parallax motion to static web photos right on the user's device with zero backend GPU cost** ➔ Choose **[`antfu/img-auto-parallax`](https://github.com/antfu/img-auto-parallax) (`83 ★/d`, `★ 1,084`, `MIT`)**.
   - **Plain-English Mechanism**: Built by Anthony Fu, `img-auto-parallax` drops into any React, Vue, or HTML page like a standard `<img>` tag and computes depth/parallax entirely on the client device.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How should an enterprise choose between this 4-repo open-source stack (Path C), Cloud Managed PaaS (Cloud Image/Video Gen APIs + Managed DAM + Cloud CDN Transform, Path B), and Commercial Icon Packs + Manual PSD Matting + Diffusion I2V Retries (Path A)?

- **4-Layer Optical Icon Audit, Native RGBA Layer SDK, Zero-Morph 60fps Parallax Video & Client-Side WebComponent Reference Architecture (Path C)**:
  1. **Design-System Icon Generation & Optical QA Layer ➔ `Jaksenc/icon-design`**: Audits and generates product SVG icon sets across Claude Code, Codex, and Cursor with light/dark UI-size visual verification.
  2. **Native Transparent PNG, RGBA Layer & 8K Asset Layer ➔ `bunnymarcus/nano-banana-3-api`**: Supplies decomposed RGBA layers, transparent cutouts, and 8K hero visuals via Python/Node.js APIs.
  3. **Zero-Morphing 60fps 2.5D Video Reel Layer ➔ `maobao-ai/banana3-25d-parallax`**: Converts RGBA-decomposed product shots into 60fps 2.5D motion reels with auto-inpainted occlusions and zero logo distortion.
  4. **Zero-Backend-Cost Interactive Web Parallax Layer ➔ `antfu/img-auto-parallax`**: Renders live interactive depth and parallax on static catalog images directly inside the visitor's browser.
- **When to prefer Cloud Managed PaaS (Path B)?**
  - When the enterprise requires global multi-region Digital Asset Management (DAM), C2PA cryptographic provenance signing, and managed CDN video transcoding, choose **Cloud Media/DAM PaaS + Azure AI Foundry** (`$2,450.00/mo` for a 45-person team).
- **When to choose this open-source 4-repo stack (Path C)?**
  - When the organization wants to **ship optically balanced UI icons, eliminate manual Photoshop layer matting, produce 60fps product reels with zero logo morphing, and add client-side 3D parallax at zero server GPU cost**, Path C reduces monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (saving **`$9,400.00/mo`** or **`96.91%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Add `icon-design` to your frontend component library workflow**:
   - Let engineers invoke `icon-design` inside Claude Code / Codex / Cursor to audit `src/assets/icons/` and generate new icons with light/dark text-alignment proof sheets attached to every PR.
2. **Step 2: Chain `nano-banana-3-api` into `banana3-25d-parallax` for social commerce reels**:
   - Generate or decompose RGBA product layers via `nano-banana-3-api`, then run `banana3-25d-parallax` to auto-inpaint occluded backgrounds and export 60fps 2.5D vertical reels with zero packaging distortion.
3. **Step 3: Upgrade storefront hero images with `antfu/img-auto-parallax`**:
   - Replace static hero `<img>` tags with `<img-auto-parallax>` so desktop and mobile shoppers experience interactive 3D depth without streaming heavy video files.

### Q3: What are the key accessibility and architectural guardrails?

- **Architect Guardrails**:
  1. **Honor `prefers-reduced-motion: reduce` for `antfu/img-auto-parallax`**: Always disable automatic parallax motion when a user's operating system requests reduced motion (WCAG 2.2 compliance) or when running on low-power mobile battery modes.
  2. **Use `banana3-25d-parallax` for SKU/logo-strict products vs. generative I2V for organic scenes**: Use RGBA 2.5D parallax whenever packaging text, watch dials, or hardware ports must remain 100% geometrically locked; reserve full temporal diffusion for non-rigid organic motion.
  3. **Standardize `currentColor` and `viewBox` rules in `icon-design` outputs**: Ensure audited SVGs strip hardcoded hex fills where theme-adaptive `currentColor` tokens are required by your design system.

---

## 3. 🧭 Visual Architecture & Selection Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 7 (R1132) icon-design + nano-banana-3-api + banana3-25d-parallax + img-auto-parallax Architecture](../../../assets/github-ai-radar-2026-12-13-r7-r1132-icondesign-nanobanana3-banana3parallax-imgautoparallax.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise UI Icon Design, RGBA Layer SDK, Zero-Morph 60fps 2.5D Reels & Web Parallax"] --> B{"What is your primary frontend design & visual commerce bottleneck?"}
    B -- "Need global enterprise DAM governance, C2PA signing & managed CDN transcoding" --> C["Choose Cloud Managed PaaS<br/>(Cloud Media/DAM PaaS + Azure AI Foundry)"]
    B -- "AI-drawn SVG icons look off-center or inconsistent beside UI text in light/dark themes" --> D["Choose Jaksenc/icon-design<br/>(MIT · 180★/d · ★720 · Optical-Verified UI Icon Skill for Claude/Codex/Cursor)"]
    B -- "Need Python/Node SDK for native transparent PNGs, RGBA layers, SVGs & 8K outputs" --> E["Choose bunnymarcus/nano-banana-3-api<br/>(MIT · 161★/d · ★804 · Nano Banana 3/Pro Multi-Layer & 8K Client SDK)"]
    B -- "Diffusion I2V warps product logos; need 60fps 2.5D video reels with 0% AI morphing" --> F["Choose maobao-ai/banana3-25d-parallax<br/>(MIT · 268★/d · ★1,071 · RGBA Layer + Occlusion Inpaint 60fps 2.5D Skill)"]
    B -- "Want interactive 3D depth parallax on web photos with zero backend GPU inference cost" --> G["Choose antfu/img-auto-parallax<br/>(MIT · 83★/d · ★1,084 · Anthony Fu Drop-In On-Device Parallax WebComponent)"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph IconGate["1. Optical-Verified Icon System Layer"]
        ICON["Jaksenc/icon-design (MIT · ★720)<br/>Stroke/Grid Matching · UI-Size Text & Light/Dark Verification"]
    end

    subgraph AssetSDK["2. Native RGBA Layer & 8K SDK Layer"]
        ICON --> NB3["bunnymarcus/nano-banana-3-api (MIT · ★804)<br/>Python/Node/cURL · Transparent PNG · RGBA Layers · 8K Output"]
    end

    subgraph VideoReel["3. Zero-Morph 60fps 2.5D Reel Layer"]
        NB3 --> PARA["maobao-ai/banana3-25d-parallax (MIT · ★1.0k)<br/>RGBA Layer Decomposition · Auto-Inpainted Occlusions · 0 Morphing"]
    end

    subgraph WebComp["4. On-Device Parallax WebComponent Layer"]
        PARA --> ANTFU["antfu/img-auto-parallax (MIT · ★1.0k)<br/>Drop-In WebComponent · Client-Side Depth & Parallax Rendering"]
    end
```

### 3.3 End-to-End Optical Icon Audit, RGBA Layer Generation, Zero-Morph 60fps Reel Export & WebComponent Parallax Sequence

```mermaid
sequenceDiagram
    participant FE as Frontend Engineer / Brand Designer
    participant Icon as Jaksenc/icon-design (Optical Icon Skill)
    participant API as bunnymarcus/nano-banana-3-api (RGBA/8K SDK)
    participant Reel as maobao-ai/banana3-25d-parallax (60fps 2.5D Skill)
    participant Web as antfu/img-auto-parallax (Client WebComponent)

    FE->>Icon: 1. Audit SVG icon folder and draw new toolbar icons via Claude Code / Codex / Cursor
    Icon-->>FE: 2. Verify optical centering beside UI text on light & dark backgrounds before commit
    FE->>API: 3. Request native transparent PNG and decomposed RGBA product layers via nano-banana-3-api
    API->>Reel: 4. Auto-inpaint occluded backgrounds and render 60fps 2.5D parallax reel with zero logo morphing
    API->>Web: 5. Mount static hero image in <img-auto-parallax> for zero-server-cost interactive web depth
```

---

## 4. 📊 Peer Open-Source vs. Commercial Cloud Service Selection Matrix

| Dimension | `Jaksenc/icon-design` (`★ 720`) | `bunnymarcus/nano-banana-3-api` (`★ 804`) | `maobao-ai/banana3-25d-parallax` (`★ 1,071`) | `antfu/img-auto-parallax` (`★ 1,084`) | Cloud Managed PaaS (`Cloud Media/DAM PaaS + Foundry`) | Commercial Icon Packs + Manual Matting + I2V Retries (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Architectural Role** | Optical-verified UI icon design & SVG audit skill for 3 coding CLIs | Python/Node/cURL SDK for transparent PNG, RGBA layers, SVG & 8K | RGBA-decomposed 60fps 2.5D parallax video skill with zero morphing | Drop-in on-device depth & parallax `<img>` WebComponent | Managed cloud visual generation, enterprise DAM & CDN pipeline | Paid icon packs, manual PSD layer cutouts & high-waste I2V video retries |
| **Key Quantitative Metric** | **`180 ★/d`; UI-size side-by-side text check on light & dark themes** | **`161 ★/d`; native alpha PNG, multi-layer RGBA, SVG & 8K support** | **`268 ★/d`; 1 flat image ➔ 60fps 2.5D reel with 0% AI logo morphing** | **`83 ★/d`; 100% client-side depth/parallax by Anthony Fu (`MIT`)** | 99.9% SLA, global CDN edge caching, C2PA metadata | 40%+ I2V discard rate from warped logos & slow manual PSD layer prep |
| **Best-Fit Scenario** | Expanding design-system icon libraries & fixing off-center SVGs | Automated e-commerce cutouts, layered posters & 8K print assets | High-precision product reels (watches, electronics, packaged goods) | Interactive storefront hero banners & product cards without video bloat | Global multi-brand DAM governance and cloud media transcoding | Traditional creative workflows reliant on manual retouching and raw I2V |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | Commercial Cloud PaaS (per image / video-second / GB) | Proprietary SaaS & Agency Retainers |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` layered API/CDN + `2.40h` ops) | Same (`MIT` SDK eliminating secondary background-matting tools) | Same (`MIT` skill eliminating wasted I2V re-generation spend) | Same (`MIT` WebComponent with $0 backend GPU inference cost) | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` I2V/SaaS + `42.5h` matting/rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Evidence (`measured`)**: All four primary repositories in this round are verified in today's sealed GitHub Search API snapshot [`evidence/search-new-repos-2026-12-13-raw.json`](../evidence/search-new-repos-2026-12-13-raw.json) (LF `sha256: 86871adb817e2bb717b1b5715a3aa13d10b2492525a3eeb2afebbe440d5a6c5b`), with `stars_today` strictly recorded as **`not_measured`**: `Jaksenc/icon-design` (`★ 720`, `44 forks`, `180 ★/d`, `MIT`), `bunnymarcus/nano-banana-3-api` (`★ 804`, `134 forks`, `161 ★/d`, `MIT`), `maobao-ai/banana3-25d-parallax` (`★ 1,071`, `111 forks`, `268 ★/d`, `MIT`), and `antfu/img-auto-parallax` (`★ 1,084`, `50 forks`, `83 ★/d`, `MIT`).
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `banana3-25d-parallax`'s 60fps zero-morphing RGBA decomposition pipeline and `icon-design`'s light/dark UI-size verification flow are cited from their official READMEs.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: The closed-form monthly TCO comparison below models a **45-person e-commerce visual engineering and design-system team** (`$100.00/h` loaded engineering rate) and is deterministically verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Design SaaS & Discarded I2V Video API Spend | Monthly Manual PSD Layer Matting, Icon Centering & Video Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Design SaaS + Manual PSD Matting + Warped I2V Retries** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Media/DAM PaaS + Foundry`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`icon-design` + `nano-banana-3` + `25d-parallax` + `img-auto-parallax`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Optical UI Icon Verification]**: Does your frontend PR checklist require `Jaksenc/icon-design` (`MIT`) side-by-side UI text and light/dark background checks for all newly generated or modified SVG icons?
- [ ] **[Native Alpha & RGBA Layer Pipeline]**: Have you integrated `bunnymarcus/nano-banana-3-api` (`MIT`) to request native transparent PNGs and RGBA layers directly instead of running lossy post-hoc background-removal scripts?
- [ ] **[Zero-Morphing SKU Video Gate]**: Are brand-sensitive product reels routed through `maobao-ai/banana3-25d-parallax` (`MIT`) so logos and typography remain 100% free of AI diffusion morphing at 60fps?
- [ ] **[Reduced-Motion WebComponent Fallback]**: Does your storefront integration of `antfu/img-auto-parallax` (`MIT`) respect `prefers-reduced-motion: reduce` for WCAG 2.2 accessibility compliance?
