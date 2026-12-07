# 15-Agent SQLite Session & Subagent Archive (`tommy0103/obelisk`), Pre-Validated Agentic RL & Post-Training CLI (`AgileRL/AgileRL`), One-Command 30+ Tool Self-Hosted AI Stack (`kossakovsky/selfhost-ai`) & `Pass^3` 300-Task Human-Verified Agent Benchmark (`claw-eval/claw-eval`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 41 / 🏆 **Cumulative Round `R1105` Milestone!**)
> **Covered Repositories**: [`tommy0103/obelisk`](https://github.com/tommy0103/obelisk) (**`★ 985`**, `66 forks`, `AGPL-3.0`, JavaScript: indexes local session, subagent, and workflow history across **15 coding tools** [`Antigravity`, `Antigravity CLI`, `Claude Code`, `Codex`, `GitHub Copilot`, `DeepSeek Harness`, `Devin`, `DS Bot`, `Hermes Agent`, `Kiro`, `Kimi Code`, `OMP`, `OpenCode`, `Pi`, `ZCode`] into `~/.obelisk/obelisk.sqlite`—enabling millisecond `search()` and `sql()` queries via the `/obelisk` agent skill plus an Electron desktop app with weekly recap cards) · [`AgileRL/AgileRL`](https://github.com/AgileRL/AgileRL) (**`★ 974`**, `86 forks`, `Apache-2.0`, Python `3.10–3.14`: `arena` CLI and `ArenaClient` Python SDK [`uv tool install agilerl`] for post-training specialized LLM/VLM agents via **SFT, DPO, teacher distillation, and single/multi-turn RL [OpenEnv `reset`/`step`]**—featuring pre-launch **`arena memory estimate` / `arena memory solve max_model_len`**, `arena env validate`, YAML experiments-as-code, BYOC clusters, and a **Snowflake Marketplace Native App**) · [`kossakovsky/selfhost-ai`](https://github.com/kossakovsky/selfhost-ai) (**`★ 972`**, `238 forks`, `Apache-2.0`, Shell/Docker Compose: one-command Ubuntu 24.04 LTS installer for **30+ self-hosted AI and automation tools** [`n8n`, `Ollama`, `Open WebUI`, `OpenClaw`, `Dify`, `Flowise`, `Keelflow`, `Letta`, `LightRAG`, `RAGFlow`, `Qdrant`, `Weaviate`, `Supabase`, `ComfyUI`] behind **Caddy automatic HTTPS**, PostgreSQL, Valkey, and **Grafana + Prometheus** with `make doctor` diagnostics) · [`claw-eval/claw-eval`](https://github.com/claw-eval/claw-eval) (**`★ 968`**, `100 forks`, `MIT`, Python: **`arXiv:2604.06132v1`** evaluation harness for autonomous agents across **300 human-verified tasks, 2,159 rubrics, and 9 categories [Completion · Safety · Robustness]** enforcing the strict **`Pass^3` [`N=3`]** metric—publicly referenced by Meta [`Muse Spark`], `Qwen 3.6`, `Kimi K2.6`, `KAT-Coder-V2`, `Tencent Hunyuan`, `Xiaomi MiMo`, `Z.AI / GLM`, and `Ant Ling`)
> **Core Enterprise Scenarios**: Enterprise engineering, model post-training, private automation, and evaluation teams face four recurring bottlenecks: **(1) past sessions, subagent verdicts, and failed tool calls are buried across 20,000+ lines of raw JSONL files across 15 different coding agents; (2) multi-turn agentic RL and SFT runs crash mid-training with GPU OOM errors or broken environment `step` functions after burning hours of compute; (3) self-hosting an integrated automation and RAG stack (n8n, Ollama, Open WebUI, OpenClaw, Dify, Qdrant, TLS, monitoring) requires days of manual Docker/Caddy/secret wiring; and (4) single-run (`Pass@1`) agent benchmarks reward lucky trajectories that fail 2 out of 3 times in production**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone `R1105` guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To index every past session, subagent verdict, and workflow across 15 coding agents into one local SQLite database (`~/.obelisk/obelisk.sqlite`) queryable by agents (`search()`/`sql()`) and browsable by humans** ➔ Select **[`tommy0103/obelisk`](https://github.com/tommy0103/obelisk) (`★ 985`, `66 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Watches 15 provider directories (`Claude Code`, `Codex`, `Copilot`, `DeepSeek Harness`, `Devin`, `Hermes`, `Kimi`, `OpenCode`, `Pi`, etc.) so `/obelisk` answers *"which sessions modified this file and why?"* in milliseconds.
2. **To post-train specialized LLM/VLM agents via SFT, DPO, distillation, and multi-turn RL (OpenEnv `reset`/`step`) with pre-launch GPU memory estimation (`arena memory estimate`) and Snowflake Native App support** ➔ Select **[`AgileRL/AgileRL`](https://github.com/AgileRL/AgileRL) (`★ 974`, `86 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Validates environments (`arena env validate`) and solves maximum trainable context lengths (`arena memory solve max_model_len`) before spending a single GPU second.
3. **To deploy 30+ open-source AI and workflow tools (`n8n`, `Ollama`, `Open WebUI`, `OpenClaw`, `Dify`, `Flowise`, `Qdrant`, `Supabase`, `ComfyUI`) on Ubuntu 24.04 LTS with one command, automatic Caddy HTTPS, and Grafana/Prometheus monitoring** ➔ Select **[`kossakovsky/selfhost-ai`](https://github.com/kossakovsky/selfhost-ai) (`★ 972`, `238 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Interactive installer (`sudo bash ./scripts/install.sh`) that generates all secrets, isolates internal databases (`PostgreSQL`/`Valkey`), and ships `make doctor` diagnostics.
4. **To evaluate autonomous agents across 300 human-verified tasks and 2,159 rubrics using the strict `Pass^3` (`N=3` independent trials must all pass) reliability standard** ➔ Select **[`claw-eval/claw-eval`](https://github.com/claw-eval/claw-eval) (`★ 968`, `100 forks`, `MIT`, `arXiv:2604.06132v1`)**.
   - **Plain-English Mechanism**: Eliminates "lucky runs" across Completion, Safety, and Robustness categories—adopted by Meta, Qwen 3.6, Kimi K2.6, Hunyuan, MiMo, GLM, and Ant Ling.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Cloud Fine-Tuning Studio + Enterprise Zapier/Make Cloud + Hosted Eval Service, Path B), and Raw JSONL Grepping + GPU OOM Overruns + Metered Zapier/Make + Single-Run Flaky Eval (Path A)?

- **Four-Layer Open-Source 30+ Tool Self-Hosted Stack, 15-Agent SQLite Session Archive, AgileRL Pre-Validated Post-Training & Claw-Eval `Pass^3` Gate Stack (Path C)**:
  1. **Private AI & Workflow Infrastructure Layer ➔ `kossakovsky/selfhost-ai`**: Provisions `n8n`, `Ollama`, `Open WebUI`, `OpenClaw`, `Dify`, `Qdrant`, Caddy HTTPS, and Grafana/Prometheus on one Ubuntu 24.04 server.
  2. **15-Agent Session, Subagent & Tool-Call SQLite Archive Layer ➔ `tommy0103/obelisk`**: Indexes scattered JSONL logs into `~/.obelisk/obelisk.sqlite` for `/obelisk` SQL queries and trajectory curation.
  3. **Memory-Estimated SFT/DPO/Multi-Turn RL Post-Training Layer ➔ `AgileRL/AgileRL`**: Trains task-specific agents from recorded tool-call conversations and OpenEnv environments after `arena memory estimate` & `arena env validate`.
  4. **`Pass^3` Human-Verified Evaluation Gate Layer ➔ `claw-eval/claw-eval`**: Certifies trained agents across 300 tasks and 2,159 rubrics requiring 3-out-of-3 trial completion (`Pass^3`).
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Cloud Fine-Tuning Studio + Enterprise Zapier/Make Cloud + Hosted Eval Service** when your team has low monthly workflow volume and zero Linux server administration capacity (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **a 30+ tool self-hosted Zapier/ChatGPT replacement (`selfhost-ai`), millisecond SQL queries across 15 coding agents (`Obelisk`), pre-validated multi-turn RL post-training (`AgileRL`), and strict `Pass^3` reliability gating (`Claw-Eval`)**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four components integrate into a continuous agent improvement and deployment pipeline?

1. **Stage 1 — Private Stack Provisioning & 15-Agent Trajectory Indexing (`selfhost-ai` + `obelisk`)**:
   - Deploy `selfhost-ai` on an Ubuntu 24.04 host (Caddy HTTPS + Grafana) and run `Obelisk` on developer workstations to index all 15 coding agents into `~/.obelisk/obelisk.sqlite`.
2. **Stage 2 — Pre-Validated Agentic RL & Distillation (`AgileRL/AgileRL`)**:
   - Export multi-turn tool-call trajectories from `Obelisk`, run `arena env validate` and `arena memory solve max_model_len`, and submit `manifest.yaml` via `arena experiments submit` (on BYOC GPUs or the Snowflake Native App).
3. **Stage 3 — `Pass^3` Certification & Production Rollout (`claw-eval/claw-eval` -> `selfhost-ai`)**:
   - Evaluate the candidate agent on `Claw-Eval`'s 300 human-verified tasks (`2,159` rubrics) under the `Pass^3` ($N=3$) rule before serving it in `selfhost-ai`'s `Ollama` / `n8n` / `OpenClaw` workflows.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Run `arena memory estimate` and `arena env validate` Before Every `AgileRL` GPU Submission**: Never submit a multi-turn RL or long-context SFT job without first verifying GPU memory fit and OpenEnv `reset`/`step` conformance via the zero-cost CLI checks.
  2. **Review `docs/security.md` for Supabase Ports and Run `make doctor` in `kossakovsky/selfhost-ai`**: Ensure firewall rules restrict any direct container ports outside Caddy's automatic HTTPS proxy and run `make doctor` after upgrades.
  3. **Enforce `Pass^3` ($N=3$) Rather Than Single-Seed `Pass@1` in `claw-eval/claw-eval`**: Only promote agents that pass all three independent trials across Completion, Safety, and Robustness rubrics; keep `tommy0103/obelisk` (`AGPL-3.0`) scoped to internal developer workstations.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 41 (R1105 Milestone!) Obelisk + AgileRL + Selfhost-AI + Claw-Eval Architecture](../../../assets/github-ai-radar-2026-12-07-r41-r1105-obelisk-agilerl-selfhostai-claweval.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["🏆 R1105 Milestone: 15-Agent SQLite Archive, Agentic RL CLI, 30+ Tool Self-Hosted Stack & Pass^3 Eval Selection"] --> B{"What is your primary architectural & lifecycle requirement?"}
    B -- "Low-volume SaaS workflows & fully managed cloud fine-tuning" --> C["Select Cloud Managed PaaS<br/>(Cloud Fine-Tuning Studio + Enterprise Zapier/Make + Hosted Eval)"]
    B -- "Index 15 coding agents' JSONL logs into one SQLite DB for ms agent SQL & desktop recaps" --> D["Select tommy0103/obelisk<br/>(AGPL-3.0 · ★985 · ~/.obelisk/obelisk.sqlite · /obelisk search() & sql())"]
    B -- "Train specialized agents via SFT/DPO/distillation/multi-turn RL with pre-run GPU memory estimation" --> E["Select AgileRL/AgileRL<br/>(Apache-2.0 · ★974 · arena memory estimate + OpenEnv + Snowflake Native App)"]
    B -- "One-command Ubuntu 24.04 installer for 30+ AI & automation tools behind Caddy HTTPS & Grafana" --> F["Select kossakovsky/selfhost-ai<br/>(Apache-2.0 · ★972 · 238 forks · n8n, Ollama, OpenClaw, Dify, Qdrant & make doctor)"]
    B -- "Evaluate autonomous agents on 300 human-verified tasks & 2,159 rubrics under strict Pass^3 (N=3)" --> G["Select claw-eval/claw-eval<br/>(MIT · ★968 · arXiv:2604.06132v1 · Completion, Safety & Robustness)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph SelfHost["1. Selfhost-AI 30+ Tool Private Stack"]
        SHAI["kossakovsky/selfhost-ai (Apache-2.0 · ★972)<br/>Caddy HTTPS · n8n + Ollama + OpenClaw + Dify + Qdrant"]
    end

    subgraph Archive["2. Obelisk 15-Agent SQLite Archive"]
        SHAI --> OBEL["tommy0103/obelisk (AGPL-3.0 · ★985)<br/>20K+ JSONL Lines ➔ obelisk.sqlite · /obelisk search() &amp; sql()"]
    end

    subgraph PostTrain["3. AgileRL Pre-Validated RL/SFT"]
        OBEL --> ARL["AgileRL/AgileRL (Apache-2.0 · ★974)<br/>arena memory estimate + env validate ➔ SFT/DPO/Multi-Turn RL"]
    end

    subgraph Gate["4. Claw-Eval Pass^3 Reliability Gate"]
        ARL --> CEVAL["claw-eval/claw-eval (MIT · ★968)<br/>300 Verified Tasks · 2,159 Rubrics · Pass^3 (N=3) Release Gate"]
    end
```

### 3.3 End-to-End `Obelisk` Trajectory Query, `AgileRL` Memory-Solved Training, `Claw-Eval` `Pass^3` Gate & `Selfhost-AI` Rollout Sequence

```mermaid
sequenceDiagram
    participant Arch as AI Platform Architect
    participant Obel as tommy0103/obelisk (15-Agent SQLite Index)
    participant Arl as AgileRL/AgileRL (Arena CLI & SDK)
    participant Ceval as claw-eval/claw-eval (Pass^3 Evaluation Harness)
    participant Shai as kossakovsky/selfhost-ai (Private AI Stack)

    Arch->>Obel: 1. Query ~/.obelisk/obelisk.sqlite via /obelisk sql() to extract multi-turn tool trajectories
    Obel->>Arl: 2. Run arena env validate & arena memory solve max_model_len before submitting manifest.yaml
    Arl->>Ceval: 3. Train specialized agent via multi-turn RL/SFT & run 3 independent trials across 300 tasks
    Ceval-->>Arch: 4. Certify Pass^3 (all 3 trials pass across 2,159 Completion/Safety/Robustness rubrics)
    Arch->>Shai: 5. Deploy certified model into selfhost-ai (Ollama + n8n + OpenClaw) monitored by Grafana
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `tommy0103/obelisk` (`★ 985`) | `AgileRL/AgileRL` (`★ 974`) | `kossakovsky/selfhost-ai` (`★ 972`) | `claw-eval/claw-eval` (`★ 968`) | Cloud Managed PaaS (`Cloud Fine-Tune + Zapier Cloud`) | Raw JSONL + OOM Runs + `Pass@1` (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | 15-agent SQLite session/subagent/workflow archive & Electron app | Pre-validated SFT, DPO, distillation & multi-turn RL CLI/SDK (`Arena`) | One-command Ubuntu 24.04 installer for 30+ AI & workflow tools | 300-task, 2,159-rubric `Pass^3` autonomous agent evaluation harness | Cloud fine-tuning studio, metered workflow SaaS & hosted eval | Unindexed 20K-line JSONL files, mid-run GPU OOMs & flaky `Pass@1` agents |
| **Key Quantified Metric** | **`★ 985`; indexes `15` coding agents into `1` ms-queryable SQLite DB** | **`★ 974`; `11h` AWM benchmark + pre-run `memory estimate/solve`** | **`★ 972` (`238 forks`); `30+` tools + `400+` n8n integrations + Caddy HTTPS** | **`★ 968`; `300` human-verified tasks × `2,159` rubrics × `Pass^3 (N=3)`** | 99.9% SLA, zero host setup | High per-task Zapier bills, wasted GPU hours & production reliability failures |
| **Best-Fit Scenario** | Querying cross-agent history (`search()`/`sql()`) & weekly team recaps | Training specialized agents on BYOC GPUs or inside Snowflake | Self-hosting n8n, Ollama, Open WebUI, OpenClaw, Dify & Qdrant on 1 VPS | Certifying foundation or fine-tuned agents for consistent 3/3 reliability | Small non-ops SaaS teams | Teams losing session context, crashing RL jobs on OOM, and trusting `Pass@1` |
| **License** | `AGPL-3.0` | `Apache-2.0` | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` 20GB VPS + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,500.00` SaaS/OOMs + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`tommy0103/obelisk` `★ 985`, `AgileRL/AgileRL` `★ 974`, `kossakovsky/selfhost-ai` `★ 972`, and `claw-eval/claw-eval` `★ 968`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `tommy0103/obelisk`'s 15-agent `~/.obelisk/obelisk.sqlite` indexing, `AgileRL/AgileRL`'s `arena memory estimate / solve max_model_len`, `arena env validate`, 11-hour AWM benchmark completion, and Snowflake Native App, `kossakovsky/selfhost-ai`'s 30+ tool Docker Compose + Caddy HTTPS + Grafana/Prometheus stack on Ubuntu 24.04 LTS, and `claw-eval/claw-eval`'s (`arXiv:2604.06132v1`) `300` human-verified tasks, `2,159` rubrics, `9` categories, and `Pass^3` ($N=3$) evaluation methodology are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise session archive, RL post-training, self-hosted automation, and `Pass^3` evaluation team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Zapier/Make SaaS, GPU OOM Overruns & Eval Spend | Monthly JSONL Grepping, RL Retries, SSL Wiring & Flaky Eval Triage Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Lost JSONL History + GPU OOMs + Metered Zapier + Single-Run Eval** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Cloud Fine-Tuning + Zapier Cloud + Hosted Eval`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`obelisk` + `AgileRL` + `selfhost-ai` + `claw-eval`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`tommy0103/obelisk` 15-Agent SQLite Indexing & Internal `AGPL-3.0` Scope]** Deploy `Obelisk` locally to index `Claude Code`, `Codex`, `Copilot`, and `DeepSeek Harness` sessions into `~/.obelisk/obelisk.sqlite` for millisecond `/obelisk` queries.
- [ ] **[`AgileRL/AgileRL` Mandatory `arena memory estimate` & `arena env validate` Pre-Checks]** Gate every YAML experiment submission (`arena experiments submit`) on passing `arena env validate` and `arena memory estimate / solve max_model_len`.
- [ ] **[`kossakovsky/selfhost-ai` Caddy HTTPS Isolation, Supabase Firewall & `make doctor`]** Provision the 30+ tool AI stack on Ubuntu 24.04 LTS behind Caddy automatic HTTPS, review `docs/security.md` for Supabase port rules, and run `make doctor` diagnostics.
- [ ] **[`claw-eval/claw-eval` Strict `Pass^3` ($N=3$) Pre-Production Gate]** Require candidate agents to pass all 3 independent trials (`Pass^3`) across `Claw-Eval`'s 300 human-verified tasks and 2,159 Completion/Safety/Robustness rubrics.
