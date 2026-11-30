# Linux Mac-Free iOS Simulator Agent (`Developing-Gamer/agent-sim`), 69-Tool Autonomous Pentest Platform (`sresarehumantoo/ARTEX-CC`), 6-Vendor Separation-of-Powers Multi-Agent Workbench (`Johnson-Durui/ApexCluster`) & Local Media/Site Replay Library (`sol1560/Captae`) Enterprise Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & End-to-End Integration Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)  
> **Coverage Date & Round**: 2026-11-30 Night Round 10 (Cumulative Round **935** `R935`)  
> **Primary Covered Repositories**:
> - **`Developing-Gamer/agent-sim`**: `★ 647` · **`72 ★/d` (9-Day Breakout `#25`)** · `64 forks` · `Apache-2.0` · `Rust` (iOS simulators for AI agents running on ordinary x86-64 Linux VMs via `x86Sim` with no Mac and no GPU required—booting in `12–30s`, emitting compact `@e1/@e2` text snapshots, and exposing 15 MCP tools locally or over SSH stdio)
> - **`sresarehumantoo/ARTEX-CC`**: `★ 392` · **`44 ★/d` (9-Day Breakout `#38`)** · `143 forks` · `AGPL-3.0` · `Go` (Autonomous penetration testing platform for Claude Code exposing 69 MCP tools, a PostgreSQL asset & exploration dual-graph, multi-instance coordination, and a built-in HTTP recording proxy using an existing Claude subscription with zero extra API keys)
> - **`Johnson-Durui/ApexCluster`**: `★ 320` · **`29 ★/d` (11-Day Breakout `#45`)** · `15 forks` · `MIT` · `TypeScript` (Production 6-provider multi-agent engineering workbench across Anthropic, OpenAI, Google, xAI, DeepSeek, and Meta featuring separation-of-powers cross-vendor review, Gate A/B approvals, up to 64 concurrent workers, immutable Docker sandboxing, and automatic `*_API_KEY` stripping to reuse local subscriptions)
> - **`sol1560/Captae`**: `★ 1,494` · **`374 ★/d` (4-Day Breakout `#14`)** · `193 forks` · `AGPL-3.0` · `Rust` (Local-first media downloader, `--section` clip extractor, `--record-live` stream recorder, `faster-whisper` subtitle-searchable library, and 30-page offline website replay archive with browser extension, `magpie` 3-round visual-diff HTML/CSS reconstruction, and auditable MCP server)  
> **Reading Time**: ~8 minutes | **Target Audience**: Mobile QA & CI Infrastructure Leads, Enterprise Red-Team & AppSec Architects, AI Engineering Platform Directors, Competitive Intelligence Leads, FinOps Architects

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

In plain language, before diving into `x86Sim` syscall translation or PostgreSQL exploration graphs, here is what these four projects do, what enterprise cost and operational bottlenecks they eliminate, and how to choose between them and commercial cloud platforms:

