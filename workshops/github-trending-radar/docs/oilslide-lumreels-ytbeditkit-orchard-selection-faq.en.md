# Master-Image Editable PPTX & Carousels (`oil-oil/oil-slide`), 100+ Coded-Style Vertical Video Engine (`lumtekvn/lumreels`), Design-System Code Video Editor (`Mohcen56/ytb-edit-kit`) & Self-Hosted k3s/Talos MCP PaaS (`hackclub/orchard`) Enterprise Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & End-to-End Integration Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)  
> **Coverage Date & Round**: 2026-11-30 Night Round 18 (Cumulative Round **943** `R943`)  
> **Primary Covered Repositories**:
> - **`oil-oil/oil-slide`**: `★ 148` · **`37 ★/d` (4-Day Breakout `#145`)** · `12 forks` · `MIT` · `Python` (AI presentation and `3:4` carousel generator skill for Claude Code, Codex, Cursor, Antigravity, and DeepSeek Harness: designs the whole deck as cohesive art-directed images derived from a master cover first, then rebuilds every slide into editable HTML and native `.pptx` with clean transparent character assets)
> - **`lumtekvn/lumreels`**: `★ 186` · **`47 ★/d` (4-Day Breakout `#120`)** · `94 forks` · `MIT` · `JavaScript` (Text-to-vertical-video engine in 100+ coded visual styles [`HTML/SVG/WebGL`, 3s to 10m deterministic renders] featuring 12-style batch generation, local Kokoro/VieNeu TTS mixed to `-14 LUFS`, talking-head pause trimming, and MCP/CLI/REST interfaces)
> - **`Mohcen56/ytb-edit-kit`**: `★ 156` · **`13 ★/d` (12-Day Breakout `#139`)** · `21 forks` · `MIT` · `Python` (Design-system-driven YouTube video editing skill powered by HeyGen's open-source `HyperFrames` engine: builds your brand design system once, aligns screens/charts/diagrams to every spoken word, previews a 1-still-per-shot storyboard first, self-checks rendered frames/audio, and saves every human review note as a dated rule)
> - **`hackclub/orchard`**: `★ 170` · **`13 ★/d` (13-Day Breakout `#131`)** · `18 forks` · `AGPL-3.0 (MIT graft SDK)` · `TypeScript` (Open-source, self-hosted Kubernetes/k3s PaaS with built-in **MCP server**, dashboard, and CLI—deploying from Git to HTTPS in one command with PostgreSQL S3 point-in-time recovery [`PITR`], logs, metrics, and rollbacks on a single Linux VM or multi-node Talos Linux + Harbor cluster)  
> **Reading Time**: ~8 minutes | **Target Audience**: Technical Marketing & Brand Storytelling Leads, Developer Relations (DevRel) Directors, Internal Developer Platform (IDP) & PaaS Architects, FinOps Architects

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

In plain language, before diving into `-14 LUFS` loudness normalization or Talos Linux Helm charts, here is what these four projects do, what enterprise content-engineering and deployment bottlenecks they eliminate, and how to choose between them and commercial cloud SaaS:

1. **The End-to-End Enterprise Master-Image Presentations, Coded Long/Short Video Production & Self-Hosted MCP PaaS Loop They Solve**:
   - When enterprises produce product launches, developer keynotes, social campaigns, and live web apps (**Art-Directed Editable Slide Decks → Multi-Style Vertical Reels → Word-Synced Long-Form YouTube Edits → Self-Hosted App & Database Deployment**), four recurring bottlenecks inflate costs:
     1. **The "Uneditable Image Slides vs. Ugly Template Slides" Dilemma**: Image-generation models paint visually striking slides whose text cannot be edited in PowerPoint, whereas pure code-template generators produce sterile, characterless layouts;
     2. **Slow Single-Style Vertical Video Prototyping**: Testing which visual aesthetic (low-poly 3D, risograph poster, cosmic shader, paper cut-out) resonates on Shorts/Reels/TikTok normally requires building and rendering each style manually;
     3. **Labor-Intensive Word-Synced Long-Form Video Editing & Forgotten Feedback**: Timing software screenshots, comparison cards, flowcharts, and terminal animations to every spoken word in a 10-minute YouTube tutorial takes hours—and unguided agents forget your editing rules (*"no text on b-roll"*) on the very next session;
     4. **Escalating Per-Seat & Per-Database Cloud PaaS Bills**: Hosting dozens of internal micro-apps, interactive slide decks, and PostgreSQL databases on commercial PaaS platforms (Heroku, Render, Vercel Pro) multiplies monthly per-seat and database add-on charges.
   - Tonight's Round 18 (`R943`) cohort unites **Master-Image-to-Editable-PPTX + 100+ Coded-Style Vertical Reels + HyperFrames Word-Synced Long-Form Editing + 1-Command Self-Hosted k3s/Talos MCP PaaS**:
     - **Design as Cohesive Art, Then Rebuild as Editable HTML & `.pptx` with `oil-oil/oil-slide`**: Picks a named artistic movement (UPA modernist cartoon, cyanotype, silver-gelatin, risograph halftone) while preserving real brand logos untouched; locks the approved cover as the **master image** to derive all subsequent slides in the same world and character style; and then measures coordinates/colors to rebuild every title, body paragraph, metric, and chart as **real editable text** while re-rendering characters as clean transparent assets inside HTML and native `.pptx` (plus `3:4` Xiaohongshu carousels).
     - **Render 100+ Coded HTML/SVG/WebGL Vertical Video Styles with `lumtekvn/lumreels`**: Codes a fresh deterministic HTML/SVG/WebGL scene (`f(t)` from 3 seconds to 10 minutes) for your script, supports **Pick multiple** (up to 12 styles in one batch via UI, CLI `--template`, or MCP `templateIds`), synthesizes synced music/SFX and local English (Kokoro) or Vietnamese (VieNeu) voiceovers mixed to **`-14 LUFS`**, flags missing glyphs or overflowing typography before rendering, and trims talking-head pauses/retakes automatically.
     - **Edit Word-Synced YouTube Videos in Your Own Design System with `Mohcen56/ytb-edit-kit`**: Powered by HeyGen's open-source **HyperFrames** engine, it captures your brand design system once (~10 minutes), times every word of your voiceover, generates a **1-still-per-shot storyboard** for approval before rendering, puts word-synced app screens, versus cards, gauges, flow diagrams, and re-created terminals on screen, inspects its own rendered frames and audio, and **saves every human review note as a dated rule** for future videos.
     - **Turn Any Linux Server into a Private MCP PaaS with `hackclub/orchard`**: Converts a single Linux VM (down to `2 GiB` RAM via auto-trimming, `8 GiB` recommended) into a k3s PaaS in one command—or scales via Helm onto multi-node **Talos Linux + Harbor** in production. It connects to GitHub/GitLab/Gitea to build and serve apps over HTTPS, provisions **PostgreSQL with S3-compatible point-in-time recovery (PITR)**, streams logs/metrics, supports 1-click rollbacks, and exposes a native **MCP server** so coding agents deploy and manage apps directly.
2. **One-Sentence Selection Verdict**:
   - **Choose Commercial SaaS Subscriptions (Gamma/Beautiful.ai + Metered Cloud Video SaaS + Heroku/Vercel Team Seats)** when your organization needs only generic text slides and prefers fully outsourced cloud PaaS billing;
   - **Choose the Self-Hosted Creative & PaaS Stack (`oil-slide` + `lumreels` + `ytb-edit-kit` + `orchard`)** for **20–200+ person product marketing, DevRel, technical education, and platform engineering teams**, cutting monthly TCO for a 40-person team from **$9,220.00/mo to $298.00/mo (net savings of -$8,922.00/mo or -96.77%)** while delivering illustration-grade editable `.pptx` decks, word-synced technical videos, and S3-PITR-backed private PaaS hosting.

---

## ② 🎯 Customer & Solution Architect Deep-Dive Q&A (Scenarios, Architecture & Trade-offs)

### Q1: [Business Scenarios & Selection Boundaries] What concrete enterprise bottlenecks do these four projects solve, and how should an architect choose between `oil-slide` and `forguse/ref-to-pptx-skill` (covered in Round 3 `R928`)?

**A: Apply three clear architectural selection rules:**

1. **Rule 1: Choosing Between `oil-oil/oil-slide` and `forguse/ref-to-pptx-skill` (R3 `R928`)**
   - **When to Choose `ref-to-pptx-skill` (R3 `R928` — Executive Corporate Grid & Reference Layout Replication)**: When you have an existing McKinsey/BCG slide screenshot or strict corporate grid template and need to replicate its geometric layout and typography into native editable PowerPoint shapes.
   - **When to Choose `oil-oil/oil-slide` (Master-Image Character Storytelling, Keynotes & `3:4` Social Carousels)**: When building **product launch keynotes, illustrated technical explainers (e.g., an 8-slide cel-shaded mascot explaining a model architecture), educational decks, or `3:4` social carousels** where every slide depicts an active scene derived from a single **master cover image** in a named art style (UPA modernist, cyanotype, silver-gelatin, risograph), and then reconstructs all text/charts into editable HTML and `.pptx` with clean transparent character layers.

2. **Rule 2: Coded Vertical Reels (`lumtekvn/lumreels`) vs. Word-Synced Horizontal YouTube Edits (`Mohcen56/ytb-edit-kit`)**
   - **When to Choose `lumreels`**: For **9:16 vertical explainers, ads, and social reels** where you want to test up to **12 coded visual styles in parallel** (`HTML/SVG/WebGL`), auto-mix local Kokoro/VieNeu voiceovers and synthesized SFX to `-14 LUFS`, or auto-cut pauses and reframe talking-head clips.
   - **When to Choose `ytb-edit-kit`**: For **long-form YouTube / technical walkthrough videos** driven by an existing voiceover and real product screenshots—requiring a 1-still-per-shot storyboard gate, `HyperFrames` rendering of brand-colored versus cards/diagrams/terminals timed to the exact spoken word, self-check frame/audio verification, and persistent **dated rules** that remember your editorial feedback across sessions.

3. **Rule 3: Self-Hosted Git-to-HTTPS PaaS (`hackclub/orchard` vs. Heroku / Render / Vercel Pro)**
   - **Enterprise Pain Point**: Hosting dozens of internal tools, preview environments, and PostgreSQL databases on commercial PaaS platforms incurs steep per-seat and per-instance markups.
   - **When to Choose `orchard`**: Deploy on a single Linux VM (`2 GiB–8 GiB` RAM with k3s) for internal tools/previews or on a multi-node **Talos Linux + Harbor** cluster for production—giving developers and AI agents (via `orchard`'s **MCP server**) 1-command Git deployments, HTTPS, **PostgreSQL with S3 point-in-time recovery (PITR)**, and instant rollbacks.

---

### Q2: [End-to-End Integration Architecture] How do `oil-slide`, `ytb-edit-kit`, `lumreels`, and `orchard` integrate into an enterprise omnichannel launch and hosting pipeline?

**A: Implement a 4-Layer Enterprise Master-Image Deck, Word-Synced Long-Form Video, Multi-Style Vertical Reel & Self-Hosted MCP PaaS Architecture:**

1. **Layer 1: Master-Image Visual Direction & Editable Slide/Carousel Synthesis (`oil-oil/oil-slide`)**
   - Establish the campaign's named art direction and lock the cover as the master image (keeping real brand logos intact).
   - Generate the full narrative slide set (`16:9` keynote + `3:4` social carousels) and reconstruct every slide into editable HTML and native `.pptx` with isolated transparent character/object assets.

2. **Layer 2: Design-System-Driven Long-Form YouTube Production (`Mohcen56/ytb-edit-kit` + `HyperFrames`)**
   - Bind the campaign's color/font tokens via `build my design system`, ingest the presenter's voiceover and product screenshots, approve the 1-still-per-shot storyboard, render word-synced UI markers/charts/terminals via `HyperFrames`, run automated frame/audio self-checks, and persist editorial notes as dated rules.

3. **Layer 3: 12-Style Batch Vertical Reel Matrix (`lumtekvn/lumreels` MCP / REST)**
   - Dispatch key campaign scripts to `lumreels` via MCP (`templateIds`) or `POST /api/jobs/batch` across up to 12 coded HTML/SVG/WebGL styles, verifying typography pre-flight checks and mixing local TTS + synthesized music to `-14 LUFS`.

4. **Layer 4: Self-Hosted k3s/Talos MCP PaaS & S3-PITR Database Plane (`hackclub/orchard`)**
   - Push the interactive HTML slide deck, campaign web app, and backend services to Git; coding agents invoke `orchard`'s **MCP server** to trigger builds, provision S3-PITR-backed PostgreSQL databases, verify health metrics, and serve traffic over HTTPS.

---

### Q3: [Core Mechanics & Production Guardrails] What operational guardrails, pre-flight checks, and cluster sizing rules must architects enforce in production?

**A: Enforce four production guardrails:**

1. **Locking the Cover Master Image & Preserving Real Brand Logos in `oil-oil/oil-slide`**:
   - **Mechanism**: `oil-slide` derives every subsequent slide from the approved cover master image and separates text coordinates from re-drawn transparent character assets.
   - **Guardrail**: Always supply official vector/PNG brand logos in the prompt (so `oil-slide` places the real logo file rather than hallucinating a redrawn logo) and approve the cover master image before generating the remaining slides.

2. **Running Typography Pre-Flight Checks & Audio-Only Swaps in `lumtekvn/lumreels`**:
   - **Mechanism**: `lumreels` flags missing font glyphs, overflowing text boxes, and tiny type before rendering deterministic `f(t)` scenes, and mixes audio tracks separately to `-14 LUFS`.
   - **Guardrail**: Gate batch 12-style jobs on zero typography pre-flight warnings, and use `lumreels`'s audio-swap path to change music or voiceover tracks without re-rendering WebGL video frames.

3. **Approving 1-Still-Per-Shot Storyboards & Curating Dated Rules in `Mohcen56/ytb-edit-kit`**:
   - **Mechanism**: `ytb-edit-kit` outputs a static storyboard still per shot before full `HyperFrames` rendering and appends human feedback as dated rules.
   - **Guardrail**: Require human sign-off on the Step 3 storyboard stills before rendering long videos, and audit the dated-rules file monthly to consolidate overlapping editorial guidelines.

4. **Tiering Single-Node k3s vs. Multi-Node Talos Linux + S3 PITR in `hackclub/orchard`**:
   - **Mechanism**: `orchard` can auto-trim components to run on a single `2 GiB–8 GiB` Linux server via k3s, or deploy via Helm onto multi-node Talos Linux with Harbor and S3-backed PostgreSQL PITR.
   - **Guardrail**: Use single-node k3s for internal tools and staging previews, deploy production workloads on multi-node Talos Linux with tested S3 PostgreSQL point-in-time restore, and operate `orchard` internally in compliance with **AGPL-3.0** (using the MIT-licensed `graft` SDK for custom extensions).

---

## ③ 🧭 Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Enterprise Editable Decks, Coded Long/Short Videos & Self-Hosted MCP PaaS Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Multimodal Content & Self-Hosted PaaS Selection"] --> Q1{"What is the primary content or platform deliverable?"}

    Q1 -->|"1. Art-Directed Presentations & 3:4 Social Carousels"| SlideCheck{"Need original character scenes rebuilt as editable HTML & PPTX?"}
    SlideCheck -->|"Master-image derivation + real logos + editable PPTX/HTML"| OilSlide["✅ Adopt oil-oil/oil-slide (MIT · dsh & Agent Skill)<br/>• Named art styles (UPA cartoon, cyanotype, silver-gelatin)<br/>• Derives all slides from approved cover master image<br/>• Rebuilds text/charts as editable HTML, .pptx & 3:4 cards"]
    SlideCheck -->|"Strict corporate grid replication from reference slide"| RefPptx["Use forguse/ref-to-pptx-skill (see R3 R928)"]

    Q1 -->|"2. High-Volume 9:16 Vertical Videos Across Visual Styles"| ReelCheck{"Want 100+ coded HTML/SVG/WebGL styles & 12-style batching?"}
    ReelCheck -->|"Deterministic f(t) scenes + local TTS (-14 LUFS) + MCP"| LumReels["✅ Deploy lumtekvn/lumreels (MIT · MCP/CLI/REST)<br/>• Batch-renders up to 12 styles at once (3s to 10m)<br/>• Local Kokoro/VieNeu voiceover + synced SFX at -14 LUFS<br/>• Pre-flight glyph/overflow check + talking-head trimmer"]

    Q1 -->|"3. Word-Synced Horizontal YouTube Tutorials & Deep-Dives"| YtbCheck{"Need HyperFrames code edits + storyboard gate + learned rules?"}
    YtbCheck -->|"10-min design system + 1-still/shot storyboard + self-check"| YtbKit["✅ Adopt Mohcen56/ytb-edit-kit (MIT · HyperFrames)<br/>• Aligns app screens, versus cards, charts & terminals to words<br/>• Self-checks rendered frames & re-listens to audio<br/>• Saves every human note as a persistent dated rule"]

    Q1 -->|"4. Self-Hosted Git-to-HTTPS App & Postgres Hosting"| PaasCheck{"Want 1-command k3s or multi-node Talos PaaS with MCP?"}
    PaasCheck -->|"Auto HTTPS + Postgres S3 PITR + rollbacks + MCP server"| Orchard["✅ Deploy hackclub/orchard (AGPL-3.0 · MIT graft SDK)<br/>• 1 command turns a Linux server (2GB+ RAM) into k3s PaaS<br/>• Production Helm chart for multi-node Talos Linux + Harbor<br/>• Built-in Postgres S3 PITR + Dashboard, CLI & MCP server"]
```

---

### 3.2 End-to-End Enterprise Reference Architecture Diagram

```mermaid
flowchart TB
    subgraph DeckLayer["🎨 Layer 1: Master-Image Editable Slide &amp; 3:4 Carousel Studio (oil-oil/oil-slide)"]
        MasterArt["Named Art Direction &amp; Master Cover Lock (UPA · Cyanotype · Risograph)<br/>Preserves Real Brand Logos · Derives Cohesive Character Scenes"]
        EditableRebuild["Coordinate/Color Extraction &amp; Transparent Asset Reconstruction<br/>Rebuilds Titles/Body/Charts as Editable HTML, Native .pptx &amp; 3:4 Carousels"]
    end

    subgraph LongVideoLayer["🖥️ Layer 2: Design-System Word-Synced YouTube Studio (Mohcen56/ytb-edit-kit)"]
        BrandSystem["Project Video Design System &amp; Persistent Dated Rules<br/>1-Still-Per-Shot Storyboard Gate · Learns Editorial Preferences"]
        HyperRender["HyperFrames Word-Timed Renderer &amp; Audio/Visual Self-Check<br/>App Screens · Versus Cards · Gauges · Flowcharts · Re-Created Terminals"]
    end

    subgraph ShortVideoLayer["📱 Layer 3: 100+ Coded-Style Vertical Reel Matrix (lumtekvn/lumreels)"]
        CodeScenes["100+ Deterministic HTML / SVG / WebGL Styles (3s–10m)<br/>12-Style Batch Render (POST /api/jobs/batch) · Typography Pre-Flight Gate"]
        AudioMix["Local Kokoro/VieNeu TTS &amp; -14 LUFS Broadcast Mix<br/>Decoupled Audio/Music Swap · Talking-Head Auto-Cut · MCP / CLI / REST"]
    end

    subgraph PaasLayer["☁️ Layer 4: Self-Hosted k3s/Talos MCP PaaS Plane (hackclub/orchard)"]
        OrchardControl["Orchard Control Plane (Dashboard · CLI · Native MCP Server)<br/>Git-to-HTTPS Builds · Live Logs &amp; Metrics · Instant Rollbacks"]
        K8sData["Single-Node k3s (2GB+ RAM) or Multi-Node Talos Linux + Harbor<br/>Managed PostgreSQL with S3-Compatible Point-in-Time Restore (PITR)"]
    end

    MasterArt --> EditableRebuild
    EditableRebuild -->|"Shares Brand Palette &amp; Visual Tokens"| BrandSystem
    BrandSystem --> HyperRender
    EditableRebuild -->|"Feeds Scripts to Vertical Matrix"| CodeScenes
    CodeScenes --> AudioMix
    EditableRebuild -->|"Deploys Interactive HTML Decks &amp; Apps"| OrchardControl
    OrchardControl --> K8sData
```

---

### 3.3 End-to-End Sequence Diagram (Master-Image `.pptx` → Storyboard-Gated YouTube Edit → 12-Style Batch Reels → Orchard MCP Deploy)

```mermaid
sequenceDiagram
    autonumber
    actor Lead as DevRel / Platform Lead
    participant Oil as oil-oil/oil-slide (Master-Image PPTX)
    participant Ytb as Mohcen56/ytb-edit-kit (HyperFrames)
    participant Lum as lumtekvn/lumreels (100+ Coded Styles)
    participant Orc as hackclub/orchard (Self-Hosted MCP PaaS)

    Lead->>Oil: 1. Submit launch brief + official brand logo; pick UPA modernist art direction
    Oil->>Oil: 2. Lock cover master image -> derive 8 scene slides -> rebuild editable text &amp; transparent assets
    Oil-->>Lead: 3. Deliver editable HTML deck, native .pptx &amp; 3:4 social carousel images
    Lead->>Ytb: 4. Drop 10-min voiceover + app screenshots into ytb-edit-kit ("edit this video")
    Ytb-->>Lead: 5. Present 1-still-per-shot storyboard; render word-synced HyperFrames &amp; self-check
    Lead->>Ytb: 6. Note "no text on b-roll"; saved as a dated rule for all future edits
    Lead->>Lum: 7. Dispatch script via MCP with 6 templateIds for parallel 9:16 vertical videos
    Lum-->>Lead: 8. Pass typography pre-flight &amp; render 6 MP4s mixed to -14 LUFS with local TTS
    Lead->>Orc: 9. Instruct coding agent to deploy interactive launch app via Orchard MCP server
    Orc-->>Lead: 10. Build from Git, serve over HTTPS &amp; attach PostgreSQL with S3 PITR backup
```

---

## ④ 📊 Comparative Selection Matrix: Open-Source Stack vs. Commercial Cloud/SaaS

| Comparison Dimension | `oil-oil/oil-slide` (`★ 148` · `#145` `37 ★/d`) | `lumtekvn/lumreels` (`★ 186` · `#120` `47 ★/d`) | `Mohcen56/ytb-edit-kit` (`★ 156` · `#139` `13 ★/d`) | `hackclub/orchard` (`★ 170` · `#131` `13 ★/d`) | Commercial Stack (Gamma/Canva Pro + Cloud Video Credits + Heroku/Vercel Team PaaS) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Architectural Role** | **Master-image-derived editable HTML/PPTX & `3:4` carousel generator** | **100+ coded-style (`HTML/SVG/WebGL`) 9:16 vertical video engine & MCP** | **Design-system-driven, word-synced `HyperFrames` YouTube editor** | **1-command self-hosted k3s/Talos PaaS with S3-PITR Postgres & MCP** | Generic template slide SaaS, credit-metered cloud video tools, and per-seat cloud PaaS |
| **Best-Fit Enterprise Workload** | Launch keynotes, illustrated technical explainers (`.pptx`), and `3:4` carousels | Batch-generating 12 coded visual styles for Shorts/Reels/TikTok with local TTS | Editing voiceover-driven YouTube tutorials with word-timed screens, charts & terminals | Self-hosting internal apps, interactive decks, and PostgreSQL databases from Git | Non-technical teams needing basic bullet slides and fully managed cloud hosting |
| **Quantified Technical Proof** | **16:9, 3:4, 9:16 & 1:1** formats, master-image character lock, editable `.pptx` | **100+ coded styles**, **12-style batch**, **3s–10m** length, **`-14 LUFS`** audio, 25 fonts | **5-step loop** (1-still/shot storyboard + frame/audio self-check + dated rules) | Runs in **`2 GiB` RAM** (k3s) or **6-node Talos + Harbor**, S3 PITR Postgres, MCP | Image-only slides aren't editable; manual YouTube B-roll timing takes hours; PaaS seats scale poorly |
| **Integration & Ops Effort** | **Very Low** (`npx skills add oil-oil/oil-slide` or `dsh` plugin) | **Low** (Node.js `22+` with Web UI, MCP server, CLI & REST API) | **Low** (Python 3.10+ + FFmpeg + open-source `HyperFrames`) | **Low** (Single install command sets up k3s, HTTPS, Postgres PITR & MCP) | **High** (Manual PPTX redrawing, recurring render credits, and multi-app PaaS bills) |
| **License** | **MIT** | **MIT** | **MIT** | **AGPL-3.0** (`graft` SDK is **MIT**) | Proprietary commercial SaaS subscriptions |
| **40-Person Team Monthly TCO** | **$0 license** (eliminates manual slide redrawing and deck SaaS seats) | **$0 license** (local Kokoro/VieNeu TTS and local scene rendering) | **$0 license** (open-source `HyperFrames` rendering + reusable dated rules) | **$0 license** (consolidates dozens of apps/DBs onto commodity Linux servers) | **$9,220.00 / mo** (drops to **$298.00 / mo** with the Path C self-hosted stack, saving **-96.77%**) |

---

## ⑤ 🧪 Quantified Enterprise FinOps TCO & 7-Card Benchmark Alignment

To provide product marketing, DevRel, and platform engineering leaders with an auditable financial baseline, we model a **40-person Enterprise Technical Content, Executive Deck, Video Production & Internal App Hosting Team** producing 12 launch/technical slide decks, 30 social carousels, 100+ vertical reels, and 8 long-form YouTube tutorials per month while hosting 35 internal apps and PostgreSQL databases (fully loaded engineering/creative labor rate: `$100.00/hr`):

### 5.1 Closed-Form Monthly TCO Comparison Table (Provenance: `synthetic` · `independently_reproduced = false`)

| Cost Component | Path A: Commercial Deck/Video SaaS + Manual Image-to-PPTX Redrawing + Commercial Cloud PaaS Seats/DBs | Path B: Managed Cloud Design Suite + Template Video Platform + Managed Container PaaS | Path C: Self-Hosted Open-Source Stack (`oil-slide` + `lumreels` + `ytb-edit-kit` + `orchard`) | Net Savings (Path C vs. Path A) |
| :--- | :--- | :--- | :--- | :--- |
| **Presentation/Video SaaS Credits, Illustration Assets & Cloud PaaS App/DB Fees** | **$5,080.00 / mo**<br/>(Commercial slide/video credits + stock illustration licenses + 35 apps/databases on commercial per-seat PaaS) | **$2,620.00 / mo**<br/>(Streamlined cloud design seats + managed container instances) | **$81.00 / mo**<br/>(`oil-slide` image generation tokens + `orchard` S3 PITR backup object storage increment, `base_hardware_capex = not_measured`) | **-$4,999.00 / mo** (`-98.41%`) |
| **Manual Slide Redrawing, Word-Synced Video Editing & App Deployment Ops Labor** | **41.4 hrs / mo × $100.00/hr = $4,140.00 / mo**<br/>(`13.4h` manually rebuilding AI slide images into editable PPTX + `16h` timing YouTube B-roll/charts to voiceovers + `12h` re-styling vertical clips & managing deployments) | **8.6 hrs / mo × $100.00/hr = $860.00 / mo**<br/>(Template maintenance & deployment ops) | **2.17 hrs / mo × $100.00/hr = $217.00 / mo**<br/>(Approving `oil-slide` cover master images, `ytb-edit-kit` storyboards & `orchard` MCP rollouts) | **-$3,923.00 / mo** (`-94.76%`) |
| **Total Monthly TCO** | **$9,220.00 / mo** | **$3,480.00 / mo** (`-62.26%`) | **$298.00 / mo** | **-$8,922.00 / mo (-96.77%)** |
| **Creative & Platform Outcomes** | Image slides cannot be edited; repetitive video notes forgotten; high per-app PaaS bills | Moderate standardization, but lacks master-image `.pptx` reconstruction and S3-PITR MCP PaaS | **Master-image editable `.pptx`** + **12-style batch reels** + **self-learning video edits** + **MCP PaaS** | **Editable art direction + automated video + sovereign hosting** |

> **Provenance & Guardrails Notice**: All closed-form TCO figures (`Path A = $5,080.00 + 41.4h × $100.00 = $9,220.00/mo`, `Path C = $81.00 + 2.17h × $100.00 = $298.00/mo`, net savings `-$8,922.00/mo [-96.77%]`) represent a standardized 40-person enterprise technical content, DevRel, and platform engineering evaluation scenario (`provenance: synthetic`, `independently_reproduced: false`). Pre-existing workstation/server amortization is explicitly labeled `base_hardware_capex = not_measured`, and Track B single-day star deltas are labeled `track_b_stars_today = not_measured` (never coerced to zero).

---

## ⑥ 🛠️ Enterprise Architecture Review & Adoption Checklist

Before deploying `oil-oil/oil-slide`, `lumtekvn/lumreels`, `Mohcen56/ytb-edit-kit`, and `hackclub/orchard` into production workflows, verify all 10 architecture gates:

- [ ] **1. Supply Official Brand Logos & Lock the Cover Master Image First in `oil-slide`**: Pass authentic vector/PNG brand logos so `oil-slide` never redraws a fake logo, and approve the cover master image before deriving the remaining deck pages.
- [ ] **2. Verify Editable Text Coordinates & Transparent Assets in Reconstructed `.pptx` Files**: Confirm that all titles, body copy, numbers, and charts in `oil-slide` outputs are true editable text layers and that characters are cleanly isolated on transparent backgrounds.
- [ ] **3. Enforce Typography Pre-Flight Checks & `-14 LUFS` Audio Mixing in `lumreels`**: Require zero missing-glyph or text-overflow warnings before running batch 12-style jobs, and verify local Kokoro/VieNeu voiceovers mix to `-14 LUFS`.
- [ ] **4. Use Decoupled Audio Swaps for Fast Music/Voice Revisions in `lumreels`**: Swap voiceover or background music tracks without re-rendering WebGL/SVG video frames when only audio pacing changes.
- [ ] **5. Initialize a Reusable Video Design System (`build my design system`) in `ytb-edit-kit`**: Define brand colors, typography, caption styles, and `sfx/` audio cues once per channel so all subsequent `HyperFrames` edits inherit them automatically.
- [ ] **6. Gate Full `HyperFrames` Renders on Step 3 Storyboard Stills**: Review the 1-still-per-shot storyboard generated by `ytb-edit-kit` before launching full-length video rendering and automated frame/audio self-checks.
- [ ] **7. Curate & Consolidate Dated Editorial Rules Monthly**: Audit the dated rules saved from human review notes in `ytb-edit-kit` once a month to keep editorial constraints conflict-free.
- [ ] **8. Tier Single-Node k3s vs. Multi-Node Talos Linux + Harbor in `orchard`**: Use single-server k3s (`8 GiB` RAM recommended) for internal previews and multi-node Talos Linux + Harbor Helm deployments for production workloads.
- [ ] **9. Test PostgreSQL Point-in-Time Restore (PITR) from S3 Storage**: Verify `orchard`'s S3-backed PostgreSQL PITR recovery workflow quarterly before hosting stateful internal applications.
- [ ] **10. Scope `orchard` MCP Server Credentials & Respect `AGPL-3.0` Boundaries**: Restrict agent MCP deployment tokens to designated projects and operate `orchard` as an internal self-hosted platform (writing custom extensions against the MIT-licensed `graft` SDK).
