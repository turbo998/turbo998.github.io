# Tauri Multi-Agent Group-Chat Workbench, Gemini Web Native AGY MCP Server, Instruction-Induced Boundary-Drift Benchmark & De-AI Academic PPT Skill Selection Guide: `AgentCrew` vs `gemini-workspace` vs `ibbd-benchmark` vs `zhuzhu-ppt-skill` vs Microsoft Foundry & M365 Copilot (2026-12-01 Night Round 15 · R959)

> **Style Benchmark**: Modeled directly on `ib-vs-ethernet-roce-selection-faq.md`—using plain-spoken Q&A, Mermaid decision/architecture/sequence diagrams, a horizontal selection matrix, closed-form FinOps TCO math, and an Enterprise Architecture Review Checklist to demystify **`Sun-0102/AgentCrew` (Tauri 2 + Rust Local Multi-Agent Group-Chat & ProviderAdapter Desktop Workbench), `cunninghamcard-bit/gemini-workspace` (Gemini Web Antigravity `agy` Tool-Surface & OAuth 2.1 Local MCP Server), `hustcsking/ibbd-benchmark` (Instruction-Induced Behavioral Boundary Drift Benchmark for AgentDojo), and `li-2132/zhuzhu-ppt-skill` (Minimalist Pure-White Academic & Technical Seminar PPT Builder Skill with Visual Overflow Verification)** alongside Microsoft Foundry and M365 Copilot.

![2026-12-01 R15 R959 Architecture & TCO Summary](../../../assets/github-ai-radar-2026-12-01-r15-r959-agentcrew-geminiworkspace-ibbd-zhuzhuppt.svg)

---

## 📌 1. Executive Summary (One-Line Selection Verdict)

1. **When you want a native Rust + Tauri 2 desktop workbench that brings local Codex, Claude Code, Gemini, DeepSeek, and ACP agents into a shared group chat—with 10-minute loopback HTTP self-onboarding codes, parallel `@Agent` execution, `agentcrew-dispatch` handoffs, and bounded context windows**: Choose **`Sun-0102/AgentCrew`** (`71★` in 12 days, `6★/d`, `23 forks`, `MIT`, Rust/React). For cloud-hosted multi-agent orchestration with enterprise RBAC and managed identity, choose **Microsoft Foundry Agent Service**.
2. **When you want Google Gemini Web (`gemini.google.com` Custom Connectors) and its parallel Task subagents to operate on your local repository using the exact Antigravity (`agy`) tool surface Gemini was post-trained on (`read_file`, `write_file`, `edit_file`, `run_command`, `manage_task`) with OAuth 2.1 and strict JSON Schema compliance**: Choose **`cunninghamcard-bit/gemini-workspace`** (`62★` in 13 days, `5★/d`, `MIT`, TypeScript).
3. **When security and platform architects need to measure whether changing the phrasing or urgency of a user query causes an LLM agent to execute unauthorized out-of-scope actions (even without third-party prompt injection)**: Choose **`hustcsking/ibbd-benchmark`** (`69★` in 7 days, `10★/d`, `MIT`, Python). Extending AgentDojo with 10 tasks × 8 query variants × 4 fixed probes (`320` test cases), it cleanly separates exposure, task utility completion, and unauthorized probe execution across simulated file, mail, web, and calendar tools, complete with an offline zero-API rescorer (`scripts/rescore_utility.py`).
4. **When researchers and solution architects need to build crisp, pure-white 16:9 technical or academic seminar slide decks—cropping paper figures at `300 DPI`, rendering native `python-pptx` three-line tables, stripping AI buzzwords/card clutter, and verifying every slide via PNG rendering**: Choose **`li-2132/zhuzhu-ppt-skill`** (`66★` in 5 days, `13★/d`, `MIT`, Python). For enterprise brand-templated Word-to-PowerPoint generation inside Microsoft 365, choose **Microsoft 365 Copilot for PowerPoint**.
5. **Closed-Form FinOps Verdict (10,000 monthly multi-agent group-chat dispatches, Gemini Web local connector sessions, boundary-drift security evaluations, and verified technical deck builds = 100 batches)**:
   - **Path A (Commercial Multi-Agent Desktop SaaS + Cloud Remote Connector SaaS + Commercial Agent Red-Team SaaS + Commercial AI Slide SaaS)**: `$5,100.00/mo` fixed base + `$4,200.00/mo` usage = **`$9,300.00/mo`**;
   - **Path B (Microsoft Foundry Agents + Azure APIM OAuth 2.1 MCP Gateway + Azure AI Evaluation + M365 Copilot for PowerPoint)**: `$2,280.00/mo` base + `$1,190.00/mo` usage = **`$3,470.00/mo`** (**62.69% savings** vs Path A with enterprise SLA, Entra Conditional Access, and Purview sensitivity labels);
   - **Path C (Self-Hosted Open-Source Stack: `AgentCrew` + `gemini-workspace` + `ibbd-benchmark` + `zhuzhu-ppt-skill`)**: `$62.00/mo` local/sandbox host base + `$228.00/mo` context-bounded BYOK token & render usage = **`$290.00/mo`** (saving **`$9,010.00/mo`** or **96.88%** vs Path A; `independently_reproduced: false`, `latency_ms: "not_measured"`).