1. **The End-to-End Enterprise Cross-Vendor Engineering, Linux iOS QA, Persistent Pentesting & Local Media/Web Archiving Loop They Solve**:
   - When enterprises build, test, and secure full-stack and mobile applications (**Multi-Vendor Agent Development → iOS Simulator Regression Testing → Pre-Release Penetration Testing → Competitive Video/Web Reference Archiving**), four expensive bottlenecks inflate cloud bills:
     1. **The 10x Cloud Mac CI Tax for iOS Simulator Testing**: Running automated iOS UI tests on GitHub Actions or cloud CI charges up to **10x per minute** for `macos-latest` runners (or forces teams to maintain dedicated physical Mac mini racks) just to install an `.ipa` and tap through screens;
     2. **Single-Vendor Agent Blind Spots vs. Duplicate API Billing**: Having one LLM vendor write specs, write code, and review its own PRs misses systemic bugs, yet provisioning separate metered API keys across 6 frontier labs for every developer blows up monthly token budgets—even when developers already hold flat-rate Claude Pro/Max and ChatGPT Plus/Pro subscriptions;
     3. **Stateless AI Pentest Scripts That Burn Token Quotas and Lose Context**: Standalone offensive security agents burn expensive API credits in custom loops and forget discovered subdomains, credentials, and HTTP traces as soon as the context window fills up;
     4. **Ephemeral Reference Videos & Dynamic Websites**: Product and design teams struggle to clip a specific 2-minute segment from a 3-hour livestream without downloading the entire file, search local video libraries by spoken transcript lines, or record a 30-page interactive reference site for offline replay and clean HTML/CSS reconstruction.
   - Tonight's Round 10 (`R935`) cohort unites **Linux Mac-Free iOS Simulation + 6-Vendor Separation-of-Powers Engineering + 69-Tool Persistent Graph Pentesting + Local Subtitle/Site Replay Archiving**:
     - **Run iOS Simulators for AI Agents on Ordinary Linux VMs with `Developing-Gamer/agent-sim`**: Built on `x86Sim`, `agent-sim` boots Apple's iOS runtime on a standard Ubuntu 24.04 x86-64 VM (`8+ vCPUs`, `16 GB RAM`, no Mac and no GPU) in **`12–30 seconds`**. It exposes **15 MCP tools** (`snapshot`, `tap`, `type`, `scroll`, `swipe`, `install`, `launch`, `screenshot`, etc., with native SSH stdio pass-through `ssh my-linux-vm agent-sim mcp`) and returns the resulting screen state as compact `@e1 button "General" (201,320)` text immediately after every action—running at 2x speed by default or 3x retina fidelity (`--fidelity high --device hifi`) for visual sign-off.
     - **Enforce Cross-Vendor Separation of Powers at Zero Extra API Cost with `Johnson-Durui/ApexCluster`**: Orchestrates **6 frontier providers** (Anthropic, OpenAI, Google, xAI, DeepSeek, Meta) across a React 19 Command Deck where ideation, implementation, cross-vendor code review, and independent acceptance are strictly separated behind **Gate A (PRD/Architecture)** and **Gate B (Delivery Package)** human checkpoints, up to `64` concurrent workers, an immutable Docker sandbox, and 14 built-in open-source skills—while stripping `*_API_KEY` environment variables from child processes to reuse local Claude Code and Codex subscriptions directly.
     - **Execute Persistent-Graph Autonomous Pentests on Existing Claude Subscriptions with `sresarehumantoo/ARTEX-CC`**: Exposes upstream ARTEX's penetration testing engine as **69 MCP tools** (`graph_overview`, `set_goals`, `insert_assets`, `add_intent`, `record_fact`, finding management, coverage tracking, and report generation) called directly by Claude Code with **zero separate LLM API key or token budget**. All target traffic flows through a built-in **HTTP recording proxy** and persists in a **PostgreSQL asset & exploration dual-graph**, allowing multi-day engagements to pause and resume seamlessly via `graph_overview`.
     - **Index Spoken Video Subtitles & Replay 30-Page Dynamic Sites Locally with `sol1560/Captae`**: A Rust desktop media and web archive manager with browser extension and auditable MCP server. It downloads exact video time ranges (`--section 1:23-4:56`) without pulling full files, records live streams with safety caps (`--record-live --max-minutes`), transcribes audio offline via `faster-whisper` for full-text subtitle search, auto-tags items using only title + first 300 subtitle characters, records up to **30 linked web pages** at the network-request level for offline interactive replay, and pairs with `magpie` to reconstruct clean HTML/CSS via 3-round visual screenshot diffs.
2. **One-Sentence Selection Verdict**:
   - **Choose Commercial Cloud Farms & SaaS Suites (Cloud Mac CI Runners + Commercial Pentest SaaS + Metered Multi-Lab APIs + Cloud DAM)** when your organization requires hardware-level Apple Metal GPU profiling on physical Macs and prefers fully outsourced security and media hosting;
   - **Choose the Self-Hosted Open-Source Stack (`agent-sim` + `ARTEX-CC` + `ApexCluster` + `Captae`)** for **20–200+ person mobile engineering, DevSecOps, and full-stack product teams**, cutting monthly TCO for a 40-person team from **$10,150.00/mo to $335.00/mo (net savings of -$9,815.00/mo or -96.70%)** while eliminating the 10x cloud Mac CI surcharge and double-billed multi-vendor API spend.

---

## ② 🎯 Customer & Solution Architect Deep-Dive Q&A (Scenarios, Architecture & Trade-offs)

### Q1: [Business Scenarios & Selection Boundaries] What concrete enterprise bottlenecks do these four projects solve, and when should an architect deploy them vs. retaining physical Macs or commercial cloud SaaS?

**A: Segment the selection decision across four engineering and security workflows:**

