# Kubernetes-Native AI Agent Framework (`kagent-dev/kagent`), 31-Harness Unified Protocol Router (`HarnessRouter/harnessrouter`), 52-Type 5-Backend AI Visualization Compiler (`microsoft/flint-chart`) & Agent Supply-Chain Package Manager (`microsoft/apm`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 18 / Cumulative Round `R1082`)
> **Covered Repositories**: [`kagent-dev/kagent`](https://github.com/kagent-dev/kagent) (**`★ 4,657`**, `968 forks`, `Apache-2.0`, Go, OpenSSF Best Practices `#10723`: Kubernetes-native framework for building, deploying, and managing AI agents via `Agent`, `AgentTemplate`, `ModelConfig`, and `RemoteMCPServer` CRDs—shipping with built-in cloud-native MCP tools for **Kubernetes, Istio, Helm, Argo, Prometheus, Grafana, and Cilium**, session suspend/resume/checkpoint-forking, and OpenTelemetry tracing) · [`HarnessRouter/harnessrouter`](https://github.com/HarnessRouter/harnessrouter) (**`★ 4,653`**, `517 forks`, `Apache-2.0`, Python: self-hosted Community Edition implementing the **Unified Harness Protocol [UHP Full]** with an **OpenAI Responses-compatible API** across **31 agent harnesses** [`Codex`, `Claude Code`, `Hermes`, `Pi`, `DeepSeek Harness`, `OpenCode`, `Gemini CLI`, `jcode`, `nanobot`, `ZeroClaw`, `Docker Agent`, etc.]—collapsing 36–45 separate integration responsibilities into one API while enabling task-level harness switching that achieves **up to `99.8%` lower cost [`223 -> 0.47` credits] and `3.2×` faster end-to-end latency [`4m 36s -> 1m 25s`]** across benchmarked configurations) · [`microsoft/flint-chart`](https://github.com/microsoft/flint-chart) (**`★ 4,636`**, `275 forks`, `MIT`, TypeScript: Microsoft's visualization language and compiler for the AI era [`arXiv:2607.20775` / `flint-chart-mcp`], compiling concise, human-editable specs into **52 chart types across 5 rendering backends** [`Vega-Lite`, `ECharts`, `Chart.js`, `Plotly`, and **native Excel charts**] with **14 preset themes** and **23 interaction presets**) · [`microsoft/apm`](https://github.com/microsoft/apm) (**`★ 4,532`**, `447 forks`, `Apache-2.0`, Python: Microsoft's open-source **Agent Package Manager** providing one manifest [`apm.yml`], one lockfile [`apm.lock.yaml` with exact Git commits and **per-file SHA-256 hashes**], and one org policy for skills, plugins, and MCP servers across **10 harnesses** [`GitHub Copilot`, `Claude Code`, `Grok Build`, `Cursor`, `OpenCode`, `Codex`, `Gemini CLI`, `Windsurf`, `Kiro`, `Pi`])
> **Core Enterprise Scenarios**: Enterprise platform, SRE, and analytics engineering teams face four recurring bottlenecks: **(1) copying `SKILL.md` files, plugins, and `.mcp.json` configs by hand across repositories and developer laptops causes silent version drift and supply-chain exposure without SHA-256 lockfiles; (2) building internal products that support multiple coding harnesses (`Codex`, `Claude Code`, `Hermes`, `DeepSeek Harness`) requires maintaining 36–45 custom integration adapters for sessions, streaming, artifacts, and cancellation; (3) asking LLMs to emit raw ECharts or Vega-Lite JSON produces verbose, brittle specs that cannot natively target Excel workbooks; and (4) Kubernetes SRE teams lack declarative CRDs and pre-built Istio/Argo/Prometheus/Cilium MCP servers**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To govern skills, plugins, and MCP servers across 10 coding harnesses with a single `apm.yml` manifest, transitive dependency resolution, per-file SHA-256 lockfiles (`apm.lock.yaml`), and org policy** ➔ Select **[`microsoft/apm`](https://github.com/microsoft/apm) (`★ 4,532`, `447 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Think `package.json` + `package-lock.json` for your AI agent supply chain—declare dependencies once in `apm.yml`, run `apm install` to generate each harness's native config (`Copilot`, `Claude Code`, `Codex`, `Cursor`, etc.), and verify every file against SHA-256 hashes in CI.
2. **To integrate and dynamically switch across 31 agent harnesses through a single OpenAI Responses-compatible API (Unified Harness Protocol, up to `99.8%` lower cost and `3.2×` faster by task routing)** ➔ Select **[`HarnessRouter/harnessrouter`](https://github.com/HarnessRouter/harnessrouter) (`★ 4,653`, `517 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Replaces 36–45 per-harness plumbing tasks (session state, streaming events, file artifacts, cancellation) with one self-hosted Docker container (`harnessrouter/harnessrouter`) speaking UHP Full.
3. **To build, deploy, and manage cloud-native AI agents natively on Kubernetes via CRDs (`Agent`, `AgentTemplate`, `ModelConfig`, `RemoteMCPServer`) with built-in K8s, Istio, Helm, Argo, Prometheus, Grafana, and Cilium MCP tools** ➔ Select **[`kagent-dev/kagent`](https://github.com/kagent-dev/kagent) (`★ 4,657`, `968 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: OpenSSF-badged Kubernetes-native agent control plane supporting Go/Python ADKs, `Codex`, and `Claude` harnesses with session checkpointing, conversation forking, and OpenTelemetry tracing.
4. **To let AI agents reliably generate 52 interactive chart types across 5 rendering backends (`Vega-Lite`, `ECharts`, `Chart.js`, `Plotly`, and native Excel charts) from compact specs** ➔ Select **[`microsoft/flint-chart`](https://github.com/microsoft/flint-chart) (`★ 4,636`, `275 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Validated in `arXiv:2607.20775`, `Flint` (`flint-chart` npm library + `flint-chart-mcp` server) offloads low-level visual/layout/interaction complexity into a compiler with 14 preset themes and 23 interaction presets.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Managed K8s Copilot + Cloud Hosted BI Dashboards, Path B), and Unrouted Single-Harness Overpay + Manual Multi-Harness Wiring + Unpinned Skill Drift (Path A)?

- **Four-Layer Open-Source Agent Supply-Chain Lockfile, 31-Harness UHP Router, K8s-Native SRE Agent & 5-Backend Chart Compiler Stack (Path C)**:
  1. **Agent Supply-Chain & Policy Layer ➔ `microsoft/apm`**: Pins every skill, plugin, and MCP server in `apm.yml` and `apm.lock.yaml` (with per-file SHA-256 verification) across 10 harnesses.
  2. **31-Harness Unified Protocol Routing Layer ➔ `HarnessRouter/harnessrouter`**: Exposes a single OpenAI Responses-compatible UHP endpoint to dispatch tasks to the optimal harness × model pair.
  3. **Kubernetes-Native Agent & CNCF MCP Layer ➔ `kagent-dev/kagent`**: Orchestrates `Agent` and `RemoteMCPServer` CRDs on Kubernetes with built-in Istio, Helm, Argo, Prometheus, Grafana, and Cilium tools.
  4. **52-Type Multi-Backend Visualization Layer ➔ `microsoft/flint-chart`**: Compiles compact agent specs into interactive Web charts (`Vega-Lite`, `ECharts`, `Plotly`, `Chart.js`) and native Excel charts via `flint-chart-mcp`.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Managed K8s Copilot + Cloud Hosted BI** when your team relies strictly on a single cloud provider's built-in cluster assistant and static BI dashboards (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **SHA-256 supply-chain lockfiles across 10 harnesses, UHP routing across 31 harnesses, Kubernetes-native CNCF agent orchestration, and 5-backend Web/Excel chart compilation**—reducing monthly TCO for a 45-person team from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (**`-96.91%`**, saving **`$9,400.00/mo`** or **`$112,800.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise platform architecture?

1. **Stage 1 — Supply-Chain Pinning (`microsoft/apm`)**:
   - Define approved skills, plugins, and MCP servers (including `flint-chart-mcp`) in `apm.yml`, commit `apm.lock.yaml`, and enforce SHA-256 verification in CI across all 10 supported harnesses.
2. **Stage 2 — Unified Multi-Harness Routing (`HarnessRouter/harnessrouter`)**:
   - Deploy `harnessrouter/harnessrouter` so internal developer portals and automation pipelines invoke a single OpenAI Responses-compatible endpoint while routing tasks across `Codex`, `Claude Code`, `Hermes`, `DeepSeek Harness`, or `Docker Agent`.
3. **Stage 3 — K8s Execution & Multi-Backend Chart Delivery (`kagent` + `flint-chart`)**:
   - Manage cluster-resident agents via `kagent-dev/kagent` CRDs connected to `RemoteMCPServer` instances (Prometheus, Grafana, Argo, Cilium, and `flint-chart-mcp`) to diagnose incidents and emit interactive ECharts/Vega-Lite dashboards plus native Excel executive workbooks.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Enforce `apm.lock.yaml` SHA-256 Verification in CI to Prevent Agent Supply-Chain Poisoning**: Never allow coding agents in CI or production to pull unpinned `main` branches of third-party skill repositories; commit `apm.lock.yaml` and fail builds if any generated skill, hook, or MCP config diverges from its recorded SHA-256 hash.
  2. **Understand `transport: http` in `microsoft/apm` MCP Declarations**: As documented in `apm.yml`, `transport: http` specifies the MCP Streamable HTTP transport protocol rather than an unencrypted URL scheme—production connections still run over TLS/HTTPS.
  3. **Use `HarnessRouter` Task-Specific Routing Instead of a Single Static Harness**: Because `HarnessRouter`'s benchmark suite shows that best vs. worst `Harness × Model` pairings on the same task can differ by **`223` vs. `0.47` credits (`-99.8%`)** and **`4m 36s` vs. `1m 25s` (`3.2×`)**, route routine tasks to lightweight harnesses and reserve heavy multi-turn harnesses for complex synthesis.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 18 (R1082) Kagent + HarnessRouter + Microsoft Flint Chart + Microsoft APM Architecture](../../../assets/github-ai-radar-2026-12-07-r18-r1082-kagent-harnessrouter-flintchart-apm.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise K8s-Native Agents, 31-Harness UHP Router, AI Chart Compiler & Agent Package Manager Selection"] --> B{"What is your primary platform & governance requirement?"}
    B -- "Single-cloud managed K8s assistant & static cloud BI dashboards" --> C["Select Cloud Managed PaaS<br/>(Managed K8s Copilot + Cloud Hosted BI Service)"]
    B -- "Manage AI agents via K8s CRDs with built-in Istio/Helm/Argo/Prometheus/Cilium MCP" --> D["Select kagent-dev/kagent<br/>(Apache-2.0 · ★4,657 · OpenSSF #10723 · K8s CRDs & Session Forking)"]
    B -- "Unify 31 agent harnesses behind one OpenAI Responses-compatible UHP API" --> E["Select HarnessRouter/harnessrouter<br/>(Apache-2.0 · ★4,653 · 31 Harnesses · Up to -99.8% Cost & 3.2x Speed)"]
    B -- "Compile compact AI specs into 52 chart types across Vega/ECharts/Plotly/Excel" --> F["Select microsoft/flint-chart<br/>(MIT · ★4,636 · arXiv:2607.20775 · 5 Backends, 14 Themes & 23 Interactions)"]
    B -- "Pin skills, plugins & MCP servers across 10 harnesses with SHA-256 lockfiles" --> G["Select microsoft/apm<br/>(Apache-2.0 · ★4,532 · apm.yml + apm.lock.yaml + Org Policy)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph SupplyChain["1. Agent Supply-Chain Lockfile"]
        APM["microsoft/apm (Apache-2.0 · ★4.5k)<br/>apm.yml + apm.lock.yaml (SHA-256) · 10 Harnesses"]
    end

    subgraph Router["2. 31-Harness UHP Router"]
        APM --> HROUT["HarnessRouter/harnessrouter (Apache-2.0 · ★4.6k)<br/>UHP Full + OpenAI Responses API · 31 Harness Backends"]
    end

    subgraph K8sRuntime["3. K8s-Native Agent &amp; SRE MCP"]
        HROUT --> KAG["kagent-dev/kagent (Apache-2.0 · ★4.6k)<br/>Agent/RemoteMCPServer CRDs · K8s/Istio/Argo/Prometheus MCP"]
    end

    subgraph Visualization["4. 52-Type 5-Backend Chart Compiler"]
        KAG --> FLINT["microsoft/flint-chart (MIT · ★4.6k)<br/>flint-chart-mcp · Vega-Lite/ECharts/Chart.js/Plotly/Excel"]
    end
```

### 3.3 End-to-End `apm` Lockfile Verification, `HarnessRouter` Dispatch, `kagent` K8s Diagnostics & `Flint` Chart Compilation Sequence

```mermaid
sequenceDiagram
    participant Eng as Platform Engineer / CI Pipeline
    participant Apm as microsoft/apm (apm.yml & apm.lock.yaml)
    participant HRouter as HarnessRouter/harnessrouter (31-Harness UHP API)
    participant Kagent as kagent-dev/kagent (K8s Native Agent & CNCF MCP)
    participant Flint as microsoft/flint-chart (flint-chart-mcp Compiler)

    Eng->>Apm: 1. Run apm install to verify SHA-256 lockfile & provision skills/plugins/MCP across harnesses
    Eng->>HRouter: 2. Submit task via OpenAI Responses-compatible UHP API & route to optimal harness
    HRouter->>Kagent: 3. Invoke K8s Agent CRD & query Prometheus/Istio/Argo/Cilium via RemoteMCPServer
    Kagent->>Flint: 4. Send compact visualization spec to flint-chart-mcp with preset theme & interactions
    Flint-->>Eng: 5. Compile & deliver interactive ECharts/Vega-Lite web view + native Excel (.xlsx) chart
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `kagent-dev/kagent` (`★ 4,657`) | `HarnessRouter/harnessrouter` (`★ 4,653`) | `microsoft/flint-chart` (`★ 4,636`) | `microsoft/apm` (`★ 4,532`) | Cloud Managed PaaS (`Managed K8s Copilot + BI`) | Unrouted Harness + Manual Wiring + Unpinned Skills (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Kubernetes-native AI agent CRD framework & CNCF MCP server | Unified Harness Protocol (UHP) router across 31 agent harnesses | 52-type, 5-backend visualization language compiler & MCP server | Agent supply-chain dependency manager (`apm.yml` + `apm.lock.yaml`) | Cloud-hosted cluster assistant & managed BI reporting | Custom per-harness adapters, copy-pasted skills & hand-written chart JSON |
| **Key Quantified Metric** | **`★ 4,657` (`968 forks`); OpenSSF `#10723` + `7` CNCF MCPs** | **`★ 4,653`; `31` harnesses; up to `-99.8%` cost & `3.2×` speed** | **`★ 4,636`; `52` chart types × `5` backends × `14` themes** | **`★ 4,532`; `10` harnesses + per-file `SHA-256` lockfile** | 99.9% SLA, zero K8s controller maintenance | 36–45 duplicate integration tasks, unpinned skill drift, high credit burn |
| **Best-Fit Scenario** | Declarative `kubectl`/GitOps management of K8s SRE & app agents | Switching & benchmarking across Codex, Claude Code, Hermes, DSH | Generating interactive web charts & native Excel charts from AI agents | Reproducible, policy-governed skill/plugin/MCP installation in CI | Single-cloud managed Kubernetes & static dashboard users | Teams hard-coding one expensive harness and manually copying skills |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` self-hosted pods + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` credits/SaaS + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`kagent-dev/kagent` `★ 4,657`, `HarnessRouter/harnessrouter` `★ 4,653`, `microsoft/flint-chart` `★ 4,636`, and `microsoft/apm` `★ 4,532`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `HarnessRouter/harnessrouter`'s 31 supported harnesses and benchmarked `99.8%` credit reduction (`223 -> 0.47` credits) / `3.2×` speedup (`4m 36s -> 1m 25s`), `microsoft/flint-chart`'s (`arXiv:2607.20775`) 52 chart types across 5 backends with 14 themes and 23 interaction presets, and `microsoft/apm`'s 10-harness support with `apm.lock.yaml` SHA-256 verification are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise cloud-native SRE, multi-harness product engineering, and BI visualization team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Unrouted Harness Credits & BI SaaS Spend | Monthly 36-Point Harness Wiring, Skill Drift & Chart Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Unrouted Single Harness + Manual Wiring + Unpinned Skill Drift** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Managed K8s Copilot + Cloud Hosted BI`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`kagent` + `harnessrouter` + `flint-chart` + `apm`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`microsoft/apm` `apm.lock.yaml` SHA-256 Supply-Chain Gate]** Declare all repository skills, plugins, and MCP servers in `apm.yml` and enforce `apm.lock.yaml` commit + per-file SHA-256 verification in CI.
- [ ] **[`HarnessRouter` Unified UHP API & Task-Level Harness Selection]** Route multi-harness tasks through `HarnessRouter`'s OpenAI Responses-compatible UHP interface to match each workload with its optimal cost/latency harness.
- [ ] **[`kagent` K8s CRD RBAC & Session Checkpoint Forking]** Scope `kagent-dev/kagent` `RemoteMCPServer` permissions on Kubernetes/Istio/Argo/Prometheus via K8s RBAC and use session checkpoint forking for safe incident debugging.
- [ ] **[`flint-chart` Compiler for Web & Native Excel Deliverables]** Expose `flint-chart-mcp` to analytics and SRE agents so chart specs compile deterministically across Vega-Lite, ECharts, Chart.js, Plotly, and native Excel.
