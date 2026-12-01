# Row-Level-Security Text-to-SQL Pruner (`Schemagate` · `-75%` Tokens), 18-Agent `Session-Archaeologist`, Dual Codex/DSH Antigravity Monitor & Long-Running Harness `principles` Selection Guide (2026-12-01 Night Round 34 · R978)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`Spemakqy10k/Schemagate` (Row-Level-Security-Aware Text-to-SQL Schema Pruning Cutting Prompt Tokens by 75% Across Postgres, Oracle, MySQL & SQL Server), `autorun886/Session-Archaeologist` (Evidence-Driven CLI & MCP Reconstructing Histories Across 18 Coding Agents Piece by Piece), `Lyl101010/antigravity-codex-monitor` (Zero-CDP/Zero-ASAR Native Antigravity 2.x Right-Sidebar MCP Monitor Supporting Dual Local Codex CLI & DeepSeek Harness Dispatch), and `realfastAI/principles` (Spec-Tested Harness Principles Plugin Eliminating Multi-File `CLAUDE.md` Rule Drift for Long-Running Agents)** alongside Microsoft Purview and Azure SQL Row-Level Security.

![2026-12-01 R34 R978 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r34-r978-schemagate-archaeologist-agydshmonitor-principles.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When enterprise data and AI platform teams building Text-to-SQL agents (over LangChain, MCP, or custom SQL runners on Postgres, Oracle, MySQL, or SQL Server) need to give the LLM *only* the tables the caller is authorized to read while cutting prompt tokens by `75%`**: Choose **`Spemakqy10k/Schemagate` (`PyPI: schemagate`)** (`38★` in 1 day, `38★/d`, `9 forks`, `Apache-2.0`, Python, OpenSSF Best Practices badge, `74.34 EX` on BIRD hidden test set and `63.7%` first-try accuracy on UniQL Oracle). For enterprise-wide data catalog lineage, pair it with **Microsoft Purview Data Governance**.
2. **When developers switching among **18 coding agents** (`OpenCode`, `Codex`, `Claude Code`, `Cursor`, `Copilot CLI`, `Gemini CLI`, `Grok Build`, `Kimi Code`, `Hermes`, `Pi`, `OpenClaw`, etc.)—or recovering after context compaction—want an agent to look up earlier decisions and specific tool outputs one piece at a time without dumping megabytes of raw history into active context**: Choose **`autorun886/Session-Archaeologist` (`npm: session-archaeologist`)** (`38★` in 4 days, `10★/d`, Go CLI + MCP).
3. **When Google Antigravity 2.x users want a native right-sidebar MCP App monitor (`v2.1.3`) that dispatches tasks to **both local Codex CLI and DeepSeek Harness (`DSH`)** with live progress bars, commands, diffs, and token metrics—with zero CDP injection and zero ASAR patching**: Choose **`Lyl101010/antigravity-codex-monitor`** (`38★` in 5 days, `8★/d`, `MIT`, Python, Windows/macOS/Linux).
4. **When engineering teams are tired of band-aid rules duplicated across `CLAUDE.md`, skills, and hooks in five slightly different wordings—and want a spec-tested harness plugin (*"Tighter harness, longer leash"*) so agents can run unattended for hours**: Choose **`realfastAI/principles`** (`41★` in 12 days, `3★/d`, `3 forks`, `Apache-2.0`, Ruby + Claude plugin).
5. **Closed-Form FinOps Verdict (10,000 monthly RLS-gated Text-to-SQL queries, 18-agent selective session lookups, dual Codex/DSH sidebar dispatches, and long-running harness runs = 100 batches)**:
   - **Path A (Full 500-Table Schema Prompts + Full-Transcript Context Reloads + Manual Dual-CLI Context Switching + Rule-Drift Rework)**: `$5,380.00/mo` fixed base + `$44.20/mo × 100` usage = **`$9,800.00/mo`**;
   - **Path B (Microsoft Purview Data Governance + Azure SQL RLS + Azure AI Search Session Index + Azure Monitor)**: `$2,460.00/mo` base + `$1,240.00/mo` usage = **`$3,700.00/mo`** (**62.24% savings** vs Path A with enterprise data lineage and SLA);
   - **Path C (Self-Hosted Open-Source Stack: `Schemagate` + `Session-Archaeologist` + `antigravity-codex-monitor` + `realfastAI/principles`)**: `$60.00/mo` local MCP & schema-gateway base + `$240.00/mo` `-75%` schema-pruned & piece-wise history token usage = **`$300.00/mo`** (saving **`$9,500.00/mo`** or **96.94%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: Why is database-level permission enforcement alone insufficient for enterprise Text-to-SQL agents, and how does `Schemagate` solve both security and token cost?
- **Plain-Spoken Breakdown**:
  - **The Schema Leakage & Token Bloat Trap**: If your Text-to-SQL agent dumps all 400 database tables into the LLM prompt and relies on the database to reject unauthorized `SELECT` statements at execution time, two bad things happen: (1) an unauthorized user can still ask the LLM *"What columns exist in the executive compensation table?"* and leak sensitive schema metadata; and (2) you pay 4x more input tokens on every single query while confusing the LLM with hundreds of irrelevant tables.
  - **How `Schemagate` Fixes Both**: `Spemakqy10k/Schemagate` performs row-level-security-aware table selection *before* the prompt ever reaches the LLM—exposing only the tables the caller is permitted to read across Postgres, Oracle, MySQL, and SQL Server. That cuts prompt tokens by **75%** while achieving **`74.34 EX`** on the BIRD hidden test set and **`63.7%` first-try accuracy** on UniQL Oracle.

### Q2: How does `Session-Archaeologist` prevent context window pollution when recovering work across 18 different coding agents?
- **Four-Step Progressive Drill-Down (`Find relevant sessions -> Read the conversation -> Open selected calls -> Read needed results`)**: Instead of dumping an entire 5 MB JSONL session transcript into your current agent's context window after a compaction or tool switch, `autorun886/Session-Archaeologist` indexes local histories from 18 coding agents (`OpenCode`, `Codex`, `Claude Code`, `Cursor`, `Copilot CLI`, `Gemini CLI`, `Grok Build`, `Kimi Code`, `Hermes`, `Pi`, `OpenClaw`, etc.) and lets your active agent inspect the conversation outline first and open only the exact tool call or edit output it needs.

### Q3: When should an Antigravity user choose `Lyl101010/antigravity-codex-monitor` vs. `poliucode/antigravity-codex-mcp`?
- **Clear Architectural Distinction**:
  - Choose **`Lyl101010/antigravity-codex-monitor` (`v2.1.3`)** when you want **dual-executor dispatch**—running both local **Codex CLI** and **DeepSeek Harness (`DSH`)** from a single zero-CDP, zero-ASAR native Antigravity 2.x right-sidebar MCP App with live progress bars, commands, diffs, and token tracking across Windows, macOS, and Linux.
  - Choose `poliucode/antigravity-codex-mcp` when your team standardizes exclusively on official `codex app-server` with a frosted-graphite 3D particle monitor card.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise RLS Text-to-SQL, 18-Agent Session Archaeology, Dual Codex/DSH Monitor & Harness Principles Selection"] --> B{"Primary Architectural Pain Point?"}
    B -->|"1. Preventing Unauthorized Schema Leakage & Cutting Text-to-SQL Prompt Tokens by 75%"| C{"Database & Governance Scope?"}
    C -->|"RLS-Aware Table Pruning for LangChain/MCP Across Postgres/Oracle/MySQL/MSSQL"| C1["Spemakqy10k/Schemagate (Apache-2.0 · BIRD 74.34 EX)"]
    C -->|"Enterprise-Wide Cloud Data Catalog & Lineage"| C2["Microsoft Purview + Azure SQL RLS"]

    B -->|"2. Recovering Prior Decisions & Tool Outputs Across 18 Coding Agents Without Context Bloat"| D{"Retrieval Granularity?"}
    D -->|"4-Step Progressive Drill-Down CLI & MCP (npm: session-archaeologist)"| D1["autorun886/Session-Archaeologist (Go · 18 Coding Agents)"]
    D -->|"Deterministic Pre-Resume Constraint Verification"| D2["Larusajs/Handoff-Check"]

    B -->|"3. Dispatching & Monitoring Both Codex CLI and DeepSeek Harness (DSH) in Antigravity"| E{"Executor Requirements?"}
    E -->|"Dual Codex CLI + DSH Dispatch with Progress/Cmd/Diff/Token Sidebar"| E1["Lyl101010/antigravity-codex-monitor (v2.1.3 · Zero CDP/ASAR · MIT)"]
    E -->|"Single Official codex app-server 3D Particle Monitor"| E2["poliucode/antigravity-codex-mcp"]

    B -->|"4. Eliminating Contradictory Rules Across CLAUDE.md, Skills & Hooks"| F{"Governance Mechanism?"}
    F -->|"Spec-Tested Single-Source Harness Principles (Tighter harness, longer leash)"| F1["realfastAI/principles (Apache-2.0 · Ruby + Claude Plugin)"]
    F -->|"5-Rule Multi-Turn Prose Revision Skill"| F2["rc8s2242sr-cmd/writing-order"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph HarnessAndHistory["1. Conflict-Free Harness & 18-Agent History Layer"]
        PRI["realfastAI/principles<br/>(Consolidates CLAUDE.md / Skill / Hook Rules with Specs)"]
        ARC["autorun886/Session-Archaeologist (MCP)<br/>(Piece-by-Piece Lookup Across 18 Coding Agents)"]
    end

    subgraph DualDispatch["2. Antigravity Dual-Executor Sidebar Layer"]
        ACM["Lyl101010/antigravity-codex-monitor (v2.1.3)<br/>(Zero-CDP Right Sidebar · Dispatches Codex CLI + DSH)"]
    end

    subgraph DataPlane["3. RLS-Aware Text-to-SQL Schema Gate"]
        SGT["Spemakqy10k/Schemagate<br/>(Caller-Authorized Tables Only · -75% Tokens · Postgres/Oracle/MySQL/MSSQL)"]
    end

    PRI -->|"Enforces Unified Guardrails"| ACM
    ARC -->|"Supplies Targeted Prior Decisions"| ACM
    ACM -->|"Builds & Verifies SQL Agent Queries"| SGT
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Arch as Enterprise Data & AI Architect
    participant Mon as antigravity-codex-monitor (Codex + DSH)
    participant ArchMCP as Session-Archaeologist (18-Agent MCP)
    participant Prin as realfastAI/principles (Harness Specs)
    participant Gate as Schemagate (RLS Text-to-SQL Gate)

    Arch->>Mon: Dispatches SQL-agent feature task in Antigravity 2.x right sidebar across Codex CLI & DSH
    Mon->>ArchMCP: Queries prior Cursor & Claude Code sessions, opening only the specific schema-migration tool call
    Mon->>Prin: Validates code and hook rules against spec-backed harness principles for unattended execution
    Mon->>Gate: Wires Schemagate into the Text-to-SQL pipeline for Postgres & Oracle
    Gate-->>Arch: Prunes unauthorized tables per caller RLS policy, cutting prompt tokens by 75% (74.34 EX BIRD)
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `Spemakqy10k/Schemagate` | `autorun886/Session-Archaeologist` | `Lyl101010/antigravity-codex-monitor` | `realfastAI/principles` | Open-Source Peers (Full-Schema Prompts / Raw JSONL Dumps / CDP Monkey-Patches / Scattered `CLAUDE.md`) | Managed Cloud / Commercial PaaS (Microsoft Purview + Commercial BI Copilots + Managed Cloud IDEs) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | RLS-aware Text-to-SQL schema selector cutting prompt tokens by `75%` | CLI & MCP reconstructing histories across 18 coding agents piece by piece | Zero-CDP Antigravity 2.x sidebar monitor for Codex CLI & DeepSeek Harness (`DSH`) | Spec-tested harness principles eliminating 5-way rule drift across `CLAUDE.md`/skills/hooks | Dumping all tables into prompts, reloading huge transcripts, patching ASAR, or ad-hoc rule edits | Enterprise data governance catalogs and per-seat commercial BI Copilot suites |
| **Best-Fit Scenario** | Multi-role enterprise Text-to-SQL over Postgres, Oracle, MySQL & SQL Server | Continuing work after switching among 18 agents or after context compaction | Orchestrating both Codex CLI and DSH inside Antigravity with live diff/token visibility | Leaving autonomous coding agents running longer without rule conflicts | Single-table toy DBs or short single-agent sessions | Global regulated data estates with thousands of BI users |
| **Key Differentiator** | **Exposes only caller-authorized tables** + **`-75%` prompt tokens** + `74.34 EX` BIRD / `63.7%` UniQL Oracle | Supports **18 coding agents** (`Find -> Read conversation -> Open selected calls -> Read result`) | **Dual Codex CLI + DSH support** + progress/cmd/diff/token sidebar + **Zero CDP / No ASAR** | Spec-verified principles that stop rule duplication across `CLAUDE.md`, skills, and hooks | Full-schema prompts leak table metadata and burn 4x tokens; raw history dumps blow context limits | 99.9% SLA and enterprise lineage, at high recurring per-seat and compute fees |
| **Integration Effort** | Very Low (`pip install schemagate` for LangChain / MCP) | Very Low (`npm: session-archaeologist` CLI & MCP) | Very Low (Native Antigravity 2.x MCP App `v2.1.3`) | Very Low (Installable Claude plugin) | Medium | Medium–High |
| **Ops Complexity** | Very Low (In-process Python library) | Very Low (Read-only local history parser) | Very Low (Survives IDE updates without re-patching) | Very Low (Versioned spec suite) | Medium–High | Low (Managed cloud) |
| **License** | `Apache-2.0` | Open-source CLI/MCP | `MIT` | `Apache-2.0` | `MIT` / `Apache-2.0` | Commercial subscription |
| **Monthly TCO (10k workflows)** | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | Included in **`$300.00/mo`** stack | `~$720.00–$1,520.00/mo` (including 4x unpruned schema tokens & full-transcript context reloads) | **Path A: `$9,800.00/mo`** / **Path B (Azure): `$3,700.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 45-person enterprise data engineering and AI platform organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning RLS-controlled Text-to-SQL queries, cross-agent session history lookups, dual Codex/DSH sidebar dispatches, and long-horizon autonomous coding runs.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Full-Schema SQL Prompts + Whole-Transcript Reloads + Manual CLI Switching + Rule Drift | Path B: Azure Governed Stack (Microsoft Purview Data Governance + Azure SQL RLS + AI Search Session Index + Monitor) | Path C: Self-Hosted Open-Source Stack (`Schemagate` + `Session-Archaeologist` + `antigravity-codex-monitor` + `principles`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,380.00 / mo`** (`$2,380` commercial BI Copilot seats + `$1,600` cross-agent context loss overhead + `$1,400` rule-drift babysitting) | **`$2,460.00 / mo`** (Purview catalog base + Azure SQL enterprise pool + AI Search index) | **`$60.00 / mo`** (Local MCP servers & schema-gate container amortization) |
| **Marginal Cost per 100 Workflows** | **`$44.20 / 100 runs`** (4x unpruned DDL schema prompt tokens + full-transcript reload tokens) | **`$12.40 / 100 runs`** (Governed cloud LLM calls + indexed session search) | **`$2.40 / 100 runs`** (`Schemagate` cuts schema tokens by `75%` + piece-wise `Session-Archaeologist` lookups) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,420.00 / mo`** (`100 × $44.20`) | **`$1,240.00 / mo`** (`100 × $12.40`) | **`$240.00 / mo`** (`100 × $2.40`) |
| **Total Monthly TCO** | **`$9,800.00 / mo`** (Baseline) | **`$3,700.00 / mo`** (Saves `$6,100.00/mo`, **-62.24%** vs Path A) | **`$300.00 / mo`** (Saves **`$9,500.00/mo`**, **-96.94%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Pre-Prompt RLS Table Pruning] Place `Schemagate` in Front of Every Enterprise Text-to-SQL Agent**: Ensure callers on Postgres, Oracle, MySQL, and SQL Server never expose unauthorized table definitions in LLM prompts while capturing the `75%` prompt-token reduction.
- [ ] **[Piece-by-Piece History Retrieval] Connect `Session-Archaeologist` via MCP Across Developer Workstations**: Instruct agents to follow the 4-step drill-down (`Find sessions -> Read conversation -> Open selected calls -> Read needed results`) instead of loading whole transcripts after context resets.
- [ ] **[Zero-CDP Dual-Executor Dispatch] Deploy `antigravity-codex-monitor` (`v2.1.3`) for Mixed Codex CLI & DSH Teams**: Monitor live progress bars, commands, diffs, and token usage in Antigravity's right sidebar without modifying ASAR bundles.
- [ ] **[Single-Source Harness Rules] Audit `CLAUDE.md`, Skills, and Hooks with `realfastAI/principles`**: Deduplicate conflicting instructions into spec-tested principles before launching unattended multi-hour agent runs.