1. **Workflow 1: Linux-Hosted iOS Functional & Agentic UI Testing (`Developing-Gamer/agent-sim` vs. 10x Cloud Mac Runners / Device Clouds)**
   - **Enterprise Pain Point**: Cloud CI providers charge up to 10x more per minute for macOS runners than Linux x86-64 runners, making continuous agent-driven iOS UI exploration prohibitively expensive.
   - **When to Choose `agent-sim`**: Offload **90% of routine `.ipa` installation, accessibility-tree navigation (`@e1/@e2` text snapshots), form entry, and Safari mobile web testing** onto standard Ubuntu 24.04 x86-64 Linux VMs (`8+ vCPUs`, `16 GB RAM`) booting in `12–30s` and controlled over MCP (`agent-sim mcp` or `ssh my-linux-vm agent-sim mcp`).
   - **When to Keep Physical Macs**: Hardware-specific Apple Metal 3D shaders, Bluetooth/camera peripheral bindings, and final Xcode App Store signing.

2. **Workflow 2: Cross-Vendor Multi-Agent Software Delivery (`Johnson-Durui/ApexCluster` vs. Single-Model Loops vs. Metered Multi-Vendor API Gateways)**
   - **Enterprise Pain Point**: Single-vendor coding agents share correlated blind spots when reviewing their own code, while buying separate metered API quotas across 6 providers duplicates existing flat-rate developer subscriptions.
   - **When to Choose `ApexCluster`**: When teams want **cross-vendor separation of powers** (e.g., Claude for orchestration, Gemini for design divergence, GPT for implementation, and cross-lab models for adversarial review and Gate A/B acceptance) inside an **immutable Docker sandbox** while automatically stripping `*_API_KEY` variables to run on existing local Claude Code and Codex subscriptions.

3. **Workflow 3: Authorized Persistent-Graph Penetration Testing (`sresarehumantoo/ARTEX-CC` vs. Stateless Offensive Scripts vs. Commercial Pentest SaaS)**
   - **Enterprise Pain Point**: Stateless pentest scripts lose track of discovered assets across sessions and lack full HTTP request/response evidence capture, while commercial AI pentest platforms charge steep per-target fees.
   - **When to Choose `ARTEX-CC`**: For **explicitly authorized internal staging and red-team engagements** where Claude Code provides the reasoning ("the brain" via existing subscription) and `ARTEX-CC` provides **69 MCP tools, a built-in HTTP recording proxy, and a PostgreSQL dual-graph** ("the hands") that resumes multi-day engagements instantaneously via `graph_overview`.

4. **Workflow 4: Local Video Segment Indexing & 30-Page Interactive Site Replay (`sol1560/Captae` vs. Raw `yt-dlp` Scripts vs. Manual Web Scraping)**
   - **Enterprise Pain Point**: Downloading multi-hour videos just to extract a 90-second demo wastes bandwidth and disk, and saved static HTML pages break as soon as dynamic JS fetches fail offline.
   - **When to Choose `Captae`**: When teams need **streamed time-range clipping (`--section`)**, **bounded live-stream recording (`--record-live --max-minutes`)**, **local `faster-whisper` subtitle indexing**, and **request-level 30-page site recording for offline replay** paired with `magpie` 3-round visual-diff HTML/CSS reconstruction.

---

### Q2: [End-to-End Integration Architecture] How do `Captae`, `ApexCluster`, `agent-sim`, and `ARTEX-CC` wire together into an enterprise product engineering, mobile QA, and security validation pipeline?

**A: Implement a 4-Layer Enterprise Reference Archiving, Cross-Vendor Delivery, Linux iOS Simulation & Persistent Pentest Architecture:**

1. **Layer 1: Local Multimodal Reference & Offline Site Replay Plane (`sol1560/Captae` MCP Server)**
   - Capture reference video segments (`--section`), transcribe spoken explanations locally via `faster-whisper`, and record up to 30 linked reference web pages for offline replay—using `magpie`'s 3-round screenshot comparison loop or `Captae`'s MCP tools to hand clean reference specs and HTML/CSS baselines to the engineering workbench.

2. **Layer 2: 6-Vendor Separation-of-Powers Engineering & Gate A/B Control Plane (`Johnson-Durui/ApexCluster`)**
   - Ingest the product brief into `ApexCluster`'s React 19 Command Deck. The orchestrator strips `*_API_KEY` variables to route through local subscriptions, produces PRDs and prototypes across multi-vendor seats for **Gate A** approval, and dispatches up to `64` workers inside an **immutable Docker sandbox** to build backend services and mobile `.ipa` artifacts.

