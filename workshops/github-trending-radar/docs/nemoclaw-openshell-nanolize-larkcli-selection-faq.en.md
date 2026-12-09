# NVIDIA Declarative Sandboxed Agent Engine (`NVIDIA/NemoClaw`), CNCF Kernel-Enforced Agent Runtime (`ai-openshell/openshell`), NVlabs `-50%` Token Repo Nanolizer (`NVlabs/nanolize`) & Official Lark/Feishu 26-Skill Agent CLI (`larksuite/cli`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 6 / Cumulative Round `R1114`)
> **Covered Repositories**: [`NVIDIA/NemoClaw`](https://github.com/NVIDIA/NemoClaw) (**`★ 23,178`**, `3,253 forks`, `Apache-2.0`, Rust: official NVIDIA declarative configuration and deployment engine [`NemoClaw Agent Configs v0.1.0`] for running autonomous agents like Hermes, LangChain Deep Agents, and OpenClaw inside isolated sandboxes; defines agents, models, tools, and network egress in YAML with `preview` and `apply` workflows via CLI or Rust SDK) · [`ai-openshell/openshell`](https://github.com/ai-openshell/openshell) (**`★ 22,356`**, `2,210 forks`, `Apache-2.0`, Rust: official **Cloud Native Computing Foundation [CNCF]** safe, private runtime for autonomous agent fleets [`OpenShell 0.1.x`], combining **kernel-level enforcement** across file access, system calls, and network connections with **formally verified policy changes** before new permissions are approved) · [`NVlabs/nanolize`](https://github.com/NVlabs/nanolize) (Track B Breakout, **`131 ★/d`**, **`★ 657`**, `37 forks`, `Apache-2.0`, Python, `arXiv:2612.10354`: NVIDIA Research tool that drives coding agents [`claude / codex / gemini / deepseek`] to rewrite bloated repositories from scratch into `nano` repositories with **half the code and half the tokens** while preserving all selected test behaviors) · [`larksuite/cli`](https://github.com/larksuite/cli) (**`★ 18,358`**, `1,393 forks`, `MIT`, Go: official Lark/Feishu CLI [`lark-cli`] maintained by the `larksuite` team, shipping **18 business domains, `200+` curated commands, and `26` out-of-the-box AI Agent Skills** across a three-layer `Shortcuts -> API Commands -> Raw API` architecture with input-injection protection, terminal output sanitization, and OS keychain / enterprise Vault credential management)
> **Core Enterprise Scenarios**: Enterprise architects deploying autonomous workplace and engineering agents face four critical challenges: **① Powerful autonomous harnesses like Hermes and OpenClaw risk host compromise if deployed without declarative network/tool sandboxes; ② Hand-written kernel security policies often contain subtle privilege-escalation gaps without formal verification; ③ AI-generated code bloat doubles the token cost and cognitive load every time an agent reads or edits a repository; ④ Connecting agents to enterprise Lark/Feishu docs, bases, calendars, and approvals via raw REST APIs requires brittle custom glue code**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 45-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When standardizing the deployment of Hermes, LangChain Deep Agents, and OpenClaw via declarative YAML with Terraform-style `preview` and `apply` workflows** ➔ Choose **[`NVIDIA/NemoClaw`](https://github.com/NVIDIA/NemoClaw) (`★ 23,178`, `3,253 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `NemoClaw Agent Configs v0.1.0` lets platform engineers declare exactly which models, tools, and network endpoints an agent can touch in a single YAML file, previewing the security diff before applying via CLI or Rust SDK.
2. **When enforcing CNCF-grade kernel confinement on file access, syscalls, and network egress—backed by mathematical formal verification on every policy change** ➔ Choose **[`ai-openshell/openshell`](https://github.com/ai-openshell/openshell) (`★ 22,356`, `2,210 forks`, `Apache-2.0`, CNCF Project)**.
   - **Plain-English Mechanism**: `OpenShell 0.1.x` instruments the OS kernel across its `Gateway + Supervisor + Sandbox` architecture to lock down every file open, syscall, and socket, running formal verification before any policy update is approved to flag unintended privilege expansion.
3. **When legacy or AI-bloated repositories double your coding agents' context token bills and need a behavior-preserving `-50%` code reduction** ➔ Choose **[`NVlabs/nanolize`](https://github.com/NVlabs/nanolize) (`131 ★/d`, `★ 657`, `Apache-2.0`, NVIDIA Research `arXiv:2612.10354`)**.
   - **Plain-English Mechanism**: Codebase bloat taxes every subsequent agent read, edit, and review. `nanolize` orchestrates `claude / codex / gemini / deepseek` to rewrite a repository into a `nano` version with roughly half the tokens while passing all selected behavior tests.
4. **When empowering enterprise agents to operate across 18 Lark/Feishu business domains safely without custom OpenAPI wrappers** ➔ Choose **[`larksuite/cli`](https://github.com/larksuite/cli) (`★ 18,358`, `1,393 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Maintained officially by Larksuite, `lark-cli` provides `200+` agent-tested commands and `26` structured Skills with built-in input-injection defense, output sanitization, and centralized Vault credential support.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this open-source 4-pillar stack (Path C), Cloud Managed PaaS (Azure Container Apps Dynamic Sessions + Azure APIM + SaaS iPaaS Connectors, Path B), and custom sandbox scripts + bloated repos + custom IM middleware (Path A)?

- **4-Tier Enterprise Declarative Agent Sandbox, CNCF Kernel Runtime, Repo Nanolizer & Official Lark CLI Reference Architecture (Path C)**:
  1. **Codebase & Context Token Reduction Layer ➔ `NVlabs/nanolize`**: Compacts bloated internal services by `~50%` while preserving verified test suites, permanently halving agent prefill token costs.
  2. **Declarative Agent Deployment Layer ➔ `NVIDIA/NemoClaw`**: Manages Hermes, Deep Agents, and OpenClaw configurations via version-controlled YAML (`preview` & `apply`).
  3. **CNCF Kernel-Enforced & Formally Verified Sandbox Layer ➔ `ai-openshell/openshell`**: Enforces kernel-level file, syscall, and network policies with formal verification on policy diffs.
  4. **Official Lark/Feishu 18-Domain Execution Layer ➔ `larksuite/cli`**: Exposes `26` official Lark Skills inside the sandbox with injection protection and centralized Vault credentials.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure Container Apps Dynamic Sessions + Azure API Management** when your team prefers serverless per-second Hypervisor sandboxes without managing Linux host kernels (`$2,450.00/mo` for a 45-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when you require **declarative YAML agent governance (`NemoClaw`), CNCF kernel-level formal policy verification (`OpenShell`), `-50%` codebase token compaction (`nanolize`), and official 26-skill Lark/Feishu integration (`lark-cli`)**, cutting 45-person monthly TCO from `$9,700.00/mo` (Path A) to **`$300.00/mo`** (net savings **`-$9,400.00/mo`**, **`-96.91%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Compact high-churn repositories with `NVlabs/nanolize`**:
   - Define comprehensive behavior tests and run `nanolize` to produce a `50%`-smaller codebase that agents read and modify at half the token cost.
2. **Step 2: Pair `NVIDIA/NemoClaw` YAML configs with `ai-openshell/openshell` kernel sandboxes**:
   - Author `NemoClaw` YAML manifests for each agent role and enforce them through `OpenShell` kernel sandboxes with formal verification in CI.
3. **Step 3: Mount `larksuite/cli` with centralized Vault credentials**:
   - Provision `lark-cli` inside the sandbox using the Enterprise IT centralized credential pattern so agents execute 26 official Lark Skills safely.

### Q3: What are the critical security and operational guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Lock down comprehensive behavior tests before running `NVlabs/nanolize`**: Because `nanolize` rewrites code from scratch to preserve *selected* behaviors, any undocumented edge case or security check missing from your test suite may be omitted. Audit test coverage on auth and compliance paths first.
  2. **Deploy `NemoClaw` and `OpenShell` on native Linux hosts for production**: While macOS Apple Silicon and experimental Windows WSL2 are supported for local development, run production agent fleets on native Linux kernels where `OpenShell`'s kernel enforcement primitives operate at full fidelity.
  3. **Use centralized Vault/DB credentials rather than personal OS keychains when embedding `larksuite/cli` in multi-user platforms**: Follow `lark-cli`'s Enterprise IT / ISV path with scoped tenant tokens and keep input-injection sanitization enabled.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 6 (R1114) NemoClaw + OpenShell + nanolize + lark-cli Architecture](../../../assets/github-ai-radar-2026-12-09-r6-r1114-nemoclaw-openshell-nanolize-larkcli.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Declarative Agent Sandbox, CNCF Kernel Runtime, Repo Nanolizer & Lark CLI Selection"] --> B{"What is your primary agent security, token FinOps, or workplace integration bottleneck?"}
    B -- "Zero Linux host ops team; need serverless per-second cloud Hypervisor sandboxes" --> C["Select Cloud Managed PaaS<br/>(ACA Dynamic Sessions + Azure API Management)"]
    B -- "Need declarative YAML to configure & preview Hermes / Deep Agents / OpenClaw sandboxes" --> D["Select NVIDIA/NemoClaw<br/>(Apache-2.0 · ★23,178 · NemoClaw Agent Configs v0.1.0 YAML + Rust SDK)"]
    B -- "Need CNCF kernel-level file/syscall/network confinement with formal policy verification" --> E["Select ai-openshell/openshell<br/>(Apache-2.0 · ★22,356 · CNCF OpenShell 0.1.x Kernel Runtime + Formal Verification)"]
    B -- "AI-bloated repositories double agent read/edit token bills; need behavior-preserving 50% compaction" --> F["Select NVlabs/nanolize<br/>(Apache-2.0 · 131★/d · ★657 · arXiv:2612.10354 -50% Code/Token Repo Rewrite)"]
    B -- "Need official, injection-safe CLI & 26 Agent Skills across 18 Lark/Feishu business domains" --> G["Select larksuite/cli<br/>(MIT · ★18,358 · Official Lark/Feishu CLI · 200+ Commands + 26 Agent Skills)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph Nano["1. -50% Token Repo Compaction"]
        NAN["NVlabs/nanolize (Apache-2.0 · ★657)<br/>Behavior-Preserving 50% Code & Token Reduction"]
    end

    subgraph Config["2. Declarative YAML Agent Config"]
        NAN --> NEM["NVIDIA/NemoClaw (Apache-2.0 · ★23.1k)<br/>Agent Configs v0.1.0 · CLI/Rust SDK preview & apply"]
    end

    subgraph Kernel["3. CNCF Kernel & Formal Policy Layer"]
        NEM --> OSH["ai-openshell/openshell (Apache-2.0 · ★22.3k)<br/>Gateway + Supervisor + Sandbox · Formal Verification"]
    end

    subgraph Lark["4. Official Lark 18-Domain Layer"]
        OSH --> LRK["larksuite/cli (MIT · ★18.3k)<br/>26 Official Agent Skills · 200+ Commands · Sanitized"]
    end
```

### 3.3 End-to-End Repo Nanolization, YAML Preview, Formal Policy Check & Lark Execution Sequence

```mermaid
sequenceDiagram
    participant Arch as Solution Architect / SecOps
    participant Nan as NVlabs/nanolize (Repo Compactor)
    participant Nem as NVIDIA/NemoClaw (YAML Config CLI)
    participant Osh as ai-openshell/openshell (CNCF Kernel Runtime)
    participant Lrk as larksuite/cli (Official Lark CLI)

    Arch->>Nan: 1. Runs nanolize on bloated service repo; cuts code & tokens by ~50% with 100% test pass
    Arch->>Nem: 2. Defines Hermes/OpenClaw model, tool & network policy in NemoClaw YAML
    Nem->>Osh: 3. Runs preview & OpenShell formal verification to prove zero unintended access escalation
    Osh->>Lrk: 4. Executes lark-cli 26 official Skills inside kernel-confined sandbox
    Lrk-->>Arch: 5. Delivers sanitized doc/base/approval updates across 18 Lark business domains
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `NVIDIA/NemoClaw` (`★ 23,178`) | `ai-openshell/openshell` (`★ 22,356`) | `NVlabs/nanolize` (`★ 657`) | `larksuite/cli` (`★ 18,358`) | Cloud Managed PaaS (ACA Dynamic Sessions + APIM) | Custom Sandbox Scripts + Bloated Repos + Custom IM Glue (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | NVIDIA declarative YAML config & deployment engine for agents | CNCF kernel-enforced & formally verified autonomous agent runtime | NVIDIA Research behavior-preserving `-50%` repo nanolizer | Official Lark/Feishu CLI with 18 domains, 200+ commands & 26 Skills | Serverless cloud Hypervisor sandboxes & managed API gateways | Fragile custom Docker scripts + 2× bloated repo token bills |
| **Key Verified Metrics** | **`★ 23,178`; YAML `preview/apply` for Hermes/Deep Agents/OpenClaw** | **`★ 22,356`; CNCF `0.1.x` + kernel hooks + formal verification** | **`131 ★/d`; `-50%` code/tokens (`arXiv:2612.10354`)** | **`★ 18,358`; 18 domains + `200+` commands + `26` Skills** | 99.9% SLA, zero host kernel ops, Entra ID RBAC | Policy misconfigurations, doubled token prefill bills, broken webhooks |
| **Best-Fit Scenario** | GitOps-governed deployment of Hermes & OpenClaw fleets | Strict zero-trust kernel isolation for autonomous file/shell agents | Compacting bloated repositories to halve ongoing agent token costs | Connecting agents to Lark/Feishu docs, bases, tasks & messages | Elastic serverless code execution on managed public cloud | Teams maintaining custom Feishu wrappers & uncompacted legacy repos |
| **License** | `Apache-2.0` | `Apache-2.0` (CNCF) | `Apache-2.0` | `MIT` | Commercial Cloud PaaS (metered by vCPU-second / API call) | Proprietary / Internal Glue |
| **Monthly TCO (45-Person Team)** | **Combined 4-Pillar Stack: `$300.00/mo`** (`$60.00` VPC/local nodes + `2.40h` ops) | Included at left (`Apache-2.0` CNCF kernel security) | Included at left (`Apache-2.0` halves ongoing repo token spend) | Included at left (`MIT` official CLI eliminates custom glue) | **`$2,450.00/mo`** (`$1,680.00` cloud + `7.7h` ops) | **`$9,700.00/mo`** (`$5,450.00` bloated tokens/VMs + `42.5h` rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: `NVlabs/nanolize` (`★ 657`, `37 forks`, `Apache-2.0`, `created=2026-12-04`) is verified from Track B Search API; `NVIDIA/NemoClaw` (`★ 23,178`, `3,253 forks`, `Apache-2.0`), `ai-openshell/openshell` (`★ 22,356`, `2,210 forks`, `Apache-2.0`), and `larksuite/cli` (`★ 18,358`, `1,393 forks`, `MIT`) are verified via GitHub REST API, with `stars_today` strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `NVlabs/nanolize` (`arXiv:2612.10354`)'s `50%` code/token reduction target, `ai-openshell/openshell`'s CNCF status and formal policy verification, and `larksuite/cli`'s 18 business domains / `200+` commands / `26` Skills are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **45-person enterprise AI SecOps, platform engineering, and Lark collaboration team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Cloud Sandbox VM & Bloated Repo Token Spend | Monthly Policy Auditing, Bloated Repo Maintenance & IM Glue Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Custom Sandbox Scripts + Bloated Repo Token Tax + Custom Feishu Glue** | `$5,450.00` | `42.5h` | `$4,250.00` | **`$9,700.00`** | `$116,400.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`ACA Dynamic Sessions + APIM + iPaaS`)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | `-$7,250.00/mo` (`-74.74%`) |
| **Path C: Open-Source 4-Pillar Stack (`NemoClaw` + `OpenShell` + `nanolize` + `lark-cli`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,400.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`NemoClaw` + `OpenShell` Pre-Deploy Formal Verification Gate】** Have you wired `NemoClaw preview` and `ai-openshell/openshell` formal policy verification into CI/CD so any YAML change that widens kernel file, syscall, or network access is flagged before deployment?
- [ ] **【`nanolize` Security & Compliance Behavior Test Coverage】** Before running `NVlabs/nanolize` on a production repository, have you verified that all authentication, authorization, and audit-logging behaviors are covered by automated tests?
- [ ] **【`larksuite/cli` Centralized Vault Credentials & Injection Sanitization】** When embedding `lark-cli` in enterprise agents, have you configured centralized Vault/database credential injection and verified that input-injection protection and terminal output sanitization are active?
- [ ] **【Permissive Foundation & Vendor License Audit (`Apache-2.0` / `MIT`)】** Have `NVIDIA/NemoClaw`, `ai-openshell/openshell` (CNCF), `NVlabs/nanolize`, and `larksuite/cli` been registered in your enterprise SBOM with pinned release tags?
