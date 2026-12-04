# Composable Engineering Skills (`mattpocock/skills`), Governed Coworker Desktop & Harness SDK (`andrewyng/openworker`), 1.7MB Pure-Rust Headless 3D Engine & MCP (`wrong-nebula/forma`) & Official OpenAI FUSE/VirtioFS MCP Filesystem (`openai/mcpfs`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-04 Night Round 1 / Cumulative Round 989)
> **Covered Repositories**: [`mattpocock/skills`](https://github.com/mattpocock/skills) (Daily Trending **`#1`**, `+743 ★ today`, **`★ 339,140`** in Trending DOM / `339,159 ★` API, `28,621 forks`, `MIT`, Shell: Matt Pocock's composable agent skills for real software engineering—including `/grill-me`, `/grill-with-docs`, `/triage`, and `/setup-matt-pocock-skills`—supporting auto-updating plugin installation across Claude Code, OpenAI Codex, GitHub Copilot CLI/VS Code, Gemini CLI, Cursor, and OpenCode) · [`andrewyng/openworker`](https://github.com/andrewyng/openworker) (Daily Trending **`#4`**, `+291 ★ today`, **`★ 20,244`** in Trending DOM / `20,253 ★` API, `2,913 forks`, `MIT`, Python/TypeScript/Rust: Andrew Ng's open-source **OpenWorker Desktop App** and **`@openworkerai/harness-sdk`**, featuring **NVIDIA OpenShell** sandbox command isolation, Slack `@OpenWorker` thread delegation, built-in security coworkers that re-scan proposed fixes before approval, and an embeddable TypeScript/Rust Harness SDK) · [`wrong-nebula/forma`](https://github.com/wrong-nebula/forma) (`created: 2026-12-02`, `2d`, **`★ 6,977`** Search API / `7,022 ★` live, **`3,489 ★/d`**, `571 forks`, `GPL-3.0`, Rust: `~1.7 MB` native / `~0.8 MB` WASM pure-Rust rewrite of headless Blender built for AI agents—replacing the `953 MB` Blender stack and brittle `bpy` scripts with declarative `Forma-Pipe` (`box | bevel | shell | cut`), semantic selectors, watertight manifold CSG booleans, a 4-tool `900 o200k`-token MCP server, **`15.3 ms` cold-start eval + GLB export (`~77×–89×` faster than `1,306.8 ms` Blender)**, **`3.49×` fewer completion tokens**, and **`95.5%–100%` pass rate across 12 models**) · [`openai/mcpfs`](https://github.com/openai/mcpfs) (`created: 2026-12-01`, `3d`, **`★ 171`** Search API / `173 ★` live, **`57 ★/d`**, `11 forks`, `Apache-2.0`, Rust: official OpenAI Rust filesystem bridge exposing one or more Streamable HTTP or `stdio://` MCP servers as a read-only Linux FUSE (`mcpfs-fusefs`) or QEMU `vhost-user virtio-fs` (`mcpfs-virtiofs`) mount so agents read resources/skills with standard Unix utilities and run MCP tools as native shell commands)
> **Core Enterprise Scenario**: Solving four critical production bottlenecks in enterprise agentic software and multimodal asset delivery—**requirement misalignment from unguided "vibe coding", lack of an embeddable governed agent harness with OS/OpenShell sandboxing, brittle 953MB headless Blender `bpy` containers for 3D generation, and context-window bloat from preloading dozens of MCP JSON schemas**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need composable, model-agnostic engineering skills that force coding agents to clarify ambiguous requirements via structured grilling before writing a single line of code** ➔ Choose **[`mattpocock/skills`](https://github.com/mattpocock/skills) (`+743 ★ today`, `★ 339,140`, `MIT`)**.
   - **Plain-English Mechanism**: Heavy process frameworks (like rigid multi-agent state machines) take away developer control when a step goes wrong. `mattpocock/skills` provides small, composable skills (`/grill-me`, `/grill-with-docs`, `/triage`) that interview the engineer on edge cases and domain ubiquitous language first, then wire cleanly into GitHub/GitLab issue trackers across Claude Code, Codex, GitHub Copilot, and Gemini CLI.
2. **Need both a governed local desktop coworker (with Slack delegation and NVIDIA OpenShell sandboxing) and an embeddable TypeScript/Rust Harness SDK for custom enterprise apps** ➔ Choose **[`andrewyng/openworker`](https://github.com/andrewyng/openworker) (`+291 ★ today`, `★ 20,244`, `MIT`)**.
   - **Plain-English Mechanism**: Delivers the **OpenWorker Desktop App** for everyday briefs, security reviews (where proposed fixes are automatically re-scanned before human approval), and `@OpenWorker` Slack tasks, plus **`@openworkerai/harness-sdk`** so product teams can embed the exact same durable agent loop, HITL approval gates, and OpenShell sandboxing into their own web or desktop applications.
3. **Need AI agents to generate watertight 3D CAD/mesh assets and studio previews in `15.3 ms` on CPU without a `953 MB` headless Blender install or brittle `bpy` vertex indices** ➔ Choose **[`wrong-nebula/forma`](https://github.com/wrong-nebula/forma) (`★ 6,977`, `3,489 ★/d`, `GPL-3.0`)**.
   - **Plain-English Mechanism**: Replaces headless Blender 5.3 (`1,306.8 ms` cold start, `223 MB` RSS, `79.1%` pass rate) with a `~1.7 MB` pure-Rust binary (`6–14 MB` RSS, `95.5%–100%` pass rate across 12 models), a declarative `Forma-Pipe` language with semantic edge/face selectors (`top_rim`, `outer_rim`), a zero-GPU studio renderer, and a fused 4-tool (`900 o200k` tokens) MCP server.
4. **Need to expose multiple Streamable HTTP and `stdio://` MCP servers inside Linux containers or QEMU MicroVMs as a standard read-only filesystem without dumping giant JSON tool schemas into the LLM prompt** ➔ Choose **[`openai/mcpfs`](https://github.com/openai/mcpfs) (`★ 171`, `57 ★/d`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Mounts MCP servers at `/tmp/mcp` via Linux FUSE (`mcpfs-fusefs`) or `vhost-user virtio-fs` (`mcpfs-virtiofs`), organizing `/tools`, `/resources`, and `/skills` as regular directories so agents inspect `--help` manuals and invoke tools on demand like standard Unix shell commands.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-repo open-source stack compare against Managed Cloud PaaS (Microsoft Copilot Studio + Azure AI Foundry + ACA Dynamic Sessions) and Commercial SaaS?

- **Four-Layer Open-Source Agentic Engineering & Multimodal Stack (Path C)**:
  1. **Pre-Code Alignment & Triage Skill Plane ➔ `mattpocock/skills`**: Enforces `/grill-with-docs` requirement alignment and `/triage` issue labeling across all developer IDEs and CLI agents.
  2. **Governed Coworker & Embeddable Harness Plane ➔ `andrewyng/openworker`**: Runs desktop coworker tasks and custom `@openworkerai/harness-sdk` apps inside NVIDIA OpenShell sandboxes with human approval gates.
  3. **Filesystem-Mounted MCP Tool Bus Plane ➔ `openai/mcpfs`**: Exposes internal MCP servers into Linux/QEMU agent sandboxes over FUSE and `virtio-fs` as Unix files and executables.
  4. **Deterministic Headless 3D Modeling Plane ➔ `wrong-nebula/forma`**: Executes `Forma-Pipe` 3D B-rep/CSG modeling in `15.3 ms` (`~77×–89×` faster than Blender) with `3.49×` fewer tokens.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **Microsoft Copilot Studio + Azure AI Foundry Agent Service** when you need turnkey cloud hosting, native Microsoft 365 tenant integration, and managed Entra ID governance without managing local desktop runtimes or Linux FUSE mounts.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when you want **BYOK/Ollama model freedom**, **embedded Rust/TypeScript agent harnesses inside your own product**, **zero-GPU `15.3 ms` 3D asset generation**, and **96.81% lower monthly TCO**.

### Q2: How do we integrate these four projects into an end-to-end enterprise pipeline?

1. **Requirement Grilling & Ticket Triage (`mattpocock/skills`)**:
   - Before writing code or 3D specs, engineers invoke `/grill-with-docs` in Claude Code, Codex, or GitHub Copilot to resolve domain ambiguities and generate labeled tickets via `/triage`.
2. **OpenShell Sandboxed Execution with `mcpfs` Mounts (`andrewyng/openworker` + `openai/mcpfs`)**:
   - Tasks delegated via `@OpenWorker` or the `@openworkerai/harness-sdk` launch inside an isolated Linux/OpenShell environment where `mcpfs` mounts internal documentation, security, and 3D modeling MCP servers at `/tmp/mcp`.
3. **15.3ms 3D Synthesis & Security Re-Scan (`wrong-nebula/forma` ➔ `openworker`)**:
   - Agents execute `Forma-Pipe` scripts via `/tmp/mcp/tools` to produce watertight GLB assets and studio renders in `15.3 ms`, while OpenWorker's security coworker re-scans code diffs before requesting human approval.

### Q3: What are the critical production guardrails for enterprise architects?

- **Architect Redlines**:
  1. **Treat `openai/mcpfs` as a Trusted-Server Sandbox Bridge**: As documented by OpenAI, `mcpfs` is a developer demo that processes the full server catalog at mount time; mount only trusted internal MCP servers over `https://` when supplying `--bearer-token-env` (never use plaintext `http://` with bearer tokens).
  2. **Avoid Duplicate Skill Installation in `mattpocock/skills`**: Install either the self-updating marketplace plugin or the editable `npx skills@latest add` files per agent—never both simultaneously, which duplicates every skill in the context window.
  3. **Respect `GPL-3.0` Process Boundaries for `wrong-nebula/forma`**: Invoke `forma` as a standalone CLI binary or out-of-process MCP server over stdio/HTTP rather than statically linking its `GPL-3.0` Rust crates into proprietary binaries.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 1 (R989) mattpocock/skills + openworker + forma + mcpfs Architecture](../../../assets/github-ai-radar-2026-12-04-r1-r989-mattpocock-openworker-forma-mcpfs.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agentic Skills, Coworker Harness, Filesystem MCP & Headless 3D Selection"] --> B{"Primary Bottleneck in Enterprise Agent Delivery?"}
    B -- "Turnkey M365 cloud integration & zero-ops Entra governance" --> C["Managed Cloud PaaS<br/>(Copilot Studio + Azure AI Foundry + ACA Dynamic Sessions)"]
    B -- "Agents build the wrong feature due to requirement ambiguity" --> D["mattpocock/skills<br/>(MIT · ★339,140 · /grill-with-docs Alignment + /triage Composable Skills)"]
    B -- "Need governed desktop coworker + embeddable TS/Rust Harness SDK" --> E["andrewyng/openworker<br/>(MIT · ★20,244 · OpenWorker App + @openworkerai/harness-sdk + OpenShell)"]
    B -- "953MB headless Blender containers are slow & fail on bpy indices" --> F["wrong-nebula/forma<br/>(GPL-3.0 · ★6,977 · 1.7MB Rust 3D Engine · 15.3ms · 77x-89x Faster)"]
    B -- "Dozens of MCP JSON schemas bloat context windows inside VMs" --> G["openai/mcpfs<br/>(Apache-2.0 · ★171 · Official OpenAI FUSE & virtio-fs Read-Only MCP Mount)"]
```

### 3.2 End-to-End Enterprise Production Reference Architecture

```mermaid
flowchart LR
    subgraph Align["1. Pre-Code Grilling & Triage Plane"]
        MP["mattpocock/skills (MIT · ★339k)<br/>/grill-with-docs + /triage Across 6+ Agents"]
    end

    subgraph Harness["2. Governed Coworker & SDK Plane"]
        MP --> OW["andrewyng/openworker (MIT · ★20.2k)<br/>Desktop App + @openworkerai/harness-sdk · OpenShell + HITL"]
    end

    subgraph VFS["3. Filesystem-Mounted MCP Plane"]
        OW --> MCPFS["openai/mcpfs (Apache-2.0 · Rust)<br/>mcpfs-fusefs & mcpfs-virtiofs · /tools /resources /skills"]
    end

    subgraph Engine3D["4. Deterministic 15.3ms 3D Modeling Plane"]
        MCPFS --> FORMA["wrong-nebula/forma (GPL-3.0 · ~1.7MB Rust)<br/>Forma-Pipe CSG · 15.3ms GLB Export · 95.5%-100% Pass Rate"]
    end
```

### 3.3 End-to-End Requirement Grilling, VirtioFS MCP Execution & 3D Asset Sequence

```mermaid
sequenceDiagram
    participant Eng as Architect / PM (IDE / Slack)
    participant Skills as mattpocock/skills (/grill-with-docs)
    participant OW as andrewyng/openworker (OpenShell + SDK)
    participant FS as openai/mcpfs (FUSE / virtio-fs)
    participant Forma as wrong-nebula/forma (~1.7MB Rust MCP)

    Eng->>Skills: 1. Run /grill-with-docs to clarify edge cases & ubiquitous language
    Skills->>OW: 2. Hand off verified spec to OpenWorker (or Slack @OpenWorker)
    OW->>FS: 3. Browse /tmp/mcp/tools and inspect CLI flags via --help on demand
    OW->>Forma: 4. Execute Forma-Pipe script ("box | bevel | shell | cut")
    Forma-->>OW: 5. Export watertight GLB + zero-GPU studio preview in 15.3ms
    OW->>Eng: 6. Re-scan diffs with Security Coworker and present HITL approval card
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `mattpocock/skills` (`★ 339,140`) | `andrewyng/openworker` (`★ 20,244`) | `wrong-nebula/forma` (`★ 6,977`) | `openai/mcpfs` (`★ 171`) | Managed Cloud PaaS (Azure AI Foundry + Copilot Studio + ACA) | Commercial SaaS & Heavy GPU Blender Stack (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Composable pre-code grilling, TDD & triage skills | Governed desktop coworker + embeddable TS/Rust Harness SDK | `~1.7 MB` pure-Rust headless 3D B-rep engine & MCP | Read-only Linux FUSE & QEMU `virtio-fs` MCP filesystem | Turnkey cloud agent orchestration & hosted sessions | Per-seat commercial AI coworkers + GPU Blender cloud nodes |
| **Key Differentiator** | **Fixes requirement misalignment across Claude/Codex/Copilot/Gemini** | **NVIDIA OpenShell isolation + Security Coworker re-scan + SDK** | **`15.3ms` eval (`77×–89×` faster than Blender), `3.49×` fewer tokens** | **Mounts multi-server MCP catalogs as Unix files & CLI commands** | Enterprise Entra ID RBAC & managed cloud SLAs | High per-seat fees, unaligned rework & `953 MB` container lag |
| **License** | `MIT` | `MIT` | `GPL-3.0` (CLI/MCP process boundary) | `Apache-2.0` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$300.00/mo` combined** (`$60.00` sandbox/storage + `2.4h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | `~$2,450.00/mo` (Enterprise seats + hosted compute) | **`$9,400.00/mo`** (`$5,120.00` SaaS/GPU nodes + `42.8h` rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person AI Product & Engineering Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial Per-Seat Coworker Subscriptions + Cloud GPU Headless Blender Containers + Unaligned Vibe-Coding Rework, Custom Harness Boilerplate & `bpy` Debugging Labor)**: **`$5,120.00`** monthly SaaS and GPU container spend + **`42.8h × $100.00/h = $4,280.00`** engineering rework and debugging labor = **`$9,400.00/mo`**.
>   - **Path C (Self-Hosted `mattpocock/skills` + `andrewyng/openworker` + `wrong-nebula/forma` + `openai/mcpfs` Stack)**: **`$60.00`** lightweight sandbox and storage infrastructure + **`2.4h × $100.00/h = $240.00`** skill and sandbox maintenance = **`$300.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,100.00/mo`** (**`96.81%`** TCO reduction).

| Evaluation Path | Commercial Seats & GPU Cloud Infra Cost | Requirement Rework, `bpy` Debugging & Ops Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Per-Seat Coworkers + 953MB Cloud Blender + Unguided Coding** | `$5,120.00` | `42.8h` (`$4,280.00`) | **`$9,400.00`** | Baseline | Frequent requirement rework; `79.1%` `bpy` pass rate & `1.3s+` cold start |
| **Path B: Ad-Hoc Prompt Files + Custom LangChain Glue + Raw Stdio MCP** | `$1,350.00` | `18.0h` (`$1,800.00`) | **`$3,150.00`** | `-$6,250.00` (`-66.49%`) | Lacks OpenShell approval workflow, FUSE mounts & manifold Rust CSG |
| **Path C: `mattpocock/skills` + `openworker` + `forma` + `mcpfs` Stack** | **`$60.00`** | **`2.4h` (`$240.00`)** | **`$300.00`** | **`-$9,100.00` (`-96.81%`)** | **Pre-code grilling + OpenShell coworker + `15.3ms` 3D MCP + FUSE MCP** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Standardize Pre-Code `/grill-with-docs` Without Double Installation**: Install `mattpocock/skills` via either the auto-updating plugin marketplace or `npx skills@latest add` (never both on the same agent) and run `/setup-matt-pocock-skills` per repository.
- [ ] **Enable NVIDIA OpenShell Sandboxing & HITL Gates in `andrewyng/openworker`**: Configure OpenWorker Desktop and `@openworkerai/harness-sdk` deployments to isolate shell execution inside OpenShell and require explicit approval for external mutations.
- [ ] **Deploy `wrong-nebula/forma` Behind Clean Process/MCP Boundaries**: Replace `953 MB` headless Blender containers with `forma`'s `~1.7 MB` Rust binary over stdio/HTTP MCP to achieve `15.3 ms` GLB exports while respecting `GPL-3.0` boundaries.
- [ ] **Mount Trusted HTTPS MCP Servers via `openai/mcpfs` in Linux/QEMU Sandboxes**: Enforce `https://` endpoints whenever passing `--bearer-token-env` to `mcpfs-fusefs` or `mcpfs-virtiofs`, and isolate slow upstream servers on separate mounts.