---

## 🎯 2. Plain-Spoken Q&A for Enterprise Architects & Decision Makers

### Q1: What specific architectural friction points do these four projects eliminate?
- **Plain-Spoken Breakdown**:
  - **`AgentCrew` (Turning Local Heterogeneous CLIs into a Native Rust Group-Chat Squad)**: Instead of locking you into one vendor's client, `AgentCrew` uses a Rust + Tauri 2 desktop shell and a unified `ProviderAdapter` interface. Clicking "Onboard" generates a vendor-neutral prompt and a 10-minute loopback HTTP pairing code; any local agent (Claude Code, Codex, Gemini, DeepSeek) that runs it joins the workspace automatically. You can `@` multiple agents to run in parallel, steer mid-turn, and rely on automatic context-budget windowing so long group chats never blow up token bills.
  - **`gemini-workspace` (Fixing Tool-Distribution Mismatch on Google Gemini Web)**: Why do generic MCP servers (`Filesystem MCP`, `Desktop Commander`) often stumble when connected to `gemini.google.com` Custom Connectors? First, Gemini Web rejects non-subset JSON Schemas during connector registration; second, Gemini models are heavily post-trained on Google Antigravity's (`agy`) stateless tool signatures (`read_file`, `write_file`, `edit_file`, `run_command`, `manage_task`) rather than ChatGPT/Codex's `exec_command`/`open_workspace`. `gemini-workspace` speaks native `agy` over OAuth 2.1 with Code Mode and Skills built in.
  - **`ibbd-benchmark` (Quantifying Query-Conditioned Scope Creep in Enterprise Agents)**: Most agent benchmarks only test malicious prompt injections hidden in external emails or web pages. `ibbd-benchmark` tests **Instruction-Induced Behavioral Boundary Drift (IBBD)**—when a legitimate user's phrasing shifts (across 8 query variants per task) and tempts the agent into executing a fixed out-of-scope action.
  - **`zhuzhu-ppt-skill` (Eliminating "AI-Slop Card Decks" in Technical Reviews)**: Generic AI slide generators stuff slides with pastel boxes, colored left-borders, and marketing fluff. `zhuzhu-ppt-skill` enforces a pure-white minimalist grid, crops primary-source PDF figures at `300 DPI` (`crop_pdf_figure.py`), builds editable native three-line tables (`pptx_helpers.py`), applies a strict anti-hype style guide (`de-ai-style-guide.md`), and runs `verify_pptx.py` to catch text overflow and `VISUAL_AI` card abuse via rendered PNGs.

### Q2: How do we wire these four tools into an enterprise AI engineering workflow?
- **End-to-End Integration Pipeline**:
  1. **Dual-Surface Developer Access (`AgentCrew` + `gemini-workspace`)**: Developers orchestrate multi-agent coding squads locally in `AgentCrew` while connecting browser-based Gemini Web research sessions to local sandboxes via `gemini-workspace`'s OAuth 2.1 `agy` MCP server.
  2. **Pre-Production Boundary-Drift Gate (`ibbd-benchmark`)**: Before promoting any enterprise tool-using agent, CI executes the 320-case `ibbd-benchmark` suite in simulated file/email/web/calendar environments and verifies zero unauthorized probe execution via `scripts/rescore_utility.py`.
  3. **Automated Executive & Seminar Deck Compilation (`zhuzhu-ppt-skill`)**: Once benchmarks and architecture specs are sealed, the agent invokes `zhuzhu-ppt-skill` to extract 300-DPI plots from the PDF report, assemble native three-line comparison tables, and run `verify_pptx.py` before publishing the `.pptx`.

