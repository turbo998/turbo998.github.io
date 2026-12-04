# Lossless Agent Context Engine (`TobiasLogic/stratavell`), Copy-on-Write Git Worktrees (`dwisiswant0/git-coworktree`), Project-Space Chromium 158 Browser (`ybouane/melon`) & Private Mastra RAG Knowledge Platform (`bl8ds/AgentDesk`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-04 Night Round 5 / Cumulative Round 993)
> **Covered Repositories**: [`TobiasLogic/stratavell`](https://github.com/TobiasLogic/stratavell) (`created: 2026-11-26`, `8d`, **`★ 89`**, **`11 ★/d`**, `Apache-2.0`, Go: provider-agnostic context management engine for long-running LLM agents (`v0.2.1`), storing every message, tool call, and output in an immutable local journal, generating background summaries laid out to preserve prompt-cache hits, and letting agents retrieve any masked historical tool output exactly by ID with zero external database or embedding dependencies) · [`dwisiswant0/git-coworktree`](https://github.com/dwisiswant0/git-coworktree) (`created: 2026-11-27`, `7d`, **`★ 137`**, **`19 ★/d`**, `3 forks`, `Apache-2.0`, Go: drop-in `git coworktree` enhancement that creates copy-on-write (CoW) checkouts on APFS, btrfs, and XFS so parallel agent worktrees share underlying data blocks at a fraction of the disk footprint) · [`ybouane/melon`](https://github.com/ybouane/melon) (`created: 2026-11-30`, `4d`, **`★ 89`**, **`22 ★/d`**, `7 forks`, `Apache-2.0`, Swift: open-source **Chromium 158** browser built around **Spaces**, uniting a project's web tabs, MV3 extensions, terminal, editor, Git state, and local or SSH-connected Claude & Codex agents with end-to-end encrypted sync) · [`bl8ds/AgentDesk-Private-Deployable-Knowledge-Base-Agent-Platform`](https://github.com/bl8ds/AgentDesk-Private-Deployable-Knowledge-Base-Agent-Platform) (`created: 2026-11-20`, `14d`, **`★ 99`**, **`7 ★/d`**, `MIT`, TypeScript: end-to-end privately deployable RAG knowledge base and Agent runtime built on **Mastra** (`@mastra/core`, `@mastra/memory`, `@mastra/pg`) with source citation tracing, low-confidence fallback, OIDC/JWKS SSO, RBAC, quotas, and audit logs on private PostgreSQL + `pgvector` + Redis)
> **Core Enterprise Scenario**: Solving four critical infrastructure bottlenecks in long-horizon multi-agent software engineering and private knowledge management—**lossy `/compact` summaries that erase early stack traces or break prompt caches, disk exhaustion from dozens of parallel `git worktree` checkouts, fragmented browser/terminal/SSH windows across projects, and months of boilerplate building OIDC/RBAC/citation governance on raw RAG SDKs**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need a local, zero-database Go context engine that compacts older turns asynchronously while preserving prompt-cache prefixes and exact by-ID retrieval of masked tool outputs** ➔ Choose **[`TobiasLogic/stratavell`](https://github.com/TobiasLogic/stratavell) (`★ 89`, `11 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Instead of irreversibly summarizing a 500-line test failure from turn 10, `Stratavell` records every turn in an immutable local journal and builds cache-friendly request views: recent turns verbatim, older turns summarized with masked observation IDs, standing instructions pinned, and every masked output retrievable verbatim by ID over HTTP, Unix socket, or MCP.
2. **Need parallel coding agents to spin up dozens of isolated `git worktree` checkouts on macOS (APFS) or Linux (btrfs/XFS) instantaneously without duplicating gigabytes of disk blocks** ➔ Choose **[`dwisiswant0/git-coworktree`](https://github.com/dwisiswant0/git-coworktree) (`★ 137`, `19 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Drops onto `PATH` as `git coworktree`. Running `git coworktree add` uses filesystem reflink Copy-on-Write on APFS, btrfs, and XFS so new worktrees share unmodified blocks with the main checkout, falling back cleanly to standard `git worktree add` elsewhere.
3. **Need a project-scoped Chromium 158 browser where each project Space bundles its own tabs, MV3 extensions, terminal, Git view, and local/SSH Claude & Codex agents** ➔ Choose **[`ybouane/melon`](https://github.com/ybouane/melon) (`★ 89`, `22 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Eliminates context-switching chaos across 10 open projects by isolating each project inside a dedicated **Space** with native Claude & Codex integration (local or remote over SSH) and end-to-end encrypted sync to iPhone on your own server.
4. **Need a production-ready, privately deployable enterprise RAG and Agent platform built on Mastra with OIDC/JWKS, RBAC, quotas, and mandatory citation tracing out of the box** ➔ Choose **[`bl8ds/AgentDesk`](https://github.com/bl8ds/AgentDesk-Private-Deployable-Knowledge-Base-Agent-Platform) (`★ 99`, `7 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Delivers the complete enterprise stack—document ingestion, chunking/embedding into PostgreSQL `pgvector`, `@mastra/core` multi-turn memory, source-cited streaming Q&A with low-confidence anti-hallucination fallback, and an admin governance console.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-repo open-source stack compare against Managed Cloud PaaS (Azure Dev Box + Azure AI Search + Copilot Studio) and Commercial SaaS?

- **Four-Layer Open-Source Context Journal, CoW Worktree, Project Space & Private Mastra RAG Stack (Path C)**:
  1. **Project-Space Browser & Remote Agent Cockpit ➔ `ybouane/melon`**: Isolates Chromium 158 tabs, terminals, and local/SSH Claude & Codex sessions per project Space.
  2. **Copy-on-Write Parallel Worktree Plane ➔ `dwisiswant0/git-coworktree`**: Shares underlying filesystem blocks across concurrent agent worktrees on APFS/btrfs/XFS.
  3. **Cache-Aligned Lossless Context Plane ➔ `TobiasLogic/stratavell`**: Compacts long trajectories asynchronously while keeping every tool output retrievable by ID.
  4. **Private Cited RAG & Mastra Runtime Plane ➔ `bl8ds/AgentDesk`**: Serves OIDC/RBAC-governed, citation-traced knowledge Q&A on private PostgreSQL `pgvector` and Redis.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **Azure Dev Box + Azure AI Search + Microsoft Copilot Studio** when your organization standardizes on cloud-hosted Windows developer VMs and managed cloud search indexes.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when your engineers run **macOS (APFS) or Linux (btrfs/XFS) multi-agent worktrees**, need **lossless by-ID context retrieval on 60+ turn sessions**, and require **air-gapped Mastra RAG with OIDC/RBAC**—saving **96.91%** in monthly TCO.

### Q2: How do we integrate these four projects into an enterprise engineering workflow?

1. **Space-Scoped Multi-Agent Checkout (`melon` + `git-coworktree`)**:
   - Engineers open a project Space in `ybouane/melon` and invoke `git coworktree add` to provision instant Copy-on-Write worktrees for parallel Claude Code and Codex agents on APFS or Linux XFS/btrfs hosts.
2. **Cache-Preserving Context Compaction & Cited Internal Grounding (`stratavell` + `AgentDesk`)**:
   - Coding agents attach to `TobiasLogic/stratavell` over MCP so long debugging sessions stay within prompt-cache prefixes while retaining exact by-ID access to early tool logs, and query `bl8ds/AgentDesk` for citation-backed internal architecture and compliance docs.

### Q3: What are the key production guardrails for enterprise architects?

- **Architect Redlines**:
  1. **Provision XFS (`reflink=1`) or btrfs Volumes on Linux Agent Hosts for `git-coworktree`**: Ensure Linux CI/sandbox disks use XFS or btrfs (and APFS on macOS) so `git coworktree add` achieves true zero-duplication block sharing.
  2. **Benchmark `TobiasLogic/stratavell` (`v0.2.1` Research Preview) on Live Repo Workloads**: Because the upstream replay benchmark uses fixed 60-turn trajectories and simulated cache hits, validate cache-hit ratios against your specific LLM provider's prefix-caching rules during pilot rollout.
  3. **Enforce OIDC/JWKS & Low-Confidence Fallbacks in `bl8ds/AgentDesk`**: Require OIDC token validation and strict citation confidence thresholds before exposing internal runbooks to agents.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 5 (R993) stratavell + git-coworktree + melon + AgentDesk Architecture](../../../assets/github-ai-radar-2026-12-04-r5-r993-stratavell-coworktree-melon-agentdesk.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Context Journal, CoW Worktree, Project Browser & Private Mastra RAG Selection"] --> B{"Primary Bottleneck in Multi-Agent Dev & Knowledge Ops?"}
    B -- "Cloud-hosted Windows devboxes & managed cloud search PaaS" --> C["Managed Cloud PaaS<br/>(Azure Dev Box + Azure AI Search + Copilot Studio)"]
    B -- "Lossy /compact erases early logs; uncompacted history breaks caches" --> D["TobiasLogic/stratavell<br/>(Apache-2.0 · ★89 · Go Immutable Journal + Async Summary + By-ID Retrieval)"]
    B -- "Parallel git worktree checkouts duplicate GBs of repo data on disk" --> E["dwisiswant0/git-coworktree<br/>(Apache-2.0 · ★137 · APFS/btrfs/XFS Reflink Copy-on-Write Worktrees)"]
    B -- "Browser tabs, terminals & SSH agents are scattered across windows" --> F["ybouane/melon<br/>(Apache-2.0 · ★89 · Chromium 158 Project Spaces + Local/SSH Claude & Codex)"]
    B -- "Need turnkey private Mastra RAG with OIDC, RBAC & citation tracing" --> G["bl8ds/AgentDesk<br/>(MIT · ★99 · @mastra/core + pgvector + Cited Q&A + Admin Console)"]
```

### 3.2 End-to-End Enterprise Production Reference Architecture

```mermaid
flowchart LR
    subgraph Space["1. Project-Space Browser Cockpit"]
        MELON["ybouane/melon (Apache-2.0 · Chromium 158)<br/>Project Spaces · MV3 Extensions · Local/SSH Claude & Codex"]
    end

    subgraph CoW["2. Copy-on-Write Worktree Plane"]
        MELON --> COW["dwisiswant0/git-coworktree (Apache-2.0 · Go)<br/>APFS / btrfs / XFS Reflink CoW · Instant Shared-Block Checkouts"]
    end

    subgraph Context["3. Cache-Aligned Lossless Context Plane"]
        COW --> STRAT["TobiasLogic/stratavell (Apache-2.0 · Go)<br/>Immutable Local Journal · Async Summaries · Exact By-ID Lookup"]
    end

    subgraph RAG["4. Private Mastra Cited RAG Plane"]
        STRAT --> DESK["bl8ds/AgentDesk (MIT · TypeScript)<br/>@mastra/core + pgvector · OIDC/RBAC · Citation Tracing & Quotas"]
    end
```

### 3.3 End-to-End Space Launch, CoW Worktree Checkout, Lossless Context Compaction & Cited RAG Sequence

```mermaid
sequenceDiagram
    participant Eng as Architect / Developer (Melon Space)
    participant CoW as dwisiswant0/git-coworktree
    participant Strat as TobiasLogic/stratavell (MCP)
    participant Desk as bl8ds/AgentDesk (Mastra RAG)

    Eng->>CoW: 1. Run git coworktree add inside Melon Space on APFS/XFS
    CoW-->>Eng: 2. Instantaneously mount CoW worktree sharing underlying disk blocks
    Eng->>Desk: 3. Query internal specs via AgentDesk with OIDC RBAC & source citations
    Eng->>Strat: 4. Stream 60-turn coding session into immutable journal with async compaction
    Strat-->>Eng: 5. Retrieve exact masked tool output by ID without breaking prompt cache
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `TobiasLogic/stratavell` (`★ 89`) | `dwisiswant0/git-coworktree` (`★ 137`) | `ybouane/melon` (`★ 89`) | `bl8ds/AgentDesk` (`★ 99`) | Managed Cloud PaaS (Azure Dev Box + AI Search) | Uncompacted Context & Commercial RAG SaaS (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Immutable journal & cache-aligned context engine | Reflink Copy-on-Write `git worktree` drop-in | Project-Space Chromium 158 browser with Claude/Codex | Private Mastra RAG knowledge base & Agent runtime | Hosted cloud developer VMs & enterprise search | Full-history token replay + plain worktrees + per-seat RAG SaaS |
| **Key Differentiator** | **Async compaction + exact by-ID retrieval of masked outputs** | **Zero-duplication CoW checkouts on APFS, btrfs & XFS** | **Unites tabs, MV3, terminal, Git & SSH agents per Space** | **Turnkey `@mastra/core` + OIDC/JWKS + RBAC + citations** | Fully managed cloud infrastructure & SLAs | High long-context API bills & slow full-copy checkouts |
| **License** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `MIT` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$290.00/mo` combined** (`$58.00` private DB/storage + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | `~$2,540.00/mo` (Dev Box VMs + search partitions) | **`$9,400.00/mo`** (`$5,160.00` SaaS/tokens + `42.4h` rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Platform & Knowledge Engineering Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Uncompacted Long-Context API Spend + Per-Seat Commercial RAG SaaS + Plain `git worktree` Disk/Build Waits & Lossy `/compact` Re-Debugging Labor)**: **`$5,160.00`** monthly SaaS and token spend + **`42.4h × $100.00/h = $4,240.00`** engineering rework and wait labor = **`$9,400.00/mo`**.
>   - **Path C (Self-Hosted `TobiasLogic/stratavell` + `dwisiswant0/git-coworktree` + `ybouane/melon` + `bl8ds/AgentDesk` Stack)**: **`$58.00`** private PostgreSQL/`pgvector`/Redis infrastructure + **`2.32h × $100.00/h = $232.00`** maintenance = **`$290.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,110.00/mo`** (**`96.91%`** TCO reduction).

| Evaluation Path | Long-Context Token & RAG SaaS / Infra Cost | Context-Loss Rework, Checkout Waits & Ops (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Lossy `/compact` + Full-Copy Worktrees + Per-Seat RAG SaaS** | `$5,160.00` | `42.4h` (`$4,240.00`) | **`$9,400.00`** | Baseline | Early tool outputs lost forever; parallel checkouts exhaust SSDs |
| **Path B: Naive Sliding-Window Truncation + DIY pgvector Scripts** | `$1,310.00` | `18.5h` (`$1,850.00`) | **`$3,160.00`** | `-$6,240.00` (`-66.38%`) | Sliding windows break prompt-cache prefixes; lacks OIDC/RBAC console |
| **Path C: `stratavell` + `git-coworktree` + `melon` + `AgentDesk` Stack** | **`$58.00`** | **`2.32h` (`$232.00`)** | **`$290.00`** | **`-$9,110.00` (`-96.91%`)** | **By-ID lossless journal + CoW worktrees + Space browser + Mastra RAG** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Install `dwisiswant0/git-coworktree` on APFS, btrfs, and XFS Agent Hosts**: Place `git-coworktree` on `PATH` so parallel agent checkouts share underlying filesystem blocks automatically.
- [ ] **Attach `TobiasLogic/stratavell` Over MCP for Long-Running Sessions**: Pin standing repo instructions and verify that masked tool observations remain retrievable by ID across 60+ turn tasks.
- [ ] **Organize Multi-Service Workspaces in `ybouane/melon` Spaces**: Bind each microservice's local/SSH Claude & Codex sessions, terminal, and preview tabs into a dedicated Melon Space.
- [ ] **Deploy `bl8ds/AgentDesk` on Private PostgreSQL (`pgvector`) with OIDC/JWKS**: Enable mandatory citation tracing, low-confidence fallback, and per-role quota limits.