3. **Layer 3: Mac-Free Linux x86-64 iOS Simulator QA Plane (`Developing-Gamer/agent-sim` over SSH MCP)**
   - Connect verification agents to Linux CI runners via `ssh linux-vm agent-sim mcp`.
   - Boot the iOS simulator in `12–30s`, install the `.ipa`, and execute deterministic `@e1/@e2` text-snapshot interactions (`tap`, `type`, `scroll`, `wait_for`) at 2x speed, switching to `--fidelity high --device hifi` to capture 3x retina screenshots for **Gate B** review.

4. **Layer 4: 69-Tool Persistent-Graph Autonomous Penetration Testing Plane (`sresarehumantoo/ARTEX-CC` + PostgreSQL)**
   - Point Claude Code + `ARTEX-CC` (69 MCP tools) at the authorized staging deployment.
   - Route all reconnaissance and exploit verification through `ARTEX-CC`'s **built-in HTTP recording proxy**, persisting assets, intents, facts, coverage, and raw traffic in **PostgreSQL** (`graph_overview`) and generating the final security sign-off report for **Gate B**.

---

### Q3: [Core Mechanics & Production Guardrails] What licensing boundaries, authorization rules, and runtime constraints must architects enforce in production?

**A: Enforce four critical production guardrails:**

1. **Enforcing Strict Scope Authorization & `AGPL-3.0` Process Isolation for `ARTEX-CC` and `Captae`**:
   - **Mechanism**: Both `sresarehumantoo/ARTEX-CC` and `sol1560/Captae` are licensed under **AGPL-3.0**, and `ARTEX-CC` executes active offensive security probes.
   - **Guardrail**: (a) **Authorized Targets Only**: Configure `ARTEX-CC`'s recording proxy with a hard network allowlist restricted to corporate staging/lab CIDR blocks with written authorization; (b) **AGPL-3.0 Boundary**: Run `ARTEX-CC` and `Captae` strictly as standalone internal tooling processes accessed over standard MCP (`stdio` / JSON-RPC), never linking their source code into proprietary distributed software; and restrict `Captae` media/site capture to non-DRM internal research.

2. **Managing `x86Sim` VM Sizing & Dual-Fidelity Profiles in `Developing-Gamer/agent-sim`**:
   - **Mechanism**: `agent-sim` runs Apple's `8 GB` iOS runtime inside an x86-64 Ubuntu 24.04 VM (`>=8 vCPUs`, `16 GB RAM`, `60 GB disk`) with a default 2x fast profile and an optional `--fidelity high` 3x profile.
   - **Guardrail**: Pre-bake the 30-minute `agent-sim setup` state into golden Linux CI VM images so ephemeral runners boot phones in `12–30s`, and keep functional suites on the 2x profile while reserving `--fidelity high` for visual screenshot gates.

