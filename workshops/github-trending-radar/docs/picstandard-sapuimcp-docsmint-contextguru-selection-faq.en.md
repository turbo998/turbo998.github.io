# Provenance & Intent Contracts Gate (`pic-standard/pic-standard`), `22s / $0.0053` SAP GUI/Fiori Screen MCP (`DidroAI/sap-ui-mcp`), GraphRAG Knowledge Base MCP (`HiAi-gg/docsmint`) & `15–35%` Cost-Saving Go Context Optimizer (`rossoctl/context-guru`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 34 / Cumulative Round `R1054`)
> **Covered Repositories**: [`pic-standard/pic-standard`](https://github.com/pic-standard/pic-standard) (**`★ 74`**, `48 forks`, `Apache-2.0`, Python, `pypi/pic-standard`, Sigstore + SSH signed releases, OpenSSF Best Practices certified, `DOI: 10.5281/zenodo.18725562`: **PIC Standard [Provenance & Intent Contracts]**—an open standard and pre-execution verification gate requiring AI agents to declare their intent, source provenance, and cryptographically verified evidence before making payments, exporting sensitive data, or deleting resources) · [`DidroAI/sap-ui-mcp`](https://github.com/DidroAI/sap-ui-mcp) (**`★ 73`**, `17 forks`, `MIT`, TypeScript, `npm/sap-ui-automation` + Chrome Web Store extension: MCP server, CLI, and SDK for Claude Code, Codex, Cursor, and Copilot on **SAP GUI for HTML [Web GUI], SAP Fiori, and SAP GUI for Windows**, reading SAP's native control model as one compact line per control [`ctxtVBAK-AUART`] with delta-only screen updates—averaging **`22 seconds, $0.0053, and 208k tokens` across 104 matched Web GUI runs** [`anonymized_reported`, `independently_reproduced=false`]) · [`HiAi-gg/docsmint`](https://github.com/HiAi-gg/docsmint) (**`★ 72`**, `6 forks`, `Apache-2.0`, TypeScript, Bun 1.4 + Svelte 5, listed on the Official MCP Registry, Glama, and HOL Registry: open-source knowledge base uniting **rich-text editing, hybrid search, GraphRAG, and MCP/REST/SDK/CLI** access, self-hostable via Docker) · [`rossoctl/context-guru`](https://github.com/rossoctl/context-guru) (**`★ 78`**, `26 forks`, `Apache-2.0`, Go `1.26`: provider-agnostic context-engineering engine that cuts agent API costs by **`15–35%`** [`anonymized_reported`, `independently_reproduced=false`] via default lossless cache management [`15–20%` savings by splitting volatile tails off system prompts and keeping prompt caches warm] plus optional compaction [`5–10%`], MCP/skill tool search [`2–5%`], and smaller tool outputs [`~1%`])
> **Core Enterprise Scenarios**: Enterprise ERP automation, AI security governance, knowledge management, and FinOps teams face four operational bottlenecks: **(1) screenshot- or raw-HTML-based agents failing to identify SAP GUI/Fiori fields (`VA01` sales orders) while burning minutes and excessive vision tokens; (2) agents executing irreversible actions (payments, data exports, deletions) without cryptographic proof connecting the action intent to trusted source evidence; (3) volatile timestamps or dynamic tails in system prompts invalidating the entire LLM prompt cache on every turn; and (4) static wikis that lack GraphRAG concept linking and native MCP access**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To enforce a cryptographic verification gate before high-impact tool calls—requiring the agent to prove its intent, source provenance, and supporting evidence against your trusted keys** ➔ Select **[`pic-standard/pic-standard`](https://github.com/pic-standard/pic-standard) (`★ 74`, `48 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Shipped with Sigstore + SSH release signatures and an OpenSSF Best Practices badge (`DOI: 10.5281/zenodo.18725562`), PIC intercepts high-impact tool proposals (payments, exports, deletions) and verifies that the declared intent and supporting evidence match your policy and trusted cryptographic keys before execution.
2. **To let Claude Code, Codex, Cursor, or Copilot interact with SAP GUI for HTML (Web GUI), SAP Fiori, and SAP GUI for Windows using SAP's native control IDs and delta-only updates (averaging `22s` and `$0.0053` per run across 104 trials)** ➔ Select **[`DidroAI/sap-ui-mcp`](https://github.com/DidroAI/sap-ui-mcp) (`★ 73`, `17 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Instead of guessing from screenshots or raw DOM trees, `sap-ui-mcp` outputs one concise line per SAP control (e.g., `ctxtVBAK-AUART field Order Type = "OR" (edit)`) and sends only what changed after each action.
3. **To cut agent API token costs by `15–35%` by keeping prompt caches warm, splitting volatile tails off system prompts (`15–20%` lossless default savings), and enabling MCP tool search and smart compaction** ➔ Select **[`rossoctl/context-guru`](https://github.com/rossoctl/context-guru) (`★ 78`, `26 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Written in Go `1.26` under the "Carry Less, Pay Less" principle—its default mode never trims content, saving `15–20%` purely by preserving prompt-cache hits, while opt-in compaction (`5–10%`), MCP/skill search (`2–5%`), and output trimming (`~1%`) unlock up to `35%` total savings.
4. **To self-host an `Apache-2.0` knowledge base with rich-text editing, hybrid search, GraphRAG concept linking, and an Official MCP Registry server** ➔ Select **[`HiAi-gg/docsmint`](https://github.com/HiAi-gg/docsmint) (`★ 72`, `6 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Built on Bun 1.4, TypeScript 6.x, and Svelte 5.x (`vgalibov/docsmint` Docker image), giving both human teams and AI agents unified access to concept-linked documentation over MCP, REST, SDK, and CLI.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component `PIC Standard` evidence gate, `SAP UI MCP`, `DocsMint` GraphRAG & `context-guru` cache optimizer stack (Path C), Cloud Managed RPA & Search PaaS (SAP Build Process Automation + Azure AI Search + Azure API Management, Path B), and commercial RPA bots + uncached vision/DOM agents (Path A)?

- **Four-Layer Open-Source Cache Optimization, GraphRAG Knowledge, Cryptographic Intent Gate & Native SAP Screen Automation Stack (Path C)**:
  1. **Prompt-Cache Optimization & Context Engineering Layer (`-15%` to `-35%` API Cost) ➔ `rossoctl/context-guru`**: Splits volatile tails off system prompts to keep prompt caches warm and searches MCP/skill tools on demand.
  2. **Hybrid Search & GraphRAG Knowledge Base MCP Layer ➔ `HiAi-gg/docsmint`**: Serves standard operating procedures and domain knowledge to agents via Docker self-hosting and Official MCP Registry tools.
  3. **Cryptographic Provenance & Intent Contract Verification Layer ➔ `pic-standard/pic-standard`**: Verifies action proposals, source provenance, and signed evidence against trusted keys before high-impact tool execution.
  4. **Native SAP GUI / Web GUI / Fiori Screen Automation Layer ➔ `DidroAI/sap-ui-mcp`**: Drives SAP transactions (such as `VA01`) via compact control lines and delta updates (`22s / $0.0053` mean across 104 runs).
- **When to choose Cloud Managed RPA & Search PaaS (Path B)?**
  - Choose **SAP Build Process Automation + Azure AI Search + Azure API Management** when your enterprise only runs rigid, pre-recorded cloud macros without interactive coding/operations agents (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your organization needs **interactive `22s / $0.0053` SAP GUI/Fiori agent automation (`sap-ui-mcp`), cryptographic pre-execution evidence contracts (`pic-standard`), `15–35%` LLM API cost reduction (`context-guru`), and self-hosted GraphRAG documentation over MCP (`docsmint`)**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four tools work together in an enterprise ERP and operations workflow?

1. **Stage 1 — Lossless Prompt-Cache Optimization (`context-guru`)**:
   - Route agent API traffic through `rossoctl/context-guru` to separate volatile prompt tails from static prefixes and search MCP tools dynamically, cutting token bills by `15–35%`.
2. **Stage 2 — GraphRAG Policy Retrieval & Cryptographic Intent Verification (`DocsMint` + `PIC Standard`)**:
   - Retrieve order-processing policies and approval evidence from `DocsMint`'s GraphRAG MCP server, then validate the proposed ERP transaction through `pic-standard` against your organization's trusted cryptographic keys.
3. **Stage 3 — Delta-Driven SAP Screen Execution (`SAP UI MCP`)**:
   - Execute the approved SAP transaction (e.g., `VA01` in SAP Web GUI, Fiori, or SAP GUI for Windows) via `DidroAI/sap-ui-mcp`, interacting directly with SAP control IDs (`ctxtVBAK-AUART`) in ~22 seconds.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Gate All Mutating SAP & Financial Actions Behind `PIC Standard` Contracts**: Never allow an agent to commit a final SAP order save or financial transfer in `DidroAI/sap-ui-mcp` without first passing a `pic-standard` verification check tying the action intent to cryptographically signed source evidence.
  2. **Start with `context-guru`'s Default Lossless Cache Mode Before Enabling Compaction**: Because `rossoctl/context-guru`'s default "Pay Less" mode (`15–20%` savings) only optimizes cache alignment without altering message content, enable it first across all enterprise agents and opt into "Carry Less" compaction selectively.
  3. **Enforce Least-Privilege SAP Roles (`PFCG`) for `SAP UI MCP` Sessions**: Scope the SAP user account driving `sap-ui-mcp` strictly to authorized transaction codes and test systems before production rollout.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 34 (R1054) PIC-Standard + SAP-UI-MCP + DocsMint + Context-Guru Architecture](../../../assets/github-ai-radar-2026-12-06-r34-r1054-picstandard-sapuimcp-docsmint-contextguru.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise PIC Evidence Gate, SAP GUI/Fiori MCP, DocsMint GraphRAG & Context-Guru Optimizer Selection"] --> B{"What is your primary ERP automation, pre-execution safety or token-cost bottleneck?"}
    B -- "Rigid pre-recorded macros & cloud search PaaS" --> C["Select Cloud Managed PaaS<br/>(SAP Build Process Automation + Azure AI Search)"]
    B -- "Need cryptographic proof of intent, provenance & evidence before high-impact agent tool calls" --> D["Select pic-standard/pic-standard<br/>(Apache-2.0 · ★74 · 48 Forks · Sigstore+SSH Signed + OpenSSF Badge + DOI)"]
    B -- "Need AI agents to drive SAP Web GUI, Fiori & Windows GUI via native control IDs & deltas (22s / $0.0053)" --> E["Select DidroAI/sap-ui-mcp<br/>(MIT · ★73 · 104-Run Pilot Mean: 22s, $0.0053, 208k Tokens)"]
    B -- "Need an Apache-2.0 self-hosted knowledge base with rich text, hybrid search, GraphRAG & Official MCP" --> F["Select HiAi-gg/docsmint<br/>(Apache-2.0 · ★72 · Bun 1.4 + Svelte 5 · Docker Self-Host + MCP/REST/SDK/CLI)"]
    B -- "Need to cut agent API token bills by 15-35% via prompt-cache tail splitting & MCP tool search" --> G["Select rossoctl/context-guru<br/>(Apache-2.0 · ★78 · 26 Forks · Go 1.26 · Default Cache Optimization + Compaction)"]
```

### 3.2 End-to-End Enterprise Cache Optimizer, GraphRAG, PIC Evidence Gate & SAP Screen Automation Architecture

```mermaid
flowchart LR
    subgraph CostGateway["1. Prompt-Cache & Context Optimization Layer (-15~35%)"]
        CG["rossoctl/context-guru (Apache-2.0 · ★78 · Go 1.26)<br/>Volatile-Tail Split for Cache Hits · MCP Tool Search · Smart Compaction"]
    end

    subgraph KnowledgePIC["2. GraphRAG Knowledge & PIC Cryptographic Gate Layer"]
        CG --> DM["HiAi-gg/docsmint (Apache-2.0 · ★72)<br/>Hybrid Search + GraphRAG + Official MCP Registry Server"]
        DM --> PIC["pic-standard/pic-standard (Apache-2.0 · ★74 · 48 Forks)<br/>Provenance & Intent Contracts · Trusted-Key Evidence Verification"]
    end

    subgraph SAPScreen["3. SAP GUI / Web GUI / Fiori Native Screen Layer"]
        PIC --> SAP["DidroAI/sap-ui-mcp (MIT · ★73)<br/>1 Line per Control (ctxtVBAK-AUART) + Delta Updates · 22s / $0.0053"]
    end
```

### 3.3 `context-guru` Cache Hit, `DocsMint` GraphRAG Lookup, `PIC Standard` Evidence Verification & `SAP UI MCP` Execution Sequence

```mermaid
sequenceDiagram
    participant Ops as Operations / ERP Specialist
    participant Guru as rossoctl/context-guru (Go Cache Optimizer)
    participant Mint as HiAi-gg/docsmint (GraphRAG MCP)
    participant PIC as pic-standard (Intent & Evidence Gate)
    participant SAP as DidroAI/sap-ui-mcp (SAP GUI/Fiori MCP)

    Ops->>Guru: 1. Submit SAP sales-order request; context-guru preserves prompt cache (-15% to -35% cost)
    Guru->>Mint: 2. Retrieve customer credit policy & SOP via DocsMint GraphRAG MCP
    Mint->>PIC: 3. Verify action intent, source provenance & signed evidence against trusted keys
    PIC->>SAP: 4. Execute VA01 fields over sap-ui-mcp with delta-only screen updates (~22s, $0.0053)
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `pic-standard/pic-standard` (`48 forks`) | `DidroAI/sap-ui-mcp` (`★ 73`) | `HiAi-gg/docsmint` (`★ 72`) | `rossoctl/context-guru` (`★ 78`) | Cloud Managed PaaS (`SAP Build + Azure Search`) | Commercial RPA + Vision/DOM Guessing (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Cryptographic pre-execution gate verifying intent, provenance & evidence | Native SAP GUI, Web GUI & Fiori MCP server, CLI & SDK | Self-hosted `Apache-2.0` GraphRAG & hybrid-search knowledge base MCP | Provider-agnostic Go context & prompt-cache optimizer (`-15–35%` cost) | Cloud RPA bot suite & managed search service | Per-bot commercial RPA + slow screenshot SAP agents + uncached tokens |
| **Key Quantified Metric** | **`48 forks`; `Apache-2.0`; Sigstore+SSH signed; OpenSSF badge; `>=80%` cov** | **`MIT`; `22s`, `$0.0053` & `208k` tokens mean across `104` Web GUI runs** | **`Apache-2.0`; Official MCP Registry + Glama + HOL; GraphRAG + Docker** | **`26 forks`; Go `1.26`; saves `15–35%` API cost (`15–20%` from cache alone)** | Managed cloud SLAs & vendor support | Brittle SAP DOM selectors, unverified high-risk tool calls & cache misses |
| **Best-Fit Scenario** | Enforcing cryptographic evidence contracts before payments, exports or deletes | Automating SAP GUI for Windows, Web GUI & Fiori screens from coding agents | Unifying human rich-text docs and agent GraphRAG retrieval over MCP | Slashing Claude Code & enterprise agent token bills without losing accuracy | Rigid pre-recorded cloud workflows | Legacy screen-scraping bots & manual SAP data entry |
| **License** | `Apache-2.0` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` Docker/proxy node + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` RPA/tokens + `42.5h` selector rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `pic-standard/pic-standard` (`★ 74`, `48 forks`, `Apache-2.0`), `DidroAI/sap-ui-mcp` (`★ 73`, `17 forks`, `MIT`), `HiAi-gg/docsmint` (`★ 72`, `6 forks`, `Apache-2.0`), and `rossoctl/context-guru` (`★ 78`, `26 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: The `22 seconds`, `$0.0053`, and `208k tokens` averages across 104 matched Web GUI runs for `DidroAI/sap-ui-mcp`, and the `15–35%` API cost savings breakdown for `rossoctl/context-guru` (`15–20%` smart cache management, `5–10%` compaction, `2–5%` tool search, `~1%` smaller tool outputs), are cited from their respective upstream READMEs and have not been independently re-run in this worktree.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise SAP operations, AI security governance, and platform FinOps team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial SAP RPA Seats, Unoptimized Token Spend & Wiki SaaS | Monthly SAP Selector Debugging, Cache-Miss Triage & High-Risk Audit Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial SAP RPA + Screenshot/DOM Guessing + Uncached Token Spend** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`SAP Build + Azure AI Search + APIM`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`pic-standard` + `sap-ui-mcp` + `docsmint` + `context-guru`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Cryptographic Intent & Evidence Gate with `PIC Standard`]** Require `pic-standard/pic-standard` verification against trusted keys before executing any mutating SAP, payment, data-export, or deletion tool call.
- [ ] **[Scoped SAP `PFCG` Roles for `SAP UI MCP`]** Restrict the SAP credentials used by `DidroAI/sap-ui-mcp` to authorized transaction codes and verify delta screen state before committing transactions.
- [ ] **[Self-Hosted Docker & GraphRAG Sync in `DocsMint`]** Deploy `HiAi-gg/docsmint` (`Apache-2.0`) on internal Docker infrastructure and expose verified SOPs over its MCP endpoint.
- [ ] **[Default Lossless Cache Optimization in `context-guru`]** Roll out `rossoctl/context-guru` with its default lossless prompt-cache management (`15–20%` savings) first, then enable MCP tool search and compaction as needed.
- [ ] **[100% Permissive License Stack]** All four repositories are `Apache-2.0` (`pic-standard`, `docsmint`, `context-guru`) or `MIT` (`sap-ui-mcp`).
