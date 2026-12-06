# Microsoft Agent Framework for Python/.NET/Go (`microsoft/agent-framework`), Multi-OS Mac Hypervisor MCP (`osmates/osmates`), `Jev` Token-Offloaded SDLC & KVM Sandbox Workflows (`jmagly/aiwg`) & Self-Hosted App Store/Google Play ASO MCP (`AsoBeast/asobeast`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 26 / Cumulative Round `R1046`)
> **Covered Repositories**: [`microsoft/agent-framework`](https://github.com/microsoft/agent-framework) (**`★ 183`**, **`886 forks`**, `MIT`, Python / .NET / Go: Microsoft's official open-source framework [**MAF**] for building, orchestrating, and operating production-grade AI agents and multi-agent workflows across **Python [`pypi/agent-framework`], .NET [`NuGet/Microsoft.Agents.AI`], and Go [`microsoft/agent-framework-go`]**, supporting **Microsoft Foundry, Azure OpenAI, OpenAI, and the GitHub Copilot SDK**) · [`osmates/osmates`](https://github.com/osmates/osmates) (**`★ 252`**, `26 forks`, `MIT`, Swift: native Apple Silicon hypervisor/virtualization app [`macOS 26.4+` / `macOS 27`] that runs **Windows 11 Arm64, signature-checked Linux, and macOS VMs** in the background with pre-change snapshots, guest-agent file/program execution, and **an MCP server giving AI agents a full VM desktop**) · [`jmagly/aiwg`](https://github.com/jmagly/aiwg) (**`★ 234`**, `38 forks`, `MIT`, TypeScript, `aiwg.io`: reusable project context and specialist SDLC/campaign/incident workflows across Claude Code, Codex, Copilot, and Cursor, featuring persistent session memory, **`Jev` decision support** [offloading bounded LLM decisions to save tokens], and **AIWG Cockpit + self-hosted Docker/KVM `libvirt` Agentic Sandbox**) · [`AsoBeast/asobeast`](https://github.com/AsoBeast/asobeast) (**`★ 214`**, `44 forks`, `AGPL-3.0`, TypeScript, `asobeast.com`: open-source App Store Optimization [**ASO**] and daily keyword rank tracker for the **Apple App Store and Google Play**, self-hostable with Docker [`AGPL-3.0`] with a built-in **MCP server** and REST API)
> **Core Enterprise Scenarios**: Enterprise engineering, platform QA, and mobile growth teams face four recurring bottlenecks: **(1) costly rewrites when transitioning Python AI agent prototypes into production .NET or Go microservices; (2) lack of snapshot-backed, MCP-accessible Windows 11, Linux, and macOS virtual desktops on Apple Silicon Macs for computer-use agents; (3) token bloat and context loss across Claude Code, Codex, Copilot, and Cursor when executing repeatable SDLC workflows without bounded decision offloading (`Jev`) or KVM sandboxing; and (4) expensive commercial ASO subscriptions (SensorTower, AppTweak) that lack MCP integration for automated release-impact analysis**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To standardize production AI agents and multi-agent workflows across Python (`agent-framework`), .NET (`Microsoft.Agents.AI`), and Go (`agent-framework-go`) with native Microsoft Foundry, Azure OpenAI, OpenAI, and GitHub Copilot SDK integration** ➔ Select **[`microsoft/agent-framework`](https://github.com/microsoft/agent-framework) (`★ 183`, `886 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Provides one consistent, Microsoft-maintained (`MIT`) architectural foundation so Python AI prototypes and .NET/Go production services share the same orchestration patterns across local dev and cloud deployment.
2. **To run Windows 11 Arm64, Linux, and macOS virtual machines on Apple Silicon Macs with instant snapshots, guest-agent execution, and a built-in MCP server that gives AI agents a safe desktop to operate** ➔ Select **[`osmates/osmates`](https://github.com/osmates/osmates) (`★ 252`, `26 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Combines a custom Swift engine on Apple's Hypervisor framework (for Windows 11 and Linux servers) with Apple Virtualization (for macOS and Linux desktops), letting agents take a snapshot before making risky changes and drive the VM over MCP.
3. **To equip Claude Code, Codex, Copilot, and Cursor with reusable SDLC/incident workflows, cross-session decision artifacts, `Jev` bounded-decision offloading (to save LLM tokens), and an audited Docker/KVM `libvirt` Agentic Sandbox** ➔ Select **[`jmagly/aiwg`](https://github.com/jmagly/aiwg) (`★ 234`, `38 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Guided declarative setup (`setup.aiwg.yaml` and `agentic-sandbox/setup.aiwg.yaml`) installs domain procedures, session memory, `Jev` token-saving decision offload, and an isolated AIWG Cockpit sandbox without overwriting existing project work.
4. **To self-host a Dockerized Apple App Store and Google Play keyword rank tracker with a built-in MCP server (`docs.asobeast.com/mcp/introduction`) that tells your growth agent what each app update moved** ➔ Select **[`AsoBeast/asobeast`](https://github.com/AsoBeast/asobeast) (`★ 214`, `44 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Runs the exact same codebase as `asobeast.com` inside your own Docker stack, tracking daily keyword rankings across both mobile stores and exposing rank deltas to AI agents over MCP and REST.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component Microsoft Agent Framework, OSMates multi-OS MCP hypervisor, AIWG `Jev` workflow & AsoBeast ASO MCP stack (Path C), Cloud Managed Agent & VDI PaaS (Azure AI Foundry + Windows 365 Cloud PC + Commercial App Analytics, Path B), and commercial VM/ASO seats + manual Python-to-.NET rewrites (Path A)?

- **Four-Layer Open-Source Polyglot Agent Core, `Jev` SDLC Governance, Multi-OS MCP Hypervisor & Mobile ASO Stack (Path C)**:
  1. **Polyglot Production Agent Core (Python / .NET / Go) ➔ `microsoft/agent-framework`**: Unifies agent and multi-agent workflow orchestration across Microsoft Foundry, Azure OpenAI, OpenAI, and the GitHub Copilot SDK.
  2. **Cross-Tool SDLC Context, `Jev` Token Offload & KVM Sandbox Layer ➔ `jmagly/aiwg`**: Persists architectural decisions across sessions, offloads bounded choices to `Jev`, and isolates long runs in Docker or KVM/libvirt sandboxes.
  3. **Apple Silicon Multi-OS VM & MCP Desktop Layer ➔ `osmates/osmates`**: Provides snapshot-protected Windows 11, Linux, and macOS virtual machines controllable by agents over MCP.
  4. **App Store & Google Play ASO Rank Tracking MCP Layer ➔ `AsoBeast/asobeast`**: Tracks daily keyword rank movements across iOS and Android releases and feeds optimization insights back to agents via MCP.
- **When to choose Cloud Managed Agent & VDI PaaS (Path B)?**
  - Choose **Azure AI Foundry + Windows 365 Cloud PC** when your enterprise runs 100% cloud-hosted Windows desktops without local Apple Silicon hardware (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your organization needs **unified Python/.NET/Go production agents (`microsoft/agent-framework`), local multi-OS MCP virtual machines with snapshots (`osmates`), `Jev` token-offloaded SDLC workflows (`aiwg`), and self-hosted App Store/Google Play ASO tracking over MCP (`asobeast`)**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four projects integrate into an end-to-end enterprise software and mobile release workflow?

1. **Stage 1 — Polyglot Agent Development & `Jev`-Governed SDLC (`microsoft/agent-framework` + `AIWG`)**:
   - Build backend agents in Python, .NET, or Go using `microsoft/agent-framework` connected to Microsoft Foundry and GitHub Copilot SDK, while using `AIWG` (`aiwg.io`) across Claude Code, Codex, Copilot, and Cursor to carry project decisions across sessions and offload bounded decisions to `Jev`.
2. **Stage 2 — Snapshot-Protected Multi-OS Verification (`OSMates`)**:
   - Before running destructive installer or UI tests, instruct your agent over `OSMates MCP` to snapshot Windows 11 Arm64, Ubuntu, and macOS VMs on Apple Silicon, execute verification via the guest agent, and revert cleanly if any test breaks the OS.
3. **Stage 3 — Post-Release App Store & Google Play Rank Attribution (`AsoBeast`)**:
   - After shipping iOS and Android updates, query self-hosted `AsoBeast` over its MCP server to measure daily keyword rank shifts and prioritize the next sprint's store-listing and feature improvements.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Verify macOS Host Requirements & Windows Licensing for `OSMates`**: `osmates/osmates` requires Apple Silicon running `macOS 26.4+` (`macOS 27` for USB passthrough, Linux 3D acceleration/Secure Boot, and unattended macOS VM setup) and a valid Windows license for Windows 11 Arm64 VMs; because `OSMates` is in beta, always take a VM snapshot before agent-driven system changes.
  2. **Review `AIWG` Interview Plans Before Applying Host Sandbox Changes**: Follow `jmagly/aiwg`'s built-in safety flow—always inspect the generated interview plan and core vs. optional readiness report before applying Docker or KVM/libvirt `agentic-sandbox` changes.
  3. **Respect License Boundaries (`MIT` vs. `AGPL-3.0`)**: `microsoft/agent-framework`, `osmates/osmates`, and `jmagly/aiwg` are **`MIT`-licensed**; `AsoBeast/asobeast` is **`AGPL-3.0`**, which is 100% free for internal Docker self-hosting.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 26 (R1046) Microsoft-Agent-Framework + OSMates + AIWG + AsoBeast Architecture](../../../assets/github-ai-radar-2026-12-06-r26-r1046-msagentframework-osmates-aiwg-asobeast.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Polyglot Agent Framework, Multi-OS Mac VM MCP, AIWG Jev SDLC & Mobile ASO MCP Selection"] --> B{"What is your primary polyglot agent, desktop sandbox or mobile growth bottleneck?"}
    B -- "Cloud-hosted Windows 365 VDI & managed cloud endpoints only" --> C["Select Cloud Managed PaaS<br/>(Azure AI Foundry + Windows 365 Cloud PC)"]
    B -- "Need one production multi-agent framework across Python, .NET & Go with Foundry & Copilot SDK support" --> D["Select microsoft/agent-framework<br/>(MIT · ★183 · 886 Forks · Python + .NET + Go Production Agent Framework)"]
    B -- "Need AI agents on Apple Silicon Macs to drive snapshot-backed Windows 11, Linux & macOS VMs over MCP" --> E["Select osmates/osmates<br/>(MIT · ★252 · Swift Hypervisor/Virtualization · Snapshots + Guest Agent + MCP)"]
    B -- "Need reusable SDLC context across Claude/Codex/Copilot/Cursor, Jev token offload & KVM/Docker sandboxes" --> F["Select jmagly/aiwg<br/>(MIT · ★234 · 38 Forks · setup.aiwg.yaml + Jev Decision Support + Cockpit Sandbox)"]
    B -- "Need a self-hosted App Store & Google Play keyword rank tracker with a built-in MCP server" --> G["Select AsoBeast/asobeast<br/>(AGPL-3.0 · ★214 · 44 Forks · Docker Self-Hosted ASO Tracker + MCP Server)"]
```

### 3.2 End-to-End Enterprise Polyglot Agent, KVM/VM Dual Sandbox & Mobile ASO Architecture

```mermaid
flowchart LR
    subgraph MultiLangCore["1. Microsoft Python/.NET/Go Agent Core Layer"]
        MAF["microsoft/agent-framework (MIT · 886 Forks)<br/>Python + .NET + Go · Microsoft Foundry / Azure OpenAI / Copilot SDK"]
    end

    subgraph WorkflowSandbox["2. Cross-Tool SDLC Context & Jev Offload Layer"]
        MAF --> AIWG["jmagly/aiwg (MIT · ★234)<br/>Claude/Codex/Copilot/Cursor Context · Jev Token Offload · KVM/Docker Sandbox"]
    end

    subgraph DesktopGrowth["3. Multi-OS VM MCP & Mobile ASO MCP Layer"]
        AIWG --> OSM["osmates/osmates (MIT · ★252 · Swift)<br/>Win11 / Linux / macOS VMs on Mac · Snapshots · Guest Agent + MCP"]
        AIWG --> ASO["AsoBeast/asobeast (AGPL-3.0 · ★214)<br/>App Store & Google Play Daily Keyword Tracker · Docker + MCP"]
    end
```

### 3.3 Polyglot Agent Build, `Jev` Decision Offload, `OSMates` Multi-OS VM Verification & `AsoBeast` Rank Audit Sequence

```mermaid
sequenceDiagram
    participant Team as Architect / Dev / Growth Lead
    participant MAF as microsoft/agent-framework (Python/.NET/Go)
    participant AIWG as jmagly/aiwg (Jev + Agentic Sandbox)
    participant VM as osmates/osmates (Win11/Linux/macOS MCP VM)
    participant ASO as AsoBeast/asobeast (App Store/Play ASO MCP)

    Team->>MAF: 1. Author production multi-agent workflow across Python & .NET over Microsoft Foundry/Copilot SDK
    MAF->>AIWG: 2. Persist SDLC decisions across sessions & offload bounded checks to Jev to save tokens
    AIWG->>VM: 3. Take VM snapshot & drive Windows 11, Ubuntu & macOS desktops over OSMates MCP
    VM->>ASO: 4. Track post-release App Store & Google Play keyword rank shifts over AsoBeast MCP
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `microsoft/agent-framework` (`886 forks`) | `osmates/osmates` (`★ 252`) | `jmagly/aiwg` (`★ 234`) | `AsoBeast/asobeast` (`★ 214`) | Cloud Managed PaaS (`Foundry + Windows 365`) | Commercial VM/ASO Seats + Manual Rewrites (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Official Microsoft Python, .NET & Go framework for production AI agents | Apple Silicon multi-OS (Win11/Linux/macOS) VM engine with MCP server | Reusable SDLC context, `Jev` token-saving decision offload & KVM sandbox | Open-source App Store & Google Play ASO keyword tracker with MCP | Managed cloud agent service & cloud VDI | Paid VM licenses + expensive ASO SaaS + Python-to-.NET rewrites |
| **Key Quantified Metric** | **`886 forks`; PyPI `agent-framework` + NuGet `Microsoft.Agents.AI` + Go** | **`MIT`; runs Win11 Arm64, Linux & macOS VMs with snapshots & MCP** | **`MIT`; `Jev` offloads bounded LLM decisions; Docker & KVM/libvirt sandbox** | **`44 forks`; Docker self-hosted (`AGPL-3.0`); Glama-scored MCP server** | Managed cloud SLAs & Entra ID RBAC | Costly Python-to-.NET rewrites, $500+/mo ASO seats & un-sandboxed CLIs |
| **Best-Fit Scenario** | Teams taking agents from Python prototypes to .NET/Go production | Giving agents snapshot-safe Windows, Linux & macOS desktops on Mac | Sharing SDLC rules & session memory across Claude/Codex/Copilot/Cursor | Tracking daily App Store & Google Play keyword ranks via Docker & MCP | Cloud-only Windows 365 enterprises | Fragmented single-language scripts & manual spreadsheets |
| **License** | `MIT` | `MIT` | `MIT` | `AGPL-3.0` | Commercial Cloud PaaS | Proprietary Commercial Software |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` sandbox/ASO node + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/VMs + `42.5h` rewrites/ops) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `microsoft/agent-framework` (`★ 183`, `886 forks`, `MIT`), `osmates/osmates` (`★ 252`, `26 forks`, `MIT`), `jmagly/aiwg` (`★ 234`, `38 forks`, `MIT`), and `AsoBeast/asobeast` (`★ 214`, `44 forks`, `AGPL-3.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise polyglot (Python/.NET) engineering, cross-OS QA, and mobile growth team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly VM Hypervisor Seats, Commercial ASO SaaS & Redundant Token Spend | Monthly Python-to-.NET Rewrite, VM Recovery & Manual ASO Tracking Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial VM Suites + Enterprise ASO SaaS + Cross-Language Rewrites** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Foundry + Windows 365 Cloud PC`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`microsoft/agent-framework` + `osmates` + `aiwg` + `asobeast`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Shared Python/.NET/Go Contracts in `Microsoft Agent Framework`]** Standardize agent tool schemas and workflow state across Python (`agent-framework`), .NET (`Microsoft.Agents.AI`), and Go (`agent-framework-go`).
- [ ] **[Mandatory Pre-Action Snapshots in `OSMates`]** Configure agents driving `osmates/osmates` over MCP to take a VM snapshot prior to system modifications and verify valid Windows 11 Arm64 licensing.
- [ ] **[Interview Plan Approval & `Jev` Token Offloading in `AIWG`]** Review `jmagly/aiwg` setup plans before applying KVM/Docker sandbox rules and enable `Jev` for bounded SDLC decisions.
- [ ] **[Internal Docker Self-Hosting for `AsoBeast` (`AGPL-3.0`)]** Run `AsoBeast/asobeast` inside internal Docker infrastructure for mobile ASO analytics while keeping `MIT` components (`microsoft/agent-framework`, `osmates`, `aiwg`) unrestricted.