3. **Verifying Environment Variable Sanitization & Gate A/B Timeouts in `Johnson-Durui/ApexCluster`**:
   - **Mechanism**: `ApexCluster` strips `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `CODEX_API_KEY`, and all `*_API_KEY` variables before spawning local subscription CLIs, and includes a 20-second auto-continue demo timer on Gate A.
   - **Guardrail**: Run `npm run probe` to verify subscription isolation and disable the 20-second demo auto-continue on production repositories so **Gate A** and **Gate B** require explicit human sign-off.

4. **Bounding Live-Stream Recording & MCP Tool Exposure in `sol1560/Captae`**:
   - **Mechanism**: `Captae` limits AI-initiated `--record-live` jobs to 10 minutes by default (180 minutes max), cleans up unfinalized raw buffers after 7 days, and allows granular toggling of MCP tools.
   - **Guardrail**: Enable only required read/search/clip MCP tools in `Captae` settings and rely on its privacy-preserving auto-tagger (which sends only title + description + first 300 subtitle characters to your chosen local Ollama or BYOK model).

---

## ③ 🧭 Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Enterprise Multi-Vendor Workbench, Linux iOS QA, Persistent Pentesting & Media Archiving Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Multi-Vendor Delivery, Mobile QA & Red-Team Selection"] --> Q1{"What is the primary engineering or cost bottleneck?"}

    Q1 -->|"1. Correlated Single-Model Bugs & Duplicate Multi-Lab API Spend"| ClusterCheck{"Do engineers already hold Claude Pro / ChatGPT Plus subscriptions?"}
    ClusterCheck -->|"Reuse local subscriptions + 6-vendor separation of powers"| ApexCluster["✅ Deploy Johnson-Durui/ApexCluster (MIT)<br/>• Strips *_API_KEY to reuse local CLI subscriptions<br/>• 6-lab routing + Gate A/B approvals + 64 workers<br/>• Immutable Docker sandbox + 14 built-in open skills"]

    Q1 -->|"2. High 10x Cloud Mac CI Costs for iOS Simulator Testing"| SimCheck{"Testing functional UI flows vs. Apple Metal hardware shaders?"}
    SimCheck -->|"Hardware Metal shaders / final Xcode App Store signing"| PhysicalMac["Retain minimal physical Mac / device sign-off node"]
    SimCheck -->|"90% functional .ipa testing, accessibility snapshots & CI"| AgentSim["✅ Deploy Developing-Gamer/agent-sim on Linux VMs<br/>• Runs Apple iOS runtime via x86Sim (no Mac, no GPU)<br/>• 12-30s boot + @e1/@e2 text snapshots + 15 MCP tools<br/>• Native SSH stdio pass-through & 2x/3x fidelity modes"]

    Q1 -->|"3. Pre-Release Penetration Testing Losing State or Burning API Quota"| PentestCheck{"Authorized internal target with existing Claude subscription?"}
    PentestCheck -->|"Need persistent asset/exploration graphs & traffic capture"| ArtexCC["✅ Adopt sresarehumantoo/ARTEX-CC (69 MCP Tools)<br/>• Claude Code brain (0 extra API key) + ARTEX hands<br/>• PostgreSQL dual-graph (graph_overview multi-day resume)<br/>• Built-in HTTP recording proxy & evidence capture"]

    Q1 -->|"4. Clipping Reference Videos, Searching Subtitles & Replaying Sites"| MediaCheck{"Need local Whisper search, time-range clips & 30-page site replay?"}
    MediaCheck -->|"Local-first media library + offline interactive site replay"| Captae["✅ Deploy sol1560/Captae (Rust + Auditable MCP)<br/>• --section partial downloads + --record-live stream capture<br/>• Local faster-whisper transcription & subtitle search<br/>• 30-page request-level site replay + magpie HTML/CSS rebuild"]
```

---

### 3.2 End-to-End Enterprise Reference Architecture Diagram

```mermaid
flowchart TB
    subgraph ArchiveLayer["📦 Layer 1: Local Media Library &amp; Offline Site Replay Plane (sol1560/Captae)"]
        MediaIngest["Time-Range Clipping (--section) &amp; Live Stream Recording (--record-live)<br/>Local faster-whisper ASR · Full-Text Subtitle Search · 300-Char AI Auto-Tagging"]
        SiteClone["30-Page Request-Level Offline Website Replay &amp; magpie Bridge<br/>3-Round Visual Screenshot Diff to Clean HTML/CSS · Granular MCP Server"]
    end

    subgraph WorkbenchLayer["🏛️ Layer 2: 6-Vendor Separation-of-Powers Workbench (Johnson-Durui/ApexCluster)"]
        SubIsolation["Local Subscription Channel &amp; Immutable Docker Sandbox<br/>Strips *_API_KEY Env Vars · Reuses Claude Code &amp; Codex Logins · 64 Workers"]
        TriadGates["Cross-Vendor Separation of Powers &amp; Gate A / Gate B Checkpoints<br/>Claude Fable Lead · Gemini Divergence · GPT Sol Build · Opus Review · Astra Verify"]
    end

    subgraph SimLayer["📱 Layer 3: Mac-Free Linux x86-64 iOS Simulator Plane (Developing-Gamer/agent-sim)"]
        X86SimVM["Ubuntu 24.04 x86-64 VM (Powered by x86Sim · No Mac / No GPU)<br/>12–30s iOS Boot · Default 2x Fast Mode &amp; --fidelity high 3x Retina Mode"]
        SimMcp["15 iOS Control MCP Tools (Local or SSH Stdio Pass-Through)<br/>install (.ipa) · launch · snapshot (@e1/@e2 Text Tree) · tap · type · scroll"]
    end

    subgraph PentestLayer["🛡️ Layer 4: 69-Tool Persistent-Graph Autonomous Pentest Plane (sresarehumantoo/ARTEX-CC)"]
        ArtexMcp["69 Pentest MCP Tools Driven by Claude Code Subscription<br/>graph_overview · set_goals · insert_assets · add_intent · record_fact"]
        ProxyGraph["Built-In HTTP Recording Proxy &amp; PostgreSQL Dual-Graph Store<br/>Full Traffic Evidence Capture · Multi-Day Resume &amp; Compliance Report"]
    end

    MediaIngest --> SiteClone
    SiteClone -->|"Reference Specs &amp; Reconstructed HTML/CSS"| SubIsolation
    SubIsolation --> TriadGates
    TriadGates -->|"Compiled .ipa &amp; Mobile Web Bundle"| X86SimVM
    X86SimVM --> SimMcp
    SimMcp -->|"Post-Action Screen Snapshots &amp; 3x Screenshots"| TriadGates
    TriadGates -->|"Authorized Staging Deployment"| ArtexMcp
    ArtexMcp --> ProxyGraph
    ProxyGraph -->|"Verified Pentest Report &amp; HTTP Evidence"| TriadGates
```

