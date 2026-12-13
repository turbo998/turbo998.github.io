# Rust Apache Iceberg Realtime SQL Engine (`contrastdata/lakeserve`), Anti-Slopsquatting OSS Verifier MCP (`sahenjp/mekiki`), Single-APK Rootless Android MCP (`HyunSeob/droidpod`) & Zero-Debugger Guarded Chrome MCP (`AIFansX/Antigravity-Chrome`) Selection & Architecture FAQ (2026-12-13 Night Round 29 · R1154)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Lakehouse Data Architects, AI Security / Agent Sandbox Leads, and Cross-Platform Automation Engineers, this guide evaluates four permissive open-source repositories (`MIT` and `Apache-2.0`) from the 2026-12-13 GitHub radar spanning **realtime Rust SQL on Apache Iceberg, pre-install anti-slopsquatting verification, PC-free rootless Android MCP servers, and payment-guarded Manifest V3 Chrome automation**:
> 1. **`contrastdata/lakeserve`** (`★ 164`, `7 forks`, `16★/day`, `Apache-2.0`, `Rust`): `Contrast Lakeserve`—an ultrafast, realtime SQL engine for **Apache Iceberg** written in Rust and compatible with **Apache Spark Connect**, outperforming ClickHouse, DuckDB, and Snowflake on interactive Iceberg workloads;
> 2. **`sahenjp/mekiki`** (`★ 138`, `4 forks`, `15★/day`, `MIT`, `Rust`): A read-only open-source package discovery, comparison, inspection, and **anti-slopsquatting verification** MCP server, CLI (`crates.io/crates/mekiki`), and Agent Skill that stops AI agents before they install hallucinated or malicious packages;
> 3. **`HyunSeob/droidpod`** (`★ 134`, `24 forks`, `45★/day`, `MIT`, `Java`): *"Give your AI agent a real phone. One APK. No PC. No root."*—a standalone Android Remote MCP server with embedded **Tailscale Funnel, OAuth 2.0, Accessibility Tree inspection, and Notification `RemoteInput`**;
> 4. **`AIFansX/Antigravity-Chrome`** (`★ 127`, `2 forks`, `25★/day`, `MIT`, `JavaScript`): A zero-dependency (`<1MB`), **zero-debugger Manifest V3 (`MV3`) local Chrome MCP** featuring ultra-low-token DOM workflows, a strict **3-tab cap**, background execution mode, domain allowlist/denylist, and a **payment guard**.

