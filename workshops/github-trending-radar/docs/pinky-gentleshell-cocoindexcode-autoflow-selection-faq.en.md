# Gateway-Enforced Phone HITL Control (`DIYgod/pinky`), Pi-Native Controlled Coding Workspace (`Gentleman-Programming/gentle-shell`), `-70%` Token AST Semantic Code Search (`cocoindex-io/cocoindex-code`) & TiDB Vector + DSPy GraphRAG (`pingcap/autoflow`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 27 / Cumulative Round `R1091`)
> **Covered Repositories**: [`DIYgod/pinky`](https://github.com/DIYgod/pinky) (**`★ 3,248`**, `347 forks`, `Apache-2.0`, Go: human-in-the-loop **iPhone [`iOS 16–27+`] and Android [`Android 10–17`] control over MCP** from `macOS`, `Windows`, and `Linux` [or standalone on the phone itself with no PC needed]—drawn on the GPU by `MyGo` [`16–22 MB` download, `~70 MB` idle RAM, `0%` idle CPU] with **payment and message approvals enforced deterministically by Pinky's gateway rather than agent prompt instructions**) · [`Gentleman-Programming/gentle-shell`](https://github.com/Gentleman-Programming/gentle-shell) (**`★ 3,240`**, `329 forks`, `MIT`, TypeScript: Pi-native controlled development workspace [`npm: gentle-pi`] uniting parallel coding agents, live tasks, persistent memory, engineering workflows, and verification evidence from prompt to reviewed commit) · [`cocoindex-io/cocoindex-code`](https://github.com/cocoindex-io/cocoindex-code) (**`★ 3,007`**, `254 forks`, `Apache-2.0`, Python + Rust `CocoIndex` engine: embedded **AST-based semantic code search** CLI, recommended Skill, and MCP server delivering **`70%` token savings** with a **1-minute default setup**) · [`pingcap/autoflow`](https://github.com/pingcap/autoflow) (**`★ 2,990`**, `193 forks`, `Apache-2.0`, Python, powering `https://tidb.ai`: PingCAP's open-source conversational **GraphRAG [Knowledge Graph + Vector]** knowledge base built on **TiDB Vector, LlamaIndex, and DSPy** with a built-in sitemap/documentation crawler and Perplexity-style search UI)
> **Core Enterprise Scenarios**: Enterprise mobile automation, developer productivity, and knowledge engineering teams face four recurring bottlenecks: **(1) letting AI agents operate real iPhones or Android devices while relying only on soft system-prompt rules ("ask before sending a message or paying") risks catastrophic unintended taps if the model hallucinates or encounters prompt injection; (2) coding agents using line-oriented `grep` read entire multi-thousand-line files into context, wasting `70%` of search tokens on irrelevant functions; (3) running parallel coding agents in a bare terminal lacks structured task, memory, and pre-commit evidence orchestration; and (4) standard vector-only RAG fails on multi-hop technical documentation queries that require entity/relationship knowledge graphs**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To let `Claude Code`, `Codex`, `Cursor`, or on-device models operate real iPhones (`iOS 16–27+`) and Android phones (`10–17`) with gateway-enforced human-in-the-loop approvals before payments or messages** ➔ Select **[`DIYgod/pinky`](https://github.com/DIYgod/pinky) (`★ 3,248`, `347 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: *"Approvals are enforced by Pinky's gateway, not by instructions to the agent."* Holds risky taps (payments by default, plus configurable messaging/mutation gates) until approved by the user, while its `MyGo` GPU-rendered desktop client consumes just `16–22 MB` disk and `~70 MB` idle RAM.
2. **To lead parallel coding agents, live tasks, memory, and commit verification evidence inside a Pi-native workspace (`gentle-pi`)** ➔ Select **[`Gentleman-Programming/gentle-shell`](https://github.com/Gentleman-Programming/gentle-shell) (`★ 3,240`, `329 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Extends `Pi` with structured task orchestration, persistent memory, and verification evidence so human engineers stay in control from initial prompt to reviewed Git commit.
3. **To cut coding agent search token consumption by `70%` using 1-minute AST-based semantic code chunking and search over the `CocoIndex` Rust engine** ➔ Select **[`cocoindex-io/cocoindex-code`](https://github.com/cocoindex-io/cocoindex-code) (`★ 3,007`, `254 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Indexes code at AST node boundaries via the `CocoIndex` Rust data transformation engine and exposes results via CLI, a recommended low-overhead Agent Skill, or MCP.
4. **To deploy a production-proven conversational GraphRAG knowledge base (`TiDB Vector` + `LlamaIndex` + `DSPy`) with built-in sitemap crawling (`tidb.ai`)** ➔ Select **[`pingcap/autoflow`](https://github.com/pingcap/autoflow) (`★ 2,990`, `193 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Combines knowledge-graph entity/relationship extraction and vector search inside TiDB with DSPy-tuned conversational synthesis and an embeddable web search UI.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Mobile Device Farm + Managed Knowledge Base, Path B), and Unapproved Mobile Scripts + Full-File Grep Token Waste + Commercial GraphRAG SaaS (Path A)?

- **Four-Layer Open-Source Pi Controlled Workspace, `-70%` Token AST Code Search, TiDB GraphRAG Knowledge Base & Gateway-Gated Phone HITL Stack (Path C)**:
  1. **Controlled Multi-Agent Workspace Layer ➔ `Gentleman-Programming/gentle-shell`**: Orchestrates parallel coding agents, live task state, and pre-commit verification evidence on `Pi` (`gentle-pi`).
  2. **`-70%` Token AST Semantic Code Search Layer ➔ `cocoindex-io/cocoindex-code`**: Returns exact AST-chunked functions and classes via Skill/MCP instead of reading whole files into context.
  3. **TiDB Vector + DSPy GraphRAG Knowledge Layer ➔ `pingcap/autoflow`**: Crawls engineering documentation sitemaps and answers multi-hop architectural queries with citations.
  4. **Gateway-Enforced iPhone/Android HITL Layer ➔ `DIYgod/pinky`**: Drives real iOS (`16–27+`) and Android (`10–17`) devices over MCP while holding risky taps at the gateway for human approval.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Mobile Device Farm + Managed Knowledge Base** when running unattended headless CI device smoke tests and single-hop document Q&A (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **gateway-enforced human approval on real iPhones/Androids, `70%` lower code-search token burn via AST indexing, Pi-native controlled agent workflows, and self-hosted TiDB GraphRAG**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise engineering workflow?

1. **Stage 1 — Workspace & AST Search Setup (`gentle-shell` + `cocoindex-code`)**:
   - Install `gentle-pi` (`Gentleman-Programming/gentle-shell`) and connect `cocoindex-io/cocoindex-code` via its recommended Skill mode so coding agents retrieve AST-bounded code snippets at `-70%` token cost.
2. **Stage 2 — Multi-Hop Documentation GraphRAG (`pingcap/autoflow`)**:
   - Deploy `tidbai/backend` and `tidbai/frontend` backed by TiDB Vector to crawl internal and vendor documentation sitemaps into a DSPy-optimized knowledge graph.
3. **Stage 3 — Gateway-Approved Real-Phone Verification (`DIYgod/pinky`)**:
   - Connect `Claude Code`, `Codex`, or `Cursor` to `Pinky` (`Settings › Agents`) to test and operate real iOS/Android apps while `Pinky`'s gateway holds any payment or external message tap for human approval.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Always Enforce High-Risk Mobile Approvals at `DIYgod/pinky`'s Gateway Layer Rather Than in Agent Prompts**: Never rely on an LLM prompt instruction to pause before tapping "Pay" or "Send"; configure `Pinky`'s gateway rules so risky tap coordinates/elements are deterministically held until the human operator clicks Approve.
  2. **Prefer the Recommended `Skill` Integration in `cocoindex-io/cocoindex-code` for Shell-Capable Coding Agents**: While `cocoindex-code` supports both MCP and Skill modes, using the recommended Skill mode avoids persistent MCP schema overhead on every turn while still delivering the `70%` AST search token reduction.
  3. **Follow `DIYgod/pinky`'s iOS Version Matrix (`iOS 16–17.3` vs. `17.4–26` vs. `27+`)**: `iOS 27+` requires zero phone-side install; `iOS 17.4–26` installs Pinky's iPhone app once from a Mac with Xcode; `iOS 16–17.3` uses WebDriverAgent over USB with Xcode.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 27 (R1091) DIYgod Pinky + gentle-shell + CocoIndex Code + PingCAP AutoFlow Architecture](../../../assets/github-ai-radar-2026-12-07-r27-r1091-pinky-gentleshell-cocoindexcode-autoflow.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Gateway-Gated Phone HITL, Pi Workspace, AST Code Search & TiDB GraphRAG Selection"] --> B{"What is your primary workflow & governance requirement?"}
    B -- "Unattended cloud device smoke tests & single-hop document RAG" --> C["Select Cloud Managed PaaS<br/>(Cloud Mobile Device Farm + Managed Knowledge Base Service)"]
    B -- "Let agents operate real iPhone/Android with gateway-enforced payment/send approvals" --> D["Select DIYgod/pinky<br/>(Apache-2.0 · ★3,248 · MyGo 16-22MB Client · Gateway-Enforced HITL)"]
    B -- "Lead parallel coding agents, live tasks, memory & commit evidence on Pi" --> E["Select Gentleman-Programming/gentle-shell<br/>(MIT · ★3,240 · npm: gentle-pi · Prompt to Reviewed Commit)"]
    B -- "Cut code search token usage by 70% via Rust CocoIndex AST semantic chunking" --> F["Select cocoindex-io/cocoindex-code<br/>(Apache-2.0 · ★3,007 · AST Semantic Search · 1-Min Setup · -70% Tokens)"]
    B -- "Conversational GraphRAG over technical docs using TiDB Vector, LlamaIndex & DSPy" --> G["Select pingcap/autoflow<br/>(Apache-2.0 · ★2,990 · Powers tidb.ai · Sitemap Crawler + GraphRAG)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Workspace["1. Pi Controlled Workspace"]
        GSHELL["Gentleman-Programming/gentle-shell (MIT · ★3.2k)<br/>gentle-pi · Parallel Agents · Tasks, Memory &amp; Evidence"]
    end

    subgraph ASTSearch["2. Rust AST Semantic Code Search"]
        GSHELL --> COCO["cocoindex-io/cocoindex-code (Apache-2.0 · ★3.0k)<br/>CocoIndex Rust Engine · AST Chunking · -70% Token Savings"]
    end

    subgraph GraphRAG["3. TiDB Vector + DSPy GraphRAG"]
        GSHELL --> AFLOW["pingcap/autoflow (Apache-2.0 · ★2.9k)<br/>TiDB Vector + LlamaIndex + DSPy · Sitemap Docs Crawler"]
    end

    subgraph PhoneHITL["4. Gateway-Enforced Phone HITL"]
        COCO --> PINKY["DIYgod/pinky (Apache-2.0 · ★3.2k)<br/>iOS 16-27+ &amp; Android 10-17 · MyGo ~70MB RAM · Gateway Approvals"]
        AFLOW --> PINKY
    end
```

### 3.3 End-to-End `gentle-shell` Orchestration, `cocoindex-code` AST Retrieval, `AutoFlow` GraphRAG & `Pinky` Gateway Approval Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer / Human Approver (Desktop or On-Phone)
    participant Gsh as Gentleman-Programming/gentle-shell (gentle-pi)
    participant Coco as cocoindex-io/cocoindex-code (AST Search -70% Tokens)
    participant Afl as pingcap/autoflow (TiDB Vector + DSPy GraphRAG)
    participant Pnk as DIYgod/pinky (iOS/Android Gateway HITL)

    Eng->>Gsh: 1. Dispatch mobile feature & workflow task in gentle-shell workspace
    Gsh->>Coco: 2. Retrieve AST-bounded functions via cocoindex-code Skill (-70% search tokens)
    Gsh->>Afl: 3. Query AutoFlow GraphRAG (TiDB Vector + DSPy) for multi-hop API & architecture docs
    Gsh->>Pnk: 4. Drive real iPhone/Android via Pinky MCP; gateway holds Send/Payment tap automatically
    Pnk->>Eng: 5. Human approves held tap in Pinky UI; verification evidence returns to gentle-shell for commit
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `DIYgod/pinky` (`★ 3,248`) | `gentle-shell` (`★ 3,240`) | `cocoindex-code` (`★ 3,007`) | `pingcap/autoflow` (`★ 2,990`) | Cloud Managed PaaS (`Cloud Device Farm + KB`) | Unapproved Scripts + Full-File Grep + SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Gateway-enforced HITL iPhone & Android control over MCP & on-device | Pi-native controlled workspace for parallel agents, tasks & evidence | Embedded AST-based semantic code search CLI, Skill & MCP (`CocoIndex`) | Conversational GraphRAG (`TiDB Vector` + `LlamaIndex` + `DSPy`) | Cloud device rental & single-hop managed vector search | Soft-prompt phone scripts, full-file grep token burn & commercial GraphRAG |
| **Key Quantified Metric** | **`★ 3,248`; `16–22 MB` app, `~70 MB` RAM, `0%` idle CPU; `iOS 16–27+`** | **`★ 3,240`; `gentle-pi` unifies memory, workflow & commit evidence** | **`★ 3,007`; `-70%` token savings + `1-min` default setup** | **`★ 2,990`; powers `tidb.ai` with GraphRAG + sitemap crawler** | 99.9% SLA, elastic cloud device pools | Unintended payment/message taps, 3.3x higher code search tokens |
| **Best-Fit Scenario** | Human-in-the-loop iPhone/Android operation with hard approval gates | Leading parallel coding agents on `Pi` from idea to reviewed commit | Fast, low-token AST code retrieval across Claude Code, Codex, Cursor | Multi-hop technical documentation Q&A with knowledge graphs & TiDB | Unattended cloud CI test suites | Teams reading whole files on every search and lacking mobile tap gates |
| **License** | `Apache-2.0` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` AutoFlow/TiDB storage + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack (`-70%` search token savings) | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` tokens/SaaS + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`DIYgod/pinky` `★ 3,248`, `Gentleman-Programming/gentle-shell` `★ 3,240`, `cocoindex-io/cocoindex-code` `★ 3,007`, and `pingcap/autoflow` `★ 2,990`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `DIYgod/pinky`'s `16–22 MB` MyGo GPU binary idling at `~70 MB` RAM and `0%` CPU with gateway-enforced approvals across `iOS 16–27+` and `Android 10–17`, `gentle-shell`'s `gentle-pi` workflow, `cocoindex-code`'s `70%` token savings and 1-minute setup, and `pingcap/autoflow`'s TiDB Vector + LlamaIndex + DSPy architecture are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise mobile HITL automation, AST code search, and GraphRAG team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly GraphRAG SaaS & Uncompressed Search Token Spend | Monthly Mobile Mis-Tap Rollbacks, Full-File Read & Graph Pipeline Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Unapproved Mobile Scripts + Full-File Grep + Commercial GraphRAG** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Mobile Farm + Managed Knowledge Base`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`pinky` + `gentle-shell` + `cocoindex-code` + `autoflow`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`DIYgod/pinky` Gateway-Enforced Payment & Message Approval Rules]** Configure `DIYgod/pinky`'s gateway to hold all payment, transfer, and external messaging taps on iOS (`16–27+`) and Android (`10–17`) until explicitly approved by the human operator.
- [ ] **[`gentle-shell` Controlled Pi Workspace & Pre-Commit Evidence]** Use `Gentleman-Programming/gentle-shell` (`gentle-pi`) to coordinate parallel coding agents, live tasks, and verification evidence prior to committing changes.
- [ ] **[`cocoindex-code` Recommended AST Skill Deployment]** Install `cocoindex-io/cocoindex-code` in its recommended Skill mode across `Claude Code`, `Codex`, and `Cursor` to achieve `70%` search token savings via AST-level code chunking.
- [ ] **[`pingcap/autoflow` Sitemap Crawling & TiDB Vector GraphRAG]** Deploy `pingcap/autoflow` (`tidbai/backend` + `tidbai/frontend`) over TiDB Vector to index documentation sitemaps into a DSPy-optimized conversational GraphRAG knowledge base.