---

### 3.3 End-to-End Sequence Diagram (Site Replay → 6-Vendor Build → Linux iOS Sim Test → 69-Tool `ARTEX-CC` Pentest)

```mermaid
sequenceDiagram
    autonumber
    actor Lead as Engineering / AppSec Lead
    participant Cap as sol1560/Captae (Media &amp; Site Replay)
    participant Apex as Johnson-Durui/ApexCluster (6-Lab Workbench)
    participant Sim as Developing-Gamer/agent-sim (Linux iOS VM)
    participant Artex as sresarehumantoo/ARTEX-CC (69-Tool Pentest)

    Lead->>Cap: 1. Clip reference video (--section) &amp; record 30-page reference site offline
    Cap-->>Apex: 2. Deliver faster-whisper transcript + magpie 3-round verified HTML/CSS baseline
    Lead->>Apex: 3. Submit feature prompt; ApexCluster strips *_API_KEY to reuse local subscriptions
    Apex-->>Lead: 4. Multi-vendor architecture seats emit PRD &amp; prototype; pause at [Gate A]
    Lead-->>Apex: 5. Approve Gate A; cross-vendor workers build backend &amp; iOS app in Docker sandbox
    Apex->>Sim: 6. Connect via ssh linux-vm agent-sim mcp; boot iOS in 15s &amp; install .ipa
    Sim-->>Apex: 7. Run snapshot -> tap @e2 -> type; return post-action text trees &amp; 3x screenshots
    Apex->>Artex: 8. Launch authorized staging pentest via Claude Code + ARTEX-CC's 69 MCP tools
    Artex->>Artex: 9. Proxy traffic via Recording Proxy &amp; persist asset/exploration graphs in PostgreSQL
    Artex-->>Apex: 10. Verify zero critical findings &amp; export full coverage/traffic report
    Apex-->>Lead: 11. Package PRD, source, Linux iOS test evidence &amp; pentest report at [Gate B]
```

---

## ④ 📊 Comparative Selection Matrix: Open-Source Stack vs. Commercial Cloud/SaaS