![2026-12-13 Night Round 29 R1154 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r29-r1154-lakeserve-mekiki-droidpod-antigravitychrome.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Blocking "Slopsquatting" Package Hallucinations Before `npm/pip/cargo install`**:
   - **Choose `sahenjp/mekiki` (`MIT`, Rust)** as a mandatory pre-install gate for coding agents. Before an agent adds a dependency, `mekiki` inspects registry metadata, compares legitimate alternatives, and flags hallucinated or typosquatted package names (`Slopsquatting`).
2. **Guarded Zero-Debugger Browser Automation (`3-Tab Cap` + `Payment Guard`)**:
   - **Choose `AIFansX/Antigravity-Chrome` (`MIT`)** over raw CDP/debugger extensions when running browser agents on user workstations. It operates in `<1MB` without `chrome.debugger` banners, compresses DOM payloads to save tokens, caps concurrency at **3 tabs**, enforces domain allowlists/denylists, and blocks accidental checkout/payment clicks via its **Payment Guard**.
3. **PC-Free, Rootless Android Remote MCP (`One APK`) vs. Tethered USB ADB**:
   - **Choose `HyunSeob/droidpod` (`MIT`)** to turn any unrooted Android phone into a self-contained remote MCP server with embedded Tailscale Funnel, OAuth 2.0 authentication, Accessibility Tree reading, and Notification `RemoteInput` replies—eliminating host PCs and USB cables.
4. **Realtime Rust SQL over Apache Iceberg (`Spark Connect`) vs. Heavy JVM Clusters**:
   - **Choose `contrastdata/lakeserve` (`Apache-2.0`, Rust)** to give Text-to-SQL agents and BI dashboards sub-second analytics directly over **Apache Iceberg** tables via **Apache Spark Connect** without paying Snowflake warehouse markups or managing JVM Spark clusters.
5. **FinOps 45-Person Team Quantitative ROI (`R1154`)**:
   - Replacing **Path A (`$9,700.00/mo`: commercial cloud data-warehouse Iceberg query bills + cloud mobile device farms + supply-chain incident remediation)** with **Path C (`$300.00/mo`: `Lakeserve` + `mekiki` + `DroidPod` + `Antigravity-Chrome`)** saves **`$9,400.00/mo` (`-96.91%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: From an AI Security (Agent Sandbox & Terminal Security) perspective, how do `sahenjp/mekiki` and `AIFansX/Antigravity-Chrome` mitigate critical OWASP Agentic risks?

- **Mitigating Slopsquatting Supply-Chain Attacks (`sahenjp/mekiki`, `★ 138`, `MIT`)**:
  - Coding agents frequently hallucinate plausible-sounding package names that attackers register on PyPI, npm, or crates.io with malicious install hooks. `mekiki` runs as a read-only Rust MCP server, CLI, and Agent Skill that verifies package provenance, download velocity, and repository linkage *before* any package manager command executes.
- **Mitigating Browser Agent Runaway & Financial Risk (`AIFansX/Antigravity-Chrome`, `★ 127`, `MIT`)**:
  - Standard browser agents attach via `chrome.debugger` (triggering anti-bot blocks and exposing full session cookies), open puluhan tabs until Chrome crashes, and lack safeguards against clicking checkout buttons. `Antigravity-Chrome` enforces **Zero-Debugger MV3**, a **3-tab hard cap**, **domain allowlists/denylists**, and an explicit **Payment Guard** that blocks unauthorized payment interactions.

### Q2: How does `HyunSeob/droidpod` eliminate the PC and USB cable requirement for Android mobile agents?

- **The Fragility of Tethered ADB Setups**:
  - Traditional mobile automation requires a host PC running an ADB server tethered to a phone via USB or fragile local Wi-Fi debugging.
- **How `DroidPod` (`★ 134`, `MIT`) Works in a Single APK**:
  - Embeds **Tailscale Funnel** and **OAuth 2.0** directly inside a rootless Android APK, exposing the device's **Accessibility Tree** and **Notification `RemoteInput`** actions as standard remote MCP tools from anywhere.

### Q3: Why is `contrastdata/lakeserve` a high-leverage building block for enterprise Lakehouse AI agents?

- **Sub-Second Iceberg SQL with Zero Client Rewrite (`★ 164`, `Apache-2.0`)**:
  - Written in Rust, `Lakeserve` queries **Apache Iceberg** tables directly with sub-second latency while speaking the standard **Apache Spark Connect** protocol—allowing existing PySpark pipelines and Text-to-SQL agents to switch endpoints with zero code changes.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Iceberg SQL, Anti-Slopsquatting, Mobile MCP & Guarded Browser"] --> Q1{"What is the primary architectural requirement?"}
    Q1 -->|"Sub-second SQL over Apache Iceberg with Spark Connect"| LakeNode["Adopt contrastdata/lakeserve (Apache-2.0, Rust)<br/>Realtime Rust Iceberg engine · Spark Connect compatible"]
    Q1 -->|"Verify OSS packages & block AI slopsquatting before install"| SecNode["Adopt sahenjp/mekiki (MIT, Rust)<br/>Read-only discovery, comparison & anti-slopsquatting MCP/CLI"]

    Q1 -->|"Give AI agents remote control of a real Android phone"| PhoneNode["Want zero PC, zero USB cable, and zero root?"}
    PhoneNode -->|"Standalone APK with Tailscale Funnel + OAuth 2.0"| PickDroid["✅ HyunSeob/droidpod (MIT)<br/>One APK · Accessibility Tree + Notification RemoteInput"]
    PhoneNode -->|"Desk-tethered local USB debugging"| PickADB["🔧 Legacy PC + ADB scripts"]

    Q1 -->|"Guarded, low-token Chrome automation without debugger banners"| ChromeNode["Adopt AIFansX/Antigravity-Chrome (MIT)<br/>&lt;1MB Zero-Debugger MV3 + 3-Tab Cap + Payment Guard"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph SupplyGuard["① Pre-Install Supply-Chain Gate"]
        Mekiki["sahenjp/mekiki (MIT, Rust)<br/>Anti-Slopsquatting MCP & CLI<br/>Verifies npm / PyPI / crates.io"]
    end

    subgraph EdgeTerminal["② Guarded Browser & Standalone Mobile MCP"]
        AGChrome["Antigravity-Chrome (MIT)<br/>Zero-Debugger MV3 · 3-Tab Cap · Payment Guard"]
        DroidPod["HyunSeob/droidpod (MIT)<br/>Single APK · Tailscale Funnel + OAuth 2.0"]
    end

    subgraph LakeEngine["③ Realtime Rust Iceberg SQL Plane"]
        Iceberg[("Apache Iceberg Tables")] --> Lakeserve["contrastdata/lakeserve (Apache-2.0)<br/>Rust Realtime SQL · Spark Connect"]
    end

    subgraph AgentCore["④ Enterprise Secure Agent Orchestrator"]
        Orchestrator["Enterprise Agent Control Plane<br/>Verified Packages · Guarded Endpoints · Sub-Second SQL"]
    end

    SupplyGuard --> AgentCore
    EdgeTerminal --> AgentCore
    LakeEngine --> AgentCore
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor SA as Solution & Security Architect
    participant MK as sahenjp/mekiki (Anti-Slopsquatting)
    participant AGC as Antigravity-Chrome (MV3)
    participant DP as HyunSeob/droidpod (Android APK)
    participant LS as contrastdata/lakeserve (Iceberg)

    SA->>MK: 1. Agent proposes new package dependency; mekiki verifies registry provenance & blocks slopsquatting
    MK-->>SA: Approve verified package installation
    SA->>AGC: 2. Execute web workflow in Antigravity-Chrome under 3-tab cap, domain allowlist & Payment Guard
    SA->>DP: 3. Invoke DroidPod APK over OAuth2 Tailscale Funnel to inspect Android Accessibility Tree & reply to notifications
    SA->>LS: 4. Query operational Apache Iceberg tables in sub-second latency via Lakeserve Spark Connect
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `contrastdata/lakeserve` (★ 164) | `sahenjp/mekiki` (★ 138) | `HyunSeob/droidpod` (★ 134) | `Antigravity-Chrome` (★ 127) | Peer OSS (`PySpark` / Post-Install Scanners / `Appium` / CDP MCP) | Managed Cloud (Snowflake / Snyk / AWS Device Farm) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Ultrafast Rust realtime SQL engine for Apache Iceberg (`Spark Connect`) | Read-only OSS discovery, comparison & anti-slopsquatting MCP/CLI | Standalone Android Remote MCP APK with Tailscale Funnel & OAuth 2.0 | `<1MB` zero-debugger MV3 Chrome MCP with 3-tab cap & payment guard | Heavy JVM batch engine / post-commit SCA / tethered ADB / CDP debugger | Cloud data warehouse / enterprise SCA SaaS / cloud device farm |
| **Best-Fit Scenario** | Low-latency Text-to-SQL & BI over Iceberg tables without JVM overhead | Pre-install package verification for autonomous coding agents | PC-free, rootless Android automation & notification replies | Token-efficient browser automation with strict tab & payment guardrails | Batch ETL / CI lockfile scanning / desktop-tethered QA | Petabyte cloud warehousing / compliance reporting |
| **Key Differentiator** | Written in Rust; faster than ClickHouse/DuckDB on Iceberg + Spark Connect | Purpose-built to stop LLM package hallucinations before `install` runs | Single APK with embedded Tailscale Funnel + OAuth 2.0 (no PC/root) | Zero-debugger MV3 (`<1MB`), 3-tab limit, allowlist & Payment Guard | High resource consumption or lacks pre-install/payment guardrails | Turnkey SLA at high compute/minute billing |
| **Integration Effort** | Low (drop-in Spark Connect endpoint for existing clients) | Very Low (`cargo install mekiki`, exposes CLI, MCP & Skill) | Very Low (install one APK on Android and authenticate OAuth 2.0) | Very Low (load `<1MB` zero-dependency MV3 extension in Chrome) | Medium to High | Low (high recurring cloud credit consumption) |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | `Apache-2.0` / `MIT` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `contrastdata/lakeserve` (`★ 164`, `7 forks`, `16★/d`, `Apache-2.0`, `stars_today=not_measured`), `sahenjp/mekiki` (`★ 138`, `4 forks`, `15★/d`, `MIT`, `stars_today=not_measured`), `HyunSeob/droidpod` (`★ 134`, `24 forks`, `45★/d`, `MIT`, `stars_today=not_measured`), and `AIFansX/Antigravity-Chrome` (`★ 127`, `2 forks`, `25★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **45-person data platform, agent security, and cross-platform automation team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / Warehouse / Device SaaS Spend | Monthly Incident, ADB & Ops Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Commercial cloud warehouse Iceberg compute + cloud mobile device farm minutes + slopsquatting incident response)** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | — (Baseline) |
| **Path B (Always-on JVM Spark cluster + tethered ADB host maintenance + unpruned browser DOM token spend)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | Saves `$7,250.00/mo` (`-74.74%`) |
| **Path C (100% `MIT`/`Apache-2.0` Stack: `Lakeserve` + `mekiki` + `DroidPod` + `Antigravity-Chrome`)** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **Saves `$9,400.00/mo` (`-96.91%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Cloud DW & Device Farm SaaS", "category": "Cloud & Security SaaS", "cost": 5450 },
      { "path": "Path A: Cloud DW & Device Farm SaaS", "category": "Engineering Labor", "cost": 4250 },
      { "path": "Path B: JVM Spark & Tethered ADB", "category": "Cloud & Security SaaS", "cost": 1680 },
      { "path": "Path B: JVM Spark & Tethered ADB", "category": "Engineering Labor", "cost": 770 },
      { "path": "Path C: Open-Source Stack (R1154)", "category": "Cloud & Security SaaS", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1154)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer Iceberg SQL, mobile MCP & browser security TCO by 96.91% ($9,700 to $300)",
    "subtitle": "Monthly FinOps TCO breakdown in USD (synthetic benchmark, $100/h engineering rate)",
    "encodings": {
      "x": "path",
      "y": "cost",
      "color": "category"
    }
  }
}
```

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Pre-Install Anti-Slopsquatting Gate (`mekiki`)**: Mandate `sahenjp/mekiki` (`MIT`) verification in `AGENTS.md` and CI workflows before any coding agent executes `npm install`, `pip install`, or `cargo add`.
- [ ] **Browser Payment Guard & 3-Tab Cap (`Antigravity-Chrome`)**: Standardize on `AIFansX/Antigravity-Chrome` (`MIT`) for local browser automation with Payment Guard enabled and strict domain allowlists configured.
- [ ] **Dedicated Device & Tailscale ACLs for Mobile MCP (`DroidPod`)**: Run `HyunSeob/droidpod` (`MIT`) on dedicated test Android devices rather than personal phones, securing access via OAuth 2.0 and Tailscale ACL policies.
- [ ] **Read-Only Object Storage Role for Realtime Iceberg (`Lakeserve`)**: Deploy `contrastdata/lakeserve` (`Apache-2.0`) with read-only S3/ADLS credentials when exposing Apache Iceberg tables to Text-to-SQL agents over Spark Connect.