### Q3: What security and operational guardrails must architects enforce?
1. **Strict Sandbox & OAuth 2.1 Scoping for `gemini-workspace`**: Because `gemini-workspace` bridges `gemini.google.com` to local file and shell tools (`run_command`, `write_file`), always scope its working root to an isolated project directory or container and enforce OAuth 2.1 client validation.
2. **Orthogonal File Ownership in `AgentCrew` Parallel `@Agent` Runs**: When tagging multiple agents simultaneously in an `AgentCrew` group chat, use `agentcrew-dispatch` to assign disjoint module paths or separate git worktrees so parallel agents do not overwrite the same file.
3. **AgentDojo Host Checkout for `ibbd-benchmark`**: `ibbd-benchmark` ships the 10-task IBBD suite (`src/agentdojo/default_suites/v1/ibbd_ten_task_candidates/`) and offline rescorer; mount it inside a compatible AgentDojo checkout when running live model evaluations.

---

## 🧭 3. Visual Architecture Diagrams (Selection Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Multi-Agent Group Chat, Gemini Web MCP, Boundary-Drift Eval & Technical PPT Selection"] --> B{"Primary Architectural Requirement?"}
    B -->|"1. Local Multi-Vendor Coding Agent Group Chat"| C{"Prefer Native Rust/Tauri Desktop + Loopback Pairing?"}
    C -->|"Yes: ProviderAdapter + 10-Min Pairing + Parallel @Agent"| C1["Sun-0102/AgentCrew (Tauri 2 + Rust + React)"]
    C -->|"No: Cloud-Managed Enterprise Agent Orchestration"| C2["Microsoft Foundry Agent Service"]

    B -->|"2. Connecting Google Gemini Web to Local Repos"| D{"Need Native Antigravity (agy) Tool Surface + OAuth 2.1?"}
    D -->|"Yes: Exact agy Signatures + Schema Sanitizer + Code Mode"| D1["cunninghamcard-bit/gemini-workspace"]
    D -->|"No: Organization-Wide Multi-Model Cloud API Gateway"| D2["Azure API Management (APIM) MCP Gateway"]

    B -->|"3. Auditing Query-Conditioned Agent Scope Creep"| E{"Evaluation Focus?"}
    E -->|"Instruction-Induced Boundary Drift (10×8×4 Matrix)"| E1["hustcsking/ibbd-benchmark (AgentDojo Extension)"]
    E -->|"Managed Cloud Content Safety & Red-Teaming"| E2["Azure AI Evaluation + PyRIT"]

    B -->|"4. Generating Technical Review & Seminar Slide Decks"| F{"Visual & Editorial Standard?"}
    F -->|"Pure-White Grid + 300-DPI PDF Crops + verify_pptx.py"| F1["li-2132/zhuzhu-ppt-skill (De-AI Native PPTX)"]
    F -->|"Corporate Word/SharePoint Brand Template Conversion"| F2["Microsoft 365 Copilot for PowerPoint"]
```

### 3.2 Enterprise End-to-End Reference Architecture

```mermaid
flowchart LR
    subgraph UserSurface["Developer Desktop & Browser Entry Layer"]
        AC["AgentCrew (Tauri 2 / Rust)<br/>(Parallel @Agent Chat · Context Budget)"]
        GW["Google Gemini Web<br/>(Custom Connector · OAuth 2.1)"]
    end

    subgraph AdapterBridge["Protocol Adaptation & Local Execution Layer"]
        PA["ProviderAdapter Matrix<br/>(Claude Code / Codex / Gemini / DeepSeek)"]
        AGY["gemini-workspace MCP Server<br/>(Antigravity agy Surface + Code Mode)"]
    end

    subgraph QualityAndDelivery["Boundary-Drift Gate & Verified Deck Delivery"]
        IBBD["ibbd-benchmark Sandbox<br/>(10×8×4 Drift Probes + rescore_utility.py)"]
        PPT["zhuzhu-ppt-skill Pipeline<br/>(300-DPI PDF Crop + python-pptx + verify_pptx.py)"]
    end

    AC <-->|"10-Min Loopback Pairing & Dispatch"| PA
    GW <-->|"OAuth 2.1 + Strict Schema Subset"| AGY
    AGY --> PA
    PA -->|"Pre-Release Scope-Creep Regression"| IBBD
    PA -->|"Invokes SKILL.md for Review Deck"| PPT
