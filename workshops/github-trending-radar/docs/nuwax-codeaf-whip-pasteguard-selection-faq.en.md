# Enterprise Agent OS with Decoupled Sandbox Nodes (`nuwax-ai/nuwax`), `#1` DeepSWE Open-Model Software Factory (`Agent-Field/CodeAF`), Daemon-Backed Go Coding Harness (`context-labs/whip`) & 3-Surface Bidirectional PII/Secret Privacy Proxy (`sgasser/pasteguard`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 43 / Cumulative Round `R1107`)
> **Covered Repositories**: [`nuwax-ai/nuwax`](https://github.com/nuwax-ai/nuwax) (**`★ 926`**, `191 forks`, `Apache-2.0`, TypeScript: **Nuwax Agent OS** enterprise AI agent development and operation platform [`nuwax-cli`] decoupling the **Main Project Service** [agent creation/distribution, knowledge base, model proxy, memory system, plugin ecosystem] from horizontally scalable **Agent Computer [Sandbox]** nodes across multiple servers) · [`Agent-Field/CodeAF`](https://github.com/Agent-Field/CodeAF) (**`★ 905`**, `114 forks`, `Apache-2.0`, Go: single-binary open-source software factory built for open models—ranked **#1 on DeepSWE across 10 coding harnesses on the exact same model** ahead of `Claude Code`, `Codex`, `OpenCode`, `Kilo`, and DeepSeek's harness at the lowest cost per solved issue) · [`context-labs/whip`](https://github.com/context-labs/whip) (**`★ 894`**, `106 forks`, `Apache-2.0`, Go: **WhipCode** fast single-binary Go coding-agent harness with a macOS Desktop app, Bubbletea TUI, and isolated web gateway [`whipcode web`] backed by a persistent shared daemon [`whipcode daemon start`], live catalog discovery, MCP support, and parallel background subagents with an execution trace timeline) · [`sgasser/pasteguard`](https://github.com/sgasser/pasteguard) (**`★ 854`**, `51 forks`, `Apache-2.0`, TypeScript: local-first privacy proxy [`ghcr.io/sgasser/pasteguard:latest`] that masks PII and secrets into placeholders before requests reach AI providers and restores them in responses across **Browser Chat [ChatGPT/Claude/Gemini], Apps/APIs, and Coding Agents [Codex/Claude Code/Cursor/Windsurf/Copilot]**)
> **Core Enterprise Scenarios**: Enterprise AI platform, open-model engineering, and privacy/security teams face four recurring bottlenecks: **(1) coupling agent control planes with resource-heavy desktop/browser sandboxes on a single server causes CPU/RAM exhaustion under concurrent runs; (2) running open-weight models inside harnesses tuned only for proprietary frontier APIs yields lower solve rates and wasted tokens; (3) closing a desktop or terminal window terminates long-running multi-subagent coding sessions because no background daemon owns the work; and (4) developers paste production stack traces, customer tickets, and config secrets into browser chats or coding agents without bidirectional placeholder masking**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To deploy a private enterprise Agent OS with knowledge bases, model proxy, memory, and Horizontally Scalable `Agent Computer (Sandbox)` nodes across separate servers** ➔ Select **[`nuwax-ai/nuwax`](https://github.com/nuwax-ai/nuwax) (`★ 926`, `191 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Uses `nuwax-cli` to run the core management plane while offloading heavy personal-computer sandboxes to one or more dedicated Linux/macOS OrbStack servers.
2. **To achieve frontier-grade software engineering on open models with the #1 DeepSWE harness (`#1 of 10` harnesses on the same model at the lowest cost per solved issue)** ➔ Select **[`Agent-Field/CodeAF`](https://github.com/Agent-Field/CodeAF) (`★ 905`, `114 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Single Go binary (`~/.codeaf/bin/codeaf`) providing a unified multi-project software factory window that interrupts humans only when judgment is required.
3. **To run a fast Go coding harness where a shared background daemon owns the session across a macOS Desktop app, Bubbletea TUI, and on-demand `whipcode web` gateway** ➔ Select **[`context-labs/whip`](https://github.com/context-labs/whip) (`★ 894`, `106 forks`, `Apache-2.0` — `WhipCode`)**.
   - **Plain-English Mechanism**: Closing a window or stopping `whipcode web` never kills background subagent work, and the Desktop UI displays parallel subagents alongside an execution trace timeline.
4. **To mask PII and secrets into placeholders before prompts leave your machine—and automatically restore originals in LLM responses—across Browser Chat, APIs, and Coding Agents** ➔ Select **[`sgasser/pasteguard`](https://github.com/sgasser/pasteguard) (`★ 854`, `51 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Protects ChatGPT/Claude/Gemini browser chats, internal SDKs (via a single base-URL change), and `Codex`/`Claude Code`/`Cursor`/`Copilot` prompts locally (`ghcr.io/sgasser/pasteguard:latest`).

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Enterprise DLP Gateway + Hosted Agent Platform + Cloud Coding Seats, Path B), and Frontier-Only Token Spend + Coupled Sandboxes + Manual PII Redaction (Path A)?

- **Four-Layer Open-Source 3-Surface Bidirectional Privacy Proxy, Nuwax Decoupled Agent OS, CodeAF Open-Model Factory & WhipCode Daemon-Backed Harness Stack (Path C)**:
  1. **3-Surface Bidirectional PII/Secret Masking Layer ➔ `sgasser/pasteguard`**: Masks PII and credentials into placeholders before outbound calls from browser chats, SDKs, or coding CLIs and restores originals on return.
  2. **Enterprise Control Plane & Multi-Server Sandbox Pool Layer ➔ `nuwax-ai/nuwax`**: Separates the Main Project Service from distributed `Agent Computer (Sandbox)` hosts.
  3. **Open-Model Multi-Project Software Factory Layer ➔ `Agent-Field/CodeAF`**: Runs open-weight models at `#1 DeepSWE` efficiency in a single Go binary.
  4. **Persistent Daemon & Subagent Trace Timeline Layer ➔ `context-labs/whip` (`WhipCode`)**: Keeps multi-subagent sessions alive across Desktop, Bubbletea TUI, and isolated `whipcode web` views.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Enterprise DLP Gateway + Hosted Agent Platform + Cloud Coding Seats** when your organization mandates a cloud vendor's hosted DLP appliance and uses only cloud-managed VMs (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **local bidirectional PII/secret masking (`PasteGuard`), `#1 DeepSWE` open-model coding efficiency (`CodeAF`), persistent daemon-backed subagent timelines (`WhipCode`), and multi-server `Agent Computer` sandboxes (`Nuwax`)**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate into a secure, cost-optimized enterprise engineering architecture?

1. **Stage 1 — Local-First Privacy Control Point (`sgasser/pasteguard`)**:
   - Deploy `PasteGuard` (`port 3000`) and browser extensions so every prompt from ChatGPT/Claude/Gemini web UIs, internal apps, and coding agents has PII and secrets masked into placeholders before leaving the network.
2. **Stage 2 — Decoupled Agent OS & Sandbox Scaling (`nuwax-ai/nuwax`)**:
   - Provision `Nuwax` Main Service for knowledge bases, model proxying, and memory, and attach multiple dedicated `Agent Computer (Sandbox)` hosts for heavy execution.
3. **Stage 3 — High-Efficiency Open-Model Engineering (`Agent-Field/CodeAF` + `context-labs/whip`)**:
   - Dispatch multi-project issue queues through `CodeAF` on open models for minimum cost per solved issue, and use `WhipCode`'s daemon-backed Desktop/TUI to inspect parallel subagent execution timelines.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Pin Explicit Release Tags (`VERSION=<tag>`) When Installing `Agent-Field/CodeAF` and `context-labs/whip`**: Use verified release tags and checksums for `CodeAF` and follow `WhipCode`'s `latest.sh` / clean-project reset guide (`docs/team-reset.md`) rather than upgrading pre-reset installs in place.
  2. **Keep `whipcode web` Gateway Explicitly Scoped in `context-labs/whip`**: Ordinary `WhipCode` daemon and Desktop startups open zero web listeners by design; only launch `whipcode web` on trusted networks when browser access is needed.
  3. **Deploy `Nuwax` `Agent Computer (Sandbox)` Nodes on Dedicated Hosts**: Never co-locate heavy `Agent Computer` desktop sandboxes on the same small VM as the primary database and main control service.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 43 (R1107) Nuwax + CodeAF + WhipCode + PasteGuard Architecture](../../../assets/github-ai-radar-2026-12-07-r43-r1107-nuwax-codeaf-whip-pasteguard.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agent OS Sandbox Pool, #1 DeepSWE Open-Model Factory, Daemon Go Harness & Privacy Proxy Selection"] --> B{"What is your primary architectural & compliance requirement?"}
    B -- "Managed cloud DLP gateway & proprietary-only cloud coding seats" --> C["Select Cloud Managed PaaS<br/>(Cloud Enterprise DLP + Hosted Agent Platform + Cloud Coding Seats)"]
    B -- "Private Agent OS with decoupled multi-server Agent Computer (Sandbox) nodes" --> D["Select nuwax-ai/nuwax<br/>(Apache-2.0 · ★926 · nuwax-cli · Main Service + Scalable Sandbox Hosts)"]
    B -- "#1 DeepSWE coding harness for open models at lowest cost per solved issue" --> E["Select Agent-Field/CodeAF<br/>(Apache-2.0 · ★905 · Single Go Binary · Multi-Project Software Factory)"]
    B -- "Daemon-backed Go coding harness with Desktop, Bubbletea TUI & subagent trace timeline" --> F["Select context-labs/whip<br/>(Apache-2.0 · ★894 · WhipCode · Shared Daemon + Isolated whipcode web)"]
    B -- "Bidirectional PII/secret placeholder proxy for Browser Chat, APIs & Coding Agents" --> G["Select sgasser/pasteguard<br/>(Apache-2.0 · ★854 · Local-First Privacy Proxy · Restores Placeholders)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Harnesses["1. CodeAF &amp; WhipCode Open-Model Harnesses"]
        CAF["Agent-Field/CodeAF (Apache-2.0 · ★905)<br/>#1 DeepSWE Open-Model Factory · Multi-Project Window"]
        WHIP["context-labs/whip (Apache-2.0 · ★894)<br/>Shared Daemon + Desktop/TUI/Web + Subagent Trace Timeline"]
    end

    subgraph AgentOS["2. Nuwax Agent OS &amp; Sandbox Pool"]
        CAF --> NUW["nuwax-ai/nuwax (Apache-2.0 · ★926)<br/>Main Service (KB/Memory/Plugins) + Multi-Server Agent Computers"]
        WHIP --> NUW
    end

    subgraph PrivacyProxy["3. PasteGuard 3-Surface Privacy Proxy"]
        NUW --> PG["sgasser/pasteguard (Apache-2.0 · ★854)<br/>Outbound PII/Secret Masking &lt;-&gt; Inbound Placeholder Restore"]
    end
```

### 3.3 End-to-End `CodeAF`/`WhipCode` Dispatch, `Nuwax` Sandbox Execution & `PasteGuard` Bidirectional Masking Sequence

```mermaid
sequenceDiagram
    participant Eng as Engineer / Operator
    participant Whip as CodeAF / WhipCode Daemon
    participant Nuw as nuwax-ai/nuwax (Main + Agent Computer Sandbox)
    participant Pg as sgasser/pasteguard (Local Privacy Proxy :3000)
    participant LLM as Model Provider (Open / Cloud)

    Eng->>Whip: 1. Submit multi-project task with production stack traces (daemon survives window close)
    Whip->>Nuw: 2. Allocate dedicated Nuwax Agent Computer sandbox node for isolated build & test
    Nuw->>Pg: 3. Route outbound prompt through PasteGuard; mask PII, customer names & secrets into placeholders
    Pg->>LLM: 4. Send placeholder-masked context to open/cloud model at lowest cost per solved issue
    Pg-->>Eng: 5. Restore original values locally in streamed response & render trace timeline in WhipCode
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `nuwax-ai/nuwax` (`★ 926`) | `Agent-Field/CodeAF` (`★ 905`) | `context-labs/whip` (`★ 894`) | `sgasser/pasteguard` (`★ 854`) | Cloud Managed PaaS (`Cloud DLP + Hosted Platform`) | Frontier Overages + Manual Redaction (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Enterprise Agent OS with decoupled multi-server `Agent Computer` sandboxes | `#1 DeepSWE` single-binary Go software factory for open models | Daemon-backed Go coding harness with Desktop, TUI, Web & trace timeline | 3-surface local privacy proxy masking PII/secrets into placeholders | Commercial cloud DLP appliance & hosted agent platform | High frontier token bills, single-host sandbox OOMs & manual log redaction |
| **Key Quantified Metric** | **`★ 926` (`191 forks`); Main Service + `N` scalable Sandbox servers** | **`★ 905`; `#1 of 10` harnesses on DeepSWE + lowest cost/issue** | **`★ 894`; `1` shared daemon across `3` UIs + live subagent traces** | **`★ 854`; `3` surfaces (Browser Chat, APIs, Coding Agents) bidirectional mask** | 99.9% SLA, managed cloud compliance | Accidental PII leaks in chat/CLI prompts & killed sessions on window close |
| **Best-Fit Scenario** | Private enterprise agent platform needing dedicated sandbox compute pools | Maximizing solve rate and ROI on open-weight coding models across projects | Long-running coding sessions with parallel subagents across Desktop/TUI/Web | Masking client data, tickets, logs & secrets before hitting external LLMs | Cloud-only teams with enterprise DLP contracts | Teams manually scrubbing logs and overpaying for frontier tokens on routine tasks |
| **License** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` sandbox/proxy node + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` tokens/DLP + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`nuwax-ai/nuwax` `★ 926`, `Agent-Field/CodeAF` `★ 905`, `context-labs/whip` `★ 894`, and `sgasser/pasteguard` `★ 854`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `nuwax-ai/nuwax`'s decoupled Main Service and multi-server `Agent Computer (Sandbox)` architecture, `Agent-Field/CodeAF`'s `#1` DeepSWE ranking across 10 harnesses on the same open model at lowest cost per solved issue, `context-labs/whip`'s (`WhipCode`) shared daemon, Desktop/Bubbletea TUI/Web surfaces, and subagent trace timeline, and `sgasser/pasteguard`'s 3-surface bidirectional PII/secret placeholder masking are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise Agent OS, open-model coding factory, and privacy compliance team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Frontier Token Overages, Commercial DLP SaaS & Sandbox VMs Spend | Monthly Manual PII Scrubbing, Session Restarts & Harness Tuning Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Frontier Overages + Coupled Sandboxes + Manual PII Redaction** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud DLP Gateway + Hosted Agent Platform + Cloud Seats`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`nuwax` + `CodeAF` + `whip` + `pasteguard`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`nuwax-ai/nuwax` Decoupled Main Service & Multi-Server `Agent Computer` Pool]** Deploy `Nuwax` Main Service separately from resource-intensive `Agent Computer (Sandbox)` nodes so sandbox workloads scale horizontally across servers.
- [ ] **[`Agent-Field/CodeAF` Pinned `VERSION=<tag>` Open-Model Software Factory]** Pin explicit release tags and verify checksums when deploying `CodeAF` (`~/.codeaf/bin/codeaf`) to run open models at `#1 DeepSWE` efficiency.
- [ ] **[`context-labs/whip` Shared Daemon Continuity & Scoped `whipcode web` Gateway]** Use `WhipCode` (`whipcode daemon start`) to persist multi-subagent sessions across window closes while keeping `whipcode web` disabled by default.
- [ ] **[`sgasser/pasteguard` 3-Surface Bidirectional Placeholder Masking]** Route Browser Chat (ChatGPT/Claude/Gemini), internal SDK base URLs, and coding agents (`Codex`/`Claude Code`/`Cursor`/`Copilot`) through `PasteGuard` (`ghcr.io/sgasser/pasteguard:latest`).
