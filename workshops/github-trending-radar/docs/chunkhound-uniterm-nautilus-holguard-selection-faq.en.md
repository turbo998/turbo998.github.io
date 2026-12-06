# Local Enterprise Code/Git Research Engine (`chunkhound/chunkhound`), 30+ Protocol AI Ops Terminal (`ys-ll/uniterm`), Drift-Detecting Agent Memory Layer (`chunxiaoxx/nautilus-compass`) & Open-Source Agent Antivirus/Firewall (`hashgraph-online/hol-guard`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 9 / Cumulative Round `R1029`)
> **Covered Repositories**: [`chunkhound/chunkhound`](https://github.com/chunkhound/chunkhound) (**`★ 1,469`**, `178 forks`, `MIT`, Python `3.14` + `uv`, `pypi/chunkhound`: local-first enterprise engineering research engine connecting code, Git commit history, rendered web pages, and technical documents to return cited understanding to AI agents via CLI or MCP with zero per-seat fees) · [`ys-ll/uniterm`](https://github.com/ys-ll/uniterm) (**`★ 1,373`**, `219 forks`, `Apache-2.0`, Go: all-in-one cross-platform terminal with a built-in AI agent supporting **30+ protocols**—SSH, SFTP, RDP, VNC, serial, databases, and Kubernetes—across Windows, macOS, Linux, Android, and Docker) · [`chunxiaoxx/nautilus-compass`](https://github.com/chunxiaoxx/nautilus-compass) (**`★ 1,158`**, `34 forks`, Python, MCP `io.github.chunxiaoxx/nautilus-compass`: open-source memory and reliability layer for AI agents that beats `mem0` on `LongMemEval-S` full500 [**`97.8% P@5` vs. `91.6%`**] while staying local and **`14×` cheaper**, adding **`0.83 AUC` held-out behavioral drift detection** and cross-agent contracts) · [`hashgraph-online/hol-guard`](https://github.com/hashgraph-online/hol-guard) (**`★ 1,140`**, `305 forks`, `Apache-2.0`, Rust/Python, MCP `io.github.hashgraph-online/hol-guard`: open-source antivirus and runtime firewall for AI agents [`pypi/hol-guard`, `pypi/plugin-scanner`] that scans plugins/skills and blocks risky tool calls, secret exfiltration, and prompt injection)
> **Core Enterprise Scenarios**: Enterprise engineering, SRE, and security teams operating AI agents across legacy codebases and multi-protocol production infrastructure face four systemic gaps: **(1) code search tools that index only static files while ignoring Git commit lineage and rendered internal documentation; (2) context switching across separate SSH, RDP, database, and Kubernetes clients lacking unified AI assistance; (3) costly cloud memory APIs that fail to detect multi-step agent behavioral drift; and (4) unvetted third-party Agent Skills and MCP plugins executing without antivirus scanning or runtime secret firewalls**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To give coding agents cited, local-first engineering research uniting source code, Git history, rendered web pages, and technical documents with zero per-seat fees** ➔ Select **[`chunkhound/chunkhound`](https://github.com/chunkhound/chunkhound) (`★ 1,469`, `178 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Runs locally on Python `3.14` + `uv` (`pip install chunkhound`), indexing code, Git history, rendered web docs, and technical specifications into a single local index that serves cited evidence over CLI or MCP.
2. **To unify 30+ infrastructure and database protocols (SSH, SFTP, RDP, VNC, serial, SQL/NoSQL databases, and Kubernetes) in one cross-platform terminal with a built-in AI agent** ➔ Select **[`ys-ll/uniterm`](https://github.com/ys-ll/uniterm) (`★ 1,373`, `219 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Replaces fragmented terminal, remote desktop, database, and K8s tools across Windows, macOS, Linux, Android, and Docker with a single Go-powered workbench where an embedded AI assistant helps diagnose live sessions.
3. **To equip Claude Code, Cursor, Cline, Continue.dev, and Zed with a local memory layer achieving `97.8% P@5` on LongMemEval-S (`14×` cheaper than Mem0) plus `0.83 AUC` behavioral drift detection** ➔ Select **[`chunxiaoxx/nautilus-compass`](https://github.com/chunxiaoxx/nautilus-compass) (`★ 1,158`, `34 forks`)**.
   - **Plain-English Mechanism**: Combines high-precision local long-term memory with **Cross-Agent Contracts** and a held-out **`0.83 AUC` drift detector** so long-horizon agents are caught when their actions diverge from the user's contract.
4. **To protect enterprise workstations and CI pipelines with an open-source Agent Antivirus (`plugin-scanner`) and runtime firewall (`hol-guard`) blocking secret access and prompt injection** ➔ Select **[`hashgraph-online/hol-guard`](https://github.com/hashgraph-online/hol-guard) (`★ 1,140`, `305 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Statically scans third-party Agent Skills and MCP plugins before installation (`plugin-scanner`) and enforces runtime firewall policies (`hol-guard` / `ghcr.io/hashgraph-online/hol-guard`) to block unauthorized secret reads and dangerous tool calls.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component research, ops & antivirus stack (Path C), Cloud Managed Search & Bastion PaaS (Azure AI Search + Azure Bastion + Microsoft Defender for Cloud, Path B), and commercial code search + bastion + memory SaaS (Path A)?

- **Four-Layer Open-Source Engineering Research, Drift-Guarded Memory, Agent Antivirus & 30-Protocol Ops Stack (Path C)**:
  1. **Cited Code + Git + Web Research Layer ➔ `chunkhound/chunkhound`**: Supplies local, cited engineering understanding across source code, Git commits, and rendered docs via MCP.
  2. **Drift-Aware Memory & Contract Layer ➔ `chunxiaoxx/nautilus-compass`**: Persists cross-session memory (`97.8% P@5` on `LongMemEval-S`) and enforces `0.83 AUC` drift detection and cross-agent contracts.
  3. **Agent Antivirus & Runtime Firewall Layer ➔ `hashgraph-online/hol-guard`**: Scans external skills/plugins (`plugin-scanner`) and blocks prompt injection and secret exfiltration at runtime.
  4. **30+ Protocol AI Operations Terminal Layer ➔ `ys-ll/uniterm`**: Executes verified operations across SSH, RDP, databases, and Kubernetes from a unified terminal.
- **When to choose Cloud Managed Search & Bastion PaaS (Path B)?**
  - Choose **Azure AI Search + Azure Bastion + Microsoft Defender for Cloud** when your infrastructure is 100% cloud-hosted on Azure and mandates browser-only zero-client bastion access (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your team needs **local zero-latency code+Git+web citation search, 30+ protocol hybrid-cloud terminal management, `14×` cheaper local memory with drift detection, and pre-install agent plugin antivirus scanning**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four components integrate end-to-end in production?

1. **Stage 1 — Pre-Install Antivirus & Runtime Firewall Onboarding (`hol-guard`)**:
   - Scan all candidate MCP servers and skills with `plugin-scanner` in CI and wrap local/containerized agent runtimes with `hol-guard`.
2. **Stage 2 — Cited Root-Cause Research & Drift-Guarded Recall (`chunkhound` + `nautilus-compass`)**:
   - Query `chunkhound` via MCP to retrieve cited source code, historical Git commits, and rendered docs; combine with `nautilus-compass` to recall past incident resolutions while monitoring behavioral drift (`0.83 AUC`) against the task contract.
3. **Stage 3 — Multi-Protocol Remediation (`uniTerm`)**:
   - Execute verified remediation steps across SSH, SQL databases, and Kubernetes inside `uniTerm` under `hol-guard` secret and command firewall protection.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Provision Isolated Python `3.14` via `uv` for `chunkhound`**: Because `chunkhound/chunkhound` requires **Python `3.14`** and `uv`, install an isolated runtime via `uv python install 3.14` rather than mutating system Python packages on enterprise Linux hosts.
  2. **Default `uniTerm` AI Assistant Connections to Read-Only Credentials**: When connecting `ys-ll/uniterm` across production databases and Kubernetes clusters, bind the AI assistant to read-only roles by default and gate mutating commands behind human confirmation and `hol-guard` rules.
  3. **Verify License Metadata (`NOASSERTION` on `nautilus-compass`)**: `chunkhound` (`MIT`), `uniterm` (`Apache-2.0`), and `hol-guard` (`Apache-2.0`) carry standard permissive licenses; verify `chunxiaoxx/nautilus-compass` licensing before bundling it into commercial software redistributions.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 9 (R1029) ChunkHound + uniTerm + Nautilus-Compass + HOL-Guard Architecture](../../../assets/github-ai-radar-2026-12-06-r9-r1029-chunkhound-uniterm-nautilus-holguard.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Code/Git Search, 30+ Protocol AI Terminal, Drift-Aware Memory & Agent Antivirus Selection"] --> B{"What is your primary engineering or SRE agent bottleneck?"}
    B -- "Azure-only infrastructure requiring browser-based Azure Bastion & cloud search" --> C["Select Cloud Managed PaaS<br/>(Azure AI Search + Azure Bastion + Defender for Cloud)"]
    B -- "Agents lack cited understanding across code, Git history, web pages & technical docs" --> D["Select chunkhound/chunkhound<br/>(MIT · ★1,469 · Local Cited Code + Git + Web + Docs MCP Engine)"]
    B -- "SREs juggle separate clients for SSH, RDP, VNC, DBs & K8s without unified AI" --> E["Select ys-ll/uniterm<br/>(Apache-2.0 · ★1,373 · 30+ Protocol All-in-One Terminal with AI Agent)"]
    B -- "Cloud memory is expensive & lacks drift alerts; need 97.8% P@5 + 0.83 AUC drift check" --> F["Select chunxiaoxx/nautilus-compass<br/>(★1,158 · LongMemEval-S 97.8% P@5 [14x Cheaper] + Drift Detection)"]
    B -- "Need open-source antivirus scanning for skills/plugins & runtime secret firewall" --> G["Select hashgraph-online/hol-guard<br/>(Apache-2.0 · ★1,140 · 305 Forks · hol-guard & plugin-scanner)"]
```

### 3.2 End-to-End Enterprise Research, Reliability, Antivirus & 30-Protocol Ops Architecture

```mermaid
flowchart LR
    subgraph Research["1. Cited Code + Git + Docs Engine"]
        CH["chunkhound/chunkhound (MIT · ★1.4k)<br/>Code + Git History + Rendered Web + Docs · CLI/MCP"]
    end

    subgraph Memory["2. Drift-Detecting Memory & Contracts"]
        CH --> NC["chunxiaoxx/nautilus-compass (★1.1k)<br/>LongMemEval-S 97.8% P@5 (14x Cheaper) · 0.83 AUC Drift"]
    end

    subgraph Security["3. Agent Antivirus & Runtime Firewall"]
        NC --> HG["hashgraph-online/hol-guard (Apache-2.0 · ★1.1k)<br/>plugin-scanner Static Scan · Secret & Injection Firewall"]
    end

    subgraph Terminal["4. 30+ Protocol AI Ops Terminal"]
        HG --> UT["ys-ll/uniterm (Apache-2.0 · ★1.3k)<br/>SSH / SFTP / RDP / VNC / DB / K8s · Built-In AI Agent"]
    end
```

### 3.3 Plugin Scan, Cited Git/Code Retrieval, Drift Check & Multi-Protocol Ops Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer / SRE
    participant Guard as hashgraph-online/hol-guard (Antivirus & Firewall)
    participant Hound as chunkhound/chunkhound (Cited Research MCP)
    participant Compass as chunxiaoxx/nautilus-compass (Memory & Drift)
    participant Term as ys-ll/uniterm (30+ Protocol AI Terminal)

    Eng->>Guard: 1. Scan installed skills/plugins with plugin-scanner & activate hol-guard
    Eng->>Hound: 2. Query root cause across code, Git commit history & rendered technical docs
    Hound-->>Compass: 3. Return cited evidence; Compass recalls prior incident memory (97.8% P@5)
    Compass->>Compass: 4. Evaluate cross-agent contract & drift score (0.83 AUC held-out)
    Compass->>Term: 5. Prepare remediation across SSH, database & Kubernetes inside uniTerm
    Term->>Guard: 6. Verify zero secret leakage & policy compliance before executing command
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `chunkhound/chunkhound` (`★ 1,469`) | `ys-ll/uniterm` (`★ 1,373`) | `chunxiaoxx/nautilus-compass` (`★ 1,158`) | `hashgraph-online/hol-guard` (`★ 1,140`) | Cloud Managed PaaS (`Azure AI Search + Bastion + Defender`) | Commercial Search + Bastion + Mem0 SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Local-first cited search over code, Git history, web & docs | 30+ protocol cross-platform terminal with built-in AI agent | Local agent memory & reliability layer with drift detection | Open-source antivirus & runtime firewall for AI agents/plugins | Managed cloud search, browser bastion & workload security | Per-seat code search SaaS + commercial terminals + hosted Mem0 |
| **Key Quantified Metric** | **Python `3.14` + `uv`; unites code, Git commits, web & docs (`MIT`)** | **Supports `30+` protocols (SSH/RDP/VNC/DB/K8s) on 5 platforms** | **`LongMemEval-S 97.8% P@5` vs Mem0 `91.6%`; `14×` cheaper; `0.83 AUC` drift** | **`305 forks`; `hol-guard` + `plugin-scanner` (`Apache-2.0`)** | Zero local indexing ops & cloud-native IAM | Uncited hallucinations, `14×` higher memory cost & unvetted plugins |
| **Best-Fit Scenario** | Deep codebase archeology, architectural research & cited MCP Q&A | Unified DevOps/SRE management across SSH, DBs, RDP & Kubernetes | High-accuracy local agent memory with behavioral drift guardrails | Pre-install skill/plugin scanning & runtime prompt-injection blocking | Pure-cloud Azure infrastructure environments | Small teams with minimal history or plugin security requirements |
| **License** | `MIT` | `Apache-2.0` | `NOASSERTION` (Open source; free internal MCP) | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` storage + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS + `42.0h` hallucination/ops rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `chunkhound/chunkhound` (`★ 1,469`, `178 forks`, `MIT`), `ys-ll/uniterm` (`★ 1,373`, `219 forks`, `Apache-2.0`), `chunxiaoxx/nautilus-compass` (`★ 1,158`, `34 forks`), and `hashgraph-online/hol-guard` (`★ 1,140`, `305 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `chunxiaoxx/nautilus-compass` benchmarks (**`97.8% P@5` on `LongMemEval-S` full500 vs. `mem0` `91.6%`**, `EverMemBench` `44.4–47.3%`, **`14×` lower cost**, and **`0.83 AUC` held-out drift detection**) are cited from upstream evaluation artifacts.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise codebase research, SRE operations, and agent security team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Code Search, Terminal, Memory & Security SaaS | Monthly Uncited Hallucination Rework, Tool-Switching & Audit Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Code Search + Paid Multi-Protocol Clients + Hosted Memory** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Search + Bastion + Defender`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`chunkhound` + `uniterm` + `nautilus-compass` + `hol-guard`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Mandatory `plugin-scanner` & `hol-guard` Gate]** Scan all third-party Agent Skills and MCP plugins with `hashgraph-online/hol-guard`'s `plugin-scanner` before installation and enforce runtime secret-access firewall rules.
- [ ] **[Isolated `uv` Python `3.14` Environment for `chunkhound`]** Provision `chunkhound/chunkhound` using `uv python install 3.14` in an isolated virtual environment.
- [ ] **[Drift Detection Thresholds in `nautilus-compass`]** Enable `chunxiaoxx/nautilus-compass` drift alerts (`0.83 AUC` detector) and cross-agent contracts on multi-step coding and SRE tasks.
- [ ] **[Read-Only Default Roles in `uniTerm`]** Bind `ys-ll/uniterm`'s built-in AI assistant to read-only database and Kubernetes credentials by default, requiring human approval for state-mutating operations.
- [ ] **[License Verification]** Use `MIT / Apache-2.0`-licensed `chunkhound`, `uniterm`, and `hol-guard` for commercial redistribution and verify `nautilus-compass` (`NOASSERTION`) terms before external bundling.