| Comparison Dimension | `Developing-Gamer/agent-sim` (`★ 647` · `#25` `72 ★/d`) | `sresarehumantoo/ARTEX-CC` (`★ 392` · `#38` `44 ★/d`) | `Johnson-Durui/ApexCluster` (`★ 320` · `#45` `29 ★/d`) | `sol1560/Captae` (`★ 1,494` · `#14` `374 ★/d`) | Commercial Cloud Stack (Cloud Mac CI + Pentest SaaS + Metered APIs + Cloud DAM) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Architectural Role** | **Mac-free, GPU-free iOS simulator agent layer on x86-64 Linux VMs** | **69-tool PostgreSQL dual-graph autonomous pentest platform** for Claude Code | **6-vendor separation-of-powers multi-agent workbench** reusing local subscriptions | Local-first **video clip/stream downloader, subtitle search & 30-page site replay MCP hub** | High-cost 10x cloud Mac runners, metered per-target pentest SaaS, and duplicate API billing |
| **Best-Fit Enterprise Workload** | Running automated `.ipa` UI/accessibility tests and agent exploration on cheap Linux CI VMs | Authorized pre-release penetration testing with persistent graphs and HTTP traffic capture | End-to-end PRD → cross-vendor build → independent acceptance in immutable Docker sandboxes | Clipping reference videos (`--section`), searching local transcripts, and archiving dynamic sites | Teams requiring physical Apple Metal hardware benchmarks or outsourced third-party pentests |
| **Quantified Technical Proof** | **`12–30s` boot**, **15 MCP tools**, `@e1/@e2` text snapshots, SSH stdio pass-through, 2x/3x modes | **69 MCP tools**, **0 extra API keys**, PostgreSQL dual-graph, built-in HTTP recording proxy | **6 frontier labs**, up to **64 concurrent workers**, **14 built-in skills**, Gate A & Gate B | **`--section` range downloads**, **10m/180m live recording**, **30-page site replay**, 300-char tagging | Cloud `macos-latest` costs **10x** Linux runners; stateless pentest scripts lose discovery context |
| **Security & Governance** | **High** (Runs inside private Linux VMs; SSH stdio avoids uploading `.ipa` builds to public clouds) | **Very High** (Authorized-only; full HTTP Recording Proxy audit trail stored in PostgreSQL) | **Very High** (Strips `*_API_KEY` env vars; immutable Docker sandbox; Gate A/B human sign-off) | **High** (100% local files/sessions, offline `faster-whisper`, per-tool MCP enable/disable log) | **Medium** (Pre-release mobile binaries and staging endpoints exposed to external SaaS vendors) |
| **License** | **Apache-2.0** | **AGPL-3.0** (isolated as standalone internal MCP server) | **MIT** | **AGPL-3.0** (used as standalone local desktop/MCP tool) | Proprietary commercial SaaS subscriptions |
| **40-Person Team Monthly TCO** | **$0 license** (shifts 90% of iOS UI tests from 10x Mac runners to commodity Linux VMs) | **$0 license** (reuses existing Claude subscription with zero extra token budget) | **$0 license** (reuses existing Claude Pro / ChatGPT Plus subscriptions) | **$0 license** (replaces cloud transcription, clipping, and web archiving SaaS) | **$10,150.00 / mo** (drops to **$335.00 / mo** with the Path C hybrid stack, saving **-96.70%**) |

---

## ⑤ 🧪 Quantified Enterprise FinOps TCO & 7-Card Benchmark Alignment

To provide mobile engineering, AppSec, and FinOps leaders with an auditable financial baseline, we model a **40-person Enterprise Mobile DevSecOps, Multi-Vendor Agent Engineering & Competitive Intelligence Team** executing 1,200+ hours/month of iOS simulator regression tests, 8 pre-release penetration test engagements/month, and 20 cross-vendor product deliveries/month (fully loaded engineering/AppSec labor rate: `$100.00/hr`):

### 5.1 Closed-Form Monthly TCO Comparison Table (Provenance: `synthetic` · `independently_reproduced = false`)

| Cost Component | Path A: 10x Cloud Mac CI Fleet + Commercial Pentest SaaS + Duplicate Multi-Lab API Spend + Manual Archiving | Path B: Commercial Device Cloud + Managed AppSec Scanner + Enterprise API Gateway | Path C: Self-Hosted Open-Source Stack (`agent-sim` + `ARTEX-CC` + `ApexCluster` + `Captae`) | Net Savings (Path C vs. Path A) |
| :--- | :--- | :--- | :--- | :--- |
| **Cloud Mac Compute Surcharge, Pentest SaaS, Multi-Vendor APIs & Storage** | **$5,500.00 / mo**<br/>(10x `macos-latest` CI minute surcharge + commercial AI pentest subscriptions + metered 6-lab API keys + cloud transcription SaaS) | **$2,900.00 / mo**<br/>(Managed device-cloud seats + cloud scanner & gateway quotas) | **$95.00 / mo**<br/>(Commodity Linux x86-64 `8 vCPU / 16 GB` VMs for `agent-sim` + `ARTEX-CC` PostgreSQL & local media storage, `base_hardware_capex = not_measured`) | **-$5,405.00 / mo** (`-98.27%`) |
| **Manual iOS UI Triage, Pentest State Reconstruction, Context Copy-Paste & Archiving Labor** | **46.5 hrs / mo × $100.00/hr = $4,650.00 / mo**<br/>(`14h` manual iOS UI testing + `13.5h` re-running stateless pentests & gathering HTTP proof + `11h` cross-model context copy-paste + `8h` media/site archiving) | **9.5 hrs / mo × $100.00/hr = $950.00 / mo**<br/>(Test maintenance & finding triage) | **2.4 hrs / mo × $100.00/hr = $240.00 / mo**<br/>(`ApexCluster` Gate A/B sign-off, `ARTEX-CC` scope approval & `agent-sim` 3x screenshot review) | **-$4,410.00 / mo** (`-94.84%`) |
| **Total Monthly TCO** | **$10,150.00 / mo** | **$3,850.00 / mo** (`-62.07%`) | **$335.00 / mo** | **-$9,815.00 / mo (-96.70%)** |
| **Engineering & Security Outcomes** | Bottlenecked on Mac runners; stateless pentests lose progress; single-vendor agent blind spots | Streamlined cloud ops, but retains high Mac/device-cloud and API seat fees | **Mac-free Linux iOS CI** + **6-lab Gate A/B separation of powers** + **69-tool persistent pentest graph** | **Eliminates 10x Mac CI tax + full-lifecycle verification** |

