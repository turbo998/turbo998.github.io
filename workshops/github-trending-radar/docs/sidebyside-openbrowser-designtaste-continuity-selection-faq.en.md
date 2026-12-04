# In-Tab Linux VM Multi-Browser QA (`michidk/sidebyside`), Parallel Background & Human-Handoff Agent Browser (`seekskyworld/open-browser`), 274+ Curated Website Zero-Auth Design MCP (`ethanplusai/designtaste`) & 56-Study 60fps UI Motion Continuity Skill (`WoYun520/continuity-craft`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-04 Night Round 10 / Cumulative Round 998)
> **Covered Repositories**: [`michidk/sidebyside`](https://github.com/michidk/sidebyside) (`created: 2026-11-25`, `9d`, **`★ 151`**, **`17 ★/d`**, `7 forks`, `Apache-2.0`, TypeScript: opens one URL across multiple real desktop browsers simultaneously—**Firefox (Gecko), Chromium (Blink), Epiphany (WebKit), Firefox ESR, and NetSurf**—each booting in its own isolated Linux VM inside your browser tab with zero install and zero backend server) · [`seekskyworld/open-browser`](https://github.com/seekskyworld/open-browser) (`created: 2026-11-26`, `8d`, **`★ 52`**, **`7 ★/d`**, `8 forks`, `Apache-2.0`, JavaScript: local Chromium desktop browser for AI agents on macOS, Windows, and Linux that runs multiple agents in parallel background workspaces with ordered same-page execution, instant human page takeover/handoff, and full SDK, CLI, and MCP support) · [`ethanplusai/designtaste`](https://github.com/ethanplusai/designtaste) (`created: 2026-12-03`, `1d`, **`★ 53`**, **`53 ★/d`**, `6 forks`, `MIT`, JavaScript: curated library of **274+ standout websites across 8 categories** paired with an open, zero-auth remote MCP server (`designtaste.wtf`) and shareable moodboard IDs (`dt_...`) so Cursor, Claude Code, Codex, and ChatGPT inspect real visual references while building) · [`WoYun520/continuity-craft`](https://github.com/WoYun520/continuity-craft) (`created: 2026-12-03`, `1d`, **`★ 31`**, **`31 ★/d`**, `5 forks`, `MIT`, JavaScript: **Continuity●**—**56 live 60fps UI continuity studies** in native WebGL2, Canvas 2D, SVG, and GPU-composited CSS (`6×6` Luminous Specimen Matrix) plus a bilingual Agent Skill (`skills/ui-continuity-craft/SKILL.md`, Editions 1.0–9.0 including AI Agent Native UI))
> **Core Enterprise Scenario**: Solving four frontend engineering and browser-agent bottlenecks—**generic AI-slop landing pages produced from vague adjective prompts, jarring UI motion (teleporting modals, snapping tabs, and layout-jumping streaming responses), background browser agents fighting over foreground focus or failing at human login handoffs, and expensive cloud grids required to compare Gecko, Blink, and WebKit rendering side by side**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need coding agents to stop generating generic SaaS templates by grounding them in 274+ curated reference websites over a free, zero-auth remote MCP server and shareable moodboard IDs (`dt_...`)** ➔ Choose **[`ethanplusai/designtaste`](https://github.com/ethanplusai/designtaste) (`★ 53`, `53 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Describing visual taste in adjectives rarely works; showing three real websites that nail pacing, typography, and restraint works immediately. `DesignTaste` exposes 274+ curated sites across 8 categories over an open remote MCP server so humans and coding agents reference the exact same moodboard list (`dt_k8x4m2p9`).
2. **Need a 56-pattern bilingual `SKILL.md` and live 60fps WebGL2/Canvas/SVG/CSS specimen studio that teaches coding agents smooth optical transitions and zero-jank streaming layouts** ➔ Choose **[`WoYun520/continuity-craft`](https://github.com/WoYun520/continuity-craft) (`★ 31`, `31 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Eliminates teleporting modals, flat fake-blur glass, and layout-jumping AI responses by giving Claude Code, Cursor, Codex, and Antigravity 56 concrete 60fps engineering specs (Editions 1.0–9.0, including AI Agent Native UI).
3. **Need a local Chromium desktop browser where multiple agents run tasks in parallel background tabs while allowing a human to take over the exact page whenever MFA or review is needed** ➔ Choose **[`seekskyworld/open-browser`](https://github.com/seekskyworld/open-browser) (`★ 52`, `7 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Groups background tabs by agent and workspace, keeps same-page actions strictly ordered while independent workspaces progress concurrently, and exposes a unified SDK, CLI, and MCP interface with 1-click human handoff.
4. **Need to open one URL across real desktop Firefox (Gecko), Chromium (Blink), and Epiphany (WebKit) side by side—each inside its own in-tab Linux VM with zero server backend** ➔ Choose **[`michidk/sidebyside`](https://github.com/michidk/sidebyside) (`★ 151`, `17 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Boots isolated Linux VMs directly inside your browser tab (on machines with `>= 8 GiB` RAM), caching VM images after the first 1–3 minute download so engineers interactively click, scroll, and compare multi-engine rendering side by side.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-repo open-source stack compare against Commercial Cloud Grids & Design SaaS (BrowserStack + Mobbin + Figma Enterprise)?

- **Four-Layer Open-Source Visual Reference Grounding, 60fps Motion Continuity, Handoff Browser & Multi-Engine VM QA Stack (Path C)**:
  1. **Curated Visual Reference MCP Plane ➔ `ethanplusai/designtaste`**: Grounds agents in 274+ standout sites and `dt_*` moodboards over zero-auth MCP.
  2. **60fps UI Motion Continuity Plane ➔ `WoYun520/continuity-craft`**: Enforces 56 GPU-composited WebGL2/Canvas/CSS motion continuity specs.
  3. **Parallel Background & Human-Handoff Browser Plane ➔ `seekskyworld/open-browser`**: Runs concurrent agent workspaces in background tabs with seamless human takeover.
  4. **In-Tab Linux VM Multi-Engine Comparison Plane ➔ `michidk/sidebyside`**: Compares Gecko, Blink, and WebKit desktop rendering side by side with zero server cost.
- **When to choose Managed Cloud Grids instead?**
  - Choose **BrowserStack / Azure App Testing** when you need physical iOS iPhones and legacy Android hardware farms.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when you want **moodboard-grounded frontend generation**, **60fps anti-jank UI motion**, **local parallel agent browsing with human handoff**, and **zero-server Gecko/Blink/WebKit comparison**—saving **96.96%** in monthly TCO.

### Q2: How do we integrate these four projects into an enterprise frontend and QA pipeline?

1. **Moodboard-Grounded Authoring & 60fps Motion Engineering (`designtaste` + `continuity-craft`)**:
   - Designers share a `DesignTaste` moodboard ID (`dt_k8x4m2p9`) with the coding agent via MCP; the agent combines those layout references with `WoYun520/continuity-craft`'s 56-pattern `SKILL.md` to build 60fps interfaces with stable streaming layouts.
2. **Parallel Background Automation & Three-Engine Verification (`open-browser` + `sidebyside`)**:
   - Agents execute parallel workflows in `seekskyworld/open-browser` background tabs (handing off to humans for SSO/MFA prompts), and engineers verify the staging URL across Firefox (Gecko), Chromium (Blink), and Epiphany (WebKit) in `michidk/sidebyside`.

### Q3: What are the key operational guardrails for enterprise deployment?

- **Architect Redlines**:
  1. **Ensure `>= 8 GiB` Workstation RAM & Persistent Browser Cache for `michidk/sidebyside`**: Because `sidebyside` boots real Linux VMs in the browser tab, preserve browser storage cache so subsequent multi-engine comparisons launch from local cache rather than re-downloading VM images.
  2. **Isolate Concurrent Agents by Workspace in `seekskyworld/open-browser`**: Assign each parallel agent its own workspace ID and run `npm run test:contract` during CI integration to verify ordered per-page execution.
  3. **Host Private Moodboard Lists Internally for Confidential Redesigns**: When referencing internal enterprise design systems, self-host the `designtaste` gallery inside your corporate network.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 10 (R998) sidebyside + open-browser + designtaste + continuity-craft Architecture](../../../assets/github-ai-radar-2026-12-04-r10-r998-sidebyside-openbrowser-designtaste-continuity.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Design MCP, 60fps Motion Skill, Handoff Browser & Multi-Engine QA Selection"] --> B{"Primary Bottleneck in Frontend Delivery & Browser Agents?"}
    B -- "Physical iOS/Android hardware device farm testing" --> C["Commercial Cloud Device Grid<br/>(BrowserStack + Azure App Testing)"]
    B -- "Adjective prompts produce generic, repetitive AI SaaS templates" --> D["ethanplusai/designtaste<br/>(MIT · ★53 · 274+ Curated Websites + Zero-Auth Remote MCP + dt_* IDs)"]
    B -- "Modals teleport, tabs snap & streaming AI responses jump across layouts" --> E["WoYun520/continuity-craft<br/>(MIT · ★31 · 56 Live 60fps WebGL2/Canvas/CSS Studies + Bilingual SKILL.md)"]
    B -- "Multiple browser agents steal focus & break on human login handoffs" --> F["seekskyworld/open-browser<br/>(Apache-2.0 · ★52 · Parallel Background Tabs + 1-Click Human Takeover)"]
    B -- "Need zero-server side-by-side comparison across Gecko, Blink & WebKit" --> G["michidk/sidebyside<br/>(Apache-2.0 · ★151 · In-Tab Linux VMs Running Firefox, Chromium & Epiphany)"]
```

### 3.2 End-to-End Enterprise Production Reference Architecture

```mermaid
flowchart LR
    subgraph Taste["1. Visual Moodboard Reference Plane"]
        DT["ethanplusai/designtaste (MIT · Zero-Auth MCP)<br/>274+ Curated Sites · 8 Categories · Moodboard IDs (dt_*)"]
    end

    subgraph Motion["2. 60fps UI Continuity Skill Plane"]
        DT --> CONT["WoYun520/continuity-craft (MIT · Editions 1.0-9.0)<br/>56 WebGL2/Canvas/CSS Studies · Bilingual SKILL.md"]
    end

    subgraph AgentBrowser["3. Background Tab & Human Handoff Plane"]
        CONT --> OB["seekskyworld/open-browser (Apache-2.0)<br/>Bundled Chromium · Ordered Per-Page Queues · Human Takeover"]
    end

    subgraph MultiVM["4. In-Tab Linux VM Multi-Engine QA Plane"]
        OB --> SBS["michidk/sidebyside (Apache-2.0 · Zero-Server)<br/>Firefox (Gecko) + Chromium (Blink) + Epiphany (WebKit)"]
    end
```

### 3.3 End-to-End Moodboard Grounding, 60fps Motion Build, Background Handoff & Multi-Engine QA Sequence

```mermaid
sequenceDiagram
    participant Dev as Designer / Frontend Architect
    participant Taste as ethanplusai/designtaste (MCP)
    participant Cont as WoYun520/continuity-craft (Skill)
    participant OB as seekskyworld/open-browser (MCP)
    participant SBS as michidk/sidebyside (In-Tab Linux VMs)

    Dev->>Taste: 1. Fetch curated layout & typography references via moodboard ID (dt_k8x4m2p9)
    Taste->>Cont: 2. Apply Continuity● 56-pattern 60fps motion & anti-jank specifications
    Cont->>OB: 3. Run parallel agent flows in background tabs with 1-click human login handoff
    OB->>SBS: 4. Open staging URL across Gecko, Blink & WebKit Linux VMs side by side
    SBS-->>Dev: 5. Confirm pixel & 60fps motion parity across all three browser engines
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Commercial SaaS)

| Dimension | `michidk/sidebyside` (`★ 151`) | `seekskyworld/open-browser` (`★ 52`) | `ethanplusai/designtaste` (`★ 53`) | `WoYun520/continuity-craft` (`★ 31`) | Commercial Browser Grids & Design SaaS (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | In-tab Linux VM multi-browser comparison tool | Parallel background & human-handoff agent browser | 274+ curated website gallery & zero-auth MCP | 56-study 60fps UI motion skill & interactive studio | Per-seat cloud browser grids & design galleries |
| **Key Differentiator** | **Runs real Firefox, Chromium & Epiphany VMs with 0 server** | **Background workspaces + instant human page takeover** | **Zero-auth remote MCP + shareable `dt_*` moodboards** | **56 pure-code 60fps WebGL2/Canvas/CSS motion specs** | Broad mobile hardware coverage, but costly per seat/minute |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `MIT` | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$280.00/mo` combined** (`$56.00` static/CI infra + `2.24h` ops) | Included in `$280.00/mo` stack | Included in `$280.00/mo` stack | Included in `$280.00/mo` stack | **`$9,200.00/mo`** (`$5,080.00` SaaS/grids + `41.2h` UI rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Frontend, Design-System & Browser-Agent QA Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial Cross-Browser Cloud Grids + Commercial Design Reference Subscriptions + Manual Rework of Generic AI Templates, Streaming Layout Jank & Interrupted Headless Browser Runs)**: **`$5,080.00`** monthly SaaS and grid spend + **`41.2h × $100.00/h = $4,120.00`** engineering rework labor = **`$9,200.00/mo`**.
>   - **Path C (`michidk/sidebyside` + `seekskyworld/open-browser` + `ethanplusai/designtaste` + `WoYun520/continuity-craft` Stack)**: **`$56.00`** static hosting and CI runner compute + **`2.24h × $100.00/h = $224.00`** maintenance = **`$280.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$8,920.00/mo`** (**`96.96%`** TCO reduction).

| Evaluation Path | Browser Grid & Design SaaS / Infra Cost | UI Rework, Motion Fixing & Handoff Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Cloud Grids + Design SaaS + Adjective-Only Prompts** | `$5,080.00` | `41.2h` (`$4,120.00`) | **`$9,200.00`** | Baseline | Generic AI templates & janky modals require heavy manual rewrites |
| **Path B: Manual Local Browser Switching + Headless Puppeteer Scripts** | `$1,260.00` | `17.8h` (`$1,780.00`) | **`$3,040.00`** | `-$6,160.00` (`-66.96%`) | Headless scripts fail on MFA handoffs; no side-by-side Linux WebKit VM |
| **Path C: `sidebyside` + `open-browser` + `designtaste` + `continuity` Stack** | **`$56.00`** | **`2.24h` (`$224.00`)** | **`$280.00`** | **`-$8,920.00` (`-96.96%`)** | **274+ ref MCP + 56 60fps motion specs + handoff browser + 3-engine VMs** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Connect `ethanplusai/designtaste` Remote MCP to Frontend Coding Agents**: Require a curated moodboard ID (`dt_*`) before generating new landing pages or dashboards.
- [ ] **Install `WoYun520/continuity-craft` (`skills/ui-continuity-craft/SKILL.md`)**: Enforce the 56 60fps continuity patterns to eliminate modal teleporting and streaming layout jumps.
- [ ] **Run Multi-Agent Web Workflows in `seekskyworld/open-browser` Workspaces**: Keep concurrent tasks isolated in background tabs and use 1-click human takeover for authenticated steps.
- [ ] **Verify Cross-Engine Rendering in `michidk/sidebyside`**: Compare Gecko, Blink, and WebKit side by side in cached in-tab Linux VMs prior to release.
