# 🏆 R1035 Milestone: Entra-SSO Enterprise Search Server (`codelibs/fess`), COM-Free Multi-Format Office MCP (`EvotecIT/OfficeIMO`), 100k-Connection MCP Integration Platform (`metorial/metorial-platform`) & Access-Controlled Text-to-SQL Schema Gate (`stephenjc0/Schemagate`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 15 / 🏆 **Cumulative Round `R1035` Milestone**)
> **Covered Repositories**: [`codelibs/fess`](https://github.com/codelibs/fess) (**`★ 1,160`**, `182 forks`, `Apache-2.0`, Java `21+` + OpenSearch: self-hosted enterprise search server with browser-based administration, built-in crawlers for web sites, file systems, and databases indexing Microsoft Office, PDF, and ZIP archives, **role- and permission-based search result filtering**, SSO via LDAP/OIDC/SAML/SPNEGO/**Microsoft Entra ID**, and 20+ languages) · [`EvotecIT/OfficeIMO`](https://github.com/EvotecIT/OfficeIMO) (**`★ 761`**, `88 forks`, `MIT`, C#/.NET, NuGet, PowerShell `PSWriteOffice`, CLI, and MCP server `officeimo mcp serve --stdio`: COM-free .NET libraries and tools that create, edit, read, and convert **Word, Excel, PowerPoint, PDF, Visio, Project, Access, OpenDocument, Apple iWork, email, Markdown, and HTML** without Microsoft Office installed) · [`metorial/metorial-platform`](https://github.com/metorial/metorial-platform) (**`★ 223`**, `26 forks`, TypeScript/Python SDKs: open-source agentic AI integration platform engineered to scale to **tens or hundreds of thousands of concurrent MCP connections** with one-liner TypeScript and Python SDKs) · [`stephenjc0/Schemagate`](https://github.com/stephenjc0/Schemagate) (**`★ 38`**, `12 forks`, `Apache-2.0`, Python, Official MCP Registry, `pypi/schemagate`: Text-to-SQL access control and schema selector that sends the LLM **only the relevant tables the caller is permitted to read**, achieving **`74.34 EX` on the BIRD hidden test set** and **`63.7%` first-try accuracy on UniQL Oracle**)
> **Core Enterprise Scenarios**: Enterprise platform architects building end-to-end document search, structured database Q&A, and automated Office reporting pipelines face four bottlenecks: **(1) high operational complexity when configuring OpenSearch/Elasticsearch crawlers and syncing Microsoft Entra ID / LDAP document ACLs; (2) fragile Windows COM dependencies or expensive per-core commercial SDKs (e.g., Aspose) required to generate/convert Word, Excel, PowerPoint, Visio, and Project files inside Linux containers; (3) full-database DDL prompts in Text-to-SQL that waste thousands of tokens per query and leak unauthorized table schemas to unprivileged callers; and (4) single-process MCP bridges that buckle under tens of thousands of concurrent enterprise connections**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To deploy a self-hosted, OpenSearch-backed enterprise search server with built-in crawlers, Office/PDF/ZIP indexing, Microsoft Entra ID / LDAP SSO, and role-based result filtering** ➔ Select **[`codelibs/fess`](https://github.com/codelibs/fess) (`★ 1,160`, `182 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Bundles OpenSearch into a browser-managed search appliance (`Java 21+` / Docker) that crawls intranet sites, SMB/NFS shares, and databases while enforcing LDAP/OIDC/SAML/Entra ID role permissions on every query.
2. **To let AI agents, CI pipelines, and .NET/PowerShell apps create, edit, and convert Word, Excel, PowerPoint, PDF, Visio, Project, and 20+ other formats on Linux/macOS/Windows without Microsoft Office or COM** ➔ Select **[`EvotecIT/OfficeIMO`](https://github.com/EvotecIT/OfficeIMO) (`★ 761`, `88 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Runs as NuGet packages, `PSWriteOffice` PowerShell cmdlets, `officeimo` CLI, or a native MCP server (`officeimo mcp serve --stdio` for Claude Code, Codex, VS Code, and Cursor) with zero proprietary Office license or COM dependency.
3. **To cut Text-to-SQL prompt tokens and enforce caller-scoped table access control (achieving `74.34 EX` on BIRD hidden test and `63.7%` first-try on UniQL Oracle)** ➔ Select **[`stephenjc0/Schemagate`](https://github.com/stephenjc0/Schemagate) (`★ 38`, `12 forks`, `Apache-2.0`, Official MCP Registry)**.
   - **Plain-English Mechanism**: Instead of dumping hundreds of database tables into every prompt, `schemagate` filters the schema down to only the tables the caller is authorized to read *and* that match the query intent.
4. **To scale MCP tool and API integrations to tens or hundreds of thousands of concurrent connections with one-liner TypeScript and Python SDKs** ➔ Select **[`metorial/metorial-platform`](https://github.com/metorial/metorial-platform) (`★ 223`, `26 forks`, TypeScript/Python)**.
   - **Plain-English Mechanism**: Provides a self-hostable, high-concurrency MCP integration control plane (`metorial-node`, `metorial-python`) connecting AI models to external APIs and internal data sources with built-in monitoring.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component milestone stack (Path C), Cloud Managed Search & Connector PaaS (Azure AI Search + Microsoft Graph Connectors + Azure Logic Apps, Path B), and commercial search appliances + proprietary document SDKs (Path A)?

- **Four-Layer Open-Source Permission-Aware Search, Schema-Gated SQL, High-Scale MCP & Office Automation Stack (Path C)**:
  1. **100k-Connection MCP Integration Bus Layer ➔ `metorial/metorial-platform`**: Connects agent fleets to enterprise search, SQL, and document servers through a high-concurrency MCP control plane.
  2. **Entra-SSO & RBAC Unstructured Document Search Layer ➔ `codelibs/fess`**: Crawls intranet sites, file shares, and Office/PDF archives on OpenSearch, filtering results by the caller's Entra ID / LDAP roles.
  3. **Caller-Scoped Structured Text-to-SQL Gate Layer ➔ `stephenjc0/Schemagate`**: Prunes database schemas to only authorized and relevant tables (`74.34 EX` on BIRD test) before LLM SQL generation.
  4. **COM-Free Multi-Format Document Generation Layer ➔ `EvotecIT/OfficeIMO`**: Renders synthesized findings into Word, Excel, PowerPoint, Visio, Project, and PDF files via `officeimo mcp serve --stdio`.
- **When to choose Cloud Managed Search & Connector PaaS (Path B)?**
  - Choose **Azure AI Search + Microsoft Graph Connectors + Azure Logic Apps** when 100% of your corporate documents live in SharePoint Online / OneDrive and you want managed cloud ACL indexing (`$2,600.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your enterprise needs **self-hosted Entra/LDAP-filtered search over on-prem file shares and databases (`Fess`), zero-cost `MIT` replacement for expensive commercial document SDKs (`OfficeIMO`), and RBAC-scoped Text-to-SQL schema pruning (`Schemagate`)**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four components integrate end-to-end in production?

1. **Stage 1 — Entra-Authenticated Document Crawling (`codelibs/fess`)**:
   - Deploy `Fess` (Java `21+` + OpenSearch) and configure crawlers across intranet portals, file shares, and document stores with Microsoft Entra ID / OIDC SSO and role-based result filtering enabled.
2. **Stage 2 — Caller-Scoped Schema Selection (`stephenjc0/Schemagate`)**:
   - Place `Schemagate` in front of enterprise data warehouses so Text-to-SQL prompts receive only the subset of tables authorized for the caller's role and relevant to the natural-language question.
3. **Stage 3 — High-Concurrency MCP Orchestration & Office Generation (`Metorial` + `OfficeIMO`)**:
   - Route agent tool calls through `Metorial Platform` and invoke `officeimo mcp serve --stdio` inside Linux containers to assemble Word, Excel, PowerPoint, Visio, or PDF executive deliverables.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Pair `Schemagate` Prompt Pruning with Database-Level Read-Only RBAC**: While `stephenjc0/Schemagate` prevents unauthorized table schemas from entering the LLM prompt, always execute the generated SQL using a database role or Row-Level Security (RLS) policy scoped to the caller so guessed table names cannot bypass authorization.
  2. **Isolate OpenSearch JVM Heap in `codelibs/fess`**: Separate the `Fess` web/crawler JVM process from the OpenSearch data-node JVM heap in production so large PDF/ZIP text extraction spikes never starve search query memory.
  3. **Install CJK/Corporate Fonts in Linux Containers Running `OfficeIMO`**: When converting Word/PowerPoint documents to PDF via `EvotecIT/OfficeIMO` on headless Linux containers, mount corporate TrueType/OpenType fonts so rendered layouts match desktop typography.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 15 (R1035 Milestone) Fess + OfficeIMO + Metorial + Schemagate Architecture](../../../assets/github-ai-radar-2026-12-06-r15-r1035-fess-officeimo-metorial-schemagate.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Permission Search, COM-Free Office MCP, High-Scale MCP Bus & Schema-Gated SQL Selection"] --> B{"What is your primary enterprise data or document bottleneck?"}
    B -- "100% SharePoint Online documents with cloud-managed Graph ACL sync" --> C["Select Cloud Managed PaaS<br/>(Azure AI Search + Microsoft Graph Connectors)"]
    B -- "Need self-hosted OpenSearch crawling over web/NAS/DBs with Entra ID / LDAP RBAC filtering" --> D["Select codelibs/fess<br/>(Apache-2.0 · ★1,160 · OpenSearch Enterprise Search + Entra/LDAP SSO)"]
    B -- "Need COM-free .NET/PowerShell/MCP creation & conversion of Word/Excel/PPT/PDF/Visio" --> E["Select EvotecIT/OfficeIMO<br/>(MIT · ★761 · NuGet + PSWriteOffice + officeimo mcp serve --stdio)"]
    B -- "Need an open-source MCP integration platform scaling to 100k+ concurrent connections" --> F["Select metorial/metorial-platform<br/>(★223 · High-Concurrency MCP Platform + One-Liner TS/Python SDKs)"]
    B -- "Text-to-SQL prompts leak unauthorized tables & burn tokens on 100+ table schemas" --> G["Select stephenjc0/Schemagate<br/>(Apache-2.0 · ★38 · BIRD 74.34 EX · Caller-Scoped Schema Selection)"]
```

### 3.2 End-to-End Enterprise Permission Search, Schema-Gated SQL & Office MCP Architecture

```mermaid
flowchart LR
    subgraph Bus["1. High-Concurrency MCP Integration Bus"]
        MT["metorial/metorial-platform (★223)<br/>100k+ Concurrent MCP Connections · TS / Python SDKs"]
    end

    subgraph DataSearch["2. RBAC Document Search & SQL Schema Gate"]
        MT --> FS["codelibs/fess (Apache-2.0 · ★1.1k)<br/>Java 21 + OpenSearch · Web/NAS/DB Crawler · Entra ID RBAC"]
        MT --> SG["stephenjc0/Schemagate (Apache-2.0 · ★38)<br/>BIRD 74.34 EX · Caller-Permitted Table Schema Pruning"]
    end

    subgraph DocGen["3. COM-Free Multi-Format Office MCP"]
        FS --> OI["EvotecIT/OfficeIMO (MIT · ★761)<br/>officeimo mcp serve --stdio · Word/Excel/PPT/PDF/Visio/Project"]
        SG --> OI
    end
```

### 3.3 Entra Identity Propagation, Fess RBAC Search, Schemagate SQL & OfficeIMO Generation Sequence

```mermaid
sequenceDiagram
    participant User as Enterprise User (Entra ID SSO)
    participant Metorial as metorial/metorial-platform (MCP Bus)
    participant Fess as codelibs/fess (RBAC Enterprise Search)
    participant Gate as stephenjc0/Schemagate (SQL Schema Gate)
    participant Office as EvotecIT/OfficeIMO (officeimo mcp serve)

    User->>Metorial: 1. Request quarterly contract & financial review with Entra ID token
    Metorial->>Fess: 2. Search crawled NAS/portal Office & PDF docs (filtered by caller RBAC role)
    Metorial->>Gate: 3. Request SQL analytics; Schemagate prunes schema to caller-allowed tables
    Gate-->>Metorial: 4. Generate & execute accurate read-only SQL (74.34 EX BIRD accuracy)
    Metorial->>Office: 5. Invoke officeimo mcp serve --stdio to build Word, Excel, PPT & Visio files
    Office-->>User: 6. Deliver COM-free native .docx / .xlsx / .pptx & signed PDF bundle
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `codelibs/fess` (`★ 1,160`) | `EvotecIT/OfficeIMO` (`★ 761`) | `metorial/metorial-platform` (`★ 223`) | `stephenjc0/Schemagate` (`★ 38`) | Cloud Managed PaaS (`Azure AI Search + Graph`) | Commercial Search + Aspose SDK + Full DDL (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Self-hosted OpenSearch enterprise search server with RBAC & SSO | COM-free .NET/PowerShell/CLI/MCP engine for 20+ Office formats | High-concurrency MCP integration platform (`100k+` connections) | Caller-scoped Text-to-SQL schema selection & access gate | Managed cloud enterprise search & M365 Graph connectors | Proprietary search appliances + per-core Aspose SDK + raw DDL |
| **Key Quantified Metric** | **Java `21+` + OpenSearch; Entra ID/LDAP/OIDC/SAML SSO; `20+` langs** | **`MIT` license; Word/Excel/PPT/PDF/Visio/Project + `--stdio` MCP** | **Scales to `100,000+` concurrent MCP connections; 1-line SDK** | **`74.34 EX` on BIRD hidden test; `63.7%` 1st-try UniQL Oracle** | Zero search cluster ops & native SharePoint ACL sync | Tens of thousands in annual SDK fees & full-schema SQL token bloat |
| **Best-Fit Scenario** | Intranet portals, file shares & database search with strict RBAC | Headless Linux container & AI agent generation of Office/Visio/PDF | Enterprise-wide MCP gateway connecting thousands of APIs | Multi-tenant Text-to-SQL over large schemas with table-level RBAC | Cloud-only M365 document estates | Legacy Windows Server COM automation |
| **License** | `Apache-2.0` | `MIT` | `NOASSERTION` (Open source; free self-hosting) | `Apache-2.0` | Commercial Cloud PaaS | Proprietary Commercial Software |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` OpenSearch/host + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,600.00/mo`** (`$1,800.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,500.00` SDKs/tokens + `43.0h` COM/ACL rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `codelibs/fess` (`★ 1,160`, `182 forks`, `Apache-2.0`), `EvotecIT/OfficeIMO` (`★ 761`, `88 forks`, `MIT`), `metorial/metorial-platform` (`★ 223`, `26 forks`), and `stephenjc0/Schemagate` (`★ 38`, `12 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: `stephenjc0/Schemagate`'s **`74.34 EX` on the BIRD hidden test set** and **`63.7%` first-try accuracy on UniQL Oracle** are cited from upstream benchmark documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise search, data engineering, and document automation team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Document SDKs, Search Licenses & Full-DDL Token Spend | Monthly Windows COM Debugging, ACL Sync & SQL Security Audit Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Document SDKs + Search Appliances + Full-DDL SQL Prompts** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure AI Search + Graph Connectors`)** | `$1,800.00` | `8.0h` | `$800.00` | **`$2,600.00`** | `$31,200.00` | `-$7,200.00/mo` (`-73.47%`) |
| **Path C: Open-Source Stack (`fess` + `OfficeIMO` + `metorial` + `Schemagate`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Entra ID / LDAP Role Filtering in `codelibs/fess`]** Verify that `Fess` role-based search filtering enforces source document ACLs across crawled file shares and intranet portals.
- [ ] **[Dual Prompt + Database RBAC with `Schemagate`]** Pair `stephenjc0/Schemagate` schema pruning with read-only database roles and Row-Level Security (RLS) on the underlying data warehouse.
- [ ] **[Headless Container Font Provisioning for `OfficeIMO`]** Bundle corporate fonts inside Linux containers running `officeimo mcp serve --stdio` for pixel-accurate PDF and slide rendering.
- [ ] **[Per-Tenant Rate Limits in `Metorial Platform`]** Configure connection pooling and rate limits on `metorial/metorial-platform` for high-concurrency MCP workloads.
- [ ] **[License Governance]** Deploy `Apache-2.0 / MIT`-licensed `fess`, `OfficeIMO`, and `Schemagate` freely in commercial products and review `metorial-platform` license terms prior to external redistribution.
