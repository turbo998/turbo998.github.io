# 83.6k-Star Multi-Agent Swarm Meta-Harness (`ruvnet/ruflo`), Zero-Docker All-in-One Local AI Desktop Studio (`PurpleDoubleD/locally-uncensored`), 5-Editor Infinite Canvas Office Suite (`mrnote-ai/MRNote`) & Virtual AI Key/Port Semantic Camera Gateway (`seeARMS/keystone`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 3 / Cumulative Round `R1111`)
> **Covered Repositories**: [`ruvnet/ruflo`](https://github.com/ruvnet/ruflo) (Daily Trending **`#6`**, **`+470 ★ today`**, **`★ 83,680`**, `9,878 forks`, `MIT`, TypeScript: the original agent meta-harness for Claude Code and Codex, enabling one-command `npx ruflo` deployment of multiplayer autonomous coding swarms and coordinated verification workflows) · [`PurpleDoubleD/locally-uncensored`](https://github.com/PurpleDoubleD/locally-uncensored) (Daily Trending **`#8`**, **`+463 ★ today`**, **`★ 5,933`**, `924 forks`, `AGPL-3.0`, TypeScript: all-in-one local desktop AI studio `v3.1.6` combining chat, a diff-first coding agent, and image/video generation in a single installer across Windows 10/11 `.exe`, macOS Apple Silicon `.dmg`, Linux `.AppImage/.deb/.rpm`, and Android `.apk` with zero Docker, terminal, or config files; runs chat on 8GB RAM and media generation on 6–12GB VRAM) · [`mrnote-ai/MRNote`](https://github.com/mrnote-ai/MRNote) (Track B Breakout, **`168 ★/d`**, **`★ 1,177`**, `122 forks`, `AGPL-3.0`, TypeScript: next-generation AI workspace unifying Notion, Miro, and Microsoft Office by embedding **five live editors—Documents, Spreadsheets, Presentations, PDF, and Code—simultaneously on a single infinite canvas**) · [`seeARMS/keystone`](https://github.com/seeARMS/keystone) (Track B Breakout, **`176 ★/d`**, **`★ 1,407`**, `153 forks`, `Apache-2.0`, Python: open-source virtual `AI Key` and `AI Port` adopted natively inside UniFi Protect and compatible with third-party RTSP cameras, delivering plain-English and reference-photo search [`Find Anything`], Ollama/VLM detailed event descriptions, face/license-plate recognition, and Home Assistant integration without proprietary hardware appliances)
> **Core Enterprise Scenarios**: Enterprise architects modernizing software delivery, collaborative product planning, and physical facility security encounter four bottlenecks: **① Single-agent CLI sessions struggle on multi-service refactors without a swarm meta-harness; ② Non-developer staff cannot easily install Docker/Python toolchains to run local private chat, media generation, and diff-checked coding; ③ Product and architecture reviews fragment across separate whiteboard, document, spreadsheet, slide, PDF, and IDE windows; ④ Upgrading existing campus/retail security cameras with natural-language search and VLM alerts typically requires expensive proprietary hardware boxes per camera**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 40-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When orchestrating multi-agent swarms across Claude Code and Codex for parallel multi-module engineering** ➔ Choose **[`ruvnet/ruflo`](https://github.com/ruvnet/ruflo) (`+470 ★ today`, `★ 83,680`, `MIT`)**.
   - **Plain-English Mechanism**: `ruflo` acts as a battle-tested meta-harness (`83.6k★`, `9.8k+` forks) launched via `npx ruflo` that coordinates specialized Claude Code and Codex sub-agents across decomposed tasks.
2. **When equipping enterprise staff with a zero-Docker, one-click local desktop app for private chat, image/video generation, and diff-first coding** ➔ Choose **[`PurpleDoubleD/locally-uncensored`](https://github.com/PurpleDoubleD/locally-uncensored) (`+463 ★ today`, `★ 5,933`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Packaged as native installers (`v3.1.6`), it runs local chat on standard 8GB RAM laptops, generates images/video on 6–12GB VRAM GPUs, and requires its coding agent to display diffs before applying file changes.
3. **When product, architecture, and operations teams want to write docs, crunch spreadsheets, build slide decks, annotate PDFs, and edit code side-by-side on one infinite canvas** ➔ Choose **[`mrnote-ai/MRNote`](https://github.com/mrnote-ai/MRNote) (`168 ★/d`, `★ 1,177`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Instead of pasting static screenshots onto a whiteboard, `MRNote` mounts live Documents, Spreadsheets, Presentations, PDFs, and Code editors directly onto an infinite spatial canvas.
4. **When retrofitting existing UniFi or RTSP security cameras with plain-English video search, VLM event descriptions, and LPR/face recognition without buying proprietary hardware boxes** ➔ Choose **[`seeARMS/keystone`](https://github.com/seeARMS/keystone) (`176 ★/d`, `★ 1,407`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `keystone` emulates a virtual `AI Key` and `AI Port` on your own server, pairing local Ollama vision models with existing cameras to turn vague motion alerts into natural-language searchable events (`"White sedan driving past on the driveway"`).

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this open-source 4-pillar stack (Path C), Cloud Managed PaaS (Azure AI Foundry + Microsoft 365 Copilot + Azure AI Vision, Path B), and commercial SaaS + proprietary camera appliances (Path A)?

- **4-Tier Enterprise Swarm Engineering, Local AI Studio, Spatial Office & Physical Vision Reference Architecture (Path C)**:
  1. **Spatial 5-Editor Product & Architecture Canvas Layer ➔ `mrnote-ai/MRNote`**: Unifies PRD documents, TCO spreadsheets, architecture slides, reference PDFs, and prototype code on a single infinite canvas.
  2. **Multi-Agent Swarm Engineering Layer ➔ `ruvnet/ruflo`**: Dispatches parallel Claude Code and Codex swarms (`npx ruflo`) to implement multi-module specs defined on the canvas.
  3. **Zero-Config Local Multimodal & Diff-First Desktop Layer ➔ `PurpleDoubleD/locally-uncensored`**: Provides every desktop user with local chat, media generation, and diff-reviewed coding in one zero-config installer.
  4. **Physical Campus & Retail Semantic Video Layer ➔ `seeARMS/keystone`**: Connects existing NVR/RTSP cameras to local Ollama VLMs for plain-English search (`Find Anything`) and rich security alerts.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Foundry + Microsoft 365 Copilot + Azure AI Vision** when global cloud co-authoring in SharePoint/OneDrive and cloud-managed video analytics SLAs are required (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you want **MIT-licensed Claude/Codex swarm orchestration, zero-Docker desktop AI for staff, unified 5-editor spatial canvas planning, and zero-appliance VLM camera search**, cutting 40-person monthly TCO from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (net savings **`-$9,310.00/mo`**, **`-96.98%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Plan specs on `MRNote` and execute multi-agent builds with `ruflo`**:
   - Co-locate requirements docs, sizing sheets, and architecture slides on an `MRNote` canvas, then hand the spec to `ruvnet/ruflo` to coordinate parallel Claude Code and Codex implementation.
2. **Step 2: Distribute `locally-uncensored` to workstations with curated enterprise models**:
   - Roll out `Locally Uncensored v3.1.6` in pure local mode so staff generate visual assets and review agent code diffs offline.
3. **Step 3: Adopt `keystone` as a virtual AI Key/Port on the edge server**:
   - Connect `seeARMS/keystone` to your NVR and a local Ollama vision model to enable plain-English video search and automated semantic alerts.

### Q3: What are the critical licensing and privacy guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Disable `locally-uncensored`'s optional `LU Cloud` switch in enterprise environments**: While `PurpleDoubleD/locally-uncensored` runs 100% locally by default, it includes an optional paid `LU Cloud` toggle for remote GPU bursting. Block `LU Cloud` endpoints at the corporate firewall and pre-provision approved local model weights.
  2. **Respect `AGPL-3.0` boundaries for `locally-uncensored` and `MRNote`**: Run both as standalone internal desktop/workspace applications without embedding their `AGPL-3.0` source code into proprietary commercial software distributions.
  3. **Keep `keystone` camera VLM inference 100% on-premises**: Point `seeARMS/keystone`'s event description engine to a local Ollama / vLLM endpoint rather than external cloud APIs so facility video frames, faces, and license plates never leave the local network.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 3 (R1111) ruflo + locally-uncensored + MRNote + keystone Architecture](../../../assets/github-ai-radar-2026-12-09-r3-r1111-ruflo-locallyuncensored-mrnote-keystone.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Swarm Harness, Zero-Config Local Studio, 5-Editor Canvas & Camera AI Selection"] --> B{"What is your primary engineering, workplace, or physical operations bottleneck?"}
    B -- "Global cloud M365 SharePoint co-authoring & managed cloud vision SLAs" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + M365 Copilot + Azure AI Vision)"]
    B -- "Single coding agent struggles on complex multi-module tasks; need Claude/Codex swarm coordination" --> D["Select ruvnet/ruflo<br/>(MIT · +470★ today · ★83,680 · npx ruflo Multiplayer Swarm Meta-Harness)"]
    B -- "Non-technical staff need 1-click local chat, image/video gen & diff-first coding without Docker" --> E["Select PurpleDoubleD/locally-uncensored<br/>(AGPL-3.0 · +463★ today · ★5,933 · Zero-Docker Local AI Studio v3.1.6)"]
    B -- "Teams lose context switching between whiteboards, Word, Excel, PPT, PDF & code editors" --> F["Select mrnote-ai/MRNote<br/>(AGPL-3.0 · 168★/d · ★1,177 · Infinite Canvas with 5 Live Office/Code Editors)"]
    B -- "Existing facility cameras need plain-English search & VLM alerts without costly hardware boxes" --> G["Select seeARMS/keystone<br/>(Apache-2.0 · 176★/d · ★1,407 · Virtual AI Key/Port + Local Ollama VLM)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph Canvas["1. 5-Editor Spatial Canvas Layer"]
        MRN["mrnote-ai/MRNote (AGPL-3.0 · ★1.1k)<br/>Live Docs / Sheets / Slides / PDF / Code Canvas"]
    end

    subgraph Swarm["2. Multi-Agent Swarm Harness Layer"]
        MRN --> RUF["ruvnet/ruflo (MIT · +470★ today · ★83.6k)<br/>Claude Code + Codex Swarm Meta-Harness"]
    end

    subgraph Studio["3. Zero-Config Local AI Studio Layer"]
        RUF --> LUC["locally-uncensored (AGPL-3.0 · +463★ today · ★5.9k)<br/>Zero-Docker App · Diff-First Coding · Local Media"]
    end

    subgraph Vision["4. Edge Camera Semantic Search Layer"]
        RUF --> KEY["seeARMS/keystone (Apache-2.0 · ★1.4k)<br/>Virtual AI Key/Port · Find Anything · Local Ollama"]
    end
```

### 3.3 End-to-End Spatial Planning, Swarm Execution, Local Diff Review & Camera Search Sequence

```mermaid
sequenceDiagram
    participant Team as Architect / Engineer / Ops
    participant Mrn as mrnote-ai/MRNote (5-Editor Infinite Canvas)
    participant Ruf as ruvnet/ruflo (Claude/Codex Swarm)
    participant Luc as locally-uncensored (Local Desktop Studio)
    participant Key as seeARMS/keystone (Virtual AI Key/Port)

    Team->>Mrn: 1. Co-authors PRD doc, sizing sheet, slide deck & prototype code on one infinite canvas
    Mrn->>Ruf: 2. Launches npx ruflo to coordinate parallel Claude Code & Codex swarm implementation
    Ruf->>Luc: 3. Desktop studio generates local media assets and presents code diffs for human approval
    Team->>Key: 4. Security/ops staff queries camera footage in plain English ("red Tesla today")
    Key-->>Team: 5. Local Ollama VLM returns matching clips, LPR/face tags & detailed event descriptions
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `ruvnet/ruflo` (`★ 83,680`) | `PurpleDoubleD/locally-uncensored` (`★ 5,933`) | `mrnote-ai/MRNote` (`★ 1,177`) | `seeARMS/keystone` (`★ 1,407`) | Cloud Managed PaaS (Azure AI Foundry + M365 Copilot + Vision) | Commercial Canvas/Office SaaS + Proprietary Camera Boxes (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Multiplayer swarm meta-harness for Claude Code & Codex | Zero-Docker all-in-one local desktop AI studio (`v3.1.6`) | Infinite spatial canvas with 5 live Office/PDF/Code editors | Open-source virtual AI Key & AI Port for UniFi/RTSP cameras | Managed cloud agent platform, Office Copilot & Vision APIs | Disjointed commercial SaaS seats + proprietary AI camera boxes |
| **Key Verified Metrics** | **`+470 ★ today`; `83,680★` + `9,878 forks` ecosystem** | **`+463 ★ today`; 4-OS native installers + diff-first agent** | **`168 ★/d`; 5 live editors (Docs/Sheets/Slides/PDF/Code)** | **`176 ★/d`; plain-English/photo search + local Ollama VLM** | 99.9% SLA, Entra ID RBAC, global cloud storage compliance | High context-switching waste, costly per-camera hardware appliances |
| **Best-Fit Scenario** | Large-scale multi-agent repository refactoring & delivery | Turnkey local chat, media generation & coding on staff PCs | Unified architecture, product & financial planning on one canvas | Upgrading campus, warehouse & retail cameras with local VLM search | Global enterprises standardized on M365 & Azure cloud services | Legacy teams manually scrubbing video and paying per-app SaaS fees |
| **License** | `MIT` | `AGPL-3.0` | `AGPL-3.0` | `Apache-2.0` | Commercial Cloud PaaS (per-seat / API consumption billing) | Proprietary SaaS / Hardware |
| **Monthly TCO (40-Person Team)** | **Combined 4-Pillar Stack: `$290.00/mo`** (`$58.00` local edge power/storage + `2.32h` ops) | Included at left (runs locally on existing laptops/desktops) | Included at left (replaces multiple whiteboard/doc SaaS seats) | Included at left (`Apache-2.0` eliminates proprietary AI boxes) | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/hardware + `42.5h` manual labor) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: `ruvnet/ruflo` (Daily `#6`, `+470 ★ today`, `★ 83,680`, `9,878 forks`, `MIT`) and `PurpleDoubleD/locally-uncensored` (Daily `#8`, `+463 ★ today`, `★ 5,933`, `924 forks`, `AGPL-3.0`) are verified from the sealed GitHub Daily Trending snapshot [`evidence/trending-daily-2026-12-09-raw.html`](../evidence/trending-daily-2026-12-09-raw.html) (LF `sha256: 0a0fc0f4b9cc84b5d8f061a333ac6ab0811c034f4f8ac673dffa2b86e8f189d6`); `seeARMS/keystone` (`★ 1,407`, `153 forks`, `Apache-2.0`) and `mrnote-ai/MRNote` (`★ 1,177`, `122 forks`, `AGPL-3.0`) are verified from [`evidence/search-new-repos-2026-12-09-raw.json`](../evidence/search-new-repos-2026-12-09-raw.json) (LF `sha256: 50a94d8a36ffb42f310260707693cc5a2bc2658aea9744b568b784784d7a5050`), with Track B `stars_today` strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `locally-uncensored`'s 8GB RAM / 6–12GB VRAM hardware specs and `v3.1.6` builds, `MRNote`'s five live canvas editors, and `keystone`'s virtual AI Key/Port camera integration are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **40-person enterprise AI, workplace, and physical operations team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial SaaS & Proprietary Camera Hardware Spend | Monthly Context-Switching, Manual Video Scrubbing & Ops Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Canvas/Office SaaS + Proprietary Camera Boxes + Manual Video Review** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + M365 Copilot + Vision`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source 4-Pillar Stack (`ruflo` + `locally-uncensored` + `MRNote` + `keystone`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`locally-uncensored` Cloud Egress Block & Approved Model Bundle】** Have you blocked the optional `LU Cloud` remote GPU switch via firewall policy and pre-loaded enterprise-approved local models in `PurpleDoubleD/locally-uncensored`?
- [ ] **【`ruflo` Swarm Concurrency & Token Budget Caps】** Have you configured maximum sub-agent concurrency and loop circuit breakers when running `ruvnet/ruflo` across Claude Code and Codex?
- [ ] **【`AGPL-3.0` Internal Deployment Boundary (`locally-uncensored` & `MRNote`)】** Are `locally-uncensored` and `mrnote-ai/MRNote` deployed strictly as standalone internal workplace tools without linking their `AGPL-3.0` code into proprietary commercial distributions?
- [ ] **【`keystone` On-Premises Ollama VLM Binding】** Is `seeARMS/keystone` configured to use an on-premises Ollama / vLLM vision model so facility camera streams, faces, and license plates remain 100% inside the corporate LAN?
