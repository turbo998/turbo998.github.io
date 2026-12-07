# CNCF Rust AI-Native POSIX File System (`CurvineIO/curvine`), 8-Type Local Editable Artifacts Studio (`openartifactsai/open-artifacts`), 6-Target Streaming MDC Markdown Engine (`comarkdown/comark`) & Tauri 2 Local MCP Hub with `$smart` Bilingual Routing (`skrstop/MCPHub-Desktop`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 38 / Cumulative Round `R1102`)
> **Covered Repositories**: [`CurvineIO/curvine`](https://github.com/CurvineIO/curvine) (**`★ 1,123`**, `171 forks`, `Apache-2.0`, Rust: **CNCF Sandbox** AI-native, cloud-native POSIX file system over object storage [S3] with a multi-tier distributed cache [`Memory + SSD + HDD`]—beating Alluxio Enterprise AI in **6 of 8 MLPerf Storage v2.0 runs**, passing **1,129 Linux Test Project [LTP] file system tests with zero failures**, scaling to **5 billion files** and **10,000+ stateful agent pods on EKS**, and powering AWS's reference architecture for **tiered KV cache on Amazon SageMaker HyperPod** with 1:1 S3 object mapping) · [`openartifactsai/open-artifacts`](https://github.com/openartifactsai/open-artifacts) (**`★ 1,137`**, `107 forks`, `Apache-2.0`, TypeScript: formerly `baoyu-design`, open and agent/model-agnostic local plain-file artifacts [`/open-artifacts`] where any coding agent creates editable **slides, UI designs, design systems, whiteboards, spreadsheets, dashboards, docs, and motion** opened in a local browser editor with PDF/PPTX/PNG/HTML export and one-click **"Send to agent"** comment feedback) · [`comarkdown/comark`](https://github.com/comarkdown/comark) (**`★ 1,120`**, `67 forks`, `MIT`, TypeScript: streaming Markdown parser and multi-target renderer [`npm install comark`] with MDC component syntax [`::alert{type="warning"}`], frame-by-frame auto-closing of unterminated streaming syntax, and serializable AST rendering across **React, Vue, Svelte, Angular, HTML, and ANSI terminals**) · [`skrstop/MCPHub-Desktop`](https://github.com/skrstop/MCPHub-Desktop) (**`★ 1,093`**, `37 forks`, `MIT`, TypeScript/Rust: Tauri 2 local-first desktop client extending `samanhappy/mcphub` with bundled Node/UV/Bun runtimes, Skills management, local hybrid-search RAG long-term memory, **local GGUF embedding & decision models [`decision_decide` MCP tool]**, and **`$smart` bilingual [ZH `<->` EN] hybrid semantic tool routing**)
> **Core Enterprise Scenarios**: Enterprise AI platform, frontend, and desktop productivity teams face four recurring bottlenecks: **(1) running 10,000+ stateful agent workspaces or LLM KV caches on Kubernetes hits cloud EBS volume attachment throttling or fails POSIX `git`/`inotify` expectations on naive S3 mounts; (2) when an agent generates a slide deck, UI mockup, or spreadsheet, humans cannot directly edit a title or pin a sticky-note comment in a visual editor and send it back to the agent session; (3) streaming LLM Markdown breaks or flickers when code fences or custom component tags arrive half-open; and (4) desktop MCP users struggle with missing Node/Python runtimes and bloated tool lists where Chinese queries fail to match English tool descriptions**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To provide full POSIX semantics (`1,129` LTP tests passed with `0` failures) and multi-tier `Memory+SSD+HDD` caching over S3 for 10,000+ stateful K8s agent pods and tiered LLM KV caches** ➔ Select **[`CurvineIO/curvine`](https://github.com/CurvineIO/curvine) (`★ 1,123`, `171 forks`, `Apache-2.0`, CNCF Sandbox)**.
   - **Plain-English Mechanism**: Beats Alluxio Enterprise AI in 6 of 8 MLPerf Storage v2.0 runs, provisions agent volumes via instant `mkdir` without cloud EBS API throttling, and maps files 1:1 to S3 objects.
2. **To let any coding agent (`Claude Code`, `Codex`, `Cursor`, `Copilot`) generate 8 types of local plain-file artifacts (slides, UI, whiteboards, sheets, dashboards, docs, motion) with a local visual editor and `"Send to agent"` feedback loop** ➔ Select **[`openartifactsai/open-artifacts`](https://github.com/openartifactsai/open-artifacts) (`★ 1,137`, `107 forks`, `Apache-2.0`, formerly `baoyu-design`)**.
   - **Plain-English Mechanism**: Opens plain local files at `http://127.0.0.1:<port>/a/<id>` for inline editing, commenting, PDF/PPTX/PNG/HTML export, and direct session feedback via `/open-artifacts`.
3. **To parse streaming AI Markdown with custom MDC components (`::component{props}`) once and render frame-accurate output across React, Vue, Svelte, Angular, HTML, and ANSI terminals** ➔ Select **[`comarkdown/comark`](https://github.com/comarkdown/comark) (`★ 1,120`, `67 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Auto-closes unterminated syntax (`**bold`, open code fences, half-open components) during streaming and emits a compact serializable AST (`['tag', props, ...children]`).
4. **To manage local MCP servers, Skills, local RAG long-term memory, and local GGUF decision/embedding models (`decision_decide` + `$smart` bilingual tool routing) in a zero-dependency Tauri 2 desktop app** ➔ Select **[`skrstop/MCPHub-Desktop`](https://github.com/skrstop/MCPHub-Desktop) (`★ 1,093`, `37 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Bundles Node, UV, and Bun runtimes out of the box and exposes `$smart` (`smart_route_search` / `smart_route_describe` / `smart_route_call`) for cross-lingual (ZH `<->` EN) hybrid vector + keyword tool routing.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Managed Cloud Lustre/FSx + Hosted Artifact Cloud + Cloud MCP Gateway, Path B), and Proprietary Storage Cache Licenses + Cloud EBS Throttling + Broken Streaming MDX + Manual Slide Rework (Path A)?

- **Four-Layer Open-Source CNCF POSIX/KV Cache Storage, Tauri 2 `$smart` Desktop MCP & Local Decision Hub, Comark 6-Target Streaming Renderer & Open Artifacts 8-Type Visual Studio Stack (Path C)**:
  1. **Cloud-Native POSIX & Tiered KV Cache Storage Layer ➔ `CurvineIO/curvine`**: Mounts S3 buckets as high-speed `Memory+SSD+HDD` cached POSIX volumes (`curvine-csi`) across 10,000+ K8s agent pods and LLM inference nodes.
  2. **Local-First Desktop MCP, RAG & `$smart` Decision Routing Layer ➔ `skrstop/MCPHub-Desktop`**: Runs local MCP servers with bundled Node/UV/Bun, `$smart` bilingual semantic tool routing, and local GGUF `decision_decide` models.
  3. **Decoupled Streaming Component Markdown Layer ➔ `comarkdown/comark`**: Auto-closes streaming LLM Markdown and MDC components into a serializable AST rendered across React, Vue, Svelte, Angular, HTML, and CLI.
  4. **8-Type Local Editable Artifact & Feedback Layer ➔ `openartifactsai/open-artifacts`**: Turns agent-generated plain file folders into interactive slide/UI/whiteboard/sheet editors with `"Send to agent"` comment round-trips.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Managed Cloud Lustre/FSx + Hosted Artifact Cloud + Cloud MCP Gateway** when all workloads run on managed cloud Lustre volumes and teams use browser-only SaaS whiteboards (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **CNCF `Curvine` POSIX/KV caching over S3 (`0` LTP failures, `6/8` MLPerf wins over Alluxio), local editable 8-type `/open-artifacts` with PPTX/PDF export, 6-target streaming `Comark` components, and zero-setup Tauri 2 `$smart` MCP routing (`MCPHub-Desktop`)**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end across enterprise cloud clusters and developer desktops?

1. **Stage 1 — Cloud-Scale Agent Workspaces & Tiered KV Cache (`CurvineIO/curvine`)**:
   - Install `curvine` and `curvine-csi` via Helm on EKS/Kubernetes so stateful agent pods and SageMaker/vLLM inference workers share a 5B-file POSIX namespace backed by S3.
2. **Stage 2 — Desktop `$smart` Tool Routing & Local GGUF Decisions (`skrstop/MCPHub-Desktop`)**:
   - Developers run `MCPHub-Desktop` (with bundled Node/UV/Bun), using `$smart` hybrid routing to discover tools across languages and `decision_decide` for fast local GGUF structured decisions.
3. **Stage 3 — Streaming UI & Editable Deliverable Loop (`comarkdown/comark` + `openartifactsai/open-artifacts`)**:
   - Stream live agent responses through `Comark` across web and CLI surfaces, and open generated decks, UI designs, whiteboards, and spreadsheets in `Open Artifacts` for inline editing and `"Send to agent"` iteration.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Use Directory-Backed Sub-Volumes (`mkdir`) in `CurvineIO/curvine` for High-Density Agent Pods**: Avoid provisioning separate cloud block volumes per agent pod; use `Curvine`'s directory volumes over its 5-billion-file POSIX namespace to scale to `10,000+` pods while retaining 1:1 plain S3 object readability.
  2. **Gate Model and MCP Connector Permissions in `openartifactsai/open-artifacts`**: When interactive artifacts (such as self-grading quizzes or formula-suggesting sheets) request LLM or MCP access, explicitly scope allowed sources in `Settings -> Models, Permissions and Connectors`.
  3. **Preserve Upstream Attribution and Configure GPU/CPU Split in `skrstop/MCPHub-Desktop`**: Retain `@samanhappy/mcphub` upstream attribution when distributing `MCPHub-Desktop` internally, and assign dedicated GPU/CPU execution targets for the local GGUF embedding and `decision_decide` models.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 38 (R1102) Curvine + Open Artifacts + Comark + MCPHub Desktop Architecture](../../../assets/github-ai-radar-2026-12-07-r38-r1102-curvine-openartifacts-comark-mcphubdesktop.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise CNCF POSIX Cache, 8-Type Editable Artifacts, 6-Target Streaming Markdown & Tauri MCP Hub Selection"] --> B{"What is your primary infrastructure or application requirement?"}
    B -- "Managed cloud Lustre/FSx storage & browser-only SaaS whiteboards" --> C["Select Cloud Managed PaaS<br/>(Managed Cloud Lustre/FSx + Hosted Artifact Cloud + Cloud MCP Gateway)"]
    B -- "Full POSIX over S3 (1,129 LTP tests) for 10,000+ K8s agent pods & tiered LLM KV cache" --> D["Select CurvineIO/curvine<br/>(Apache-2.0 · ★1,123 · CNCF Sandbox · Beats Alluxio in 6/8 MLPerf v2.0 Runs)"]
    B -- "Agent-agnostic local plain-file slides, UI, whiteboards, sheets & motion with Send to agent" --> E["Select openartifactsai/open-artifacts<br/>(Apache-2.0 · ★1,137 · Formerly baoyu-design · PDF/PPTX/PNG/HTML Export)"]
    B -- "Auto-closing streaming Markdown & ::component syntax rendered to React/Vue/Svelte/Angular/CLI" --> F["Select comarkdown/comark<br/>(MIT · ★1,120 · Serializable AST · Shiki, KaTeX & Mermaid Plugins)"]
    B -- "Zero-dependency Tauri 2 desktop MCP/Skill/RAG hub with $smart bilingual routing & GGUF decisions" --> G["Select skrstop/MCPHub-Desktop<br/>(MIT · ★1,093 · Bundled Node/UV/Bun · decision_decide & Hybrid RAG)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Storage["1. Curvine CNCF POSIX &amp; KV Cache"]
        CURV["CurvineIO/curvine (Apache-2.0 · ★1.1k)<br/>Memory+SSD+HDD Cache · 1,129 LTP Pass · 10k+ Agent Pods"]
    end

    subgraph DesktopHub["2. MCPHub-Desktop $smart &amp; GGUF Hub"]
        CURV --> MCPH["skrstop/MCPHub-Desktop (MIT · ★1.0k)<br/>Bundled Node/UV/Bun · $smart ZH&lt;-&gt;EN Routing · decision_decide"]
    end

    subgraph StreamMD["3. Comark 6-Target Streaming Renderer"]
        MCPH --> CMK["comarkdown/comark (MIT · ★1.1k)<br/>Auto-Close Streaming · ::component ➔ React/Vue/Svelte/Angular/CLI"]
    end

    subgraph Artifacts["4. Open Artifacts 8-Type Visual Editor"]
        CMK --> OART["openartifactsai/open-artifacts (Apache-2.0 · ★1.1k)<br/>Local Plain Files (Slides/UI/Sheets) · Send to agent Loop"]
    end
```

### 3.3 End-to-End `Curvine` Workspace Mount, `MCPHub` `$smart` Routing, `Comark` Streaming & `Open Artifacts` Interactive Edit Sequence

```mermaid
sequenceDiagram
    participant User as Architect / Analyst
    participant Mcp as skrstop/MCPHub-Desktop ($smart & decision_decide)
    participant Curv as CurvineIO/curvine (POSIX Cache & KV Store)
    participant Cmk as comarkdown/comark (Streaming Multi-Target Renderer)
    participant Oart as openartifactsai/open-artifacts (Local Visual Editor)

    User->>Mcp: 1. Issue cross-lingual query; $smart routes to MCP tool & local GGUF decision_decide scores options
    Mcp->>Curv: 2. Read/write project repo & tiered LLM KV cache on Curvine POSIX mount (1:1 S3 backed)
    Curv->>Cmk: 3. Stream agent Markdown & ::alert components; Comark auto-closes syntax across Web & CLI
    Cmk->>Oart: 4. /open-artifacts writes ./my-deck/ plain files & opens local editor at 127.0.0.1:<port>/a/<id>
    User->>Oart: 5. Edit slide title, pin comments & click "Send to agent" to iterate and export PPTX/PDF
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `CurvineIO/curvine` (`★ 1,123`) | `openartifactsai/open-artifacts` (`★ 1,137`) | `comarkdown/comark` (`★ 1,120`) | `skrstop/MCPHub-Desktop` (`★ 1,093`) | Cloud Managed PaaS (`Cloud Lustre + Artifact SaaS`) | Proprietary Cache + Broken MDX + Manual Slides (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | CNCF Sandbox Rust POSIX file system & multi-tier cache over S3 | Agent-agnostic 8-type local plain-file artifact studio & editor | Streaming MDC Markdown parser & 6-target renderer | Tauri 2 local-first MCP, Skill, RAG & GGUF decision desktop hub | Managed cloud parallel file system & SaaS collaboration suite | Expensive commercial cache licenses, EBS throttling & manual PPTX rework |
| **Key Quantified Metric** | **`★ 1,123`; `6/8` MLPerf wins vs Alluxio + `1,129` LTP tests (`0` fail)** | **`★ 1,137`; `8` artifact types + `4` export formats + `"Send to agent"`** | **`★ 1,120`; `6` render targets (React/Vue/Svelte/Angular/HTML/CLI)** | **`★ 1,093`; bundled `Node/UV/Bun` + `$smart` ZH`<->`EN + GGUF decide** | 99.9% SLA, cloud-managed storage | High per-node cache licensing fees & full-deck regeneration for 1-word edits |
| **Best-Fit Scenario** | 10,000+ stateful K8s agent pods, AI training & tiered LLM KV caches | Interactive slides, UI designs, whiteboards, sheets & motion in local files | Streaming AI Markdown with custom components across web & terminal | Zero-setup desktop MCP management, local RAG memory & `$smart` routing | Cloud-only teams on managed Lustre/FSx | Teams fighting K8s PVC limits, broken streaming MDX & static AI outputs |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `MIT` (extends `samanhappy/mcphub`) | Commercial Cloud PaaS | Proprietary Software + Manual Ops |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` cache/daemon node + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` licenses/EBS + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`CurvineIO/curvine` `★ 1,123`, `openartifactsai/open-artifacts` `★ 1,137`, `comarkdown/comark` `★ 1,120`, and `skrstop/MCPHub-Desktop` `★ 1,093`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `CurvineIO/curvine`'s (CNCF Sandbox) MLPerf Storage v2.0 `6/8` wins over Alluxio Enterprise AI, `1,129` LTP tests passed with `0` failures, `5B` files, `10,000+` EKS agent pods, and AWS SageMaker HyperPod tiered KV cache reference architecture, `openartifactsai/open-artifacts`'s (formerly `baoyu-design`) 8 artifact types and `"Send to agent"` workflow, `comarkdown/comark`'s streaming auto-close and 6 render targets, and `skrstop/MCPHub-Desktop`'s bundled Node/UV/Bun runtimes, `$smart` bilingual hybrid routing, and `decision_decide` GGUF tool are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise K8s agent storage, interactive artifact, streaming UI, and desktop MCP team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial Cache Licenses, Artifact SaaS & Cloud EBS Spend | Monthly K8s PVC Glue, Streaming MDX Fixes & Slide/Sheet Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Proprietary Cache Licenses + EBS Throttling + Broken MDX + Manual Rework** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Managed Lustre/FSx + Artifact Cloud + MCP Gateway`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`curvine` + `open-artifacts` + `comark` + `MCPHub-Desktop`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`CurvineIO/curvine` Helm CSI Deployment & 1:1 S3 Object Readability]** Deploy `curvine` and `curvine-csi` on Kubernetes for stateful agent workspaces and tiered KV caching, using `mkdir` directory volumes to avoid cloud EBS API throttling.
- [ ] **[`openartifactsai/open-artifacts` Local Editable Artifacts & `"Send to agent"` Loop]** Install `/open-artifacts` across coding agents so slides, UI designs, whiteboards, and spreadsheets are edited locally and round-tripped via `"Send to agent"`.
- [ ] **[`comarkdown/comark` Server-Side AST Parsing & Frame-Accurate Streaming Auto-Close]** Use `comark` to parse streaming LLM Markdown and `::component` blocks once and render across React, Vue, Svelte, Angular, HTML, and ANSI terminals.
- [ ] **[`skrstop/MCPHub-Desktop` `$smart` Bilingual Tool Routing & Local `decision_decide` GGUF]** Enable `$smart` hybrid vector+keyword routing and local GGUF `decision_decide` models in `MCPHub-Desktop` while preserving `@samanhappy/mcphub` upstream attribution.
