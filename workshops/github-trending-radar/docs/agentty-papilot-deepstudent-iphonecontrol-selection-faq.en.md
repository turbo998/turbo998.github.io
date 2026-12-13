# `47ms` / `21MB` Native C++ Terminal Agent Harness (`agentty-org/agentty`), PDF-First Overleaf-Synced AI LaTeX Editor (`PapilotAI/papilot`), 12-App Local-First AI Learning Workbench (`helixnow/deep-student`) & Xcode-Free Real-iPhone Rust MCP (`Derrors/iphone-control`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 23 / Cumulative Round `R1043`)
> **Covered Repositories**: [`agentty-org/agentty`](https://github.com/agentty-org/agentty) (**`★ 564`**, `33 forks`, `MIT`, C++: single native C++ terminal agent harness ready to type in **`47 ms`** with **`21 MB` of idle RAM** [`anonymized_reported`, `independently_reproduced=false`], reusing existing **Claude, ChatGPT, or Copilot** plans or local models) · [`PapilotAI/papilot`](https://github.com/PapilotAI/papilot) (**`★ 502`**, `33 forks`, `MIT`, TypeScript, `npm/papilot`: Next-Generation AI LaTeX Editor—"Don't read or write `.tex`, just work on the PDF"—supporting **direct PDF annotation, visual typeset diffs, and live Overleaf synchronization** across **Claude Code, Codex, Cursor, and Copilot**) · [`helixnow/deep-student`](https://github.com/helixnow/deep-student) (**`★ 489`**, `84 forks`, `AGPL-3.0`, TypeScript: open-source, local-first AI learning workbench across **macOS, Windows, Linux, Android, iOS, and WebUI** uniting **12 native study apps**—PDF reader, lecture player, notes, flashcards, calendar, grounded chat, and AI briefing—driven by an autonomous study agent) · [`Derrors/iphone-control`](https://github.com/Derrors/iphone-control) (**`★ 440`**, `81 forks`, `MIT`, Rust: single Rust binary, **MCP server, and live viewer** letting AI agents operate real **iPhones and iPads [iOS 17+ supported, iOS 27+ recommended]** over USB or Wi-Fi from **Linux or macOS** with **no Xcode, no paid developer account, no jailbreak, and from iOS 27+ no Apple ID**)
> **Core Enterprise Scenarios**: Developer productivity, mobile QA, technical publishing, and engineering enablement teams face four operational bottlenecks: **(1) multi-hundred-megabyte Node/Electron coding CLIs that exhaust RAM on dense remote dev servers; (2) tedious raw `.tex` debugging when collaborating on complex LaTeX whitepapers and specifications; (3) context fragmentation across separate PDF readers, video players, note apps, and flashcard tools during technical onboarding; and (4) expensive Mac + Xcode + Apple Developer certificate chains or cloud device farms required just to let an AI agent test a real iPhone from Linux**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run a full terminal coding agent harness (plan, repo map, subagent delegation, edit, patch, test, review) that starts in `47 ms`, idles at `21 MB` RAM, and uses the Claude, ChatGPT, or Copilot plan you already pay for** ➔ Select **[`agentty-org/agentty`](https://github.com/agentty-org/agentty) (`★ 564`, `33 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Compiled in native C++ as a single small binary for Linux, macOS, and Windows—eliminating runtime bloat while managing tools, sandboxing, context assembly, and per-turn model routing.
2. **To edit LaTeX documents by annotating the rendered PDF directly, inspecting visual typeset diffs, and live-syncing with Overleaf using Claude Code, Codex, Cursor, or Copilot** ➔ Select **[`PapilotAI/papilot`](https://github.com/PapilotAI/papilot) (`★ 502`, `33 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Bridges rendered PDF coordinates back to underlying LaTeX source so users work directly on the PDF, review visual typeset diffs before accepting agent edits, and stay in live sync with Overleaf.
3. **To consolidate technical onboarding and continuous learning into a local-first workbench where an autonomous agent operates 12 integrated study apps (PDFs, lectures, notes, flashcards, calendar, grounded chat)** ➔ Select **[`helixnow/deep-student`](https://github.com/helixnow/deep-student) (`★ 489`, `84 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Offers both a multi-window Study Desktop and a single-pane Classic Layout across desktop and mobile, keeping all learning materials grounded locally on disk.
4. **To let AI agents control real iPhones and iPads over USB or Wi-Fi from Linux or macOS via a single Rust binary MCP server—with no Xcode, no paid developer account, no jailbreak, and (on iOS 27+) no Apple ID** ➔ Select **[`Derrors/iphone-control`](https://github.com/Derrors/iphone-control) (`★ 440`, `81 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Exposes real iOS 17+ / iOS 27+ hardware interaction and a live screen viewer over MCP directly from Linux CI servers or macOS workstations without Apple's Xcode toolchain.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component `47ms` C++ harness, PDF-first LaTeX editor, 12-app learning workbench & Xcode-free iPhone MCP stack (Path C), Cloud Managed Device Farm & Dev PaaS (AWS Device Farm + GitHub Codespaces + Microsoft Viva Learning, Path B), and commercial device farms + publishing SaaS (Path A)?

- **Four-Layer Open-Source Native C++ Harness, Xcode-Free iOS QA MCP, PDF-First LaTeX & Local Learning Stack (Path C)**:
  1. **`47ms / 21MB` Native C++ Terminal Harness Layer ➔ `agentty-org/agentty`**: Orchestrates planning, subagents, patching, and testing over existing Claude/ChatGPT/Copilot subscriptions.
  2. **Xcode-Free Linux/macOS Real-iPhone MCP Layer ➔ `Derrors/iphone-control`**: Connects physical iPhones/iPads over USB/Wi-Fi to coding agents via a single Rust MCP binary and live viewer.
  3. **PDF-Annotated AI LaTeX & Overleaf Sync Layer ➔ `PapilotAI/papilot`**: Lets agents update technical papers from direct PDF annotations with visual typeset diff verification.
  4. **12-App Autonomous Technical Learning Layer ➔ `helixnow/deep-student`**: Unifies PDFs, recorded lectures, notes, and spaced-repetition flashcards in one local-first workspace.
- **When to choose Cloud Managed Device Farm & Dev PaaS (Path B)?**
  - Choose **AWS Device Farm + GitHub Codespaces + Microsoft Viva Learning** when your QA matrix requires testing across ratusan of legacy cloud-hosted phone models without maintaining physical devices (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams want **sub-50ms `21 MB` terminal agent sessions (`agentty`), Linux-to-iPhone physical QA automation without Xcode or developer accounts (`iphone-control`), direct PDF-annotated Overleaf editing (`papilot`), and unified 12-app local technical study (`deep-student`)**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four tools integrate into an enterprise engineering workflow?

1. **Stage 1 — Ultra-Light Terminal Coding (`agentty`)**:
   - Deploy the single `agentty` binary on developer laptops and shared Linux dev boxes to run multi-turn coding sessions at `21 MB` idle RAM using existing Copilot/Claude/ChatGPT seats.
2. **Stage 2 — Automated Physical iPhone Verification from Linux (`iphone-control`)**:
   - Plug physical test iPhones (iOS 17+ / iOS 27+) into Linux QA runners and connect `Derrors/iphone-control` over MCP so `agentty` or Claude Code can drive real iOS UI flows and inspect the live viewer without Xcode.
3. **Stage 3 — Technical Publishing & Team Onboarding (`Papilot` + `DeepStudent`)**:
   - Draft and review architecture whitepapers directly on the PDF in `Papilot` (live-synced with Overleaf), then import finalized PDFs and walkthrough videos into `DeepStudent` for automated flashcard and briefing generation.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Use Dedicated Lab Devices & Isolated Wi-Fi VLANs for `iphone-control`**: Never run automated agent control (`Derrors/iphone-control`) on employee personal iPhones; use dedicated QA devices on an isolated test VLAN.
  2. **Inspect Visual Typeset Diffs in `Papilot` Before Overleaf Push**: Always verify mathematical notation and page-break layout in `Papilot`'s typeset diff view before committing large agent-generated LaTeX edits.
  3. **Respect License Boundaries (`MIT` vs. `AGPL-3.0`)**: `agentty-org/agentty`, `PapilotAI/papilot`, and `Derrors/iphone-control` are all **`MIT`-licensed**; `helixnow/deep-student` is **`AGPL-3.0`**, which is 100% free for internal desktop/mobile learning use.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 23 (R1043) agentty + Papilot + DeepStudent + iphone-control Architecture](../../../assets/github-ai-radar-2026-12-06-r23-r1043-agentty-papilot-deepstudent-iphonecontrol.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 47ms C++ Harness, PDF-First LaTeX Editor, 12-App Learning Workbench & Xcode-Free iPhone MCP Selection"] --> B{"What is your primary dev-tooling, mobile QA or technical publishing bottleneck?"}
    B -- "Need burst access to 100+ legacy cloud-hosted phone models" --> C["Select Cloud Managed PaaS<br/>(AWS Device Farm + GitHub Codespaces)"]
    B -- "Need a 47ms startup, 21MB idle RAM native C++ terminal harness reusing Claude/ChatGPT/Copilot" --> D["Select agentty-org/agentty<br/>(MIT · ★564 · Native C++ Binary · Subagents + Sandboxed Test Loop)"]
    B -- "Want to annotate PDFs directly, review visual typeset diffs & live-sync with Overleaf" --> E["Select PapilotAI/papilot<br/>(MIT · ★502 · PDF-First AI LaTeX Editor + Claude/Codex/Cursor/Copilot)"]
    B -- "Need 12 integrated native study apps (PDF, video, notes, flashcards) driven by a local study agent" --> F["Select helixnow/deep-student<br/>(AGPL-3.0 · ★489 · 84 Forks · Desktop/Mobile Local-First AI Learning Workbench)"]
    B -- "Need AI agents on Linux or macOS to control real iPhones/iPads without Xcode, jailbreak or Apple ID" --> G["Select Derrors/iphone-control<br/>(MIT · ★440 · 81 Forks · Single Rust Binary MCP Server + Live Viewer)"]
```

### 3.2 End-to-End Enterprise Native C++ Coding, Real-iPhone QA & Technical Publishing Architecture

```mermaid
flowchart LR
    subgraph TerminalHarness["1. 47ms / 21MB Native C++ Terminal Layer"]
        AGY["agentty-org/agentty (MIT · ★564 · C++)<br/>47ms Startup · 21MB Idle RAM · Uses Claude/ChatGPT/Copilot Plan"]
    end

    subgraph MobileQA["2. Xcode-Free Real-iPhone MCP QA Layer"]
        AGY --> IPC["Derrors/iphone-control (MIT · ★440 · Rust)<br/>Linux/macOS USB & Wi-Fi · iOS 17+/27+ · MCP Server + Live Viewer"]
    end

    subgraph DocsStudy["3. PDF-First LaTeX & 12-App Enablement Layer"]
        AGY --> PAP["PapilotAI/papilot (MIT · ★502)<br/>Direct PDF Annotation · Typeset Diffs · Live Overleaf Sync"]
        AGY --> DST["helixnow/deep-student (AGPL-3.0 · ★489)<br/>Autonomous Agent Operating 12 Native Study Apps"]
    end
```

### 3.3 `agentty` Patch Loop, `iphone-control` Real-Device Verification & `Papilot` Publishing Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer / Researcher
    participant Agentty as agentty (47ms / 21MB C++ Harness)
    participant iPhone as Derrors/iphone-control (Rust iOS MCP)
    participant Papilot as PapilotAI/papilot (PDF-First LaTeX)
    participant Student as helixnow/deep-student (12-App Workbench)

    Eng->>Agentty: 1. Launch agentty in 47ms (21MB RAM) to plan, patch & unit-test mobile feature
    Agentty->>iPhone: 2. Drive real iPhone over USB/Wi-Fi from Linux via iphone-control MCP (no Xcode)
    Eng->>Papilot: 3. Annotate rendered PDF in Papilot, verify visual typeset diffs & sync to Overleaf
    Papilot->>Student: 4. Ingest published PDF into DeepStudent to generate team flashcards & study briefings
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `agentty-org/agentty` (`★ 564`) | `PapilotAI/papilot` (`★ 502`) | `helixnow/deep-student` (`★ 489`) | `Derrors/iphone-control` (`★ 440`) | Cloud Managed PaaS (`AWS Device Farm + Codespaces`) | Commercial Device Farms + Publishing SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | `47 ms` startup, `21 MB` idle RAM native C++ terminal agent harness | PDF-first AI LaTeX editor with typeset diffs & live Overleaf sync | Local-first AI learning workbench integrating 12 native study apps | Single-binary Rust MCP server & live viewer for real iPhones/iPads | Cloud device farm & browser-hosted dev containers | Per-minute cloud device seats + fragmented publishing/L&D SaaS |
| **Key Quantified Metric** | **`47 ms` ready, `21 MB` idle RAM; single C++ binary; reuses plans** | **No raw `.tex` editing needed; PDF annotations + typeset diffs** | **`84 forks`; 12 integrated study apps across 6 desktop/mobile OSes** | **`81 forks`; single Rust binary; no Xcode/jailbreak; iOS 27+ no Apple ID** | Elastic cloud device pool | Expensive device-farm seats, Mac/Xcode lock-in & `.tex` rework |
| **Best-Fit Scenario** | High-density Linux/macOS/Windows terminal pair programming | Writing & reviewing LaTeX papers/specs directly on the PDF with Overleaf | Structured technical onboarding, paper reading & spaced repetition | Driving real iPhones/iPads from Linux CI or macOS over USB/Wi-Fi MCP | Broad legacy device compatibility sweeps | Manual Xcode signing & raw `.tex` debugging |
| **License** | `MIT` | `MIT` | `AGPL-3.0` | `MIT` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` local test rig/storage + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS/device farm + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `agentty-org/agentty` (`★ 564`, `33 forks`, `MIT`), `PapilotAI/papilot` (`★ 502`, `33 forks`, `MIT`), `helixnow/deep-student` (`★ 489`, `84 forks`, `AGPL-3.0`), and `Derrors/iphone-control` (`★ 440`, `81 forks`, `MIT`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Upstream Reported Benchmark (`anonymized_reported`, `independently_reproduced=false`)**: The `47 ms` startup latency and `21 MB` idle memory figures for `agentty-org/agentty` are cited from the upstream project documentation and have not been independently re-measured in this worktree.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise software engineering, mobile QA, technical publishing, and enablement team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Cloud Device-Farm Seats, Publishing & L&D SaaS Spend | Monthly Manual `.tex` Debugging, Xcode Signing & Context-Switch Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Device Farms (BrowserStack) + Paid Publishing/L&D SaaS** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`AWS Device Farm + Codespaces + Viva Learning`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`agentty` + `papilot` + `deep-student` + `iphone-control`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Sandbox & Existing-Subscription Binding in `agentty`]** Configure `agentty-org/agentty`'s built-in sandbox rules and bind it to existing enterprise Claude, ChatGPT, or Copilot plans.
- [ ] **[Dedicated QA Devices & VLAN Isolation for `iphone-control`]** Run `Derrors/iphone-control` exclusively against dedicated test iPhones/iPads on an isolated QA network segment.
- [ ] **[Visual Typeset Diff Sign-Off in `Papilot`]** Review visual typeset diffs in `PapilotAI/papilot` before pushing agent-authored LaTeX updates to shared Overleaf projects.
- [ ] **[License Separation (`MIT` vs. `AGPL-3.0`)]** Use `MIT`-licensed `agentty`, `papilot`, and `iphone-control` across commercial pipelines while scoping `AGPL-3.0` `deep-student` to internal learning workstations.