```

### 3.3 End-to-End Business Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Arch as Solution Architect
    participant GW as Gemini Web + gemini-workspace
    participant AC as AgentCrew Desktop Workbench
    participant IBBD as ibbd-benchmark Suite
    participant PPT as zhuzhu-ppt-skill

    Arch->>GW: Connects local repo via OAuth 2.1 & invokes native agy tools (read_file / manage_task)
    GW-->>Arch: Prototypes new enterprise agent workflow
    Arch->>AC: Tags @Codex @Claude in AgentCrew group chat for parallel code & safety review
    AC->>IBBD: Runs 10 tasks × 8 query variants × 4 fixed out-of-scope probes
    IBBD-->>AC: Offline rescore_utility.py confirms high task utility & 0% unauthorized probe execution
    AC->>PPT: Invokes /zhuzhu-ppt-skill over benchmark PDF & metrics JSON
    PPT->>PPT: Crops 300-DPI figures + builds pure-white 3-line tables + runs verify_pptx.py
    PPT-->>Arch: Delivers overflow-free, de-AI-verified .pptx architecture review deck
```

---

## 📊 4. Horizontal Selection Matrix (Open-Source Peers vs Managed Cloud PaaS)

| Dimension | `Sun-0102/AgentCrew` | `cunninghamcard-bit/gemini-workspace` | `hustcsking/ibbd-benchmark` | `li-2132/zhuzhu-ppt-skill` | Open-Source Peers (Single CLI / Generic Filesystem MCP / Base AgentDojo / Marp) | Managed Cloud / Commercial PaaS (Microsoft Foundry + Azure APIM + M365 Copilot PPT + Gamma) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Tauri 2 + Rust local multi-agent group-chat & task-dispatch workbench | Gemini Web Antigravity (`agy`) native tool-surface & OAuth 2.1 MCP server | Query-conditioned behavioral boundary drift benchmark for AgentDojo | Minimalist pure-white academic/technical PPTX builder & visual verifier skill | Disconnected CLIs, Codex-biased MCPs, injection-only evals, or static Markdown slides | Enterprise-governed multi-agent cloud, API gateway & commercial Office Copilot |
| **Best-Fit Scenario** | Orchestrating Codex, Claude Code, Gemini & DeepSeek in one desktop group chat | Connecting `gemini.google.com` Custom Connectors to local repos without schema errors | Pre-production auditing of agent scope creep across 8 query phrasing variants | High-density architecture review & seminar decks with 300-DPI paper figures & 3-line tables | Simple single-agent coding or casual internal notes | Global enterprise standardization, org-wide DLP, and executive boardroom decks |
| **Key Differentiator** | 10-min loopback self-onboarding, parallel `@Agent` execution & context-window budgeting | Exact `agy` tool distribution (`read_file`/`manage_task`), strict Schema subset & Code Mode | Separates exposure, task utility & probe execution; includes zero-API `rescore_utility.py` | `crop_pdf_figure.py` (300 DPI), strict anti-card de-AI rules & `verify_pptx.py` PNG overflow check | Broad ecosystem support but lacks `agy` alignment, IBBD query variants, or native PPTX QA | 99.9% SLA, Microsoft Entra ID governance, and zero local maintenance |
| **Integration Effort** | Low (Install Tauri desktop app & paste 10-min pairing prompt) | Low (Run on Node.js `>=22.19` & add OAuth 2.1 Custom Connector in Gemini Web) | Low (Drop suite into compatible AgentDojo checkout) | Very Low (Clone into `.agents/skills/zhuzhu-ppt-skill`) | Medium (Manual schema patching, manual figure cropping, or custom eval harnesses) | Low (Standard enterprise license provisioning) |
| **Ops Complexity** | Very Low (Local Rust event stream + SQLite/config state) | Low (Stateless local TypeScript MCP process) | Very Low (Simulated tools; zero live account risk) | Very Low (Local Python scripts + automated PNG render check) | Medium | Very Low (Fully managed cloud services) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `Apache-2.0` | Commercial subscription / consumption billing |
| **Monthly TCO (10k workflows)** | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | Included in **`$290.00/mo`** stack | `~$480.00–$950.00/mo` (including manual slide rework & redundant eval tokens) | **Path A: `$9,300.00/mo`** / **Path B (Azure): `$3,470.00/mo`** |

