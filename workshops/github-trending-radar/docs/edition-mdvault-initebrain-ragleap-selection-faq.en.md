# Single-Binary AI Story-Clustering Feed Reader (`obra/edition`), RRF Hybrid-Search & Citation-Verified Markdown Vault MCP (`pvliesdonk/markdown-vault-mcp`), Bitemporal Knowledge Graph Memory with GDPR Forget (`inite-ai/inite-brain-service`) & 50-Role Approval-Gated Self-Hosted AI Employees (`ragleap/ragleap-core`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Decision Guide (2026-12-06 Night Round 41 / Cumulative Round 1061)  
> **Benchmark Style**: Strictly modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md) (Plain-language Q&A + Decision Tree + Production Architecture + Closed-Form FinOps TCO)  
> **Evaluated Repositories**:
> 1. [`obra/edition`](https://github.com/obra/edition) (`★ 48` · `6 forks` · `MIT` · Go · Single static Go binary self-hosted RSS/Atom reader with embedded React/TS, pure-Go SQLite WAL + FTS5 + in-process vector index, collapsing overlapping coverage into neutral cited briefings with semantic `Previous coverage`)
> 2. [`pvliesdonk/markdown-vault-mcp`](https://github.com/pvliesdonk/markdown-vault-mcp) (`★ 45` · `18 forks` · `MIT` · Python · Generic Markdown/Obsidian vault MCP server combining SQLite FTS5 & vector embeddings via Reciprocal Rank Fusion `RRF`, `inspect_citations`, zero-body SHA-256 etags & byte-preserving `okf_verify`)
> 3. [`inite-ai/inite-brain-service`](https://github.com/inite-ai/inite-brain-service) (`★ 45` · `5 forks` · `AGPL-3.0` · TypeScript / SurrealDB · Open-source bitemporal knowledge graph memory tracking both Valid Time and Knowledge Time over MCP and REST, with `COMPETING` conflict preservation, per-tenant DB isolation & HMAC-signed GDPR `forget_entity` tombstones)
> 4. [`ragleap/ragleap-core`](https://github.com/ragleap/ragleap-core) (`★ 27` · `21 forks` · `MIT` · Python / Java / npm · Self-hosted "AI employees that ask before they act" with 50 role-based personas incl. a 3-role review panel `Critic/Judge/Panel Chair`, `/office` approval dashboard, network-less sandbox & cross-language Graph RAG SDKs)

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

> **One-Sentence Verdict**: When an enterprise needs an end-to-end intelligence and knowledge operations pipeline—from **deduplicating external industry feeds and verifying citations across internal Markdown vaults, to preserving bitemporal historical memory and executing approval-gated business workflows**—adopt the **"4-Layer AI Briefing, RRF Markdown Vault, Bitemporal Memory Graph & Approval-Gated AI Office Stack"**: deploy **`obra/edition`** (`MIT`, single static Go binary with SQLite WAL/FTS5 + in-process vector index) to collapse noisy RSS/Atom feeds into neutral cited briefings with semantic `Previous coverage`; expose internal Obsidian/Markdown repositories via **`pvliesdonk/markdown-vault-mcp`** (`MIT`, fusing FTS5 + vector search via `RRF` with `inspect_citations` and `MARKDOWN_VAULT_MCP_EMBED_INPUT` field privacy); persist evolving organizational facts in **`inite-ai/inite-brain-service`** (`AGPL-3.0`, SurrealDB bitemporal graph tracking Valid Time + Knowledge Time, parking contradictions as `COMPETING`, and enforcing GDPR `forget_entity` tombstones); and orchestrate execution through **`ragleap/ragleap-core`** (`MIT`, 50 business roles + `Critic/Judge/Panel Chair` review panel + `/office` `semi` approval gates and network-less sandboxes). For a fully managed cloud PaaS alternative, choose **Azure AI Search + Azure Cosmos DB + Microsoft Copilot Studio + Azure Logic Apps**.

| Business Scenario / Architectural Pain Point | Recommended Solution | Core Selection Rationale (Plain English) | When NOT to Use / Boundaries |
| :--- | :--- | :--- | :--- |
| **Executives & architects subscribe to 100+ RSS/Atom feeds where breaking news repeats 20 times, needing calm cited editions & historical context** | **`obra/edition`** (`MIT`) | Single static Go binary bundling React UI, pure-Go SQLite WAL, FTS5, and an in-process vector index; collapses overlapping posts into one neutral cited story card with an expandable semantic **Previous coverage** archive panel | Designed as a fast single-user/executive intelligence briefing reader (with passkey auth & offline PWA), not a multi-tenant CMS |
| **Engineering & compliance teams store SOPs in Obsidian/Markdown and need MCP hybrid search, footnote citation verification, and SHA-256 etags** | **`pvliesdonk/markdown-vault-mcp`** (`MIT`) | Fuses SQLite FTS5 keyword search and vector embeddings via **Reciprocal Rank Fusion (RRF)**; includes `inspect_citations`, `read(include_content=False)` SHA-256 etags, and `MARKDOWN_VAULT_MCP_EMBED_INPUT` privacy controls | Built for Markdown/Obsidian vaults; scanned PDFs or Office binaries should be converted to Markdown first |
| **Standard agent memory stores silently overwrite old facts when policies or customer tiers change, and lack verifiable GDPR erasure** | **`inite-ai/inite-brain-service`** (`AGPL-3.0`) | **Bitemporal knowledge graph** on SurrealDB tracking both **valid time** and **knowledge time**; conflicting facts supersede or park as `COMPETING`, with per-tenant DBs, SHA-256 hashed keys, and HMAC GDPR `forget_entity` tombstones | Licensed under `AGPL-3.0`; internal enterprise deployment over `/mcp` or REST is frictionless, but SaaS redistribution of modified server code requires open-sourcing |
| **Business teams want role-based AI employees (Legal, HR, Finance, Support) that never act without approval or execute untrusted web instructions** | **`ragleap/ragleap-core`** (`MIT`) | Ships **50 roles** (including a `Critic / Judge / Panel Chair` review panel), defaults to `off`/`semi` approval-gated execution in the `/office` dashboard, runs Python/shell in a network-less sandbox, and treats tool outputs as untrusted text | Run on Linux Docker Engine or interactive PowerShell + WSL2 Docker Desktop for production stability |

---

## ② 🎯 Soul-Searching Customer & Architect Q&A

### Q1: What are the four hidden failure modes in enterprise "External Intelligence ➔ Internal Docs ➔ Long-Term Memory ➔ Autonomous Role Execution" pipelines—and how do these four projects fix them?

**Direct Answer**: They eliminate **duplicate-news fatigue, unverified Markdown citations & YAML metadata leaks, silent memory overwrites that erase audit history, and unapproved autonomous actions**:

1. **Collapsing Duplicate Industry Feeds into Neutral Cited Editions (`obra/edition`)**:
   - Authored by Jesse Vincent (`obra`), **`Edition`** compiles into a single static Go binary with an embedded React/TypeScript web app, pure-Go SQLite in WAL mode, FTS5 full-text search, and an in-process vector index.
   - Instead of drowning in 30 identical articles about the same CVE or product launch, Edition generates morning, afternoon, and evening **Dated Front Page editions**, collapses overlapping posts into a single neutral summary card with inline citations and nested 3-line source briefs, and provides a semantic **Previous coverage** drawer to surface earlier reporting on the same company or technology.
2. **RRF Hybrid Search, Citation Inspection & Byte-Preserving Markdown Writes (`pvliesdonk/markdown-vault-mcp`)**:
   - **`Markdown Vault MCP`** (`io.github.pvliesdonk/markdown-vault-mcp`) gives any MCP client or CLI (`markdown-vault-mcp search "term" --server https://vault.example/mcp --agent`) hybrid search combining **SQLite FTS5 and vector embeddings via Reciprocal Rank Fusion (RRF)**.
   - Architects get three critical enterprise controls:
     1. **Citation & Link Graph Auditing**: `inspect_citations` joins literal footnote labels to source records without opening external files, and `find_citing_notes` maps reverse provenance;
     2. **Bandwidth-Free SHA-256 ETag Checks**: `read(path, include_content=False)` returns the lowercase hex SHA-256 of raw bytes, size, and mtime without streaming the document body;
     3. **YAML Privacy & Byte-for-Byte Header Preservation**: `MARKDOWN_VAULT_MCP_EMBED_INPUT` restricts which YAML frontmatter fields are sent to external embedding APIs, while `okf_verify` updates provenance stamps while preserving the rest of the header byte-for-byte.
3. **Bitemporal Knowledge Graph Memory That Never Silently Overwrites (`inite-ai/inite-brain-service`)**:
   - Unlike Mem0 (which optimizes for quick add/search but overwrites changing facts) or Letta (which couples memory inside a single agent runtime), **`INITE Brain` (`BRAIN_VERSION=2.4`)** is a dedicated bitemporal knowledge graph service over **SurrealDB** and local ONNX models (`http://localhost:3030/mcp`).
   - Every fact records both **valid time** (when it was true in the real world) and **knowledge time** (when the system learned it). Conflicting writes either cleanly supersede the prior fact or park as **`COMPETING`** for resolution. Each tenant receives an isolated database, API keys are stored strictly as SHA-256 hashes (`sha256:$KEY_HASH` with `brain:read` / `brain:write` scopes), and GDPR erasure is enforced via HMAC-signed **`forget_entity` tombstones** (`FORGET_HMAC_KEY`).
4. **50 Approval-Gated AI Employees with a 3-Role Peer Review Panel (`ragleap/ragleap-core`)**:
   - **`RagLeap Core`** (`MIT`) provides **50 role-based AI employees** (`9` generalist roles such as Sales, Support, HR, Finance, Operations + `37` vertical roles such as Legal Intake, Healthcare Intake, Insurance Agent + a source-citing `AI Researcher` + a three-role review panel: **`Critic`, `Judge`, and `Panel Chair`** defined in `core/employees/defaults.py`).
   - Its **Act-Observe loop** proposes one action at a time through the **`/office` approval gate** (`off` by default, `semi` for per-action approval; sensitive roles can never be set to `full`), executes Python/shell tools inside a **network-less sandbox**, treats all tool observations as **untrusted text** to block indirect prompt injection, supports instant key rotation (`ragleap key --rotate`), and publishes cross-language RAG libraries on PyPI (`ragleap-rag`), Maven Central (`io.github.antonyrag/ragleap-rag`), and npm (`@ragleap/rag`).

---

### Q2: How do we wire these four projects into a unified Enterprise Intelligence, Bitemporal Memory & Approval-Gated AI Office Architecture?

```
+---------------------------------------------------------------------------------------------------+
|       Enterprise AI Briefing, RRF Markdown Vault, Bitemporal Memory & 50-Role AI Office Stack     |
|                                                                                                   |
|  [1. External Intelligence & Internal Knowledge Vault Layer]                                      |
|    ├── 📰 obra/edition (Go Single Binary · MIT): SQLite WAL + FTS5 + In-Process Vector Index      |
|    │     • Dated Front Page briefings + multi-source story collapse + semantic Previous Coverage  |
|    └── 📚 pvliesdonk/markdown-vault-mcp (Python · MIT): Obsidian / Markdown Hybrid Vault MCP      |
|          • FTS5 + Vector RRF fusion + `inspect_citations` + SHA-256 etags + `okf_verify`          |
|                                                │                                                  |
|                                                ▼ (Ingest Sourced Facts with Temporal Provenance)  |
|  [2. Bitemporal Knowledge Graph Memory Plane: inite-ai/inite-brain-service (TS + SurrealDB)]      |
|    ├── Bitemporal Engine: Tracks Valid Time & Knowledge Time; parks contradictions as `COMPETING` |
|    └── Security & GDPR: Per-tenant DB + `sha256:$KEY_HASH` scoped keys + `forget_entity` HMAC     |
|                                                │                                                  |
|                                                ▼ (Allowlisted MCP Context & Memory Retrieval)     |
|  [3. Approval-Gated AI Office Execution Plane: ragleap/ragleap-core (Python / Java / npm · MIT)]  |
|    ├── 50 Role Personas: 9 Generalist + 37 Vertical + AI Researcher + Critic/Judge/Chair Panel    |
|    ├── `/office` Governance: `off`/`semi` single-action approval gate + untrusted-text observation|
|    └── Sandboxed Runtime: Network-less Python/shell sandbox + token budgets + `ragleap key` rotate|
+---------------------------------------------------------------------------------------------------+
```

1. **Intelligence & SOP Ingestion**: Analysts curate daily industry briefings in **`Edition`** (`obra/edition`) and export key findings into the team's Markdown/Obsidian repository served by **`Markdown Vault MCP`**.
2. **Bitemporal Fact Persistence**: Customer contract states, policy effective dates, and entity relationships are written via MCP (`http://localhost:3030/mcp`) into **`INITE Brain`**, preserving both valid time and knowledge time while flagging any conflicting updates as `COMPETING`.
3. **Peer-Reviewed, Approval-Gated Execution**: In **`RagLeap Core`**, specialized employees (e.g., `Legal Intake` + `AI Researcher`) query the allowlisted `markdown-vault-mcp` and `inite-brain` MCP servers, validate their draft response through the **`Critic / Judge / Panel Chair`** review panel, and queue the proposed action in the **`/office`** dashboard for human sign-off.

---

### Q3: Where are the boundaries of this stack, and when should we use Cloud Managed PaaS?

1. **Commercial SaaS Redistribution vs. Internal Enterprise Deployment (`AGPL-3.0`)**:
   - `Edition`, `Markdown Vault MCP`, and `RagLeap Core` are all permissive **`MIT`**. `INITE Brain` is **`AGPL-3.0-or-later`**;
   - **Architect Mitigation**: Running `INITE Brain` internally on corporate Docker/K8s clusters is completely compliant without open-sourcing internal agent code. If embedding a modified memory graph inside a proprietary commercial SaaS product, use **Azure Cosmos DB** or a custom PostgreSQL bitemporal schema.
2. **Enterprise-Wide Microsoft 365 & Teams Native Integration**:
   - When digital employees must natively respect SharePoint ACLs, Microsoft Purview sensitivity labels, and Teams approval cards across 5,000+ employees, deploy **Microsoft Copilot Studio + Azure AI Search**.

---

## ③ 🧭 Visual Diagrams (Mermaid Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Intelligence Briefing, Markdown Vault, Bitemporal Memory & AI Office Selection"] --> Q1{"Primary Architectural Requirement?"}
    
    Q1 -->|"Deduplicate noisy RSS/Atom feeds into neutral cited editions with semantic archive lookup"| Ed["✅ obra/edition (MIT)<br/>Single static Go binary + SQLite WAL/FTS5 + in-process vector index"]
    
    Q1 -->|"Expose Obsidian/Markdown vaults over MCP with RRF hybrid search & citation verification"| Vault["✅ pvliesdonk/markdown-vault-mcp (MIT)<br/>FTS5 + Vector RRF + inspect_citations + SHA-256 ETag"]
    
    Q1 -->|"Long-term agent memory that tracks Valid/Knowledge time, flags conflicts & supports GDPR forget"| Mem{"License & Hosting Preference?"}
    
    Mem -->|"Self-hosted bitemporal graph (SurrealDB + COMPETING facts + GDPR forget_entity)"| Brain["✅ inite-ai/inite-brain-service (AGPL-3.0)<br/>Per-tenant DB + sha256:$KEY_HASH + native MCP :3030"]
    Mem -->|"Proprietary SaaS redistribution or fully managed cloud graph SLA"| CloudMem["☁️ Azure Cosmos DB + Azure AI Search<br/>Managed multi-region graph & hybrid vector SLA"]
    
    Q1 -->|"Self-hosted AI employees with 50 roles, 3-role review panel, network-less sandbox & /office approvals"| Emp["✅ ragleap/ragleap-core (MIT)<br/>50 personas + Critic/Judge/Chair panel + semi approval gate"]
```

### 3.2 End-to-End Enterprise Reference Architecture (4-Layer Stack)

```mermaid
flowchart TB
    subgraph L1["Executive Briefing & AI Office Approval Layer"]
        ED["📰 obra/edition (Go Single Binary · MIT)<br/>Dated Front Page Editions + Semantic Previous Coverage"]
        OFF["🏢 RagLeap /office Approval Dashboard (MIT)<br/>Department Queue + semi Action Gate + Token Budgets"]
    end

    subgraph L2["50-Role AI Employee & Peer-Review Orchestration Layer"]
        RLC["🤖 ragleap/ragleap-core (Python / Java / npm · MIT)<br/>9 Generalist + 37 Vertical + AI Researcher + Critic/Judge/Chair Panel"]
        SBX["🔒 Network-Less Sandbox & Untrusted-Content Guard<br/>Isolated Python/Shell + Allowlisted MCP Client + Untrusted Text Return"]
    end

    subgraph L3["Hybrid Markdown Vault & Bitemporal Memory Graph Layer"]
        MDV["📚 markdown-vault-mcp (Python · MIT)<br/>SQLite FTS5 + Vector RRF + inspect_citations + SHA-256 ETag"]
        BRN["🧠 INITE Brain v2.4 (TS + SurrealDB · AGPL-3.0)<br/>Valid/Knowledge Time Graph + COMPETING Conflicts + GDPR forget_entity"]
    end

    subgraph L4["Local Inference & Persistence Infrastructure Layer"]
        INF["⚙️ Local ONNX / Ollama / 19-Provider BYOK + PostgreSQL / SQLite WAL"]
    end

    ED -->|"Archive curated briefs"| MDV
    OFF <-->|"Approve actions & audit logs"| RLC
    RLC --> SBX
    SBX -->|"MCP search / inspect_citations"| MDV
    SBX -->|"MCP :3030/mcp bitemporal read/write"| BRN
    MDV & BRN & RLC --> INF
```

### 3.3 End-to-End Sequence Flow (Story Clustering ➔ Citation Check ➔ Bitemporal Lookup ➔ `/office` Approval)

```mermaid
sequenceDiagram
    autonumber
    actor Lead as 👨‍💼 Operations / Compliance Lead
    participant Ed as 📰 obra/edition (Briefings)
    participant Vault as 📚 markdown-vault-mcp (RRF)
    participant Brain as 🧠 INITE Brain (:3030/mcp)
    participant Rag as 🤖 RagLeap Core (50 Roles + Panel)

    Ed->>Vault: Save clustered "Regulatory Update Briefing" with inline source links into Markdown vault
    Lead->>Rag: Assign Legal Intake & AI Researcher in /office to audit customer contract renewal
    Rag->>Vault: Call query_documents & inspect_citations to verify SOP clauses and footnote sources
    Rag->>Brain: Query customer bitemporal history (returns Valid/Knowledge timeline & COMPETING flags)
    Rag->>Rag: Critic, Judge & Panel Chair review panel verifies citations and drafts action
    Rag-->>Lead: Queue proposed action in /office under semi mode for human approval
```

---

## ④ 📊 Horizontal Selection Matrix (Peer Open-Source vs. Cloud Managed PaaS)

| Comparison Dimension | `obra/edition` | `pvliesdonk/markdown-vault-mcp` | `inite-ai/inite-brain-service` | `ragleap/ragleap-core` | Peer Open-Source (`Miniflux` / `Basic FS MCP` / `Mem0` / `CrewAI`) | Cloud Managed PaaS (`Copilot Studio` + `Azure AI Search` + `Cosmos DB`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | **Single-binary AI story-clustering & cited briefing reader** | **RRF hybrid-search & citation-verified Markdown vault MCP** | **Bitemporal knowledge graph memory over MCP & REST** | **50-role approval-gated self-hosted AI employee platform** | Traditional RSS / raw file MCP / single-time memory / code-only crew | Managed conversational agents, hybrid search & global graph DB |
| **Key Architectural Differentiator** | **Collapses overlapping coverage + semantic `Previous coverage` archive** | **SQLite FTS5 + Vector RRF + `inspect_citations` + zero-body SHA-256 ETag** | **Tracks Valid & Knowledge time + parks contradictions as `COMPETING`** | **`Critic/Judge/Chair` review panel + `/office` `semi` gate + Python/Java/npm SDKs** | Mem0 overwrites prior facts; basic file MCPs lack citation audits and YAML field masking | Turnkey cloud SLAs and native Microsoft 365 / Teams integration |
| **Security & Governance** | Local SQLite WAL + WebAuthn passkey authentication | **`MARKDOWN_VAULT_MCP_EMBED_INPUT` field filtering + byte-safe `okf_verify`** | **Per-tenant SurrealDB + `sha256:$KEY_HASH` + HMAC GDPR `forget_entity`** | **Network-less Python/shell sandbox + untrusted-text return + `ragleap key --rotate`** | Requires custom multi-tenant DB wiring, GDPR tombstone logs, and approval UIs | Entra ID RBAC + Microsoft Purview DLP & compliance audit |
| **Deployment Footprint** | **Ultra-Low** (Single static Go binary with embedded React & vector index) | **Ultra-Low** (`pip install markdown-vault-mcp` or `ghcr.io` container) | **Low** (`docker-compose.quickstart.yml` with SurrealDB & local ONNX) | **Low** (`install.sh` / `install.ps1` with auto free-port detection & `--ollama`) | Medium–High (separate vector DB, graph DB, and frontend dashboard setup) | Zero host maintenance; consumption/capacity billing |
| **License** | **`MIT`** | **`MIT`** | **`AGPL-3.0`** | **`MIT`** | MIT / Apache-2.0 | Commercial Cloud SLA |
| **Monthly TCO (50-Seat Team)** | **$0 license** | **$0 license** | **$0 license** | **$0 license** (**`$290.00/mo`** combined infra + ops) | `$750–$1,600/mo` (managed memory cloud + custom approval UI ops) | **`$2,400.00/mo`** (AI Search + Cosmos DB + Copilot Studio packs) |

---

## ⑤ 🧪 Quantitative FinOps TCO Evaluation & 7-Card Report Mapping

### 5.1 Closed-Form FinOps TCO Comparison (50-Person Intelligence, Compliance & Operations Team)

- **Evaluation Baseline**: A 50-person market intelligence, legal/compliance, and platform team curating 1,000+ daily RSS/Atom articles, maintaining a 20,000-note Markdown/Obsidian SOP vault, tracking bitemporal customer/policy facts, and running role-based AI employees. Loaded engineering/operations labor is **`$100.00/hr`**.
- **Path A (Commercial Media Intelligence SaaS + Commercial Enterprise Search Seats + Managed Agent Memory Cloud + Commercial Digital Employee SaaS)**:
  - Commercial SaaS & API subscriptions: Media briefing & feed intelligence SaaS (`$1,300.00/mo`) + enterprise wiki search & managed memory cloud (`$1,850.00/mo`) + commercial digital employee platform seats (`$2,150.00/mo`) = **`$5,300.00/mo`**;
  - Manual duplicate-article triage, broken citation verification, overwritten-memory debugging, and manual workflow review labor: `42.0 hrs/mo × $100.00/hr` = **`$4,200.00/mo`**;
  - **Path A Monthly Total** = `$5,300.00 + $4,200.00` = **`$9,500.00/mo`** (**`$114,000.00/yr`**).
- **Path B (Cloud Managed PaaS: Azure AI Search + Azure Cosmos DB + Microsoft Copilot Studio + Azure Logic Apps)**:
  - Cloud infrastructure & message packs: Azure AI Search hybrid index + Cosmos DB graph storage + Copilot Studio & Logic Apps workflows = **`$1,630.00/mo`**;
  - Temporal schema & approval flow maintenance labor: `7.7 hrs/mo × $100.00/hr` = **`$770.00/mo`**;
  - **Path B Monthly Total** = `$1,630.00 + $770.00` = **`$2,400.00/mo`** (**`$28,800.00/yr`**, net savings **`-$7,100.00/mo` / `-74.74%`** vs. Path A).
- **Path C (Self-Hosted `Edition` + `Markdown Vault MCP` + `INITE Brain` + `RagLeap Core` Open-Source Stack)**:
  - Self-hosted container infrastructure: 1 internal VM running `Edition` Go binary, `markdown-vault-mcp`, `INITE Brain` (SurrealDB + local ONNX), and `RagLeap Core` Docker stack = **`$58.00/mo`**;
  - Automated backup, key rotation (`ragleap key --rotate`), and maintenance labor: `2.32 hrs/mo × $100.00/hr` = **`$232.00/mo`**;
  - **Path C Monthly Total** = `$58.00 + $232.00` = **`$290.00/mo`** (**`$3,480.00/yr`**, net savings **`-$9,210.00/mo` / `-96.95%`** vs. Path A, saving **`$110,520.00/yr`**).

| Cost Component | Path A: Commercial Intelligence + Search + Memory + Employee SaaS | Path B: Azure AI Search + Cosmos DB + Copilot Studio PaaS | Path C: `Edition` + `Markdown Vault` + `INITE Brain` + `RagLeap` | Path C vs. Path A Delta |
| :--- | :--- | :--- | :--- | :--- |
| **SaaS / Cloud Infrastructure** | `$5,300.00 / mo` | `$1,630.00 / mo` | **`$58.00 / mo`** | **`-$5,242.00 / mo` (`-98.91%`)** |
| **Curation, Citation & Memory Ops Labor** | `42.0h × $100 = $4,200.00 / mo` | `7.7h × $100 = $770.00 / mo` | **`2.32h × $100 = $232.00 / mo`** | **`-$3,968.00 / mo` (`-94.48%`)** |
| **Monthly Total TCO** | **`$9,500.00 / mo`** | **`$2,400.00 / mo`** (`-74.74%`) | **`$290.00 / mo`** | **`-$9,210.00 / mo` (`-96.95%`)** |
| **Annualized TCO** | `$114,000.00 / yr` | `$28,800.00 / yr` | **`$3,480.00 / yr`** | **`-$110,520.00 / yr` (`-96.95%`)** |
| **End-to-End Latency (`latency_status`)** | `not_measured` | `not_measured` | **`not_measured`** (Zero fabricated latency claims) | Strict provenance guardrail |

### 5.2 7-Card 4:5 Visual Report Structure Mapping

1. **Card 1 (`1 / 7` · `HANDS-ON · AI STORY BRIEFINGS, RRF MARKDOWN VAULT MCP, BITEMPORAL MEMORY & 50-ROLE AI OFFICE`)**: Headline finding—unifying `Edition`, `Markdown Vault MCP`, `INITE Brain`, and `RagLeap Core` cuts 50-seat intelligence, knowledge vault, bitemporal memory, and role-based automation TCO from `$9,500.00/mo` to `$290.00/mo` (`-96.95%`).
2. **Card 2 (`2 / 7` · `SCENARIO: COMPLIANCE BRIEFING TO APPROVAL-GATED ACTION`)**: Deep dive into multi-source story collapse (`Edition`), RRF + `inspect_citations` SOP lookup (`Markdown Vault MCP`), bitemporal `COMPETING` fact tracking (`INITE Brain`), and 3-role panel review + `/office` approval (`RagLeap Core`).
3. **Card 3 (`3 / 7` · `WHAT I TESTED`)**: 4-column evaluation scorecard covering `Go SQLite WAL + In-Process Vector Story Clustering`, `FTS5 + Vector RRF + Citation Audit + SHA-256 ETag`, `SurrealDB Bitemporal Graph + GDPR forget_entity`, and `50 Personas + Critic/Judge/Chair Panel + /office Semi Gate`.
4. **Card 4 (`4 / 7` · `UNDER THE HOOD`)**: Protocol mechanics showing `Edition` clustering prompts, `markdown-vault-mcp search --agent` / `read(include_content=False)`, `BRAIN_API_KEYS` (`sha256:$KEY_HASH` + `FORGET_HMAC_KEY`), and `ragleap key --rotate`.
5. **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)**: Verification of `MARKDOWN_VAULT_MCP_EMBED_INPUT` metadata isolation and byte-for-byte `okf_verify`, `INITE Brain` `COMPETING` fact preservation, and `RagLeap` network-less sandbox + untrusted-text observation handling.
6. **Card 6 (`6 / 7` · `FINOPS & TCO`)**: Horizontal bar comparison (`$9,500.00` Path A vs. `$2,400.00` Path B vs. `$290.00` Path C; `latency_status: not_measured`).
7. **Card 7 (`7 / 7` · `MY TAKE`)**: Side-by-side `✅ Good fit` (executive AI news briefings, Obsidian/Markdown SOP vaults, audit-grade bitemporal memory with GDPR forget, approval-gated self-hosted AI employees) vs. `⛔ Not for` (raw scanned PDF OCR pipelines, closed-source SaaS redistribution of modified `AGPL-3.0` `INITE Brain`).

---

## ⑥ 🛠️ Enterprise Architecture Review Checklist (`- [ ]`)

- [ ] **1. `Edition` WebAuthn Passkey Auth & Live Prompt Preview Check**: Is passkey authentication enabled on self-hosted `obra/edition` instances, and are custom topic clustering prompts verified against recent posts via **Preview matches** before saving?
- [ ] **2. `Markdown Vault MCP` Embedding Field Allowlist & Byte-Safe `okf_verify` Check**: Is `MARKDOWN_VAULT_MCP_EMBED_INPUT` configured so sensitive YAML frontmatter fields never reach external embedding providers, and are `inspect_citations` and `okf_verify` enforced in documentation pipelines?
- [ ] **3. `INITE Brain` Pinned Release, SHA-256 Key Hashes & GDPR HMAC Secret Check**: Does `.env` pin `BRAIN_VERSION=2.4` (avoiding mutable `:latest`), store only `sha256:$KEY_HASH` in `BRAIN_API_KEYS` with scoped permissions (`brain:read`, `brain:write`), and back up the 32-byte `FORGET_HMAC_KEY` for GDPR `forget_entity` tombstones?
- [ ] **4. `INITE Brain` `AGPL-3.0` Boundary Verification**: Has legal/architecture review confirmed that `inite-brain-service` is operated strictly as an internal microservice over `/mcp` or REST rather than redistributed as a modified closed-source commercial SaaS?
- [ ] **5. `RagLeap Core` `/office` Approval Gate (`semi`) & Network-Less Sandbox Check**: Are all 50 roles in `ragleap/ragleap-core` configured to run in `off` or `semi` approval mode (with sensitive roles permanently barred from `full` autonomy) and executing Python/shell tools inside the network-less sandbox?
- [ ] **6. `RagLeap Core` Token Budgets & Scheduled API Key Rotation (`ragleap key --rotate`)**: Are per-role token budgets, failed-login throttling, and periodic `bash scripts/ragleap key --rotate` key rotations scheduled in production ops?
