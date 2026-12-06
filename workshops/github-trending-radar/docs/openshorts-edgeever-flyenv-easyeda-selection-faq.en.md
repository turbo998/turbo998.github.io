# Open-Source 9:16 AI Video Clipper & MCP (`mutonby/openshorts`), Cloudflare/Docker All-Platform AI Note-Taking MCP (`tianma-if/edgeever`), Native Local Multi-Stack Dev Environment MCP (`xpf0000/FlyEnv`) & EasyEDA Pro Schematic/PCB Automation Agent (`zhoushoujianwork/easyeda-agent`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 19 / Cumulative Round `R1039`)
> **Covered Repositories**: [`mutonby/openshorts`](https://github.com/mutonby/openshorts) (**`★ 10,312`**, `2,195 forks`, `MIT`, Python: open-source OpusClip / Vizard / Klap alternative uniting **Clip Generator, AI Shorts [UGC videos with AI actors], and YouTube Studio** with **Docker watermark-free self-hosting** and an **API + MCP server**; automatically stacks two speakers vertically with captions on the seam and switches to face-tracked crops for single speakers) · [`tianma-if/edgeever`](https://github.com/tianma-if/edgeever) (**`★ 4,064`**, `2,105 forks`, `AGPL-3.0`, TypeScript: AI-native Evernote/Obsidian alternative with instant all-platform sync, rich notes [**tables, whiteboards, mind maps, diagrams, posters**], external connectors, web clipper, and **MCP server**, 100% free to self-host on **Cloudflare or Docker**) · [`xpf0000/FlyEnv`](https://github.com/xpf0000/FlyEnv) (**`★ 3,403`**, `406 forks`, `BSD-3-Clause`, TypeScript: native cross-platform local development environment for Windows, macOS, and Linux [modern XAMPP/Laragon/Laravel Herd alternative] managing **PHP, Node.js, Python, Java, Go, databases, web servers, local HTTPS, and Startup Groups**, with **MCP** access for AI coding agents) · [`zhoushoujianwork/easyeda-agent`](https://github.com/zhoushoujianwork/easyeda-agent) (**`★ 1,434`**, `155 forks`, Go: open-source AI automation layer [**CLI / Agent Skill / MCP** + **EdaDesk Desktop**] for **EasyEDA Pro**, reading real project data via official `eda.*` APIs and verifying component identity, pin nets, geometry, DRC, and save state before and after every write)
> **Core Enterprise Scenarios**: Software, hardware, knowledge-management, and growth-marketing teams face four persistent bottlenecks: **(1) per-minute commercial video-clipping SaaS (OpusClip, Vizard) that add watermarks, forbid self-hosting, and lack MCP automation; (2) fragmented SaaS subscriptions across notes, whiteboards, mind maps, and web clippers without a unified Cloudflare/Docker MCP knowledge base; (3) heavy local container setups where AI coding agents cannot inspect or switch per-project language runtimes, databases, and local HTTPS; and (4) manual schematic entry and PCB DRC verification in EasyEDA Pro**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To self-host a watermark-free, `MIT`-licensed OpusClip alternative that turns long videos into 9:16 Shorts/Reels with automatic 2-speaker vertical stacking, seam-aligned captions, face tracking, and an MCP server** ➔ Select **[`mutonby/openshorts`](https://github.com/mutonby/openshorts) (`★ 10,312`, `2,195 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Combines a Clip Generator, AI Shorts UGC studio, and YouTube Studio in one Docker-ready stack; when two speakers appear on camera, it stacks them vertically and places captions along the seam so neither face is covered, switching automatically to a face-tracked crop for single-speaker cuts.
2. **To deploy an AI-native Evernote/Obsidian replacement with tables, whiteboards, mind maps, diagrams, posters, web clipper, and an MCP server 100% free on your own Cloudflare account or Docker host** ➔ Select **[`tianma-if/edgeever`](https://github.com/tianma-if/edgeever) (`★ 4,064`, `2,105 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Unifies structured notes, visual whiteboards/mind maps, and AI agent MCP connectivity with instant cross-platform synchronization on Cloudflare or Docker.
3. **To run PHP, Node.js, Python, Java, Go, databases, web servers, and local HTTPS natively on Windows, macOS, and Linux with per-project Startup Groups and MCP access for AI coding agents** ➔ Select **[`xpf0000/FlyEnv`](https://github.com/xpf0000/FlyEnv) (`★ 3,403`, `406 forks`, `BSD-3-Clause`)**.
   - **Plain-English Mechanism**: Eliminates everyday Docker overhead by managing native language runtimes, databases, reverse proxies, and local HTTPS certificates per project while exposing the local environment to coding agents through MCP.
4. **To automate EasyEDA Pro schematic generation, PCB layout/routing, and pre/post-write DRC & pin-net verification from Claude Code or Codex via CLI, Skill, or MCP** ➔ Select **[`zhoushoujianwork/easyeda-agent`](https://github.com/zhoushoujianwork/easyeda-agent) (`★ 1,434`, `155 forks`, Go)**.
   - **Plain-English Mechanism**: Drives official EasyEDA Pro `eda.*` APIs directly against live hardware projects, validating component IDs, pin nets, geometry, and DRC rules before and after every modification.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component video clipping, edge knowledge, native dev environment & EasyEDA MCP stack (Path C), Cloud Managed Media & Dev PaaS (Azure AI Video Indexer + Notion AI + GitHub Codespaces, Path B), and commercial SaaS suites (Path A)?

- **Four-Layer Open-Source Full-Stack Dev, Hardware EDA, Edge Knowledge & Video Clipping Stack (Path C)**:
  1. **Native Multi-Language Local Dev & MCP Layer ➔ `xpf0000/FlyEnv`**: Manages PHP, Node.js, Python, Java, Go, databases, and local HTTPS natively with MCP exposure for coding agents.
  2. **Hardware Schematic & PCB Automation MCP Layer ➔ `zhoushoujianwork/easyeda-agent`**: Automates EasyEDA Pro `eda.*` APIs with pre/post-write pin-net and DRC verification via CLI/Skill/MCP.
  3. **Cloudflare/Docker Rich-Note Knowledge & MCP Layer ➔ `tianma-if/edgeever`**: Synchronizes tables, whiteboards, mind maps, diagrams, and web clips across devices with MCP integration.
  4. **Self-Hosted 9:16 Video Clipping & UGC MCP Layer ➔ `mutonby/openshorts`**: Generates watermark-free vertical shorts with automatic 1-speaker/2-speaker layout switching, subtitles, dubbing, and MCP control.
- **When to choose Cloud Managed Media & Dev PaaS (Path B)?**
  - Choose **Azure AI Video Indexer + Notion AI + GitHub Codespaces** when your organization requires 100% browser-hosted cloud development environments and enterprise media indexing without local GPU or hardware EDA workflows (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams need **watermark-free self-hosted 9:16 video clipping (`MIT`), zero-cost Cloudflare/Docker rich-note sync with MCP, native multi-runtime local dev environments (`BSD-3-Clause`), and automated EasyEDA Pro schematic/DRC checks**—reducing monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four projects integrate into an end-to-end software, hardware, knowledge, and product-launch pipeline?

1. **Stage 1 — Software & Hardware Engineering (`FlyEnv` + `easyeda-agent`)**:
   - Software engineers launch per-project runtime and database stacks via `FlyEnv` Startup Groups and connect coding agents via FlyEnv MCP; hardware engineers connect `easyeda-agent` (CLI/Skill/MCP) to generate schematics from datasheets and run automated DRC checks in EasyEDA Pro.
2. **Stage 2 — Unified Architecture & BOM Documentation (`EdgeEver`)**:
   - Sync system diagrams, mind maps, BOM tables, and engineering notes into a self-hosted `EdgeEver` instance (on Cloudflare or Docker) accessible to all agents via MCP.
3. **Stage 3 — Automated 9:16 Launch Video Production (`OpenShorts`)**:
   - Feed recorded product demos, webinars, and podcasts into self-hosted `OpenShorts` via its API/MCP server to automatically extract viral 9:16 clips with 2-speaker split-screen framing and seam captions.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Require Hardware Engineer Gerber Sign-Off After `easyeda-agent` DRC Checks**: Even though `zhoushoujianwork/easyeda-agent` checks component identity, pin nets, geometry, and DRC before and after `eda.*` API writes, always require a qualified electrical engineer to review high-voltage creepage, thermal reliefs, and footprint orientation before submitting Gerber/BOM files for fabrication. Also note that while `easyeda-agent` (CLI/Skill/MCP) is open-source, `EdaDesk Desktop` (`edadesk-release`) is a separate proprietary desktop application.
  2. **Bind `FlyEnv` MCP Strictly to Localhost (`127.0.0.1`)**: Because `xpf0000/FlyEnv` controls local runtimes, databases, and web servers, never expose its MCP endpoint on public or shared LAN interfaces.
  3. **Respect License Boundaries (`MIT` / `BSD-3-Clause` vs. `AGPL-3.0`)**: `mutonby/openshorts` (`MIT`) and `xpf0000/FlyEnv` (`BSD-3-Clause`) are permissive; `tianma-if/edgeever` (`AGPL-3.0`) is 100% free for internal Cloudflare/Docker self-hosting, but any modified network-hosted commercial SaaS redistribution must comply with `AGPL-3.0`.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 19 (R1039) OpenShorts + EdgeEver + FlyEnv + EasyEDA-Agent Architecture](../../../assets/github-ai-radar-2026-12-06-r19-r1039-openshorts-edgeever-flyenv-easyeda.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 9:16 AI Video Clipper, Edge Rich-Note MCP, Native Dev Environment & Hardware EDA MCP Selection"] --> B{"What is your primary software, hardware, knowledge or media bottleneck?"}
    B -- "Cloud-only dev containers & enterprise video archive indexing" --> C["Select Cloud Managed PaaS<br/>(GitHub Codespaces + Azure AI Video Indexer)"]
    B -- "Need watermark-free self-hosted 9:16 video clipping with 2-speaker stacking, seam captions & MCP" --> D["Select mutonby/openshorts<br/>(MIT · ★10,312 · 2,195 Forks · Clip Generator + AI Shorts + YouTube Studio + MCP)"]
    B -- "Need an AI-native Evernote/Obsidian alternative with whiteboards, mind maps & MCP free on Cloudflare/Docker" --> E["Select tianma-if/edgeever<br/>(AGPL-3.0 · ★4,064 · 2,105 Forks · Tables/Whiteboards/Mind Maps/Posters + MCP)"]
    B -- "Need native Windows/macOS/Linux PHP/Node/Python/Java/Go + DB + local HTTPS with MCP for coding agents" --> F["Select xpf0000/FlyEnv<br/>(BSD-3-Clause · ★3,403 · 406 Forks · Native Local Dev Stack + Startup Groups + MCP)"]
    B -- "Need AI automation for EasyEDA Pro schematics, PCB layout & pre/post-write DRC checks via CLI/Skill/MCP" --> G["Select zhoushoujianwork/easyeda-agent<br/>(★1,434 · 155 Forks · Official eda.* API Automation + Pin-Net/DRC Verification)"]
```

### 3.2 End-to-End Enterprise Software/Hardware Dev, Knowledge & Video Production Architecture

```mermaid
flowchart LR
    subgraph DevEDA["1. Native Dev & Hardware EDA Layer"]
        FE["xpf0000/FlyEnv (BSD-3-Clause · ★3.4k)<br/>PHP/Node/Python/Java/Go + DB + Local HTTPS + MCP"]
        EDA["zhoushoujianwork/easyeda-agent (★1.4k)<br/>EasyEDA Pro eda.* API · Schematic/PCB/DRC Verification MCP"]
    end

    subgraph Knowledge["2. Cloudflare/Docker Rich Knowledge Layer"]
        FE --> EE["tianma-if/edgeever (AGPL-3.0 · ★4.1k · 2.1k Forks)<br/>Cloudflare / Docker Sync · Tables / Whiteboards / Mind Maps + MCP"]
        EDA --> EE
    end

    subgraph MediaMCP["3. Watermark-Free 9:16 Video Clipping Layer"]
        EE --> OS["mutonby/openshorts (MIT · ★10.3k · 2.2k Forks)<br/>1/2-Speaker Auto Layout · Seam Captions · Dubbing · Docker + MCP"]
    end
```

### 3.3 Full-Stack Local Dev, EasyEDA Verification, Knowledge Sync & Viral Clip Generation Sequence

```mermaid
sequenceDiagram
    participant Team as Dev / Hardware / Growth Team
    participant Fly as xpf0000/FlyEnv (Native Dev MCP)
    participant Easy as zhoushoujianwork/easyeda-agent (EasyEDA Pro MCP)
    participant Edge as tianma-if/edgeever (Cloudflare/Docker Note MCP)
    participant Shorts as mutonby/openshorts (Docker 9:16 Video MCP)

    Team->>Fly: 1. Software lane: start multi-runtime + DB + local HTTPS Startup Group via FlyEnv MCP
    Team->>Easy: 2. Hardware lane: generate schematic & PCB layout via eda.* API with pre/post-write DRC checks
    Fly->>Edge: 3. Sync architecture diagrams, whiteboards & BOM tables into self-hosted EdgeEver via MCP
    Edge->>Shorts: 4. Growth lane: trigger OpenShorts MCP on product demo video to export 9:16 split-screen shorts
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `mutonby/openshorts` (`★ 10,312`) | `tianma-if/edgeever` (`★ 4,064`) | `xpf0000/FlyEnv` (`★ 3,403`) | `zhoushoujianwork/easyeda-agent` (`★ 1,434`) | Cloud Managed PaaS (`Video Indexer + Codespaces`) | Commercial Clipping/Note SaaS + Manual EDA (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Open-source 9:16 AI clip generator, AI Shorts studio & MCP server | Cloudflare/Docker self-hosted AI rich-note workspace & MCP | Native cross-platform multi-language local dev environment & MCP | Open-source AI schematic/PCB automation CLI, Skill & MCP for EasyEDA Pro | Cloud video indexing & browser dev containers | Per-minute clipping SaaS + fragmented note seats + manual PCB checks |
| **Key Quantified Metric** | **`★ 10.3k / 2,195 forks`; 2-speaker stacking + seam captions; MIT** | **`★ 4.1k / 2,105 forks`; tables, whiteboards, mind maps, posters + MCP** | **`★ 3.4k / 406 forks`; PHP/Node/Python/Java/Go + DB + HTTPS + MCP** | **`★ 1.4k / 155 forks`; official `eda.*` API pre/post-write DRC & net checks** | Managed cloud IAM & elastic cloud VMs | High per-minute video costs, local env drift & manual DRC errors |
| **Best-Fit Scenario** | Turning webinars, podcasts & demos into watermark-free 9:16 Shorts via MCP | Zero-cost Cloudflare/Docker team knowledge base with rich visual notes | Fast native local development across multiple languages with AI agent MCP | Automating EasyEDA Pro schematic creation, PCB layout & DRC verification | Cloud-only software teams | Small ad-hoc manual editing & manual schematic entry |
| **License** | `MIT` | `AGPL-3.0` | `BSD-3-Clause` | Source-available CLI/Skill/MCP (`EdaDesk` desktop is proprietary) | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` GPU/Docker worker + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,400.00/mo`** (`$5,250.00` SaaS + `41.5h` manual clipping/DRC) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `mutonby/openshorts` (`★ 10,312`, `2,195 forks`, `MIT`), `tianma-if/edgeever` (`★ 4,064`, `2,105 forks`, `AGPL-3.0`), `xpf0000/FlyEnv` (`★ 3,403`, `406 forks`, `BSD-3-Clause`), and `zhoushoujianwork/easyeda-agent` (`★ 1,434`, `155 forks`, Go) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise full-stack, hardware EDA, knowledge management, and video marketing team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Video Clipping SaaS, Note Subscriptions & Dev Env Spend | Monthly Manual 9:16 Video Reframing, Env Debugging & PCB DRC Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Clipping SaaS (OpusClip) + Paid Notes + Manual Env/DRC** | `$5,250.00` | `41.5h` | `$4,150.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure Video Indexer + Notion AI + Codespaces`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/mo` (`-74.47%`) |
| **Path C: Open-Source Stack (`openshorts` + `edgeever` + `flyenv` + `easyeda-agent`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Media Rights & Auto-Posting Guardrail in `OpenShorts`]** Verify commercial redistribution rights on source videos processed by self-hosted `mutonby/openshorts` and require human approval before enabling social auto-posting.
- [ ] **[Automated Snapshots for `EdgeEver` on Cloudflare/Docker]** Configure daily encrypted backups for `tianma-if/edgeever` databases and rich-note attachments.
- [ ] **[Localhost-Only MCP Binding in `FlyEnv`]** Restrict `xpf0000/FlyEnv` MCP access to `127.0.0.1` and development-only database credentials.
- [ ] **[Pre-Fabrication Engineer Sign-Off After `easyeda-agent` DRC]** Require electrical engineer inspection of `zhoushoujianwork/easyeda-agent` DRC reports and 3D PCB previews before releasing Gerber files to manufacturing.
- [ ] **[License Governance (`MIT` / `BSD-3-Clause` vs. `AGPL-3.0`)]** Keep `AGPL-3.0` (`EdgeEver`) scoped to internal self-hosted deployments while using `MIT` (`OpenShorts`) and `BSD-3-Clause` (`FlyEnv`) permissively.
