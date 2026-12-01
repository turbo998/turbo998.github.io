# 10-Exchange Live Order-Flow MCP, 5-Rule Prose Revision Skill, 25 Pin-Credited Orchestrator Skills & Automated Technical Blog QA Selection Guide: `order-flow-mcp` vs `writing-order` vs `mimir-skills` vs `minorun-blog-skill` vs Microsoft Fabric RTI (2026-12-01 Night Round 26 · 🏆 R970 Milestone)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`zadescoxp/order-flow-mcp` (Zero-Key Live 10-Exchange Order-Flow Analytics MCP Server), `rc8s2242sr-cmd/writing-order` (5-Rule Universal Prose & Technical Document Revision Skill), `Motaghi/mimir-skills` (25 Production-Vetted Orchestrator & Coding Agent Skills with Pin-Audited Upstream Credits in `CREDITS.md`), and `minorun365/minorun-blog-skill` (AWS Hero Technical Blog Architecture, Anti-AI-Smell & Automated Figure/Line-Budget Inspector)** alongside Microsoft Fabric Real-Time Intelligence and M365 Copilot.

![2026-12-01 R26 R970 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r26-r970-orderflowmcp-writingorder-mimirskills-minorunblog.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When quantitative researchers, digital-asset risk teams, or fintech analysts want AI agents (Claude Code, Codex, Cursor, Windsurf, Gemini CLI) to query live market microstructure across 10 exchanges—footprint candles, cumulative volume delta (CVD), volume profile, VWAP bands, book imbalance/walls, block prints, iceberg/absorption detection, OI regimes, and venue lead/lag—with zero API keys or account setup**: Choose **`zadescoxp/order-flow-mcp`** (`61★` in 6 days, `10★/d`, `17 forks`, `Apache-2.0`, TypeScript). For enterprise-wide multi-asset streaming ingestion and KQL real-time alerting at petabyte scale, choose **Microsoft Fabric Real-Time Intelligence (Eventstreams + Eventhouse)**.
2. **When architects, consultants, or technical writers notice that an LLM's first draft is decent, but multi-turn revisions or word-count reductions degrade into five classic disorders—dangling noun-pile headings, forced restaurant/cooking analogies, breathless run-on sentences, grammar-mutilating word cuts, and defensive meta-disclaimers echoing your critique inside the body text**: Choose **`rc8s2242sr-cmd/writing-order`** (`57★` in 9 days, `6★/d`, `MIT`, single-file `SKILL.md` compatible with coding agents and web LLMs).
3. **When platform teams want 25 battle-tested coding and orchestration skills extracted from a real multi-agent orchestrator (`mimir`), complete with a real-world usage frequency table and strict supply-chain provenance pinning every upstream author and commit SHA in `CREDITS.md`**: Choose **`Motaghi/mimir-skills`** (`51★` in 12 days, `4★/d`, `MIT`, plain `SKILL.md` folders).
4. **When engineering blogs, DevRel teams, or technical authors want Claude Code to write authentic technical articles—enforcing an 11-point story spine (`story.md`), stripping AI-smell bold-bullet lists (`ai-smell.md`), checking mobile line-count budgets (`qiita.md`), and running automated Python inspection `scripts/` over both prose and diagram whitespace/color density (verified against intentionally broken regression fixtures in `examples/broken`)**: Choose **`minorun365/minorun-blog-skill`** (`49★` in 2 days, `25★/d`, `Apache-2.0`, Python + `SKILL.md`).
5. **Closed-Form FinOps Verdict (10,000 monthly live order-flow analyses, multi-turn document revisions, orchestrated coding skill runs, and automated technical blog QA checks = 100 batches)**:
   - **Path A (Commercial Institutional Order-Flow Feeds + External Editorial/Copywriting Retainers + Unvetted Prompt Rework + Manual Mobile/Diagram Blog QA)**: `$5,120.00/mo` fixed base + `$4,180.00/mo` usage = **`$9,300.00/mo`**;
   - **Path B (Microsoft Fabric Real-Time Intelligence + M365 Copilot Enterprise Editorial + GitHub Enterprise Actions QA)**: `$2,280.00/mo` base + `$1,180.00/mo` usage = **`$3,460.00/mo`** (**62.80% savings** vs Path A with enterprise streaming SLA and tenant governance);
   - **Path C (Self-Hosted Open-Source Stack: `order-flow-mcp` + `writing-order` + `mimir-skills` + `minorun-blog-skill`)**: `$58.00/mo` local MCP & CI runner base + `$232.00/mo` first-pass revision & zero-key stream usage = **`$290.00/mo`** (saving **`$9,010.00/mo`** or **96.88%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: Why do multi-turn LLM edits and "make it simpler" prompts so often ruin technical documents, and how do `writing-order` and `minorun-blog-skill` fix them?
- **Plain-Spoken Breakdown**:
  - **The 5 Chronic Disorders of Multi-Turn LLM Editing (`writing-order` fixes these)**:
    1. *Dangling Noun-Pile Headings*: Writing `"Pain Point: Information Lag and Cross-Team Scheduling"` instead of a complete single-claim sentence (`"Pain Point: Information Lag Disrupts Cross-Team Scheduling"`).
    2. *Forced Analogy Slop*: Turning every technical explanation into a cheesy metaphor about a busy restaurant kitchen or three-word rhyming slogans whenever asked to "write plainly."
    3. *Breathless Run-On Clauses*: Stacking 50 words of actions without punctuation.
    4. *Telegraphic Word-Chopping*: Cutting prepositions, subjects, and conjunctions to hit a word-count target instead of pruning tangential branches first.
    5. *Defensive Meta-Disclaimers*: When you tell the LLM *"Don't mention X"*, it rewrites the draft to say *"Note: This section intentionally excludes X"* right in the article body!
    `writing-order` packs concrete before/after rewrite rules into a single drop-in `SKILL.md` that cures all five disorders across any agent or web LLM.
  - **Executable Prose & Diagram Inspection (`minorun-blog-skill` fixes this)**: Created by AWS Hero `@minorun365`, `minorun-blog-skill` goes beyond prose prompts by shipping executable `scripts/` and intentionally broken test cases (`examples/broken`) that measure AI-smell phrases, mobile paragraph line counts, and diagram information density, color palettes, and whitespace margins before publication.

### Q2: What immediate architectural capabilities do `order-flow-mcp` and `mimir-skills` unlock?
- **`order-flow-mcp` (Institutional-Grade 10-Exchange Order-Flow Analytics Over Zero-Config MCP)**: Instead of basic OHLCV price tickers, `order-flow-mcp` streams real-time trades, L2 books, open interest, funding, and liquidations across 10 exchanges and computes footprint candles, CVD, volume profiles, VWAP bands, iceberg/absorption events, and venue lead/lag directly for your MCP client with zero API keys.
- **`mimir-skills` (25 Production-Vetted Orchestrator Skills with Pin-Audited Supply Chain)**: Extracted from the working `mimir` multi-agent orchestrator, `mimir-skills` publishes a transparent table of how frequently each of the 25 skills was actually used in production and pins every upstream author and exact Git commit SHA in `CREDITS.md`—setting a clean standard for open-source skill attribution and auditability.

### Q3: What operational boundaries should architects enforce?
1. **Read-Only Analytics Boundary for `order-flow-mcp`**: Keep `order-flow-mcp` strictly in the read-only market intelligence and risk-monitoring plane; never co-locate exchange execution private keys inside the same agent session.
2. **Pairing `writing-order` with `minorun-blog-skill` in Documentation CI**: Use `writing-order` during interactive drafting and multi-turn condensing, then run `minorun-blog-skill`'s `scripts/` in CI to verify figure whitespace, mobile readability, and zero AI-smell regressions.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Live Order-Flow MCP, Multi-Turn Revision Rules, Pin-Credited Skills & Blog QA Selection"] --> B{"Primary Workflow Need?"}
    B -->|"1. Live Market Microstructure & Order-Flow Analytics"| C{"Data Plane Scope?"}
    C -->|"Zero-Key 10-Exchange Footprint, CVD, Iceberg & Lead/Lag MCP"| C1["zadescoxp/order-flow-mcp (Apache-2.0)"]
    C -->|"Petabyte Enterprise Multi-Asset Eventhouse & KQL Alerting"| C2["Microsoft Fabric Real-Time Intelligence"]

    B -->|"2. Eliminating Multi-Turn LLM Editing & Word-Cutting Disorders"| D{"Target Document Type?"}
    D -->|"5-Rule Prose & Heading Order (No Fake Analogies / No Meta-Disclaimers)"| D1["rc8s2242sr-cmd/writing-order (Single SKILL.md · MIT)"]
    D -->|"PR & Earnings Filing Subtext Decoding"| D2["duyunzhoudyz/dyz-plain-talk-decoder"]

    B -->|"3. Adopting Vetted Orchestrator & Coding Skills with Clear Provenance"| E{"Require Upstream Commit Pinning & Usage Stats?"}
    E -->|"Yes: 25 Production Mimir Skills + CREDITS.md Commit SHAs"| E1["Motaghi/mimir-skills (MIT)"]
    E -->|"No: Automated Linting of Custom SKILL.md Files"| E2["skillland-io/skills"]

    B -->|"4. Technical Blog Authoring & Automated Figure/Mobile QA"| F{"Need Scripted Figure & AI-Smell Inspection?"}
    F -->|"Yes: 11-Item Story Spine + scripts/ Inspector + examples/broken"| F1["minorun365/minorun-blog-skill (Apache-2.0)"]
    F -->|"No: General Office Document Drafting"| F2["Microsoft 365 Copilot"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph DataAndSkills["1. Live Microstructure & Pin-Credited Skill Plane"]
        OF["zadescoxp/order-flow-mcp<br/>(10 Exchanges · Footprint / CVD / Iceberg / Lead-Lag)"]
        MS["Motaghi/mimir-skills<br/>(25 Production Skills · CREDITS.md Pinned SHAs)"]
    end

    subgraph EditorialEngine["2. Multi-Turn Revision & Automated Blog QA Plane"]
        WO["rc8s2242sr-cmd/writing-order<br/>(5 Revision Rules: Clean Headings · 2-Step Pruning · No Meta-Noise)"]
        MB["minorun365/minorun-blog-skill<br/>(11-Point Story + Figure/Line-Budget scripts/ + broken Fixtures)"]
    end

    subgraph OutputDeliverables["3. Publication-Grade Engineering & Market Briefs"]
        DOC["High-Signal Architecture Reviews, Market Microstructure Briefs & Tech Blogs"]
    end

    OF -->|"Streams Live Order-Flow Evidence"| WO
    MS -->|"Orchestrates Multi-Step Analysis"| WO
    WO -->|"Enforces 2-Step Pruning & Clean Syntax"| MB
    MB -->|"Verifies Figure Whitespace & Mobile Line Counts"| DOC
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Arch as Fintech Solution Architect / Tech Editor
    participant OF as order-flow-mcp (10 Exchanges)
    participant MS as mimir-skills (25 Orchestrator Skills)
    participant WO as writing-order (5-Rule Revision Skill)
    participant MB as minorun-blog-skill (Blog & Figure QA)

    Arch->>MS: Invokes mimir-skills to orchestrate a cross-exchange liquidity & architecture postmortem
    MS->>OF: Calls order-flow-mcp for live CVD divergence, book walls & iceberg absorption across 10 venues
    OF-->>MS: Returns structured footprint candle & venue lead/lag metrics
    MS->>WO: Drafts report & executes 3 rounds of word-count pruning under writing-order
    WO->>WO: Blocks forced analogies & defensive meta-disclaimers; rewrites headings as single complete claims
    WO->>MB: Passes revised markdown & architecture figures to minorun-blog-skill
    MB->>MB: Runs scripts/ inspector for ai-smell phrases, mobile line width & figure whitespace/palette balance
    MB-->>Arch: Publishes verified, zero-slop technical article & market brief
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `zadescoxp/order-flow-mcp` | `rc8s2242sr-cmd/writing-order` | `Motaghi/mimir-skills` | `minorun365/minorun-blog-skill` | Open-Source Peers (Basic Price Tickers / Generic Style Prompts / Uncredited Forks / Raw Markdown Lints) | Managed Cloud / Commercial PaaS (Exocharts/Bookmap + Editorial Agencies + Fabric RTI + M365 Copilot) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Zero-key live 10-exchange order-flow & microstructure MCP server | 5-rule universal prose & multi-turn revision discipline (`SKILL.md`) | 25 production-tested orchestrator & coding skills with pinned upstream credits | Technical blog authoring & automated prose/figure inspection skill | Simple OHLCV wrappers, vague "write better" prompts, or unattributed skill dumps | Commercial order-flow terminals, human editorial retainers & enterprise cloud streams |
| **Best-Fit Scenario** | Giving AI agents real-time footprint, CVD, volume profile & iceberg detection | Keeping multi-turn LLM document revisions and word-count cuts crisp and natural | Equipping single or orchestrated coding agents with proven, auditable skills | Publishing engineering blogs (Qiita, Zenn, corporate blogs) with verified figures | Casual single-pass notes or non-financial demos | Institutional trading desks and global enterprise data/content platforms |
| **Key Differentiator** | Streams 10 exchanges with zero API keys; computes absorption, OI regimes & lead/lag | Eliminates noun-pile titles, fake analogies, telegraphic cuts & defensive meta-notes | Includes real production usage counts + exact upstream commit SHAs in `CREDITS.md` | Combines 11-point story spine, `ai-smell.md`, figure QA `scripts/` & `examples/broken` tests | Lacks L2 order-flow microstructure, degrades on multi-turn edits, or ships unverified diagrams | 99.9% SLA and enterprise support, at high recurring terminal/editorial fees |
| **Integration Effort** | Very Low (Zero-key MCP connection in Claude/Codex/Cursor) | Very Low (Single `SKILL.md` works in any agent or web LLM) | Very Low (Copy desired `skills/*` folders into agent skills path) | Very Low (Drop into `.claude/skills/` and run inspection `scripts/`) | Low–Medium | Low–Medium |
| **Ops Complexity** | Very Low (Zero account or key management) | Very Low (Static single-file skill) | Very Low (Static skill folders with pinned lineage) | Very Low (Local Python verification scripts) | Low | Very Low (Fully managed cloud services) |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `Apache-2.0` | `MIT` / `Apache-2.0` | Commercial subscription / agency retainers |
| **Monthly TCO (10k workflows)** | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | `~$560.00–$1,150.00/mo` (including 5-round revision token waste & manual layout fixes) | **Path A: `$9,300.00/mo`** / **Path B (Azure): `$3,460.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 40-person fintech research, solution architecture, and developer-relations organization executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning live 10-exchange order-flow queries, multi-turn technical document revisions, orchestrated coding tasks, and automated technical blog/figure inspections.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Commercial Order-Flow Feeds + Editorial Retainers + Unvetted Prompts + Manual Blog QA | Path B: Azure Governed Stack (Microsoft Fabric Real-Time Intelligence + M365 Copilot + GitHub Actions QA) | Path C: Self-Hosted Open-Source Stack (`order-flow-mcp` + `writing-order` + `mimir-skills` + `minorun-blog-skill`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,120.00 / mo`** (`$1,920` order-flow terminal seats + `$2,000` external editorial retainer + `$1,200` content suite) | **`$2,280.00 / mo`** (Fabric RTI capacity + M365 Copilot seats + GitHub Enterprise) | **`$58.00 / mo`** (Local MCP daemon & documentation CI runner amortization) |
| **Marginal Cost per 100 Workflows** | **`$41.80 / 100 runs`** (Commercial market data API calls + 5–8 wasted LLM rewrite turns per document) | **`$11.80 / 100 runs`** (Fabric Eventstream ingestion + batch Azure OpenAI editorial tokens) | **`$2.32 / 100 runs`** (Zero-key `order-flow-mcp` streams + 2-step clean pruning via `writing-order`) |
| **10,000 Workflows (100 Batches) Variable Cost** | **`$4,180.00 / mo`** (`100 × $41.80`) | **`$1,180.00 / mo`** (`100 × $11.80`) | **`$232.00 / mo`** (`100 × $2.32`) |
| **Total Monthly TCO** | **`$9,300.00 / mo`** (Baseline) | **`$3,460.00 / mo`** (Saves `$5,840.00/mo`, **-62.80%** vs Path A) | **`$290.00 / mo`** (Saves **`$9,010.00/mo`**, **-96.88%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Read-Only Market Telemetry Boundary] Isolate `order-flow-mcp` from Trade Execution Keys**: Use `order-flow-mcp` strictly for read-only order-flow analytics, iceberg detection, and risk alerting without exposing signing keys in the same MCP host.
- [ ] **[Multi-Turn Revision Guardrail] Preload `writing-order` in Technical Documentation & Proposal Agents**: Enforce single-claim complete-sentence headings, two-step branch pruning, and zero defensive meta-disclaimers across all multi-turn document edits.
- [ ] **[Supply-Chain Attribution Ledger] Maintain `CREDITS.md` Commit Pinning Modeled on `mimir-skills`**: Record the upstream author, license, and exact Git commit SHA whenever adapting third-party agent skills for internal use.
- [ ] **[Automated Blog & Figure CI Gate] Run `minorun-blog-skill` Inspection `scripts/` Before Publishing**: Validate every engineering blog post against `ai-smell.md`, mobile line-width limits, and figure whitespace/palette checks, using `examples/broken` to verify CI gate sensitivity.
