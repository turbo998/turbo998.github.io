# Spec-Driven Anti-Context-Rot Coding Agent (`open-gsd/gsd-pi`), Inline `Keep/Undo` Local File Workspace (`liliu-z/stashbase`), File-Routed TypeScript MCP Framework (`basementstudio/xmcp`) & Failover Search/Extract Gateway (`fatwang2/search2ai`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` 🏆 Night Round 17 / Cumulative Round `R1125` Milestone)
> **Covered Repositories**: [`open-gsd/gsd-pi`](https://github.com/open-gsd/gsd-pi) (**`★ 1,412`**, `167 forks`, `MIT`, TypeScript: **`GSD v1.23.0`** spec-driven autonomous coding agent that eliminates long-session context rot via **fresh 200k context windows per task, automated Git worktree isolation, real browser/test verification**, and the `gsd --web` live browser dashboard for task trees, diffs, terminal logs, and cost budgets across 20+ LLM providers) · [`liliu-z/stashbase`](https://github.com/liliu-z/stashbase) (**`★ 1,470`**, `113 forks`, `Apache-2.0`, TypeScript: **"Your AI Workspace, Powered by Your Files"**—a local-first desktop workspace over plain folders of Markdown, DOCX, XLSX, PPTX, PDF, CSV, and images that switches seamlessly between **Claude Code, OpenAI Codex, Google Antigravity, and a built-in universal engine** with inline **`Keep / Undo`** change review and scheduled recurring tasks) · [`basementstudio/xmcp`](https://github.com/basementstudio/xmcp) (**`★ 1,360`**, `90 forks`, `MIT`, TypeScript: file-system routed TypeScript MCP framework [`npx create-xmcp-app`] that auto-registers `src/tools/`, `src/prompts/`, and `src/resources/` with hot-reloading, OAuth/API-key auth middleware, MCP Apps widgets, and drop-in adapters for **Next.js and Express**) · [`fatwang2/search2ai`](https://github.com/fatwang2/search2ai) (**`★ 1,292`**, `202 forks`, `MIT`, TypeScript: self-hosted search and page-extraction gateway with a built-in MCP server that unifies **Tavily, Serper, Exa, Firecrawl, Jina, and Browserless** behind **ordered provider fallback chains, multi-key health pools, and `includeContent=true` one-call search+extraction**)
> **Core Enterprise Scenarios**: Enterprise engineering and knowledge teams routinely hit four bottlenecks: **① Coding agents suffer severe "context rot" after hours in a single chat session, forgetting architectural constraints and breaking existing code; ② Knowledge workers and architects letting CLI agents edit local Markdown/Office specs have their files overwritten wholesale without inline `Keep / Undo` paragraph review; ③ Backend teams waste days writing boilerplate to expose existing Next.js or Express endpoints as OAuth-protected MCP servers; ④ Research agents hardwired to a single search API (e.g., Tavily or Jina alone) fail whenever rate limits or upstream outages occur**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When eliminating long-session context rot in autonomous software delivery with fresh per-task context windows, isolated Git worktrees, automated test/browser verification, and a live `gsd --web` dashboard** ➔ Choose **[`open-gsd/gsd-pi`](https://github.com/open-gsd/gsd-pi) (`★ 1,412`, `167 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `GSD v1.23.0` decomposes work into Milestone ➔ Slice ➔ Task, spawns a clean context window pre-loaded with only the task's spec and prior summaries, verifies via real tests/browser checks inside a Git worktree, and tracks cost budgets in `gsd --web`.
2. **When collaborating with Claude Code, Codex, or Antigravity over local folders (Markdown, DOCX, XLSX, PPTX, PDF) with inline `Keep / Undo` diff review** ➔ Choose **[`liliu-z/stashbase`](https://github.com/liliu-z/stashbase) (`★ 1,470`, `113 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `Stashbase` works directly on your local files without cloud lock-in, highlighting every agent edit inline so you can accept (`Keep`) or revert (`Undo`) changes paragraph by paragraph.
3. **When building OAuth-protected TypeScript MCP servers using Next.js-style file routing (`src/tools/`) or embedding MCP directly into existing Next.js / Express backends** ➔ Choose **[`basementstudio/xmcp`](https://github.com/basementstudio/xmcp) (`★ 1,360`, `90 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `xmcp` turns files under `src/tools/`, `src/prompts/`, and `src/resources/` into strongly typed MCP endpoints with hot reload, built-in OAuth/API-key middleware, and native Next.js/Express integration.
4. **When providing agents with high-availability web search, news, and page extraction backed by ordered provider fallback chains across Tavily, Serper, Exa, Firecrawl, Jina, and Browserless** ➔ Choose **[`fatwang2/search2ai`](https://github.com/fatwang2/search2ai) (`★ 1,292`, `202 forks`, `MIT`)**.
   - **Plain-English Mechanism**: `Search2AI` exposes a unified REST API and `/mcp` server that automatically fails over across search and extraction providers, rotates multi-key pools, and supports `includeContent=true` in a single request.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this all-permissive open-source 4-pillar stack (Path C), Cloud Managed PaaS (GitHub Codespaces + Azure AI Search / Bing Grounding + Azure Functions MCP, Path B), and long-session context rot + unreviewed file overwrites + single-provider search (Path A)?

- **4-Tier Enterprise Spec-Driven Delivery, Inline Document Review, File-Routed MCP & Failover Search Reference Architecture (Path C)**:
  1. **Local Multi-Agent Document & Inline Review Layer ➔ `liliu-z/stashbase`**: Architects and PMs draft PRDs and specs over local folders using Claude/Codex/Antigravity, reviewing every edit via inline `Keep / Undo`.
  2. **Fresh-Context Spec-Driven Autonomous Coding Layer ➔ `open-gsd/gsd-pi`**: Executes approved specs across isolated Git worktrees with fresh per-task context and `gsd --web` observability.
  3. **File-Routed Internal API-to-MCP Layer ➔ `basementstudio/xmcp`**: Exposes existing Next.js and Express internal services as OAuth-governed MCP tools.
  4. **Failover Search & Page Extraction Gateway Layer ➔ `fatwang2/search2ai`**: Supplies resilient web search and Markdown extraction (`Tavily -> Serper -> Exa`, `Jina -> Firecrawl -> Browserless`) via MCP.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **GitHub Codespaces + Azure AI Search + Azure Functions MCP** when fully standardized on cloud-hosted dev environments and single-cloud search (`$2,500.00/mo` for a 45-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you require **100% permissive (`MIT / Apache-2.0`) spec-driven coding without context rot, inline `Keep / Undo` local document review, zero-boilerplate Next.js/Express MCP servers, and multi-provider search failover**, reducing 45-person monthly TCO from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (net savings **`-$9,500.00/mo`**, **`-96.94%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Pair `stashbase` for specification review with `gsd-pi` for autonomous implementation**:
   - Review architectural specs in `stashbase` with inline `Keep / Undo`, then run `gsd --web` (`open-gsd/gsd-pi`) to execute slices in isolated Git worktrees.
2. **Step 2: Mount `xmcp` internal tools and `search2ai` external search into agent harnesses**:
   - Embed `xmcp` into internal Next.js/Express apps and deploy `search2ai` (`docker compose up -d`), registering both MCP endpoints in `gsd-pi` and `stashbase`.

### Q3: What are the critical production guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Enforce `budget_ceiling` and verification commands in `open-gsd/gsd-pi`**: Always set token/cost ceilings and deterministic test gates before running `/gsd:auto` unattended.
  2. **Protect `fatwang2/search2ai` with `API_TOKEN` and bounded `fetchConcurrency`**: Require bearer authentication on `/v1/*` and `/mcp`, and cap concurrent page extractions (`1–10`) to prevent outbound bandwidth spikes.
  3. **Enable OAuth / API-Key middleware on all `basementstudio/xmcp` HTTP endpoints**: Never expose internal mutating tools over Streamable HTTP without authentication middleware.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 17 (R1125 Milestone) gsd-pi + stashbase + xmcp + search2ai Architecture](../../../assets/github-ai-radar-2026-12-09-r17-r1125-gsdpi-stashbase-xmcp-search2ai.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Spec-Driven Coding, Inline File Workspace, TS MCP Framework & Search Failover Selection"] --> B{"What is your primary autonomous coding, document review, or MCP/search bottleneck?"}
    B -- "Cloud-only dev environments & single-vendor cloud search" --> C["Select Cloud Managed PaaS<br/>(GitHub Codespaces + Azure AI Search + Azure Functions)"]
    B -- "Long coding sessions suffer context rot; need fresh context per task + Git worktrees + Web UI" --> D["Select open-gsd/gsd-pi<br/>(MIT · ★1,412 · v1.23.0 Spec-Driven Agent + gsd --web)"]
    B -- "Knowledge workers edit local MD/Office files with Claude/Codex/AGY; need inline Keep/Undo review" --> E["Select liliu-z/stashbase<br/>(Apache-2.0 · ★1,470 · Local File Workspace + Inline Keep/Undo)"]
    B -- "Need Next.js-style src/tools file routing & OAuth middleware for TypeScript MCP servers" --> F["Select basementstudio/xmcp<br/>(MIT · ★1,360 · File-Routed TypeScript MCP Framework)"]
    B -- "Single search/extract API hits rate limits; need Tavily/Serper/Exa/Jina/Firecrawl fallback chains" --> G["Select fatwang2/search2ai<br/>(MIT · ★1,292 · Self-Hosted Failover Search & Extract MCP Gateway)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph DocWorkspace["1. Local File & Inline Review"]
        STB["liliu-z/stashbase (Apache-2.0 · ★1.4k)<br/>Local MD/Office Workspace · Inline Keep/Undo"]
    end

    subgraph SpecCoding["2. Spec-Driven Coding Agent"]
        STB --> GSD["open-gsd/gsd-pi (MIT · ★1.4k)<br/>Fresh Context per Task · Worktrees · gsd --web"]
    end

    subgraph MCPFramework["3. File-Routed TS MCP Server"]
        GSD --> XMCP["basementstudio/xmcp (MIT · ★1.3k)<br/>src/tools Routing · OAuth · Next.js/Express"]
    end

    subgraph SearchGateway["4. Failover Search & Extract"]
        GSD --> S2A["fatwang2/search2ai (MIT · ★1.2k)<br/>Tavily/Serper/Exa/Jina/Firecrawl Fallback MCP"]
    end
```

### 3.3 End-to-End Spec Review, Fresh-Context Execution, Internal `xmcp` Tool Call & `search2ai` Failover Sequence

```mermaid
sequenceDiagram
    participant User as Architect / Engineer
    participant Stb as liliu-z/stashbase (Inline Review)
    participant Gsd as open-gsd/gsd-pi (Spec Agent)
    participant Xmcp as basementstudio/xmcp (Internal MCP)
    participant S2a as fatwang2/search2ai (Search Gateway)

    User->>Stb: 1. Co-authors spec over local Markdown/Office files; approves paragraphs via inline Keep/Undo
    Stb->>Gsd: 2. Launches GSD v1.23.0; slices work into fresh per-task contexts & isolated Git worktrees
    Gsd->>Xmcp: 3. Calls OAuth-protected xmcp tools embedded in internal Next.js/Express service
    Gsd->>S2a: 4. Queries search2ai MCP with includeContent=true (auto-failover across Tavily -> Serper -> Jina)
    Gsd-->>User: 5. Verifies tests & browser checks, merges worktree, and reports cost/diff in gsd --web
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `open-gsd/gsd-pi` (`★ 1,412`) | `liliu-z/stashbase` (`★ 1,470`) | `basementstudio/xmcp` (`★ 1,360`) | `fatwang2/search2ai` (`★ 1,292`) | Cloud Managed PaaS (Codespaces + Azure AI Search) | Context-Rot Chats + Single Search API (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Spec-driven coding agent with fresh per-task context & worktrees | Multi-agent local file workspace with inline `Keep/Undo` review | File-routed TypeScript MCP framework for Next.js & Express | Self-hosted search & page-extraction gateway with fallback chains | Cloud dev containers, enterprise search & serverless functions | Single long chat sessions + blind file overwrites + brittle search |
| **Key Verified Metrics** | **`★ 1,412`; `v1.23.0` + `gsd --web` + 20+ LLM providers** | **`★ 1,470`; Claude/Codex/Antigravity + inline `Keep/Undo`** | **`★ 1,360`; `src/tools` auto-routing + OAuth middleware** | **`★ 1,292`; 6+ search/extract providers + built-in `/mcp`** | 99.9% SLA, elastic cloud VMs, managed cloud IAM | Late-session context rot rework, search rate-limit outages |
| **Best-Fit Scenario** | Multi-slice feature delivery with automated test/browser checks | Drafting & reviewing specs, docs, and spreadsheets on local disk | Turning existing TypeScript / Next.js / Express apps into MCP servers | High-availability web search & full-page extraction for AI agents | Single-cloud engineering & enterprise search deployments | Ad-hoc chatting without context isolation or inline diff review |
| **License** | `MIT` | `Apache-2.0` | `MIT` | `MIT` | Commercial Cloud PaaS (metered by compute / query) | Commercial SaaS / Manual Rework |
| **Monthly TCO (45-Person Team)** | **Combined 4-Pillar Stack: `$300.00/mo`** (`$60.00` VPC/local nodes + `2.40h` ops) | Included at left (`Apache-2.0` local files, zero seat fees) | Included at left (`MIT` embeds into existing Node/Next apps) | Included at left (`MIT` key-pool rotation avoids tier overages) | **`$2,500.00/mo`** (`$1,720.00` cloud + `7.8h` ops) | **`$9,800.00/mo`** (`$5,500.00` token/API waste + `43.0h` rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: All four permissive open-source repositories are verified via GitHub REST API: `open-gsd/gsd-pi` (`★ 1,412`, `167 forks`, `MIT`), `liliu-z/stashbase` (`★ 1,470`, `113 forks`, `Apache-2.0`), `basementstudio/xmcp` (`★ 1,360`, `90 forks`, `MIT`), and `fatwang2/search2ai` (`★ 1,292`, `202 forks`, `MIT`). Because they are not on today's Daily Trending HTML page, their 24h `stars_today` is strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `open-gsd/gsd-pi`'s `v1.23.0` fresh per-task context and `gsd --web` UI, `liliu-z/stashbase`'s inline `Keep / Undo` review across Claude/Codex/Antigravity, `basementstudio/xmcp`'s Next.js/Express adapters, and `fatwang2/search2ai`'s ordered provider fallback chains are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **45-person enterprise spec-driven engineering, documentation, and MCP platform team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Search SaaS Overages & Context-Rot Token Waste | Monthly Context-Rot Rework, MCP Boilerplate & Search Outage Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Context-Rot Sessions + Blind Overwrites + Single Search API** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Codespaces + Azure AI Search`)** | `$1,720.00` | `7.8h` | `$780.00` | **`$2,500.00`** | `$30,000.00` | `-$7,300.00/mo` (`-74.49%`) |
| **Path C: Open-Source 4-Pillar Stack (`gsd-pi` + `stashbase` + `xmcp` + `search2ai`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`gsd-pi` Budget Ceiling & Worktree Verification】** Have you configured `budget_ceiling` and deterministic test/browser verification in `open-gsd/gsd-pi` before running autonomous `/gsd:auto` slices?
- [ ] **【`stashbase` Inline `Keep/Undo` Review Policy】** Are team members using `liliu-z/stashbase`'s inline `Keep / Undo` review on local Markdown and Office specs instead of allowing unreviewed file overwrites?
- [ ] **【`xmcp` OAuth / API-Key Middleware Enforcement】** Have you enabled authentication middleware on all `basementstudio/xmcp` tools embedded in Next.js or Express services?
- [ ] **【`search2ai` Multi-Provider Fallback Chain & Token Auth】** Is `fatwang2/search2ai` configured with ordered search/extract fallback chains (`tavily,serper` / `jina,firecrawl`) and `API_TOKEN` access control?