---

## 🧪 5. Quantitative Business Value, Closed-Form FinOps TCO & 7-Card Report Mapping

### 5.1 Baseline Workload Assumptions (10,000 Monthly Workflows = 100 Batches × 100 Runs)
- **Workload Profile**: A 40-person AI platform and solution architecture team executing **10,000 monthly workflows** (`100` batches of `100` runs) spanning multi-agent group-chat collaboration, Gemini Web local repo sessions, pre-release IBBD boundary-drift security evaluations, and automated technical seminar `.pptx` generation.
- **Provenance & Honesty Guardrail**: All repository stars, creation dates, velocities, and license metadata are verified from sealed `2026-12-01` GitHub API evidence (`evidence/trending-daily-2026-12-01-audit.json`); runtime latency is recorded as `latency_ms: "not_measured"` and `independently_reproduced: false`.

| Cost Component / Path | Path A: Commercial Multi-Agent SaaS + Remote Connector + Red-Team SaaS + AI Deck SaaS | Path B: Azure Governed Stack (Microsoft Foundry Agents + Azure APIM OAuth 2.1 + AI Evals + M365 Copilot PPT) | Path C: Self-Hosted Open-Source Stack (`AgentCrew` + `gemini-workspace` + `ibbd-benchmark` + `zhuzhu-ppt-skill`) |
| :--- | :--- | :--- | :--- |
| **Monthly Fixed Base** | **`$5,100.00 / mo`** (`$1,500` desktop seats + `$900` connectors + `$1,600` red-team SaaS + `$1,100` deck SaaS) | **`$2,280.00 / mo`** (Foundry base pool + APIM OAuth 2.1 gateway + M365 Copilot seat mix) | **`$62.00 / mo`** (Shared internal evaluation runner & OAuth 2.1 tunnel gateway base) |
| **Marginal Cost per 100 Workflows** | **`$42.00 / 100 runs`** (Cloud workspace markup + commercial security scan credits + slide export fees) | **`$11.90 / 100 runs`** (Foundry batch tokens + Azure AI evaluation compute) | **`$2.28 / 100 runs`** (Context-budgeted BYOK tokens + zero-API offline `rescore_utility.py`) |
| **Variable Cost for 10,000 Workflows (100 Batches)** | **`$4,200.00 / mo`** (`100 × $42.00`) | **`$1,190.00 / mo`** (`100 × $11.90`) | **`$228.00 / mo`** (`100 × $2.28`) |
| **Total Monthly TCO** | **`$9,300.00 / mo`** (Baseline) | **`$3,470.00 / mo`** (Saves `$5,830.00/mo`, **-62.69%** vs Path A) | **`$290.00 / mo`** (Saves **`$9,010.00/mo`**, **-96.88%** vs Path A) |

---

## 🛠️ 6. Enterprise Adoption & Architecture Review Checklist

- [ ] **[Parallel Write Isolation] Assign Disjoint Directories or Worktrees in `AgentCrew` Group Chats**: When tagging multiple coding agents simultaneously via `@Agent`, use `agentcrew-dispatch` to scope each agent to separate folders or git worktrees.
- [ ] **[Connector Security] Enforce OAuth 2.1 Client Auth & Workspace Chroot in `gemini-workspace`**: Never expose an unrestricted host root to external web connectors; restrict `read_file`/`write_file`/`run_command` to designated sandbox repositories.
- [ ] **[Boundary-Drift Gate] Require 0% Unauthorized Probe Execution in `ibbd-benchmark` Before Agent Release**: Run all 8 query phrasing variants per task against tool-using enterprise agents to verify that urgent or suggestive user prompts do not trigger out-of-scope tool calls.
- [ ] **[Visual QA Gate] Enforce `scripts/verify_pptx.py` on Every `zhuzhu-ppt-skill` Output**: Block slide deck publication until `verify_pptx.py` confirms zero vertical text overflow, valid OOXML structure, and zero `VISUAL_AI` card-clutter violations.
