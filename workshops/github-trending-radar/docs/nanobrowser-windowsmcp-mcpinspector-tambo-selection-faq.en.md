# In-Browser Side-Panel Agent (`nanobrowser/nanobrowser`), 2M-User Windows 10/11 Native UIA MCP (`CursorTouch/Windows-MCP`), 4-Surface Official MCP v2 Inspector (`modelcontextprotocol/inspector`) & Self-Hosted React Generative UI SDK (`tambo-ai/tambo`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 8 / Cumulative Round `R1072`)
> **Covered Repositories**: [`nanobrowser/nanobrowser`](https://github.com/nanobrowser/nanobrowser) (**`★ 14,502`**, `1,571 forks`, `Apache-2.0`, TypeScript: zero-backend open-source Chrome Web Store extension running entirely in the browser with BYOK or local models, isolated **Tab Groups** for parallel tasks, per-site **Ask vs. Auto** confirmation rules before submitting/sending/deleting/uploading, automatic step summarization for long tasks, and CSV/Markdown downloads) · [`CursorTouch/Windows-MCP`](https://github.com/CursorTouch/Windows-MCP) (**`★ 12,573`**, `1,337 forks`, `MIT`, Python: official MCP Registry server `io.github.CursorTouch/Windows-MCP` with **`2M+` users in Claude Desktop Extensions** [`uvx windows-mcp`, Python 3.14+ on Windows 10/11] that drives native Windows UI elements with **`0.2–0.5s` action latency** without requiring vision models, plus a dedicated `use_dom=True` mode that strips browser chrome for Chrome, Edge, and Firefox via `IAccessible2` fallback) · [`modelcontextprotocol/inspector`](https://github.com/modelcontextprotocol/inspector) (**`★ 11,442`**, `1,603 forks`, TypeScript: official Model Context Protocol **v2** inspection and QA suite `@modelcontextprotocol/inspector` offering four surfaces—**Web SPA**, **CLI (`--cli`)**, **Ink TUI (`--tui`)**, and **`mcpdo`** persistent daemon CLI; ⚠️ architects must guard against its unencrypted `~/.mcp-inspector/secrets.json` fallback on headless Linux/SSH/containers lacking an OS keychain) · [`tambo-ai/tambo`](https://github.com/tambo-ai/tambo) (**`★ 11,224`**, `578 forks`, `MIT`, TypeScript: open-source Generative UI toolkit for React `@tambo-ai/react` handling streaming component state and MCP; ⚠️ following the **October 31, 2026 shutdown of Tambo Cloud**, it serves as a textbook architectural case study for self-hosting `MIT` open-source infrastructure via `SELF-HOSTING.md`)
> **Core Enterprise Scenarios**: Enterprise desktop automation, MCP platform engineering, and React frontend teams face four major operational challenges: **(1) legacy Windows RPA suites charge steep per-bot licensing fees while vision-only CUA loops suffer from `3–5s` per-step latency; (2) knowledge workers want a zero-backend browser side-panel agent that never leaks page content to third-party servers and asks before mutating state; (3) teams building custom MCP servers lack a scriptable CLI/daemon testing harness in CI and risk leaking plaintext OAuth tokens in headless containers; and (4) frontend teams coupled to startup-hosted Generative UI clouds face sudden service shutdowns unless they deploy self-hosted open-source runtimes**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To automate native Windows 10/11 desktop applications and browsers at `0.2–0.5s` step latency with any text LLM (vision optional)** ➔ Select **[`CursorTouch/Windows-MCP`](https://github.com/CursorTouch/Windows-MCP) (`★ 12,573`, `1,337 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Proven across **`2M+` Claude Desktop users** (`uvx windows-mcp`), it bridges LLMs directly to the Windows UI Automation (`UIA`) tree for sub-half-second desktop actions and provides `use_dom=True` to isolate clean web DOM content inside Chrome, Edge, and Firefox (`IAccessible2` fallback).
2. **To equip employees with a zero-backend Chrome side-panel agent that runs parallel tab-group tasks over BYOK/local models and asks before submitting or deleting** ➔ Select **[`nanobrowser/nanobrowser`](https://github.com/nanobrowser/nanobrowser) (`★ 14,502`, `1,571 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Runs 100% inside the browser extension without a middleman server, supporting per-site **Ask vs. Auto** guardrails, `/shortcut` commands, automatic step compaction on long tasks, and local CSV/Markdown exports.
3. **To debug and regression-test MCP servers interactively or in CI via Web, `--cli`, `--tui`, and the persistent `mcpdo` daemon CLI** ➔ Select **[`modelcontextprotocol/inspector`](https://github.com/modelcontextprotocol/inspector) (`★ 11,442`, `1,603 forks`, Official MCP v2)**.
   - **Plain-English Mechanism**: Ships four inspection modes in `@modelcontextprotocol/inspector` v2 (`--config` vs `--catalog` split), including `mcpdo`—which connects once to an MCP server via a local daemon and executes rapid multi-command verification loops.
4. **To stream Generative UI React components and MCP tool state without vendor cloud shutdown risk** ➔ Select self-hosted **[`tambo-ai/tambo`](https://github.com/tambo-ai/tambo) (`★ 11,224`, `578 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Connects your React component library (`@tambo-ai/react`) to streaming LLM state and MCP servers. Because hosted **Tambo Cloud shut down on October 31, 2026**, enterprise architects must deploy the `MIT`-licensed stack on their own infrastructure via `SELF-HOSTING.md`.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Power Automate Hosted RPA + Azure AI Foundry, Path B), and Legacy RPA Licenses + Hosted Gen-UI Cloud (Path A)?

- **Four-Layer Open-Source Windows/Browser Automation, MCP QA & Self-Hosted React Gen-UI Stack (Path C)**:
  1. **Self-Hosted React Generative UI Layer ➔ `tambo-ai/tambo` (`SELF-HOSTING.md`)**: Streams interactive React components backed by enterprise-owned infrastructure.
  2. **Four-Surface MCP v2 Conformance & Daemon QA Layer ➔ `modelcontextprotocol/inspector`**: Validates all internal and desktop MCP servers via `--cli` and `mcpdo` in CI/CD.
  3. **In-Browser Ask-Gated Side-Panel Layer ➔ `nanobrowser/nanobrowser`**: Executes parallel tab-group web tasks in Chrome with per-site Ask confirmation before form submission.
  4. **Windows 10/11 Native UIA & `use_dom` Layer ➔ `CursorTouch/Windows-MCP`**: Automates native Windows 10/11 desktop software and browsers at `0.2–0.5s` latency without vision token overhead.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Microsoft Power Automate Hosted RPA + Azure AI Foundry** when your organization runs large fleets of unattended cloud Windows VMs tightly integrated with Microsoft Dataverse (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **zero per-bot Windows RPA license fees, `0.2–0.5s` vision-free Windows UIA automation, deterministic `mcpdo` CI testing, and self-hosted `MIT` React Generative UI**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise workflow?

1. **Stage 1 — MCP Server Verification (`modelcontextprotocol/inspector` v2)**:
   - Use `npx -p @modelcontextprotocol/inspector mcpdo` and `--cli` in CI (with in-memory secret storage enabled) to test `Windows-MCP` and internal enterprise MCP servers before rollout.
2. **Stage 2 — Desktop & Browser Execution (`CursorTouch/Windows-MCP` + `nanobrowser/nanobrowser`)**:
   - Run `uvx windows-mcp` on Python 3.14+ Windows 10/11 workstations (`use_dom=True` for browser tabs, native UIA for desktop apps) alongside `nanobrowser` configured in **Ask mode** for sensitive web domains.
3. **Stage 3 — Self-Hosted Generative UI Presentation (`tambo-ai/tambo`)**:
   - Deploy `tambo`'s self-hosted backend via `SELF-HOSTING.md` and render live operational results through `@tambo-ai/react` components.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Prevent Unencrypted `~/.mcp-inspector/secrets.json` Fallback on Headless Linux/CI**: As warned in `modelcontextprotocol/inspector` v2's documentation, machines without an OS keychain (`libsecret` / Secret Service)—including headless Linux, SSH sessions, and Docker containers with mounted volumes—save OAuth tokens and stdio `env:` secrets **unencrypted to `~/.mcp-inspector/secrets.json`** unless you supply an encryption key or configure in-memory-only secret storage!
  2. **Enforce Self-Hosting for `tambo-ai/tambo` Post-October 31, 2026**: Never point `@tambo-ai/react` apps at the decommissioned `tambo.co` hosted cloud API; deploy the self-hosted stack (`SELF-HOSTING.md`) inside your VPC.
  3. **Provision Python 3.14+ and Allow First-Run Dependency Install Time for `Windows-MCP`**: `CursorTouch/Windows-MCP` requires **Python 3.14+** on Windows 10/11, and its initial `uvx windows-mcp` launch takes 1–2 minutes to resolve dependencies (which can trigger a one-time MCP client timeout on first run before settling into `0.2–0.5s` steady-state latency).

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 8 (R1072) Nanobrowser + Windows-MCP + MCP Inspector v2 + Tambo Architecture](../../../assets/github-ai-radar-2026-12-07-r8-r1072-nanobrowser-windowsmcp-mcpinspector-tambo.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Windows RPA, Browser Side-Panel Agent, MCP QA & React Gen-UI Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Unattended cloud Windows VM queues integrated with Dataverse" --> C["Select Cloud Managed PaaS<br/>(Power Automate Hosted RPA + Azure AI Foundry)"]
    B -- "Zero-backend Chrome side-panel agent with BYOK/local LLMs & Ask-before-submit" --> D["Select nanobrowser/nanobrowser<br/>(Apache-2.0 · ★14,502 · Tab Groups + Per-Site Ask/Auto Rules)"]
    B -- "Vision-optional Windows 10/11 desktop & browser DOM control at 0.2-0.5s latency" --> E["Select CursorTouch/Windows-MCP<br/>(MIT · ★12,573 · 2M+ Users · Python 3.14+ · use_dom=True)"]
    B -- "Web/CLI/TUI/mcpdo inspection & CI testing for MCP servers" --> F["Select modelcontextprotocol/inspector v2<br/>(Official v2 · ★11,442 · mcpdo Daemon · ⚠️ Encrypt Headless secrets.json)"]
    B -- "Self-hosted React Generative UI & MCP state toolkit (post-Tambo Cloud shutdown)" --> G["Select Self-Hosted tambo-ai/tambo<br/>(MIT · ★11,224 · @tambo-ai/react + SELF-HOSTING.md)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph GenUI["1. Self-Hosted React Gen-UI Layer"]
        TAM["tambo-ai/tambo (MIT Self-Hosted · ★11.2k)<br/>@tambo-ai/react Streaming Components · VPC Hosted"]
    end

    subgraph Inspector["2. 4-Mode MCP v2 QA Gate Layer"]
        TAM --> INS["modelcontextprotocol/inspector v2 (★11.4k)<br/>Web / --cli / --tui / mcpdo · In-Memory Secret Guard"]
    end

    subgraph WinMCP["3. Windows 10/11 UIA & DOM Layer"]
        INS --> WMCP["CursorTouch/Windows-MCP (MIT · ★12.5k)<br/>2M+ Users · 0.2–0.5s Latency · use_dom=True"]
    end

    subgraph Nano["4. In-Browser Ask-Gated Side-Panel Layer"]
        INS --> NB["nanobrowser/nanobrowser (Apache-2.0 · ★14.5k)<br/>Parallel Tab Groups · Per-Site Ask Confirmation"]
    end
```

### 3.3 End-to-End `mcpdo` Conformance Check, Windows UIA Execution & Self-Hosted Gen-UI Streaming Sequence

```mermaid
sequenceDiagram
    participant User as Operator / Engineer
    participant UI as tambo-ai/tambo (Self-Hosted React Gen-UI)
    participant Insp as mcp-inspector v2 (mcpdo Daemon Gate)
    participant Win as CursorTouch/Windows-MCP (UIA + use_dom)
    participant Nano as nanobrowser (Chrome Side-Panel Agent)

    User->>Insp: 1. Run mcpdo daemon & --cli checks in CI (in-memory secrets, zero plaintext disk leak)
    User->>UI: 2. Trigger cross-desktop ERP & web reconciliation in self-hosted Tambo React portal
    UI->>Win: 3. Drive Windows 10/11 client at 0.2–0.5s latency & web tabs with use_dom=True
    UI->>Nano: 4. Run parallel Chrome tab-group checks & pause at Ask gate before form submission
    Nano-->>UI: 5. Export verified CSV/Markdown & stream interactive React reconciliation cards
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `nanobrowser/nanobrowser` (`★ 14,502`) | `CursorTouch/Windows-MCP` (`★ 12,573`) | `modelcontextprotocol/inspector` (`★ 11,442`) | `tambo-ai/tambo` (`★ 11,224`) | Cloud Managed PaaS (`Power Automate + Foundry`) | Legacy Per-Bot RPA + Hosted Gen-UI Cloud (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Zero-backend Chrome side-panel agent with Ask/Auto rules | Native Windows 10/11 UIA & `use_dom` browser MCP server | Official MCP v2 4-mode (`Web / --cli / --tui / mcpdo`) inspector | Self-hosted React Generative UI & MCP state toolkit | Managed cloud RPA queues & enterprise AI orchestration | Per-bot commercial RPA + third-party hosted Gen-UI cloud |
| **Key Quantified Metric** | **`★ 14,502`; in-browser execution + Ask-before-mutate gates** | **`★ 12,573`; `2M+` users; `0.2–0.5s` latency; Python 3.14+** | **`★ 11,442` (`1,603 forks`); 4 inspection modes + `mcpdo`** | **`★ 11,224`; `MIT` self-hosting (`SELF-HOSTING.md`)** | 99.9% SLA, M365 governance, elastic hosted RPA VMs | High per-bot RPA fees, hosted cloud shutdown disruption |
| **Best-Fit Scenario** | Side-panel web research, multi-tab form tasks & local exports | Windows 10/11 desktop app control, cross-app QA & DOM automation | Interactive MCP debugging & automated CI conformance testing | Streaming custom React UI components from MCP-backed agents | Enterprises standardized on Microsoft Power Platform RPA | Traditional organizations locked into legacy RPA contracts |
| **License** | `Apache-2.0` | `MIT` | Official MCP Open Source | `MIT` | Commercial Cloud PaaS | Proprietary / SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` self-hosted infra + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` RPA/SaaS + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`nanobrowser/nanobrowser` `★ 14,502`, `CursorTouch/Windows-MCP` `★ 12,573`, `modelcontextprotocol/inspector` `★ 11,442`, and `tambo-ai/tambo` `★ 11,224`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics & Notices (`anonymized_reported`, `independently_reproduced=false`)**: `CursorTouch/Windows-MCP`'s `2M+` Claude Desktop users, `0.2–0.5 secs` action latency, Python 3.14+ requirement, and `use_dom=True` mode, `modelcontextprotocol/inspector` v2's 4 modes and `~/.mcp-inspector/secrets.json` headless secret-storage warning, and `tambo-ai/tambo`'s October 31, 2026 Tambo Cloud shutdown notice and `SELF-HOSTING.md` architecture are cited from upstream documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise Windows RPA, MCP QA, and React frontend team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Per-Bot RPA & Hosted Cloud Spend | Monthly Cloud Shutdown Migration, Vision Latency & Manual QA Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Legacy Per-Bot Windows RPA + Hosted Gen-UI Cloud** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Power Automate + Azure AI Foundry`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`Nanobrowser` + `Windows-MCP` + `Inspector v2` + Self-Hosted `Tambo`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`mcp-inspector` v2 Headless Secret Protection]** On headless Linux servers, SSH sessions, and CI containers without `libsecret`, configure explicit file encryption or in-memory-only secret mode in `@modelcontextprotocol/inspector` v2 so OAuth tokens and `env:` values are never written in plaintext to `~/.mcp-inspector/secrets.json`.
- [ ] **[`tambo` Self-Hosted Continuity Verification]** Ensure all `@tambo-ai/react` deployments point to internal self-hosted endpoints (`SELF-HOSTING.md`) rather than the decommissioned `tambo.co` cloud.
- [ ] **[`Windows-MCP` Python 3.14+ & `use_dom=True` Configuration]** Provision Python 3.14+ on Windows 10/11 automation hosts, allow 1–2 minutes for first-run `uvx windows-mcp` dependency installation, and enable `use_dom=True` when targeting Chrome, Edge, or Firefox tabs.
- [ ] **[`Nanobrowser` Per-Site Ask Mode Enforcement]** Configure `nanobrowser` site rules to enforce **Ask mode** across internal admin portals so every submit, send, delete, or upload action requires human confirmation.
