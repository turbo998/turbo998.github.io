# Siemens SIMATIC TIA Portal V21 MCP (`Czarnak/tia-portal-mcp`), SSH-Resilient CEO/Lead Agent Workspace (`EvanZhang008/open-walnut`), 160-Tool Live PowerPoint MCP (`ykuwai/ppt-mcp`) & 5-Protocol Unified Tool CLI (`holon-run/uxc`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 28 / Cumulative Round `R1048`)
> **Covered Repositories**: [`Czarnak/tia-portal-mcp`](https://github.com/Czarnak/tia-portal-mcp) (**`★ 160`**, `40 forks`, `MIT`, C# `.NET 10.0` / `.NET Framework 4.8`, `NuGet/TiaMcpServer`: MCP server for **Siemens SIMATIC TIA Portal V21** over the official **Siemens Openness API**, exposing **9 tools in `read-only` mode [the startup default]** and **21 tools in `read-write` / `full` mode** for PLC block export/import, tag tables, WinCC Unified HMI tags/alarms, VCI workspaces, cross-references, and compile/check diagnostics) · [`EvanZhang008/open-walnut`](https://github.com/EvanZhang008/open-walnut) (**`★ 143`**, `13 forks`, `MIT`, TypeScript, `localhost:3456`: self-hosted, single-line-install workspace replacing Notion and scattered terminals with a **CEO agent** and per-project **Lead agents** orchestrating **Claude Code, Codex, Gemini, OpenCode, and Goose** across laptops and remote SSH boxes—where sessions survive SSH drops without `tmux` and include per-session diffs, tasks, Markdown notes, calendar, and long-term memory) · [`ykuwai/ppt-mcp`](https://github.com/ykuwai/ppt-mcp) (**`★ 141`**, `18 forks`, `MIT`, Python `3.10+`: real-time control of a **live running Microsoft PowerPoint window** over **COM on Windows** and **Apple Events on macOS** with **160 tools**, `ppt_activate_presentation` file locking, and **2,500+ theme-colored Google Material Symbols SVG icons**) · [`holon-run/uxc`](https://github.com/holon-run/uxc) (**`★ 120`**, `7 forks`, `MIT`, Rust `1.83+`, `uxc.holon.run`: unified Rust CLI for discovering and invoking tools across **OpenAPI, MCP, GraphQL, gRPC, and JSON-RPC** with one consistent 3-step workflow)
> **Core Enterprise Scenarios**: Industrial automation (OT/PLC), distributed software engineering, and technical presales teams face four recurring bottlenecks: **(1) tedious, error-prone manual PLC tag-table, WinCC Unified HMI alarm, and hardware cross-reference checks in Siemens TIA Portal V21; (2) lost remote coding sessions whenever laptop SSH connections drop, plus fragmented task/note/diff tracking across multiple coding CLIs; (3) offline `python-pptx` scripts that cannot preview live slide layouts, SmartArt, animations, or theme-aware vector icons; and (4) maintaining dozens of brittle, one-off wrapper scripts just so agents can call OpenAPI, gRPC, GraphQL, JSON-RPC, and MCP services**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To connect AI agents directly to a running Siemens SIMATIC TIA Portal V21 project via the Siemens Openness API—starting in a safe 9-tool `read-only` mode or switching to a guarded 21-tool `read-write` mode for PLC blocks, WinCC Unified HMI tags/alarms, and compile diagnostics** ➔ Select **[`Czarnak/tia-portal-mcp`](https://github.com/Czarnak/tia-portal-mcp) (`★ 160`, `40 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Published on NuGet as `TiaMcpServer`; lets agents inspect PLC software, hardware catalogs, WinCC Unified HMI screens, and cross-references by default (`read-only`), and performs guarded writes and compile/check diagnostics on a dedicated project copy.
2. **To replace separate Notion boards and fragile SSH terminals with one self-hosted web app (`localhost:3456`) where a CEO agent delegates work to project Lead agents running Claude Code, Codex, Gemini, OpenCode, and Goose across local and remote dev boxes (surviving SSH drops without `tmux`)** ➔ Select **[`EvanZhang008/open-walnut`](https://github.com/EvanZhang008/open-walnut) (`★ 143`, `13 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Installs with one shell command (no Node prerequisite required), giving every coding session its own isolated diff alongside tasks, Markdown notes, calendar, and persistent memory.
3. **To manipulate a live, running Microsoft PowerPoint application in real time (via COM on Windows and Apple Events on macOS) using 160 MCP tools, `ppt_activate_presentation` file locking, and 2,500+ theme-aware Google Material Symbols SVG icons** ➔ Select **[`ykuwai/ppt-mcp`](https://github.com/ykuwai/ppt-mcp) (`★ 141`, `18 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Unlike headless file libraries (`python-pptx`), `ppt-mcp` drives a live PowerPoint window so slides, tables, charts, animations, SmartArt, and vector icons render immediately on screen while locking edits to the active presentation.
4. **To discover and invoke tools across OpenAPI, MCP, GraphQL, gRPC, and JSON-RPC from one unified Rust CLI (`uxc`) without writing per-service wrapper scripts** ➔ Select **[`holon-run/uxc`](https://github.com/holon-run/uxc) (`★ 120`, `7 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Standardizes all five protocols into a single progressive-disclosure pattern (`uxc <host> -h` ➔ `uxc <host> <operation_id> -h` ➔ `uxc <host> <operation_id> key=value`), handling authentication, nested JSON arguments, and output formatting automatically.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component Siemens TIA Portal MCP, Open Walnut CEO/Lead workspace, 160-tool live PowerPoint MCP & 5-protocol UXC CLI stack (Path C), Cloud Managed OT & Office PaaS (Azure IoT Operations + M365 Copilot for PowerPoint + Azure API Management, Path B), and manual PLC/HMI scripting + bespoke wrappers (Path A)?

- **Four-Layer Open-Source Multi-Host Agent Organization, 5-Protocol Tool Gateway, Industrial TIA Portal V21 MCP & Live PowerPoint Delivery Stack (Path C)**:
  1. **CEO + Project Lead Multi-Host Workspace Layer ➔ `EvanZhang008/open-walnut`**: Coordinates tasks, notes, memory, per-session diffs, and SSH-resilient Claude Code/Codex/Gemini sessions from `localhost:3456`.
  2. **5-Protocol Unified Discovery & Invocation CLI Layer ➔ `holon-run/uxc`**: Exposes OpenAPI, MCP, GraphQL, gRPC, and JSON-RPC endpoints through one deterministic Rust CLI.
  3. **Industrial OT/PLC & WinCC Unified HMI Engineering Layer ➔ `Czarnak/tia-portal-mcp`**: Automates Siemens SIMATIC TIA Portal V21 inspection, guarded PLC/HMI writes, and compile diagnostics via the Siemens Openness API.
  4. **160-Tool Live PowerPoint Presentation Layer ➔ `ykuwai/ppt-mcp`**: Drives live Windows/macOS PowerPoint instances with file locking and 2,500+ theme-colored SVG icons.
- **When to choose Cloud Managed OT & Office PaaS (Path B)?**
  - Choose **Azure IoT Operations + Microsoft 365 Copilot + Azure API Management** when your workflow only requires cloud telemetry ingestion and basic cloud text-slide generation (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams need **direct Siemens TIA Portal V21 Openness API automation (`tia-portal-mcp`), a single Rust CLI across 5 protocols (`uxc`), SSH-drop-resilient multi-agent project management (`open-walnut`), and 160-tool live desktop PowerPoint control (`ppt-mcp`)**—reducing monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four tools integrate into an industrial engineering and enterprise delivery pipeline?

1. **Stage 1 — Multi-Project CEO/Lead Orchestration (`Open Walnut`)**:
   - Launch `walnut web` (`localhost:3456`) so the CEO agent routes engineering and documentation tasks to project Lead agents running Claude Code or Codex across local laptops and remote SSH workstations.
2. **Stage 2 — 5-Protocol Enterprise Service Discovery (`UXC`)**:
   - Equip agents with `holon-run/uxc` (`uxc.holon.run/skills/`) to inspect and call internal MES/ERP OpenAPI, GraphQL, gRPC, JSON-RPC, and MCP services using `uxc <host> <operation_id> -h`.
3. **Stage 3 — Guarded TIA Portal V21 Engineering & Live Executive Deck Generation (`tia-portal-mcp` + `ppt-mcp`)**:
   - Connect `Czarnak/tia-portal-mcp` to a dedicated TIA Portal V21 project copy to audit cross-references, update PLC blocks/WinCC Unified HMI tags, and run compile diagnostics; then use `ykuwai/ppt-mcp` (locked via `ppt_activate_presentation`) to build the live engineering review deck in PowerPoint.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Always Bind `tia-portal-mcp` to a Separate TIA Portal Project Copy & Default to `read-only`**: As emphasized in `Czarnak/tia-portal-mcp`'s README, **never bind an AI agent directly to the master production TIA Portal project**; always work on a dedicated project copy, keep the server in its default 9-tool `read-only` mode for diagnostics, and require full TIA compile/check verification and human PLC engineer sign-off before merging changes.
  2. **Lock the Active File with `ppt_activate_presentation` in `ppt-mcp`**: Always invoke `ppt_activate_presentation` first so all 160 live COM/Apple Events tools are strictly locked to the intended `.pptx` window.
  3. **Require Schema Inspection (`uxc <host> <op> -h`) Before Mutating Calls in `uxc`**: Enforce `uxc`'s progressive help step before executing state-changing OpenAPI, gRPC, or GraphQL operations.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 28 (R1048) TIA-Portal-MCP + Open-Walnut + PPT-MCP + UXC Architecture](../../../assets/github-ai-radar-2026-12-06-r28-r1048-tiaportalmcp-openwalnut-pptmcp-uxc.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Siemens TIA Portal V21 MCP, Open Walnut CEO/Lead Workspace, 160-Tool Live PPT MCP & 5-Protocol UXC Selection"] --> B{"What is your primary industrial OT, multi-host dev or executive-deck bottleneck?"}
    B -- "Cloud-only telemetry dashboards & basic M365 slide prompts" --> C["Select Cloud Managed PaaS<br/>(Azure IoT Operations + M365 Copilot + APIM)"]
    B -- "Need AI agents to inspect/write Siemens SIMATIC TIA Portal V21 PLC blocks & WinCC HMI over Openness API" --> D["Select Czarnak/tia-portal-mcp<br/>(MIT · ★160 · 40 Forks · 9 Read-Only / 21 Guarded Read-Write Tools + Compile Check)"]
    B -- "Need a self-hosted CEO + Project Lead web workspace where remote SSH agent sessions survive disconnects" --> E["Select EvanZhang008/open-walnut<br/>(MIT · ★143 · localhost:3456 · Claude/Codex/Gemini/OpenCode/Goose + Diffs/Notes)"]
    B -- "Need real-time control of a live running PowerPoint window on Windows/macOS with 160 tools & SVG icons" --> F["Select ykuwai/ppt-mcp<br/>(MIT · ★141 · 160 Live COM/Apple Events Tools + ppt_activate_presentation Lock)"]
    B -- "Need one Rust CLI to discover & invoke OpenAPI, MCP, GraphQL, gRPC & JSON-RPC tools consistently" --> G["Select holon-run/uxc<br/>(MIT · ★120 · Rust 1.83+ · 5-Protocol Progressive Discovery & Invocation CLI)"]
```

### 3.2 End-to-End Enterprise CEO/Lead Workspace, 5-Protocol CLI, Siemens TIA Portal & Live PowerPoint Architecture

```mermaid
flowchart LR
    subgraph OrgHub["1. CEO + Project Lead Multi-Host Layer"]
        OW["EvanZhang008/open-walnut (MIT · ★143 · :3456)<br/>CEO + Project Leads · Claude/Codex/Gemini/Goose · SSH-Drop Resilient"]
    end

    subgraph ProtocolCLI["2. 5-Protocol Unified Tool CLI Layer"]
        OW --> UXC["holon-run/uxc (MIT · ★120 · Rust 1.83+)<br/>Unified Discovery & Invocation Across OpenAPI / MCP / GraphQL / gRPC / JSON-RPC"]
    end

    subgraph IndustrialOffice["3. Industrial TIA Portal V21 & Live PowerPoint Layer"]
        UXC --> TIA["Czarnak/tia-portal-mcp (MIT · ★160 · C#)<br/>Siemens Openness API · 9 Read-Only / 21 Guarded Tools · PLC / WinCC HMI"]
        UXC --> PPT["ykuwai/ppt-mcp (MIT · ★141 · Python)<br/>Live COM / Apple Events · 160 Tools + File Lock + 2,500+ Theme SVG Icons"]
    end
```

### 3.3 CEO Task Delegation, `uxc` 5-Protocol Lookup, `tia-portal-mcp` Guarded PLC Compile & `ppt-mcp` Live Deck Sequence

```mermaid
sequenceDiagram
    participant Eng as Automation / Systems Architect
    participant Walnut as EvanZhang008/open-walnut (CEO + Lead Agents)
    participant UXC as holon-run/uxc (5-Protocol Rust CLI)
    participant TIA as Czarnak/tia-portal-mcp (TIA Portal V21 Copy)
    participant PPT as ykuwai/ppt-mcp (160-Tool Live PowerPoint)

    Eng->>Walnut: 1. Brief CEO agent in Open Walnut (:3456) on PLC upgrade & executive review deliverable
    Walnut->>UXC: 2. Project Lead agent queries internal OpenAPI/gRPC specs via uxc <host> <op>
    UXC->>TIA: 3. Inspect & update PLC blocks/WinCC HMI tags on TIA Portal V21 project copy & run compile diagnostics
    TIA->>PPT: 4. Lock presentation via ppt_activate_presentation & render live slides/charts/icons in PowerPoint
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `Czarnak/tia-portal-mcp` (`★ 160`) | `EvanZhang008/open-walnut` (`★ 143`) | `ykuwai/ppt-mcp` (`★ 141`) | `holon-run/uxc` (`★ 120`) | Cloud Managed PaaS (`Azure IoT + M365 Copilot`) | Manual PLC Scripting + Bespoke Wrappers (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Siemens SIMATIC TIA Portal V21 MCP server over Openness API | Self-hosted CEO + Project Lead workspace for local & remote SSH agents | 160-tool MCP server controlling live Windows/macOS PowerPoint windows | Unified Rust CLI for OpenAPI, MCP, GraphQL, gRPC & JSON-RPC | Cloud OT telemetry gateway, M365 Copilot & APIM | Manual TIA Portal tag edits + 1-off API wrappers + manual slides |
| **Key Quantified Metric** | **`40 forks`; NuGet `TiaMcpServer`; 9 read-only / 21 guarded tools** | **`MIT`; 1-line install (no Node needed); survives SSH drops without `tmux`** | **`160` live COM/Apple Events tools; file lock; `2,500+` Material SVG icons** | **`MIT`; Rust `1.83+`; 1 CLI workflow across `5` remote tool protocols** | Managed cloud SLAs & enterprise RBAC | High PLC tag rework, lost SSH sessions & brittle per-protocol wrappers |
| **Best-Fit Scenario** | Automating Siemens TIA Portal V21 PLC, WinCC Unified HMI & compile checks | Managing multi-repo Claude/Codex/Gemini sessions across laptops & SSH boxes | Building rich, animated, icon-styled PowerPoint decks live on screen | Giving agents a single CLI entrypoint across heterogeneous APIs & MCP | Cloud-only telemetry & basic text decks | Manual OT engineering & manual slide formatting |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary Commercial Software |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` engineering VM/host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,400.00/mo`** (`$5,250.00` add-ins/SaaS + `41.5h` manual ops) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `Czarnak/tia-portal-mcp` (`★ 160`, `40 forks`, `MIT`), `EvanZhang008/open-walnut` (`★ 143`, `13 forks`, `MIT`), `ykuwai/ppt-mcp` (`★ 141`, `18 forks`, `MIT`), and `holon-run/uxc` (`★ 120`, `7 forks`, `MIT`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise industrial automation (OT/PLC), distributed software engineering, and presales architecture team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly OT/Slide Add-Ins, Workspace SaaS & Gateway Spend | Monthly Manual PLC/HMI Tag Entry, Wrapper Maintenance, Dropped-SSH & Slide Formatting Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial OT/Slide Add-Ins + Manual PLC/HMI Scripting + Bespoke Wrappers** | `$5,250.00` | `41.5h` | `$4,150.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure IoT Operations + M365 Copilot + APIM`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/mo` (`-74.47%`) |
| **Path C: Open-Source Stack (`tia-portal-mcp` + `open-walnut` + `ppt-mcp` + `uxc`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Project-Copy Isolation & Default `read-only` Mode in `tia-portal-mcp`]** Bind `Czarnak/tia-portal-mcp` exclusively to a separate Siemens TIA Portal V21 project copy, keep `read-only` (9 tools) as the default, and require full compile/check diagnostics before engineering sign-off.
- [ ] **[VPN/Localhost Access Control for `Open Walnut`]** Restrict `EvanZhang008/open-walnut` (`localhost:3456`) to authenticated local or VPN interfaces when connecting remote SSH dev boxes.
- [ ] **[Mandatory `ppt_activate_presentation` File Lock in `ppt-mcp`]** Require agents to lock the target presentation via `ppt_activate_presentation` before invoking any of the 160 live PowerPoint tools.
- [ ] **[Progressive Schema Inspection in `uxc`]** Enforce `uxc <host> <operation_id> -h` schema checks before executing mutating calls across OpenAPI, MCP, GraphQL, gRPC, or JSON-RPC.
- [ ] **[100% Permissive `MIT` License Stack]** All four repositories are `MIT`-licensed for friction-free enterprise integration.