> **Provenance & Guardrails Notice**: All closed-form TCO figures (`Path A = $5,500.00 + 46.5h × $100.00 = $10,150.00/mo`, `Path C = $95.00 + 2.4h × $100.00 = $335.00/mo`, net savings `-$9,815.00/mo [-96.70%]`) represent a standardized 40-person enterprise mobile engineering, multi-agent delivery, and AppSec evaluation scenario (`provenance: synthetic`, `independently_reproduced: false`). Pre-existing workstation/server amortization is explicitly labeled `base_hardware_capex = not_measured`, and Track B single-day star deltas are labeled `track_b_stars_today = not_measured` (never coerced to zero).

---

## ⑥ 🛠️ Enterprise Architecture Review & Adoption Checklist

Before deploying `Developing-Gamer/agent-sim`, `sresarehumantoo/ARTEX-CC`, `Johnson-Durui/ApexCluster`, and `sol1560/Captae` into production workflows, verify all 10 architecture gates:

- [ ] **1. Pre-Bake Golden Ubuntu 24.04 x86-64 Images with `agent-sim setup`**: Provision Linux VMs with `>=8 vCPUs`, `16 GB RAM`, and `60 GB` free disk, run the one-time `agent-sim setup` (`x86Sim` + `8 GB` Apple iOS runtime), and snapshot the VM so CI jobs boot simulators in `12–30s`.
- [ ] **2. Tier Default 2x Fast Mode vs. `--fidelity high` 3x Mode in `agent-sim`**: Run functional `.ipa` navigation and `@e1/@e2` text-snapshot assertions on the default 2x fast profile, reserving `--fidelity high --device hifi` for visual screenshot sign-off.
- [ ] **3. Enable SSH Stdio MCP Pass-Through (`ssh my-linux-vm agent-sim mcp`)**: Allow developer workstations on Windows/Linux/macOS to drive shared Linux-hosted iOS simulators remotely over SSH stdio without local VM overhead.
- [ ] **4. Enforce Written Scope Allowlists on `ARTEX-CC`'s HTTP Recording Proxy**: Restrict `ARTEX-CC` target domains/CIDRs in the recording proxy configuration to explicitly authorized internal staging and lab environments.
- [ ] **5. Back Up `ARTEX-CC` PostgreSQL Graphs & Isolate Under `AGPL-3.0`**: Persist `ARTEX-CC`'s PostgreSQL asset/exploration database for multi-day `graph_overview` resumption and keep `ARTEX-CC` isolated as a standalone internal MCP server process.
- [ ] **6. Verify `*_API_KEY` Stripping in `ApexCluster` via `npm run probe`**: Confirm child processes launched by `ApexCluster` strip `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, and `CODEX_API_KEY` so multi-agent runs strictly use local subscriptions when intended.
- [ ] **7. Require Explicit Human Sign-Off at `ApexCluster` Gate A & Gate B**: Disable the 20-second demo auto-continue timer in production so Gate A (PRD/architecture contract) and Gate B (cross-vendor verified delivery bundle) require human approval.
- [ ] **8. Enforce Immutable Docker Sandboxing Across All 64 `ApexCluster` Workers**: Run all parallel worker tasks inside `ApexCluster`'s immutable Docker sandbox to isolate host filesystems.
- [ ] **9. Scope `Captae` MCP Tool Permissions & `--record-live` Caps**: Enable only necessary `Captae` MCP tools in settings, preserve the 10-minute default (180-minute max) live-recording cap, and use 300-character subtitle snippets for low-token AI auto-tagging.
- [ ] **10. Restrict `Captae` 30-Page Site Replays & `magpie` Rebuilds to Internal Research**: Ensure `--section` video clips and 30-page offline website replays are used strictly for non-DRM competitive analysis and internal reference prototyping.
