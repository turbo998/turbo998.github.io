# Bidirectional Video↔Code Skill (`op7418/guizang-magi2-skill`), Zero-Token macOS Sky CUA Bridge (`DASungta/codex-cu-bridge`), 1-Command Android Phone Connector (`Emirborovac/phone-connector-for-claude`) & 5-Law Memory Curator (`Rick-newbit/memory-curator`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-01 Night Round 10 / Cumulative Round 954)
> **Covered Repositories**: [`op7418/guizang-magi2-skill`](https://github.com/op7418/guizang-magi2-skill) (`created: 2026-11-25`, `6d`, `★ 106`, `18 ★/d`, `5 forks`, `AGPL-3.0`, Python: bidirectional multimodal skill for Antigravity, Claude Code, and Codex uniting **Video-to-Code**—generating low-cost 1080P reference videos and transparent product stickers via LibTV MAGI-2 at ~`0.05 RMB/s` to drive single-take scroll-interactive websites with scroll-synced audio—and **Code-to-Video**—authoring deterministic 2D silent motion greybox animations in code first to lock exact jump/parry/camera-shake frame timings before rendering ink-wash, hand-drawn, or 3D footage in MAGI-2) · [`DASungta/codex-cu-bridge`](https://github.com/DASungta/codex-cu-bridge) (`created: 2026-11-25`, `6d`, `★ 86`, `14 ★/d`, `5 forks`, `MIT`, JavaScript: zero-dependency macOS CLI and MCP bridge `v0.5.1` with 18 unit tests that exposes OpenAI Codex Desktop's native **Sky Computer Use engine (`cua_repl` + `SkyComputerUseService`)** via `codex app-server`, enabling Antigravity, T3 Code, Claude Code, and Cursor to run multi-step macOS desktop automation at **0 Codex token cost** with a Touch ID allowlist and menu-bar pink-dot cleanup) · [`Emirborovac/phone-connector-for-claude`](https://github.com/Emirborovac/phone-connector-for-claude) (`created: 2026-11-27`, `4d`, `★ 89`, `22 ★/d`, `2 forks`, `MIT`, Python: one-command cross-platform (`Windows`, `macOS`, `Linux`) Android emulator setup with Play Store or USB/Wi-Fi physical phone connector + Claude Code skill that operates mobile apps after a one-time user sign-in while requiring explicit human approval before any outbound message or post) · [`Rick-newbit/memory-curator`](https://github.com/Rick-newbit/memory-curator) (`created: 2026-11-28`, `3d`, `★ 91`, `30 ★/d`, `15 forks`, `MIT`: long-term memory curation skill (`SKILL.md` + `references/失效判断逻辑.md`) enforcing **5 memory hygiene laws**—timestamp + 1-sentence atomic facts, append-first/batch-file later, 7 future-use categories, marking superseded facts `[Stale]` with a pointer instead of silent deletion, and mandatory owner confirmation before deleting any entry)
> **Core Enterprise Scenario**: Solving four high-cost friction points across multimodal web/video production, desktop/mobile Computer Use (CUA), and long-horizon agent memory—**burning video generation credits on 10+ blind rerolls because text prompts cannot lock frame-accurate action hits, burning vision LLM tokens on slow step-by-step macOS screenshot loops, paying steep cloud-phone fees or risking account bans to automate mobile-only apps, and suffering context rot as long-term `MEMORY.md` files accumulate contradictory stale rules**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need bidirectional Video-to-Code (reference video ➔ single-take scroll-interactive website) and Code-to-Video (deterministic 2D code motion greybox ➔ frame-accurate 1080P AI video)** ➔ Choose **[`op7418/guizang-magi2-skill`](https://github.com/op7418/guizang-magi2-skill) (`★ 106`, `18 ★/d`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Pure CSS transitions look stiff, while pure text-to-video prompts struggle to hit exact frame timings (e.g., "parry freeze at 3.0s followed by close-up"). `guizang-magi2-skill` uses code to generate a zero-cost 2D motion greybox first so you can tweak frame timings deterministically, then passes the greybox video + style references to LibTV MAGI-2 (`~0.05 RMB/s`)—or conversely generates smooth MAGI-2 transitions first to build scroll-driven websites.
2. **Need coding agents (`Claude Code`, `Cursor`, `Antigravity`, `T3 Code`) on macOS to reuse OpenAI Codex Desktop's high-speed `SkyComputerUseService` (`cua_repl`) at zero Codex token cost** ➔ Choose **[`DASungta/codex-cu-bridge`](https://github.com/DASungta/codex-cu-bridge) (`★ 86`, `14 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: OpenAI Codex Desktop ships a fast persistent JavaScript REPL (`cua_repl`) over the macOS accessibility tree and Retina capture. `codex-cu-bridge` (`v0.5.1`, 0 npm dependencies, 18 passing tests) bridges `codex app-server`'s official `mcpServer/tool/call` endpoint into a universal CLI/MCP tool—burning **0 Codex tokens**, enforcing a Touch ID allowlist, and cleaning up macOS menu-bar indicators (`AXExtrasMenuBar`).
3. **Need a one-command Android phone environment (local emulator with Play Store or USB/Wi-Fi real device) on Windows, macOS, or Linux that lets Claude operate mobile apps under human outbound approval** ➔ Choose **[`Emirborovac/phone-connector-for-claude`](https://github.com/Emirborovac/phone-connector-for-claude) (`★ 89`, `22 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Provisions a local Android phone on your workstation where you sign into your mobile apps once; Claude can then read threads, triage inboxes, and draft posts/replies, always pausing for your confirmation before anything is sent externally.
4. **Need a deterministic 5-law memory hygiene protocol that prevents long-running AI assistants from confusing outdated rules with current decisions or silently dropping history** ➔ Choose **[`Rick-newbit/memory-curator`](https://github.com/Rick-newbit/memory-curator) (`★ 91`, `30 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Standardizes every memory entry into `timestamp + one-sentence atomic fact`, logs raw facts first and batch-classifies them into **7 future-retrieval categories** (`User`, `Rules`, `Methods`, `Info`, `Tasks`, `Decisions`, `Bookmarks`), marks superseded facts as `[Stale]` with a pointer to the active rule (never silently deleting them), and requires explicit owner approval on a proposed deletion list before removing anything.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-project open-source stack compare against Commercial Cloud Equivalents (Blind Diffusion Rerolls + Per-Step Vision Screenshot CUA APIs + Cloud Phone Farms + Managed Vector Memory SaaS)?

- **Four-Layer Multimodal, Dual-Device CUA & Memory Hygiene Stack (Path C)**:
  1. **Bidirectional Video↔Code Plane ➔ `op7418/guizang-magi2-skill`**: Locks motion timing via 2D code greyboxes before rendering video, and turns reference videos into scroll-interactive websites.
  2. **Zero-Token macOS Sky CUA Plane ➔ `DASungta/codex-cu-bridge`**: Batches multi-step macOS accessibility actions inside Codex's native `cua_repl` at 0 Codex token cost.
  3. **Human-Gated Local Android CUA Plane ➔ `Emirborovac/phone-connector-for-claude`**: Operates local Android emulators or USB/Wi-Fi phones with outbound confirmation gates.
  4. **Non-Destructive Memory Governance Plane ➔ `Rick-newbit/memory-curator`**: Enforces 5 curation laws, 7 future-use categories, and `[Stale]` lineage pointers.
- **When to choose Commercial Cloud Services instead?**
  - Choose **AWS Device Farm / BrowserStack** when running headless CI compatibility matrices across hundreds of concurrent physical iOS/Android handsets.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when you want **frame-accurate Code-to-Video pre-viz (`guizang-magi2-skill`)**, **zero-token batched macOS desktop automation (`codex-cu-bridge`)**, **local privacy-preserving Android app assistance (`phone-connector-for-claude`)**, and **auditable non-destructive memory curation (`memory-curator`)**—saving **96.84%** in monthly CUA tokens, video rerolls, and cloud-phone fees.

### Q2: How do we integrate these four tools into an enterprise agent workbench?

1. **Code-Pre-Vized Video & Scroll-Web Production (`guizang-magi2-skill`)**:
   - Have the coding agent write a 2D motion greybox in code first to verify choreography and frame hits at zero API cost, render the final 1080P visual via LibTV MAGI-2 MCP, and wire the output into a scroll-interactive product page.
2. **Batched macOS & Local Android Execution (`codex-cu-bridge` + `phone-connector-for-claude`)**:
   - Route macOS desktop operations through `codex-cu-bridge`'s `cua_repl` MCP server with Touch ID gating, and route mobile-only app workflows through `phone-connector-for-claude` with mandatory human sign-off on outbound actions.
3. **Scheduled Memory Curation (`memory-curator`)**:
   - Run `memory-curator` at the end of every sprint to normalize raw session notes into timestamped atomic facts across the 7 retrieval buckets, tag superseded decisions as `[Stale]`, and present a deletion diff for human approval.

### Q3: What are the key security and licensing guardrails?

- **Architect Redlines**:
  1. **`AGPL-3.0` Scope for `guizang-magi2-skill`**: Keep `op7418/guizang-magi2-skill` (`AGPL-3.0`) as an internal authoring skill for generating web/video assets rather than redistributing modified skill code inside a proprietary SaaS platform.
  2. **Touch ID Allowlist & Menu-Bar Indicator Hygiene in `codex-cu-bridge`**: Enforce the Touch ID allowlist for sensitive macOS applications and keep `AXExtrasMenuBar` cleanup verified via its 18 unit tests.
  3. **Outbound Confirmation Lock in `phone-connector-for-claude`**: Never bypass the human confirmation step before sending emails, messages, or social posts from an authenticated Android instance.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 10 (R954) guizang-magi2-skill + codex-cu-bridge + phone-connector-for-claude + memory-curator Architecture](../../../assets/github-ai-radar-2026-12-01-r10-r954-magi2-codexcubridge-phoneconnector-memorycurator.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Video↔Code, macOS/Android CUA & Long-Term Memory Curation Selection"] --> B{"Primary Multimodal or Agent Execution Bottleneck?"}
    B -- "100-device cloud mobile compatibility matrix testing" --> C["Commercial Cloud Device Farm<br/>(AWS Device Farm / BrowserStack)"]
    B -- "Text-to-video failing frame-exact choreography & stiff CSS scroll sites" --> D["op7418/guizang-magi2-skill<br/>(AGPL-3.0 · ★106 · 2D Code Greybox-to-Video + Video-to-Scroll-Web)"]
    B -- "Slow, expensive per-step macOS screenshot CUA loops" --> E["DASungta/codex-cu-bridge v0.5.1<br/>(MIT · ★86 · 0-Dep / 0-Codex-Token Sky cua_repl Bridge + Touch ID)"]
    B -- "Operating mobile-only Android apps locally with human outbound approval" --> F["Emirborovac/phone-connector-for-claude<br/>(MIT · ★89 · 1-Cmd Local Android Emulator/Phone + Outbound Gate)"]
    B -- "Long-running agent memory accumulating stale, conflicting instructions" --> G["Rick-newbit/memory-curator<br/>(MIT · ★91 · 5 Hygiene Laws + 7 Future-Use Buckets + [Stale] Lineage)"]
```

### 3.2 End-to-End Enterprise Production Architecture

```mermaid
flowchart LR
    subgraph Video_Code["1. Bidirectional Video↔Code Plane"]
        MAGI["op7418/guizang-magi2-skill (AGPL-3.0)<br/>2D Code Motion Greybox ➔ MAGI-2 Render ➔ Scroll Website"]
    end

    subgraph Dual_CUA["2. Zero-Token macOS & Human-Gated Android CUA Plane"]
        MAGI --> SKY["DASungta/codex-cu-bridge v0.5.1 (MIT)<br/>codex app-server · Sky cua_repl · Touch ID Allowlist"]
        MAGI --> PHN["Emirborovac/phone-connector-for-claude (MIT)<br/>Local Android Emulator / USB Phone · Outbound Approval Gate"]
    end

    subgraph Memory_Hygiene["3. 5-Law Memory Governance Plane"]
        SKY --> MEM["Rick-newbit/memory-curator (MIT)<br/>Timestamp + 1-Sentence Fact · 7 Categories · [Stale] Pointer + Owner Delete"]
        PHN --> MEM
    end
```

### 3.3 End-to-End Code-to-Video Pre-Viz, Dual-Device CUA & Memory Curation Sequence

```mermaid
sequenceDiagram
    participant User as Solution Architect / Product Owner
    participant Magi as guizang-magi2-skill (LibTV MCP)
    participant Sky as codex-cu-bridge (macOS cua_repl)
    participant Phone as phone-connector-for-claude (Android)
    participant Mem as memory-curator (5 Laws)

    User->>Magi: 1. Author 2D code motion greybox to lock frame timings, then render 1080P MAGI-2 film & scroll site
    User->>Sky: 2. Execute batched macOS desktop asset packaging via Sky cua_repl (0 Codex tokens + Touch ID gate)
    User->>Phone: 3. Triage mobile inbox & stage social/email drafts inside local Android emulator
    Phone-->>User: 4. Request explicit human confirmation before sending outbound mobile messages
    User->>Mem: 5. Run memory-curator to file atomic facts into 7 buckets, mark superseded rules [Stale] & review deletions
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Stack vs. Commercial Cloud vs. Legacy Baseline)

| Dimension | `guizang-magi2-skill` (`★ 106`) | `DASungta/codex-cu-bridge` (`★ 86`) | `phone-connector-for-claude` (`★ 89`) | `Rick-newbit/memory-curator` (`★ 91`) | Commercial Cloud Stack (Blind Video APIs + Vision CUA + Cloud Phones) | Stiff CSS + Raw AppleScript/ADB + Uncurated `MEMORY.md` (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Bidirectional Video-to-Code & Code-to-Video multimodal skill | Zero-dependency, 0-token macOS Sky `cua_repl` CLI & MCP bridge | 1-command local Android emulator / real-phone connector for Claude | 5-law long-term memory curation skill with staleness rules | Metered video diffusion, vision CUA APIs & cloud phone farms | Blind video rerolls, slow screenshot loops & append-only memory rot |
| **Key Differentiator** | **2D code greybox locks exact frame timing before video render** | **Batches macOS actions in `cua_repl` at 0 Codex token cost + Touch ID** | **Local Play Store emulator or USB phone with outbound human gate** | **Timestamped atomic facts, 7 future-use buckets & `[Stale]` pointers** | Elastic cloud phone pools | High video reroll waste, CUA token burn, and stale-rule hallucinations |
| **License** | `AGPL-3.0` (internal workflow) | `MIT` | `MIT` | `MIT` | Proprietary Cloud APIs | Ad-Hoc Scripts |
| **Monthly TCO (40-Eng Team)** | **`$300.00/mo` combined** (`$62.00` clips/emulator + `2.38h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | `~$2,590.00/mo` (Cloud phones + vision CUA tokens + video rerolls) | **`$9,500.00/mo`** (`$5,180.00` API/cloud waste + `43.2h` rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Multimodal Web/Video, CUA & Agent Engineering Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Blind Video Diffusion Rerolls + Per-Step Vision Screenshot CUA Token Spend + Commercial Cloud Android Phone Subscriptions + Manual Video Timing Reshoots, CUA Step Retries & Stale-Memory Debugging)**: **`$5,180.00`** monthly API and cloud-phone spend + **`43.2h × $100.00/h = $4,320.00`** engineering rework labor = **`$9,500.00/mo`**.
>   - **Path C (Self-Hosted `op7418/guizang-magi2-skill` + `DASungta/codex-cu-bridge` + `Emirborovac/phone-connector-for-claude` + `Rick-newbit/memory-curator` Stack)**: **`$62.00`** low-cost MAGI-2 reference clips (`~0.05 RMB/s`) and local emulator compute + **`2.38h × $100.00/h = $238.00`** Touch ID allowlist and batch memory curation review = **`$300.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,200.00/mo`** (**`96.84%`** TCO reduction).

| Evaluation Path | Video Rerolls / Vision CUA / Cloud Phone Cost | Timing Reshoots, CUA Retry & Memory Triage Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Blind Video Rerolls + Per-Step Vision CUA + Cloud Phones + Raw Memory** | `$5,180.00` | `43.2h` (`$4,320.00`) | **`$9,500.00`** | Baseline | 10+ video rerolls per shot; slow per-step vision CUA token burn |
| **Path B: Stiff CSS Animations + Brittle ADB/AppleScript + Append-Only `MEMORY.md`** | `$1,290.00` | `18.6h` (`$1,860.00`) | **`$3,150.00`** | `-$6,350.00` (`-66.84%`) | No batched `cua_repl` execution; outdated memory entries derail sessions |
| **Path C: `magi2-skill` + `codex-cu-bridge` + `phone-connector` + `memory-curator`** | **`$62.00`** | **`2.38h` (`$238.00`)** | **`$300.00`** | **`-$9,200.00` (`-96.84%`)** | **2D code greybox pre-viz + 0-token macOS CUA + local phone + 5-law memory** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Mandate 2D Code Greybox Pre-Viz Before Video Rendering in `guizang-magi2-skill`**: Require agents to verify motion timing in a zero-cost 2D code greybox before invoking LibTV MAGI-2 rendering.
- [ ] **Enforce Touch ID Allowlists & 18-Test Verification in `codex-cu-bridge`**: Gate sensitive macOS applications behind Touch ID confirmation and verify `AXExtrasMenuBar` indicator cleanup.
- [ ] **Lock Outbound Human Approval in `phone-connector-for-claude`**: Require explicit user confirmation before any email, message, or post is transmitted from the connected Android emulator or physical device.
- [ ] **Schedule Weekly 5-Law Curation Runs with `memory-curator`**: Normalize memory entries into `timestamp + 1-sentence fact` across the 7 future-use buckets, mark superseded facts `[Stale]`, and require owner sign-off on all deletions.
