# [🏆 R1050 Milestone] 5-Protocol Terminal Intercepting Proxy & MCP (`hahwul/gori`), `1,687`-Skill Hypothesis-Driven Red-Team Harness (`aels/redcat`), Evidence-Verified SolidWorks CAD Skill (`Haruhi764/OmniSolidWorks-Skill`) & Binary-Safe Altium Designer `.PcbLib`/`.SchLib` Rust MCP (`embedded-society/altium-designer-mcp`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 30 / **🏆 Cumulative Milestone Round `R1050`**)
> **Covered Repositories**: [`hahwul/gori`](https://github.com/hahwul/gori) (**`★ 152`**, `20 forks`, `Apache-2.0`, Crystal, `gori.hahwul.com`: fast, keyboard-driven terminal intercepting proxy and pentesting toolkit for humans and AI agents, capturing, holding, editing in flight, replaying, and fuzzing [4 attack modes] flows across **HTTP/1.1, HTTP/2, WebSocket [`proto:ws`], gRPC, and SSE**, where the **TUI, `gori run`, and MCP server share one engine and project**) · [`aels/redcat`](https://github.com/aels/redcat) (**`★ 160`**, `46 forks`, Python: hypothesis-driven red-team plugin for authorized security testing combining a **Black-cat state machine with backward edges** [`RECON <-> ENUMERATE <-> VALIDATE -> EXPLOIT -> POST-EXPLOIT -> REPORT`], a **`verify --report` machine exit gate** requiring observation + reproduction + impact evidence, and a deterministic router over **`1,687` curated, deduplicated security skills** stored outside the context window until routed) · [`Haruhi764/OmniSolidWorks-Skill`](https://github.com/Haruhi764/OmniSolidWorks-Skill) (**`★ 128`**, `21 forks`, `MIT`, Python, `v1.0.0` / `v1.0.1-rc.1`, Windows x64: evidence-driven native **SolidWorks** mechanical modeling and assembly Agent Skill over local COM/API—`01 MODEL ➔ 02 ASSEMBLE ➔ 03 VERIFY`—verifying parametric parts, multi-level assemblies, mates, exploded views, and drawings via **geometry readback, static interference checks, BOMs, and file-reopen tests**) · [`embedded-society/altium-designer-mcp`](https://github.com/embedded-society/altium-designer-mcp) (**`★ 103`**, `25 forks`, `GPL-3.0`, Rust: MCP server giving Claude Code, Cursor, Antigravity, and VS Code Copilot safe file I/O and primitive placement for **Altium Designer's undocumented OLE compound binary `.PcbLib` [footprint] and `.SchLib` [symbol] libraries**)
> **Core Enterprise Scenarios**: AppSec red-teaming, mechanical CAD, and electronic hardware EDA teams face four deep engineering bottlenecks: **(1) desktop GUI proxies that cannot share a live HTTP/2, gRPC, and WebSocket flow database simultaneously between a human pentester's terminal TUI and an AI agent's MCP tools; (2) linear "autopilot" pentest pipelines that plow forward when a step fails or hallucinate unverified findings; (3) AI-generated SolidWorks 3D assemblies that suffer from silent part collisions (static interference) or fail to reopen cleanly; and (4) LLMs corrupting Altium Designer's binary OLE `.PcbLib`/`.SchLib` files when asked to generate custom IPC-7351B component footprints**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To intercept, hold/edit in flight, replay, and fuzz HTTP/1.1, HTTP/2, WebSocket (`proto:ws`), gRPC, and SSE traffic from a fast terminal TUI that shares its exact engine and project database with AI agents over MCP and `gori run`** ➔ Select **[`hahwul/gori`](https://github.com/hahwul/gori) (`★ 152`, `20 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Built in Crystal for sub-millisecond terminal responsiveness, `gori` records every multi-protocol request/response as a searchable `flow` and exposes Repeater, 4-mode Fuzzer, Decoder, and Comparer tools simultaneously to human keyboard operators and MCP agents.
2. **To run authorized red-team engagements using a hypothesis-driven state machine with backward edges, a `verify --report` machine exit gate, and on-demand routing across `1,687` curated security skills without bloating context** ➔ Select **[`aels/redcat`](https://github.com/aels/redcat) (`★ 160`, `46 forks`)**.
   - **Plain-English Mechanism**: Keeps the human operator in command ("RedCat is a surgical knife, and you are still the surgeon"), routing only the single required skill file from its `1,687`-skill external library into context and blocking final report generation until every confirmed finding has observation, reproduction, and impact evidence in the append-only ledger.
3. **To automate native SolidWorks parametric parts, multi-level assemblies, exploded views, and engineering drawings over Windows COM/API with mandatory geometry readback, static interference checks, and file-reopen verification** ➔ Select **[`Haruhi764/OmniSolidWorks-Skill`](https://github.com/Haruhi764/OmniSolidWorks-Skill) (`★ 128`, `21 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Enforces an evidence-driven `Model ➔ Assemble ➔ Verify` workflow on Windows x64 so no CAD deliverable is accepted until mates, BOMs, static interference checks, and file-reopen tests pass.
4. **To let Claude Code, Cursor, or VS Code Copilot calculate IPC-7351B pad/courtyard geometry and write corruption-free Altium Designer binary `.PcbLib` and `.SchLib` component libraries via a Rust MCP server** ➔ Select **[`embedded-society/altium-designer-mcp`](https://github.com/embedded-society/altium-designer-mcp) (`★ 103`, `25 forks`, `GPL-3.0`)**.
   - **Plain-English Mechanism**: Separates reasoning from binary serialization—the LLM performs IPC-7351B calculations and layout decisions while the Rust MCP server handles Altium's undocumented OLE compound binary format so files never corrupt.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component `gori` 5-protocol proxy MCP, `RedCat` 1,687-skill red-team harness, `OmniSolidWorks-Skill` & `altium-designer-mcp` stack (Path C), Cloud Managed EASM & CAD Library PaaS (Microsoft Defender EASM + Cloud Component Libraries, Path B), and commercial proxy/CAD suites + manual footprint/assembly rework (Path A)?

- **Four-Layer Open-Source Authorized Red-Team Verification, 5-Protocol Intercepting Proxy, Verified SolidWorks CAD & Binary-Safe Altium EDA Stack (Path C)**:
  1. **Hypothesis-Driven Red-Team State Machine & `1,687`-Skill Router Layer ➔ `aels/redcat`**: Enforces scope authorization, backward-edge hypothesis testing, and `verify --report` evidence gates.
  2. **5-Protocol Terminal Intercepting Proxy & Fuzzing MCP Layer ➔ `hahwul/gori`**: Intercepts, edits, replays, and fuzzes HTTP/1.1, HTTP/2, WebSocket, gRPC, and SSE flows across TUI and MCP.
  3. **Evidence-Verified SolidWorks 3D CAD & Assembly Layer ➔ `Haruhi764/OmniSolidWorks-Skill`**: Automates parametric modeling, multi-level assemblies, static interference checks, and engineering drawings via COM/API.
  4. **Binary-Safe Altium `.PcbLib` / `.SchLib` Component Library MCP Layer ➔ `embedded-society/altium-designer-mcp`**: Writes valid OLE compound footprint and symbol libraries from AI-calculated IPC-7351B specs.
- **When to choose Cloud Managed EASM & CAD Library PaaS (Path B)?**
  - Choose **Microsoft Defender EASM + Cloud Standard Component Libraries** when your needs are limited to passive external surface discovery and off-the-shelf standard parts (`$2,550.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams need **human+agent shared HTTP2/gRPC/WebSocket fuzzing (`gori`), evidence-gated hypothesis red-teaming over `1,687` skills (`redcat`), interference-verified SolidWorks assemblies (`OmniSolidWorks-Skill`), and corruption-free custom Altium `.PcbLib`/`.SchLib` generation (`altium-designer-mcp`)**—reducing monthly TCO for a 40-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four tools operate across an enterprise hardware-product and security-assurance lifecycle?

1. **Track A — Electro-Mechanical Hardware Co-Design (`altium-designer-mcp` + `OmniSolidWorks-Skill`)**:
   - Electrical engineers feed component datasheets to Claude Code/Copilot, which computes IPC-7351B pad/courtyard dimensions and invokes `altium-designer-mcp` to write `.SchLib` and `.PcbLib` files; mechanical engineers use `OmniSolidWorks-Skill` to generate the enclosure and heatsink assembly in SolidWorks and verify zero static interference.
2. **Track B — Authorized API/gRPC Security Assurance (`RedCat` + `gori`)**:
   - AppSec engineers lock the authorized engagement scope in `RedCat`, route task-specific skills from the `1,687`-skill library, drive `hahwul/gori` over MCP to intercept and fuzz HTTP/2, gRPC, and WebSocket endpoints, and validate all findings through `verify --report`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Enforce Written Authorization & Scope Locking Before Running `RedCat` or `gori`**: Both `aels/redcat` and `hahwul/gori` are high-capability offensive security tools; always lock target hostnames/IPs in `RedCat`'s entry gate and `gori`'s scope rules, and keep a human security engineer in command of all exploitation steps.
  2. **Validate SolidWorks Host Version Compatibility in `OmniSolidWorks-Skill`**: As documented in `ENVIRONMENT_COMPATIBILITY.md`, `SolidWorks 2014 x64 SP0 (COM 22.0.0)` is hardware-verified while `SolidWorks 2026` compatibility patches are in pre-release (`v1.0.1-rc.1`); run the acceptance test suite on your exact SolidWorks release before production use.
  3. **Respect License Boundaries (`Apache-2.0` / `MIT` vs. `GPL-3.0`)**: `hahwul/gori` (`Apache-2.0`) and `OmniSolidWorks-Skill` (`MIT`) are permissive; invoke `embedded-society/altium-designer-mcp` (`GPL-3.0`) as a standalone out-of-process MCP binary to generate proprietary hardware component libraries cleanly.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 30 (R1050 Milestone) gori + RedCat + OmniSolidWorks-Skill + Altium-Designer-MCP Architecture](../../../assets/github-ai-radar-2026-12-06-r30-r1050-gori-redcat-omnisolidworks-altiummcp.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 5-Protocol Terminal Proxy MCP, 1,687-Skill Red-Team Harness, SolidWorks CAD Skill & Altium MCP Selection (🏆 R1050)"] --> B{"What is your primary AppSec red-teaming, mechanical CAD or PCB library bottleneck?"}
    B -- "Passive external asset discovery & standard part downloads only" --> C["Select Cloud Managed PaaS<br/>(Microsoft Defender EASM + Cloud Part Libraries)"]
    B -- "Need a fast terminal proxy + MCP sharing HTTP/1.1/2, WebSocket, gRPC & SSE flows for interception & fuzzing" --> D["Select hahwul/gori<br/>(Apache-2.0 · ★152 · Crystal Engine · Shared TUI + gori run + MCP Server)"]
    B -- "Need a hypothesis-driven red-team harness with backward edges, 1,687 routed skills & verify --report gate" --> E["Select aels/redcat<br/>(★160 · 46 Forks · Authorized Scope Gate + 1,687 Curated Skills + Evidence Ledger)"]
    B -- "Need evidence-driven SolidWorks parametric parts, multi-level assemblies, static interference & reopen checks" --> F["Select Haruhi764/OmniSolidWorks-Skill<br/>(MIT · ★128 · Windows x64 COM · Model -> Assemble -> Verify Pipeline)"]
    B -- "Need AI agents to create & maintain binary Altium Designer .PcbLib & .SchLib libraries without file corruption" --> G["Select embedded-society/altium-designer-mcp<br/>(GPL-3.0 · ★103 · 25 Forks · Rust OLE Compound Binary I/O + IPC-7351B)"]
```

### 3.2 End-to-End Enterprise Authorized AppSec Assurance & Electro-Mechanical CAD/EDA Architecture

```mermaid
flowchart LR
    subgraph SecurityLane["1. Hypothesis Red-Team & 5-Protocol Proxy Layer"]
        RC["aels/redcat (★160 · 46 Forks)<br/>Backward-Edge State Machine · 1,687 Routed Skills · verify --report Gate"]
        GR["hahwul/gori (Apache-2.0 · ★152 · Crystal)<br/>HTTP/1.1/2/WS/gRPC/SSE Intercept Proxy · Repeater/Fuzzer · TUI + MCP"]
        RC --> GR
    end

    subgraph HardwareCAD["2. Binary-Safe Altium EDA & Verified SolidWorks CAD Layer"]
        AD["embedded-society/altium-designer-mcp (GPL-3.0 · ★103 · Rust)<br/>IPC-7351B Math · Corruption-Free .PcbLib & .SchLib OLE Binary Writer"]
        SW["Haruhi764/OmniSolidWorks-Skill (MIT · ★128 · Python COM)<br/>Parametric Parts · Multi-Level Assemblies · Static Interference & Reopen Check"]
        AD --> SW
    end
```

### 3.3 Electro-Mechanical Library/Assembly Verification & Hypothesis-Driven gRPC/WS Red-Team Sequence

```mermaid
sequenceDiagram
    participant Eng as Hardware / Mechanical / AppSec Lead
    participant Altium as altium-designer-mcp (Rust OLE MCP)
    participant Solid as OmniSolidWorks-Skill (COM Model/Assemble/Verify)
    participant RedCat as aels/redcat (1,687-Skill Hypothesis Harness)
    participant Gori as hahwul/gori (5-Protocol Intercept/Fuzz MCP)

    Eng->>Altium: 1. Hardware lane: compute IPC-7351B pads & write valid .PcbLib/.SchLib via Rust MCP
    Altium->>Solid: 2. Mechanical lane: build SolidWorks assembly, run static interference & reopen verification
    Eng->>RedCat: 3. Security lane: lock authorized scope & route single task-matched skill from 1,687 library
    RedCat->>Gori: 4. Intercept & fuzz HTTP/2, gRPC & WebSocket flows over gori MCP; validate via verify --report
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `hahwul/gori` (`★ 152`) | `aels/redcat` (`★ 160`) | `OmniSolidWorks-Skill` (`★ 128`) | `altium-designer-mcp` (`★ 103`) | Cloud Managed PaaS (`Defender EASM + Cloud Parts`) | Commercial Proxy Suites + Manual CAD/EDA (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Terminal HTTP/1.1/2/WS/gRPC/SSE intercepting proxy & MCP server | Hypothesis-driven red-team harness with `1,687` skills & evidence gates | Evidence-driven SolidWorks COM modeling, assembly & verification Skill | Rust MCP server for binary Altium `.PcbLib` & `.SchLib` libraries | Cloud attack-surface scanner & standard part catalog | Expensive GUI proxy seats + manual footprint drawing + CAD rework |
| **Key Quantified Metric** | **`Apache-2.0`; 5 protocols; shared TUI + `gori run` + MCP engine** | **`46 forks`; `1,687` deduplicated skills; `verify --report` exit gate** | **`MIT`; `Model ➔ Assemble ➔ Verify` with static interference & reopen checks** | **`25 forks`; Glama-scored Rust server writing valid OLE `.PcbLib`/`.SchLib`** | Managed cloud SLAs | Corrupt AI binary `.PcbLib` files, colliding 3D assemblies & unverified pentest output |
| **Best-Fit Scenario** | Human+agent collaborative interception & fuzzing of gRPC/WS/HTTP2 APIs | Surgeon-led authorized red-teaming with machine-checked evidence ledgers | Automated SolidWorks parts, multi-level assemblies, BOMs & 2D drawings | Generating custom IPC-7351B Altium footprints & symbols from datasheets | External asset inventory | Manual pad-by-pad EDA drafting & linear pentest scripts |
| **License** | `Apache-2.0` | Source-available (`NOASSERTION`; authorized testing only) | `MIT` | `GPL-3.0` | Commercial Cloud PaaS | Proprietary Commercial Software |
| **Monthly TCO (40-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` lab/CAD host + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,450.00` commercial seats + `43.5h` manual drafting/rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `hahwul/gori` (`★ 152`, `20 forks`, `Apache-2.0`), `aels/redcat` (`★ 160`, `46 forks`), `Haruhi764/OmniSolidWorks-Skill` (`★ 128`, `21 forks`, `MIT`), and `embedded-society/altium-designer-mcp` (`★ 103`, `25 forks`, `GPL-3.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise AppSec red-teaming, mechanical SolidWorks CAD, and Altium hardware EDA team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Proxy Seats, CAD/EDA Plugins & Red-Team SaaS Spend | Monthly Manual Altium Footprint Drafting, SolidWorks Interference Rework & Report Cleanup Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Proxy Suites + Manual Altium Footprints + SolidWorks Rework** | `$5,450.00` | `43.5h` | `$4,350.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Defender EASM + Cloud Component Catalogs`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`gori` + `redcat` + `OmniSolidWorks` + `altium-mcp`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Authorized Scope Gate & `verify --report` Enforcement in `RedCat`]** Lock engagement scope in `aels/redcat`'s entry gate before testing and require `verify --report` (observation + reproduction + impact) before finalizing reports.
- [ ] **[Strict Hostname Scope Rules in `gori`]** Configure `hahwul/gori` scope filters so MCP-driven Repeater and Fuzzer tasks only target authorized test endpoints.
- [ ] **[Static Interference & Reopen Verification in `OmniSolidWorks-Skill`]** Require every SolidWorks assembly generated via `Haruhi764/OmniSolidWorks-Skill` to pass static interference and file-reopen checks.
- [ ] **[IPC-7351B Courtyard Review & Out-of-Process MCP for `altium-designer-mcp`]** Inspect generated `.PcbLib` / `.SchLib` footprints in Altium Designer prior to PCB release and run `embedded-society/altium-designer-mcp` (`GPL-3.0`) as a standalone MCP server process.
