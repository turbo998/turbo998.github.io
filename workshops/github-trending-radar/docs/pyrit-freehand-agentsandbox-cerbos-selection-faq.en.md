# 🏆 R1080 Milestone: Microsoft AI Red-Teaming Toolkit (`microsoft/PyRIT`), ~200-Word Frontier Agent Harness (`microsoft/FreeHand`), Official Kubernetes SIG Apps Agent Sandbox Controller (`kubernetes-sigs/agent-sandbox`) & GitOps Policy Decision Point (`cerbos/cerbos`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 16 / **🏆 Cumulative Round `R1080` Milestone!**)
> **Covered Repositories**: [`microsoft/PyRIT`](https://github.com/microsoft/PyRIT) (**`★ 5,296`**, `1,196 forks`, `MIT`, Python: Microsoft AI Red Team's **Python Risk Identification Tool for generative AI** [`PyRIT_Whitepaper_2026.pdf`], uniting a repeatable CLI **Scanner**, interactive browser **CoPyRIT GUI**, and extensible **Python framework** for automated scans, adaptive multi-turn attacks, and human-led red-teaming) · [`microsoft/FreeHand`](https://github.com/microsoft/FreeHand) (**`★ 5,206`**, `364 forks`, `MIT`, Python: Microsoft's AgentOpt series minimal agent harness [`arXiv:2612.02442` / `pip install freehand-ai`] giving frontier models a **~200-word runtime description, one `bash` tool, and self-managed context**—achieving **best mean score [`63.2%`], lowest mean cost per task [`$3.23`], and fastest mean normalized time [`31.7 minutes`]** across 5 benchmarks with `GPT-6-astra` and `Claude Opus 5.5` against first-party harnesses, `OpenCode`, `Pi`, and `DeepSeek Harness`, with an explicit warning that **Freehand has no built-in sandbox**) · [`kubernetes-sigs/agent-sandbox`](https://github.com/kubernetes-sigs/agent-sandbox) (**`★ 4,851`**, `658 forks`, `Apache-2.0`, Go: official Kubernetes SIG Apps declarative controller for isolated, stateful, singleton AI agent workloads via **`Sandbox`, `SandboxTemplate`, `SandboxWarmPool` [pre-warmed instant allocation], and `SandboxClaim` CRDs**, delegating kernel isolation to **`gVisor` or `Kata Containers`** via `RuntimeClass`) · [`cerbos/cerbos`](https://github.com/cerbos/cerbos) (**`★ 4,679`**, `227 forks`, `Apache-2.0`, Go: self-hosted GitOps YAML **Policy Decision Point [PDP]** evaluating context-aware access rules across every `PRINCIPAL` [users, bots, AI agents], `ACTION`, and `RESOURCE`)
> **Core Enterprise Scenarios**: Enterprise AI security and platform architecture teams focusing on **Agent Runtime Sandbox Security, Endpoint/Terminal Security, and AI/Agentic RedTeaming** face four critical challenges: **(1) heavyweight agent harnesses over-constrain frontier models (`GPT-6-astra`, `Claude Opus 5.5`), burning excess tokens while scoring lower than minimal model-driven loops; (2) minimal bash-first harnesses like `microsoft/FreeHand` achieve top benchmark scores (`63.2%` at `$3.23/task`) but ship with zero built-in sandboxing (`commands run with your permissions and nothing asks first`); (3) standard Kubernetes `Deployment` and `StatefulSet` primitives poorly fit singleton, stateful, pause/resume AI agent sandboxes that need sub-second warm-pool allocation and `gVisor`/`Kata` isolation; and (4) deployed agent systems lack repeatable multi-turn adaptive red-teaming and fine-grained externalized authorization**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To maximize frontier-model coding performance (`63.2%` mean score) at the lowest cost (`$3.23/task`) and fastest completion time (`31.7 minutes`) using a ~200-word prompt and a single `bash` tool** ➔ Select **[`microsoft/FreeHand`](https://github.com/microsoft/FreeHand) (`★ 5,206`, `364 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Validated in `arXiv:2612.02442` (part of Microsoft's AgentOpt series), `FreeHand` removes rigid scaffolding so frontier models (`GPT-6-astra`, `Claude Opus 5.5`) manage their own context and bash execution—**always pair it with an external container/VM sandbox (`kubernetes-sigs/agent-sandbox`) because `FreeHand` intentionally includes no built-in sandbox**.
2. **To orchestrate pre-warmed, stateful, singleton `gVisor` or `Kata Containers` sandboxes on Kubernetes with stable network identity, persistent storage, and pause/resume lifecycle** ➔ Select **[`kubernetes-sigs/agent-sandbox`](https://github.com/kubernetes-sigs/agent-sandbox) (`★ 4,851`, `658 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Official Kubernetes SIG Apps controller providing `Sandbox`, `SandboxTemplate`, `SandboxWarmPool`, and `SandboxClaim` CRDs so each `FreeHand` agent session claims an already-warmed `gVisor`/`Kata` pod in milliseconds.
3. **To enforce zero-trust, GitOps-managed YAML authorization policies (`PRINCIPAL` + `ACTION` + `RESOURCE`) on every API and data action invoked by a sandboxed agent** ➔ Select **[`cerbos/cerbos`](https://github.com/cerbos/cerbos) (`★ 4,679`, `227 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Runs as a fast Go sidecar or centralized Policy Decision Point (PDP) that evaluates context-aware YAML rules before any agent action mutates enterprise resources.
4. **To continuously red-team models and agent sandboxes against adaptive multi-turn jailbreaks, indirect prompt injections, and privilege escalation via CLI and browser GUI** ➔ Select **[`microsoft/PyRIT`](https://github.com/microsoft/PyRIT) (`★ 5,296`, `1,196 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Built by the Microsoft AI Red Team, `PyRIT` combines a repeatable CLI **Scanner** for CI pipelines, the interactive **CoPyRIT GUI** for browser review, and an extensible **Python framework** for adaptive multi-turn attack orchestration.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Azure Container Apps Dynamic Sessions + Azure AI Content Safety/Evaluations, Path B), and Commercial Sandbox MicroVM Clouds + Heavyweight Harnesses + External Red-Team Pen-Testing (Path A)?

- **Four-Layer Open-Source Frontier Minimal Harness, K8s `gVisor/Kata` Warm-Pool Sandbox, GitOps PDP Authorization & Automated AI Red-Teaming Stack (Path C)**:
  1. **Frontier Minimal Execution Layer ➔ `microsoft/FreeHand`**: Runs inside the isolated pod with a ~200-word prompt and one `bash` tool (`63.2%` score, `$3.23/task`, `31.7m` mean time on `GPT-6-astra` and `Claude Opus 5.5`).
  2. **Kubernetes Stateful Singleton Sandbox Layer ➔ `kubernetes-sigs/agent-sandbox`**: Allocates pre-warmed `gVisor`/`Kata` pods via `SandboxWarmPool` and `SandboxClaim` with persistent storage and pause/resume support.
  3. **Context-Aware Zero-Trust Authorization Layer ➔ `cerbos/cerbos`**: Evaluates every outbound agent API/resource request against GitOps YAML policies (`PRINCIPAL`, `ACTION`, `RESOURCE`).
  4. **Continuous Multi-Turn AI Red-Teaming Layer ➔ `microsoft/PyRIT`**: Stress-tests the entire agent stack via repeatable CLI Scanner runs and interactive CoPyRIT GUI sessions.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure Container Apps Dynamic Sessions + Azure AI Evaluations / Content Safety** when your team prefers serverless Hyper-V hardware-isolated session pools without managing Kubernetes `RuntimeClass` nodes (`$2,550.00/mo` for a 45-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **`FreeHand`'s `$3.23/task` frontier efficiency, Kubernetes-native `gVisor/Kata` warm pools via `agent-sandbox`, deterministic `Cerbos` PDP authorization, and automated `PyRIT` multi-turn red-teaming**—reducing monthly TCO for a 45-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise Kubernetes environment?

1. **Stage 1 — Pre-Warmed `gVisor/Kata` Sandbox Provisioning (`kubernetes-sigs/agent-sandbox`)**:
   - Deploy `agent-sandbox` on Kubernetes `1.29+` (`1.31+` when using Gateway API `v1.5.0` `TLSRoute`), defining a `SandboxTemplate` with `RuntimeClass: gvisor` (or `kata`) and a `SandboxWarmPool` for zero-cold-start allocation.
2. **Stage 2 — Sandboxed `FreeHand` Execution & `Cerbos` PDP Enforcement (`FreeHand` + `cerbos`)**:
   - Each task creates a `SandboxClaim` that adopts a pre-warmed pod running `microsoft/FreeHand`; all outbound calls from the sandbox pass through a `Cerbos` PDP sidecar/gateway that checks the agent `PRINCIPAL`'s permission on the target `RESOURCE`.
3. **Stage 3 — Continuous Adaptive Red-Teaming (`microsoft/PyRIT`)**:
   - Run `PyRIT` Scanner in CI and CoPyRIT GUI before production releases to execute adaptive multi-turn attacks against the sandboxed agent and verify that `gVisor/Kata` + `Cerbos` block every escape or unauthorized action.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Never Run `microsoft/FreeHand` Unsandboxed on Host Machines, and Pair It Strictly with Frontier Models**: As `FreeHand`'s README explicitly warns, *"`Freehand has no sandbox`: the model's commands run with your permissions and nothing asks first"* and *"with weaker models, traditional harnesses still do better."* Always run `FreeHand` inside `kubernetes-sigs/agent-sandbox` (`gVisor`/`Kata`) with frontier models (`GPT-6-astra`, `Claude Opus 5.5`).
  2. **Enforce Kubernetes `1.29+` (or `CustomResourceValidationExpressions`) for `kubernetes-sigs/agent-sandbox`**: If CRD CEL validation rules are disabled when installing `agent-sandbox` CRDs on older Kubernetes clusters, the API server silently drops sandbox name validation and volume claim template immutability rules. Standardize on Kubernetes `1.29+` (`1.31+` with Gateway API `v1.5.0`).
  3. **Close the Loop from `microsoft/PyRIT` Findings to `cerbos/cerbos` GitOps Policies**: Whenever a multi-turn `PyRIT` scan uncovers an indirect prompt injection path that triggers a sensitive tool call, encode an explicit attribute-based deny/approval condition in your `Cerbos` YAML policy repo and verify it with `cerbos compile` in CI.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 16 (R1080 Milestone) Microsoft PyRIT + Microsoft FreeHand + K8s agent-sandbox + Cerbos Architecture](../../../assets/github-ai-radar-2026-12-07-r16-r1080-pyrit-freehand-agentsandbox-cerbos.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["🏆 R1080 Milestone: Enterprise AI Red-Teaming, Frontier Minimal Harness, K8s Sandbox & PDP Selection"] --> B{"What is your primary security & runtime requirement?"}
    B -- "Serverless cloud sandboxes without managing Kubernetes nodes" --> C["Select Cloud Managed PaaS<br/>(Azure Container Apps Dynamic Sessions + Azure AI Evals)"]
    B -- "Automated CLI scanning, CoPyRIT GUI & adaptive multi-turn AI red-teaming" --> D["Select microsoft/PyRIT<br/>(MIT · ★5,296 · Microsoft AI Red Team Toolkit & 2026 Whitepaper)"]
    B -- "Highest score (63.2%) & lowest cost ($3.23/task) on frontier models via ~200-word prompt" --> E["Select microsoft/FreeHand<br/>(MIT · ★5,206 · arXiv:2612.02442 Minimal Harness · Must Sandbox)"]
    B -- "Pre-warmed stateful singleton gVisor/Kata sandboxes on Kubernetes" --> F["Select kubernetes-sigs/agent-sandbox<br/>(Apache-2.0 · ★4,851 · Official K8s SIG Apps Sandbox/WarmPool/Claim)"]
    B -- "GitOps YAML Policy Decision Point governing every agent Principal/Action/Resource" --> G["Select cerbos/cerbos<br/>(Apache-2.0 · ★4,679 · Context-Aware ABAC/RBAC Authorization PDP)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph RedTeam["1. AI Red-Teaming Plane"]
        PYRIT["microsoft/PyRIT (MIT · ★5.2k)<br/>CLI Scanner · CoPyRIT GUI · Adaptive Multi-Turn Attacks"]
    end

    subgraph K8sSandbox["2. K8s gVisor/Kata Sandbox Plane"]
        PYRIT --> KSBOX["kubernetes-sigs/agent-sandbox (Apache-2.0 · ★4.8k)<br/>SandboxWarmPool · SandboxClaim · gVisor/Kata RuntimeClass"]
    end

    subgraph Harness["3. Frontier Minimal Harness Plane"]
        KSBOX --> FHAND["microsoft/FreeHand (MIT · ★5.2k)<br/>arXiv:2612.02442 · ~200-Word Prompt + 1 bash · $3.23/task"]
    end

    subgraph AuthZ["4. Zero-Trust PDP Authorization Plane"]
        FHAND --> CERB["cerbos/cerbos (Apache-2.0 · ★4.6k)<br/>Principal/Action/Resource GitOps YAML PDP"]
    end
```

### 3.3 End-to-End Warm-Pool Sandbox Claim, `FreeHand` Execution, `Cerbos` Authorization & `PyRIT` Multi-Turn Red-Team Sequence

```mermaid
sequenceDiagram
    participant Red as Security Architect / microsoft/PyRIT (Scanner & CoPyRIT)
    participant K8s as kubernetes-sigs/agent-sandbox (WarmPool & Claim)
    participant Free as microsoft/FreeHand (Frontier Model + 1 bash tool)
    participant Cerb as cerbos/cerbos (Self-Hosted Policy Decision Point)

    Red->>K8s: 1. Submit SandboxClaim to adopt a pre-warmed gVisor/Kata pod from SandboxWarmPool
    K8s->>Free: 2. Launch FreeHand (~200-word prompt + bash tool) inside isolated pod with stable identity & PVC
    Free->>Cerb: 3. Intercept outbound API/resource calls & evaluate (Principal, Action, Resource) against YAML policies
    Cerb-->>Free: 4. Permit authorized operations & block privilege-escalation attempts in milliseconds
    Free-->>Red: 5. Audit multi-turn attack trajectories in CoPyRIT GUI & pause/recycle Sandbox pod
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `microsoft/PyRIT` (`★ 5,296`) | `microsoft/FreeHand` (`★ 5,206`) | `kubernetes-sigs/agent-sandbox` (`★ 4,851`) | `cerbos/cerbos` (`★ 4,679`) | Cloud Managed PaaS (`ACA Dynamic Sessions + AI Evals`) | Commercial MicroVM Cloud + Heavy Harness + Pen-Test (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Microsoft AI Red Team CLI scanner, CoPyRIT GUI & multi-turn attack framework | ~200-word prompt + single-`bash` frontier agent harness (`AgentOpt` series) | Official K8s SIG Apps stateful singleton sandbox & warm-pool controller | Self-hosted GitOps YAML Policy Decision Point (PDP) for ABAC/RBAC | Serverless Hyper-V session pools & managed cloud AI safety evals | Metered commercial microVM clouds + bloated harnesses + manual pen-tests |
| **Key Quantified Metric** | **`★ 5,296` (`1,196 forks`); CLI Scanner + CoPyRIT GUI** | **`★ 5,206`; `63.2%` mean score, `$3.23/task`, `31.7m` (`arXiv:2612.02442`)** | **`★ 4,851`; 4 CRDs (`SandboxWarmPool`) + K8s `1.29+` CEL** | **`★ 4,679`; GitOps YAML `Principal/Action/Resource` PDP** | Zero K8s node ops, Hyper-V isolation, managed safety scoring | High per-minute sandbox fees, harness token bloat, slow manual audits |
| **Best-Fit Scenario** | Continuous CI & interactive multi-turn red-teaming of models and agents | Frontier-model coding & ops tasks (`GPT-6-astra`, `Claude Opus 5.5`) inside a sandbox | Running isolated, stateful, pause/resume agent pods on Kubernetes | Externalized zero-trust authorization for agent actions & APIs | Teams preferring fully managed Azure serverless sandboxes | Organizations paying per-second cloud VM markups and external consultants |
| **License** | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (45-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` K8s warm-pool pods + `2.40h` ops) | Included in `$300.00/mo` stack (`$3.23/task` frontier efficiency) | Included in `$300.00/mo` stack (`WarmPool` eliminates cold starts) | Included in `$300.00/mo` stack (lightweight Go PDP) | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,500.00` SaaS/VMs + `43.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`microsoft/PyRIT` `★ 5,296`, `microsoft/FreeHand` `★ 5,206`, `kubernetes-sigs/agent-sandbox` `★ 4,851`, and `cerbos/cerbos` `★ 4,679`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `microsoft/FreeHand`'s `63.2%` mean score, `$3.23` mean cost per task, and `31.7` minutes mean normalized time across 5 benchmarks with `GPT-6-astra` and `Claude Opus 5.5` (`arXiv:2612.02442`), `kubernetes-sigs/agent-sandbox`'s 4 CRDs and K8s `1.29+`/`1.31+` CEL requirements, and `microsoft/PyRIT`'s Scanner + CoPyRIT GUI capabilities are cited from upstream documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **45-person enterprise AI security, sandbox infrastructure, and frontier agent engineering team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Commercial MicroVM & Security SaaS Spend | Monthly Harness Bloat, Cold-Start Wait & Manual Red-Team Audit Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Cloud MicroVMs + Bloated Harnesses + Manual Pen-Testing** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`ACA Dynamic Sessions + Azure AI Evals`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`PyRIT` + `FreeHand` + `agent-sandbox` + `cerbos`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`FreeHand` Mandatory External Sandbox & Frontier Model Gate]** Never run `microsoft/FreeHand` directly on unisolated host machines; always encapsulate it inside `kubernetes-sigs/agent-sandbox` (`gVisor`/`Kata`) and pair it with frontier models (`GPT-6-astra`, `Claude Opus 5.5`).
- [ ] **[`agent-sandbox` K8s `1.29+` CRD CEL Validation & `SandboxWarmPool`]** Deploy `kubernetes-sigs/agent-sandbox` on Kubernetes `1.29+` (`1.31+` for Gateway API `v1.5.0` `TLSRoute`) so CRD CEL immutability rules are enforced, and pre-allocate pods with `SandboxWarmPool`.
- [ ] **[`cerbos` GitOps YAML PDP for Agent Action Governance]** Place `cerbos/cerbos` PDP in front of internal APIs and resources so every agent `PRINCIPAL` action is authorized against unit-tested GitOps YAML policies.
- [ ] **[`PyRIT` Automated CI Scanner & CoPyRIT Multi-Turn Red-Teaming]** Integrate `microsoft/PyRIT` Scanner into CI pipelines and use CoPyRIT GUI for adaptive multi-turn red-team assessments prior to production rollouts.
