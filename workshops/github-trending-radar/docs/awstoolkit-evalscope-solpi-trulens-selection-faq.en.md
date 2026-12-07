# Official AWS Agent Toolkit (`aws/agent-toolkit-for-aws`), All-in-One Model & Stress Evaluation (`modelscope/evalscope`), NVIDIA Labs Evidence-Preserving Harness Efficiency (`NVlabs/SoL-Pi`) & OpenTelemetry Agent GPA Evaluation (`truera/trulens`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 22 / Cumulative Round `R1086`)
> **Covered Repositories**: [`aws/agent-toolkit-for-aws`](https://github.com/aws/agent-toolkit-for-aws) (**`★ 3,784`**, `515 forks`, `Apache-2.0`, Python, Status `GA`: official AWS-supported MCP servers, skills, and plugins [`aws configure agent-toolkit`] shipping 4 official marketplace plugins—**`aws-core` [CDK/CFN/containers/billing], `aws-agents` [Bedrock/AgentCore], `aws-data-analytics` [S3 Tables/Glue/Athena], and `aws-agents-for-devsecops` [incident triage/UAT/pen-testing]**—across `Claude Code`, `Codex`, `Cursor`, `Devin`, `Kiro`, and `fx`) · [`modelscope/evalscope`](https://github.com/modelscope/evalscope) (**`★ 3,782`**, `627 forks`, `Apache-2.0`, Python 3.11+: ModelScope's one-command evaluation and stress-testing framework [`evalscope eval`] covering **LLM, VLM, Embedding, Reranker, and AIGC accuracy benchmarks [`MMLU`, `C-Eval`, `GSM8K`] plus inference throughput/latency stress testing**) · [`NVlabs/SoL-Pi`](https://github.com/NVlabs/SoL-Pi) (**`★ 3,721`**, `306 forks`, `MIT`, TypeScript: NVIDIA Labs' [`arXiv:2609.20519`] standalone efficiency extension for `Pi`—also usable as a skill in `Claude Code` [`/sol-pi`] and `Codex` [`$sol-pi`]—implementing **Action Fusion, ObservationPack, Evidence-Preserving Reducer, and Online Context Compact** to cut per-scene cost by **`37%` with `13%` fewer model calls**) · [`truera/trulens`](https://github.com/truera/trulens) (**`★ 3,716`**, `427 forks`, `MIT`, Python, adopted by Walmart, Cisco, J.P. Morgan Chase, Equinix, VMware, and Thomson Reuters: OpenTelemetry-native `@instrument` tracing and evaluation platform whose **Agent GPA** catches **`95%` [`267/281`] of human-annotated agent errors on TRAIL/GAIA vs. `55%` for baseline trace judges** [`arXiv:2510.08847`], alongside a **RAG Triad** achieving **`0.81` Groundedness F1, `0.93` Context Relevance NDCG@5, and `4.2:1` adversarial win-loss**)
> **Core Enterprise Scenarios**: Enterprise cloud engineering, model evaluation, and AgentOps teams face four recurring bottlenecks: **(1) coding agents waste turns and tokens by running edits and validation commands in separate turns while replaying multi-thousand-line logs across subsequent requests; (2) baseline LLM trace judges miss `45%` of real multi-step agent failures (`55%` recall vs. `95%` with Agent GPA), leaving teams blind to cost-vs-quality version tradeoffs; (3) benchmarking private LLMs/VLMs/Rerankers for both accuracy and concurrent serving latency requires stitching together separate tools; and (4) coding agents provisioning AWS CDK, Bedrock AgentCore, or S3 Tables lack official vendor guardrails and DevSecOps UAT workflows**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To cut coding and research agent costs (up to `-37%` cost and `-13%` model calls) across `Pi`, `Claude Code` (`/sol-pi`), and `Codex` (`$sol-pi`) without skipping verification or losing source evidence** ➔ Select **[`NVlabs/SoL-Pi`](https://github.com/NVlabs/SoL-Pi) (`★ 3,721`, `306 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Validated in `arXiv:2609.20519` by NVIDIA Labs, `SoL-Pi` adds four opt-in efficiency mechanisms: **Action Fusion** (combines file edit + validation command into a single tool call), **ObservationPack** (replaces repeated large text outputs with paged handles), **Evidence-Preserving Reducer** (compresses long diagnostic logs into receipts only when every retained quote matches the archived source), and **Online Context Compact**.
2. **To trace every agent step natively with OpenTelemetry (`@instrument`) and catch `95%` of multi-step agent errors (`267/281` on TRAIL/GAIA) while comparing version cost/latency/quality frontiers** ➔ Select **[`truera/trulens`](https://github.com/truera/trulens) (`★ 3,716`, `427 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Combines portable OTLP span tracing with human-calibrated judges—**Agent GPA** (`95%` error detection vs. `55%` baseline, `arXiv:2510.08847`) and the **RAG Triad** (`0.81` Groundedness F1, `0.93` Context Relevance NDCG@5, `4.2:1` adversarial win-loss).
3. **To run both multi-domain capability benchmarks (`MMLU`, `C-Eval`, `GSM8K`, VLM, Embedding/Reranker) and concurrent inference stress tests from a single CLI command** ➔ Select **[`modelscope/evalscope`](https://github.com/modelscope/evalscope) (`★ 3,782`, `627 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: One-command `evalscope eval` pipeline evaluating any OpenAI-compatible or local model endpoint for accuracy, throughput, and latency with built-in visual dashboards.
4. **To equip `Claude Code`, `Codex`, `Cursor`, `Devin`, and `Kiro` with official GA AWS guardrails, MCP servers, and DevSecOps plugins (`aws-core`, `aws-agents`, `aws-data-analytics`, `aws-agents-for-devsecops`)** ➔ Select **[`aws/agent-toolkit-for-aws`](https://github.com/aws/agent-toolkit-for-aws) (`★ 3,784`, `515 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Official AWS toolkit installable via `aws configure agent-toolkit` or directly from `claude-plugins-official`.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Managed Cloud DevOps Agent + Cloud Model Evaluation Service, Path B), and Uncompressed Harness Token Replay + Commercial Eval SaaS + Manual Triage (Path A)?

- **Four-Layer Open-Source Cloud Guardrail Plugins, NVIDIA Evidence-Preserving Harness Efficiency, Unified Model/Stress Benchmarking & OTel Agent GPA Evaluation Stack (Path C)**:
  1. **Official Cloud & DevSecOps Guardrail Layer ➔ `aws/agent-toolkit-for-aws`**: Supplies official `aws-core`, `aws-agents`, `aws-data-analytics`, and `aws-agents-for-devsecops` skills and MCP tools to coding agents.
  2. **Evidence-Preserving Harness Efficiency Layer ➔ `NVlabs/SoL-Pi`**: Reduces token traffic and agent turns via Action Fusion, ObservationPack, Evidence-Preserving Reducer, and Online Context Compact (`-37%` cost, `-13%` calls).
  3. **Model Capability & Inference Stress-Test Layer ➔ `modelscope/evalscope`**: Benchmarks LLM, VLM, and Embedding accuracy alongside concurrent serving latency before model promotion.
  4. **OpenTelemetry Agent GPA & RAG Triad Layer ➔ `truera/trulens`**: Instruments runtime spans with `@instrument` and scores agent versions using Agent GPA (`95%` error recall) and the RAG Triad (`0.93` NDCG@5).
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Managed Cloud DevOps Agent + Cloud Model Evaluation Service** when your workloads run exclusively on managed cloud model endpoints and only need basic console evaluations (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **`SoL-Pi`'s `-37%` evidence-preserving harness cost reduction, `TruLens`'s `95%` Agent GPA error detection over portable OTel spans, `EvalScope`'s unified accuracy + stress testing, and official `agent-toolkit-for-aws` DevSecOps plugins**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise AI engineering pipeline?

1. **Stage 1 — Pre-Production Model & Serving Qualification (`modelscope/evalscope`)**:
   - Run `evalscope eval` against candidate LLM/VLM/Embedding endpoints to verify domain benchmark scores and high-concurrency latency/throughput SLAs.
2. **Stage 2 — Token-Efficient Cloud & Agent Development (`NVlabs/SoL-Pi` + `aws/agent-toolkit-for-aws`)**:
   - Enable `SoL-Pi` (`/sol-pi` in Claude Code, `$sol-pi` in Codex, or natively on `Pi 1.3.0`) together with `aws-core`, `aws-agents`, and `aws-agents-for-devsecops` so agents fuse edit+validation calls and compress diagnostic logs without losing exact quotes.
3. **Stage 3 — OTel Instrumentation & Frontier Version Selection (`truera/trulens`)**:
   - Decorate agent and RAG methods with `@instrument`, export spans to your OTLP backend, and run `TruLens` Agent GPA + RAG Triad evaluations to ship the Pareto-optimal version on the cost/latency/quality leaderboard.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Explicitly Enable `NVlabs/SoL-Pi` Mechanisms in Config and Use `Pi 1.3.0`**: Every `SoL-Pi` mechanism (`Action Fusion`, `ObservationPack`, `Evidence-Preserving Reducer`, `Online Context Compact`) is opt-in and disabled by default when unconfigured; when using standalone `Pi`, install `@earendil-works/pi-coding-agent` `1.3.0` (avoiding fresh installs of `1.0.x` or `1.1.0`).
  2. **Refresh `claude-plugins-official` Before Installing `aws/agent-toolkit-for-aws`**: Run `/plugin marketplace update claude-plugins-official` before `/plugin install aws-core@claude-plugins-official` so local marketplace indices resolve all four AWS plugins cleanly.
  3. **Use `truera/trulens` Version Leaderboards to Identify Lower-Cost Pareto Winners**: As `TruLens` demonstrates (*"The cheapest version is often not the worst one"*), compare candidate prompt/model/harness versions simultaneously on Agent GPA (`95%` error catch rate), latency, and per-trace cost before promoting to production.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 22 (R1086) AWS Agent Toolkit + ModelScope EvalScope + NVIDIA Labs SoL-Pi + TruLens Architecture](../../../assets/github-ai-radar-2026-12-07-r22-r1086-awstoolkit-evalscope-solpi-trulens.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Cloud DevSecOps Toolkit, Model/Stress Eval, Harness Efficiency & OTel Agent GPA Selection"] --> B{"What is your primary engineering & evaluation requirement?"}
    B -- "Single-cloud managed model APIs with basic console metrics" --> C["Select Cloud Managed PaaS<br/>(Managed Cloud DevOps Agent + Cloud Model Evaluation Service)"]
    B -- "Official AWS guardrails, MCP servers & DevSecOps plugins for coding agents" --> D["Select aws/agent-toolkit-for-aws<br/>(Apache-2.0 · ★3,784 · GA · aws-core, aws-agents, data-analytics & devsecops)"]
    B -- "One-command LLM/VLM/Embedding accuracy benchmarks + inference stress testing" --> E["Select modelscope/evalscope<br/>(Apache-2.0 · ★3,782 · Unified Capability Benchmarks & Stress Testing)"]
    B -- "Cut agent harness cost (-37%) & calls (-13%) via Action Fusion & ObservationPack" --> F["Select NVlabs/SoL-Pi<br/>(MIT · ★3,721 · NVIDIA Labs arXiv:2609.20519 · Pi, Claude Code & Codex)"]
    B -- "OpenTelemetry-native tracing catching 95% of agent errors (Agent GPA) + RAG Triad" --> G["Select truera/trulens<br/>(MIT · ★3,716 · arXiv:2510.08847 · 95% Error Recall & 0.93 NDCG@5)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph ModelEval["1. Model &amp; Serving Stress Eval"]
        EVAL["modelscope/evalscope (Apache-2.0 · ★3.7k)<br/>LLM/VLM/Embedding Benchmarks · Throughput/Latency Stress Test"]
    end

    subgraph HarnessOpt["2. NVIDIA Harness Efficiency"]
        EVAL --> SOL["NVlabs/SoL-Pi (MIT · ★3.7k)<br/>arXiv:2609.20519 · Action Fusion &amp; ObservationPack (-37% Cost)"]
    end

    subgraph CloudSkills["3. Official AWS &amp; DevSecOps Toolkit"]
        SOL --> AWST["aws/agent-toolkit-for-aws (Apache-2.0 · ★3.7k)<br/>GA Plugins: aws-core / aws-agents / data-analytics / devsecops"]
    end

    subgraph AgentEval["4. OTel Agent GPA &amp; RAG Triad"]
        AWST --> TRU["truera/trulens (MIT · ★3.7k)<br/>OTel @instrument · Agent GPA (95% Recall) · RAG Triad (0.93 NDCG@5)"]
    end
```

### 3.3 End-to-End `EvalScope` Qualification, `SoL-Pi` Fused Execution, `agent-toolkit-for-aws` DevSecOps & `TruLens` Agent GPA Sequence

```mermaid
sequenceDiagram
    participant Arch as AI Solution Architect / DevSecOps Lead
    participant Eval as modelscope/evalscope (Capability & Stress Eval)
    participant Sol as NVlabs/SoL-Pi (Action Fusion & Reducer)
    participant Aws as aws/agent-toolkit-for-aws (GA Plugins)
    participant Tru as truera/trulens (OTel Agent GPA & RAG Triad)

    Arch->>Eval: 1. Run evalscope eval to benchmark candidate LLM/VLM accuracy & concurrent throughput
    Arch->>Sol: 2. Invoke SoL-Pi (/sol-pi or $sol-pi) with Action Fusion & Evidence-Preserving Reducer enabled
    Sol->>Aws: 3. Build & validate AWS CDK/Bedrock workloads using aws-agents & aws-agents-for-devsecops
    Aws->>Tru: 4. Capture OTel spans via @instrument & evaluate with Agent GPA (95% error recall) + RAG Triad
    Tru-->>Arch: 5. Compare cost, latency & quality scores on TruLens Leaderboard before production release
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `aws/agent-toolkit-for-aws` (`★ 3,784`) | `modelscope/evalscope` (`★ 3,782`) | `NVlabs/SoL-Pi` (`★ 3,721`) | `truera/trulens` (`★ 3,716`) | Cloud Managed PaaS (`Managed DevOps + Eval`) | Uncompressed Harness + Eval SaaS + Manual Triage (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Official GA AWS skills, MCP servers & DevSecOps plugins for agents | One-stop LLM/VLM/Embedding capability & inference stress-test suite | NVIDIA Labs 4-mechanism evidence-preserving harness efficiency layer | OpenTelemetry-native Agent GPA & RAG Triad evaluation platform | Single-cloud managed DevOps assistant & console model evals | Repeated observation replay, metered eval SaaS & low-recall trace judges |
| **Key Quantified Metric** | **`★ 3,784`; `4` official GA plugins (`core`/`agents`/`data`/`devsecops`)** | **`★ 3,782` (`627 forks`); accuracy + stress testing in `1` CLI** | **`★ 3,721`; `-37%` cost & `-13%` model calls (`arXiv:2609.20519`)** | **`★ 3,716`; `95%` (`267/281`) Agent GPA recall & `0.93` NDCG@5** | 99.9% SLA, zero local eval runner maintenance | 37% higher harness token burn, 45% missed agent errors (`55%` baseline) |
| **Best-Fit Scenario** | Building & auditing AWS CDK, Bedrock AgentCore, Athena & DevSecOps | Qualifying local/API models across accuracy & serving load | Reducing token & turn waste in `Pi`, `Claude Code` & `Codex` | Tracing & grading production RAG and multi-step agents over OTel | Homogeneous single-cloud managed model deployments | Teams paying per-trace SaaS fees and replaying full diagnostic logs |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` eval runner + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack (`-37%` task token savings) | Included in `$290.00/mo` stack (OTLP-native) | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` tokens/SaaS + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`aws/agent-toolkit-for-aws` `★ 3,784`, `modelscope/evalscope` `★ 3,782`, `NVlabs/SoL-Pi` `★ 3,721`, and `truera/trulens` `★ 3,716`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `NVlabs/SoL-Pi`'s (`arXiv:2609.20519`) 4 efficiency mechanisms and `37%` cost reduction / `13%` fewer model calls on 3D scene reconstruction, and `truera/trulens`'s `95%` (`267/281`) Agent GPA error detection on TRAIL/GAIA vs. `55%` baseline (`arXiv:2510.08847`), `0.81` Groundedness F1, `0.93` Context Relevance NDCG@5, and `4.2:1` adversarial win-loss are cited from upstream README documentation and papers.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise cloud IaC, harness efficiency, and agent evaluation team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Uncompressed Token & Eval SaaS Spend | Monthly Observation Replay, Manual Grading & Cloud IaC Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Uncompressed Harness Replay + Eval SaaS + Manual Triage** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Managed DevOps Agent + Cloud Eval`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`agent-toolkit-for-aws` + `evalscope` + `SoL-Pi` + `trulens`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`NVlabs/SoL-Pi` Explicit Opt-In Configuration & `Pi 1.3.0` Baseline]** Enable `Action Fusion`, `ObservationPack`, `Evidence-Preserving Reducer`, and `Online Context Compact` explicitly in your `SoL-Pi` configuration, and pair standalone `Pi` deployments with `@earendil-works/pi-coding-agent` `1.3.0`.
- [ ] **[`truera/trulens` OTel `@instrument` Spans & Agent GPA `95%` Error Gate]** Instrument agent and RAG workflows with `@instrument` and gate version promotions on `TruLens` Agent GPA and RAG Triad leaderboards.
- [ ] **[`modelscope/evalscope` Dual Accuracy & Stress-Test Qualification]** Run `evalscope eval` for both domain benchmark accuracy and concurrent serving latency/throughput before rolling out new model weights.
- [ ] **[`aws/agent-toolkit-for-aws` Official GA Plugin Installation]** Update `claude-plugins-official` and install `aws-core`, `aws-agents`, `aws-data-analytics`, and `aws-agents-for-devsecops` (or configure `aws configure agent-toolkit`) for AWS workloads.
