# Self-Hosted Agent Runtime Security (`chrismsmr-celcom/cerbere-AG`), Fail-Closed Offline-Verified Firewall (`Mindburn-Labs/helm-ai-kernel`), Zero-FP AI-Pentest Traffic Signatures & 127-Feature Behavioral Detector (`Raven-Gt/ai-agent-attack-signatures`) & 19-Agent Claude/Copilot Governance Toolkit (`rjmurillo/ai-agents`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 37 / Cumulative Round `R1057`)
> **Covered Repositories**: [`chrismsmr-celcom/cerbere-AG`](https://github.com/chrismsmr-celcom/cerbere-AG) (**`★ 55`**, `6 forks`, `Apache-2.0`, Python, `pypi/cerbere-ag`: self-hosted, framework-independent runtime security and observability layer for autonomous agents [Claude Code, Codex, Cursor, MCP, LangChain, CrewAI] evaluating tool actions, enforcing policies, tracking sensitive data, and recording evidence with **zero customer data leaving your infrastructure**) · [`Mindburn-Labs/helm-ai-kernel`](https://github.com/Mindburn-Labs/helm-ai-kernel) (**`★ 53`**, `5 forks`, `Apache-2.0`, Go: fail-closed execution firewall for AI agents [`helm-ai-kernel setup claude-code / codex / hermes / deepseek --yes`] returning `ALLOW`, `DENY`, or `ESCALATE` [with explicit `APPROVE`/`DENY` TUI ceremony], emitting signed decision receipts and `EvidencePacks` verified **offline** via `integrity_valid` and `signer_trusted`) · [`Raven-Gt/ai-agent-attack-signatures`](https://github.com/Raven-Gt/ai-agent-attack-signatures) (**`★ 55`**, `14 forks`, `MIT`, Python: **618 traffic signatures [66 Tier-1 deployable]** extracted from **65 audited AI-pentest codebases** with **0 false positives across `9,905,794` real internet requests and `142,705` WAF attack transactions**, paired with a **127-feature, 13-family, 17-rule behavioral detector** to catch the 55/65 frameworks that delegate attacks to `sqlmap`/`ffuf`/`nuclei`/`curl` [`anonymized_reported`, `independently_reproduced=false`]) · [`rjmurillo/ai-agents`](https://github.com/rjmurillo/ai-agents) (**`★ 50`**, `18 forks`, `Apache-2.0`, Python: open-source multi-agent governance toolkit for **Claude Code, GitHub Copilot CLI, and VS Code Copilot Chat** orchestrating **19 specialized agents** across `/spec ➔ /plan ➔ /build ➔ /test ➔ /review ➔ /ship` with ADR-steered behavior and Serena memory)
> **Core Enterprise Scenarios**: AppSec/SOC defenders, AI security architects, and platform engineering teams face four critical challenges: **(1) cloud-hosted agent guardrails that require sending sensitive source code and tool arguments outside corporate infrastructure; (2) unsigned local hook logs that cannot be cryptographically verified offline against a pinned workstation public key; (3) blue teams relying solely on static User-Agent/header signatures when `84.6%` (`55/65`) of AI pentest agents shell out to standard tools (`sqlmap`, `ffuf`, `nuclei`, `curl`) and leave zero static target-side fingerprints; and (4) inconsistent engineering governance across teams using both Claude Code and GitHub Copilot CLI**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To deploy a self-hosted, framework-independent runtime security and sensitive-data tracking layer across Claude Code, Codex, Cursor, MCP, LangChain, and CrewAI with zero data egress** ➔ Select **[`chrismsmr-celcom/cerbere-AG`](https://github.com/chrismsmr-celcom/cerbere-AG) (`★ 55`, `6 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Evaluates every tool call before it reaches the terminal, filesystem, Git, or MCP server, enforcing security policies, tracking sensitive data flows, and recording audit evidence entirely on your own infrastructure.
2. **To enforce a fail-closed execution firewall across Claude Code, Codex, Hermes, and DeepSeek that emits signed receipts (`ALLOW`, `DENY`, `ESCALATE`) and `EvidencePacks` verifiable offline against a pinned public key** ➔ Select **[`Mindburn-Labs/helm-ai-kernel`](https://github.com/Mindburn-Labs/helm-ai-kernel) (`★ 53`, `5 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Unknown tools escalate or deny by default; operators type `APPROVE` or `DENY` in the TUI ceremony, and `helm-ai-kernel workstation verify-decision` verifies both receipt integrity (`integrity_valid`) and signer trust (`signer_trusted`) offline while rejecting legacy derivable-seed signatures.
3. **To detect external AI-powered penetration-testing agents using both 66 zero-false-positive Tier-1 static signatures (validated on 9.9M requests) and a 127-feature behavioral detector that catches the 55/65 frameworks that shell out to `sqlmap`/`ffuf`/`nuclei`** ➔ Select **[`Raven-Gt/ai-agent-attack-signatures`](https://github.com/Raven-Gt/ai-agent-attack-signatures) (`★ 55`, `14 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Proves that only 10 of 65 audited AI-pentest frameworks leave static target-side fingerprints, then closes the gap with a CI-verified behavioral detector—leveraging signatures like AI agents retrying the exact same endpoint after a failure **`19.5%`** of the time vs. **`0.34%`** for traditional scanners (and `43%` failed requests vs. `97%` for scanners).
4. **To standardize Claude Code, GitHub Copilot CLI, and VS Code Copilot Chat around 19 specialized agents (`analyst`, `architect`, `implementer`, `critic`, `qa`, `security`, `devops`) and a 6-stage `/spec ➔ /plan ➔ /build ➔ /test ➔ /review ➔ /ship` ADR-governed lifecycle** ➔ Select **[`rjmurillo/ai-agents`](https://github.com/rjmurillo/ai-agents) (`★ 50`, `18 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Installs via `/plugin install project-toolkit@ai-agents` in both Claude Code and Copilot CLI, enforcing explicit specialist handoffs, review gates, ADR compliance, and optional Serena cross-session memory.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component `Cerbere AG` runtime layer, `HELM AI Kernel` fail-closed firewall, `ai-agent-attack-signatures` behavioral detector & `rjmurillo/ai-agents` 19-agent governance stack (Path C), Cloud Managed WAF & CASB PaaS (Azure WAF + Defender for Cloud Apps + GitHub Copilot Enterprise, Path B), and commercial AI firewall SaaS + static WAF feeds (Path A)?

- **Four-Layer Open-Source Perimeter AI-Attacker Detection, Dual-CLI 19-Agent Governance, Sensitive-Data Runtime Tracking & Offline-Verified Firewall Stack (Path C)**:
  1. **Perimeter Static + 127-Feature Behavioral AI-Attacker Detection Layer ➔ `Raven-Gt/ai-agent-attack-signatures`**: Deploys 66 zero-FP Tier-1 static rules alongside 13-family behavioral detection to catch AI pentest agents shelling out to `sqlmap`/`ffuf`/`nuclei`.
  2. **19-Specialist Dual-CLI (`/spec` to `/ship`) Engineering Governance Layer ➔ `rjmurillo/ai-agents`**: Orchestrates ADR-steered development across Claude Code and GitHub Copilot CLI.
  3. **Self-Hosted Sensitive-Data & Tool Policy Observability Layer ➔ `chrismsmr-celcom/cerbere-AG`**: Inspects MCP, filesystem, Git, and LangChain/CrewAI tool calls on-premise.
  4. **Fail-Closed Execution Firewall & Offline Receipt Verification Layer ➔ `Mindburn-Labs/helm-ai-kernel`**: Enforces `ALLOW/DENY/ESCALATE` boundaries and verifies signed `EvidencePacks` offline.
- **When to choose Cloud Managed WAF & CASB PaaS (Path B)?**
  - Choose **Azure WAF + Microsoft Defender for Cloud Apps + GitHub Copilot Enterprise** when your security posture relies exclusively on managed cloud OWASP rules and cloud CASB telemetry (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your organization needs **behavioral detection for the 84.6% of AI pentest frameworks that leave no static signature (`ai-agent-attack-signatures`), zero-egress runtime tool inspection (`cerbere-AG`), offline-verifiable fail-closed execution receipts (`helm-ai-kernel`), and unified 19-agent governance across Claude Code and Copilot CLI (`rjmurillo/ai-agents`)**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four projects integrate into a defense-in-depth enterprise AI security architecture?

1. **Stage 1 — Perimeter Blue-Team Detection (`ai-agent-attack-signatures`)**:
   - Load the 66 Tier-1 static rules (0 false positives across 9.9M requests) into your WAF and run the 127-feature behavioral detector on access logs to flag autonomous AI attackers exhibiting high post-failure same-endpoint retry rates (`19.5%`).
2. **Stage 2 — Governed Dual-CLI Development (`rjmurillo/ai-agents`)**:
   - Standardize developers on `/project-toolkit:spec`, `/plan`, `/build`, `/test`, `/review`, and `/ship` across Claude Code and GitHub Copilot CLI with mandatory `critic`, `qa`, and `security` agent gates.
3. **Stage 3 — Dual Runtime Policy & Offline-Verified Kernel Enforcement (`Cerbere AG` + `HELM AI Kernel`)**:
   - Track sensitive data across MCP and agent tool calls with `cerbere-ag`, and enforce fail-closed hook/proxy decisions with `helm-ai-kernel`, verifying signed decision receipts offline via `--trusted-public-key-file`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Pin Trusted Public Keys Out-of-Band in `HELM AI Kernel` & Pair with OS Isolation**: When verifying receipts copied from another workstation in `Mindburn-Labs/helm-ai-kernel`, always pass `--trusted-public-key-file` to verify `signer_trusted` alongside `integrity_valid`, and remember that HELM complements—rather than replaces—host OS sandboxing and network firewalls.
  2. **Never Rely on Static WAF Signatures Alone Against AI Red-Team Agents**: Because `55 of 65` audited AI-pentest frameworks delegate execution to standard CLI tools (`sqlmap`, `ffuf`, `nuclei`, `curl`), always run `Raven-Gt/ai-agent-attack-signatures`'s 127-feature behavioral detector alongside static rules.
  3. **Enforce Independent `critic` and `security` Handoffs in `rjmurillo/ai-agents`**: Require `/review` and `/test` specialist gates to pass before invoking `/ship`.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 37 (R1057) Cerbere-AG + HELM-AI-Kernel + AI-Agent-Attack-Signatures + rjmurillo/ai-agents Architecture](../../../assets/github-ai-radar-2026-12-06-r37-r1057-cerbereag-helmkernel-attacksigs-aiagents.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Agent Runtime Security, Fail-Closed Offline Firewall, AI-Attacker Behavioral Detection & 19-Agent Governance Selection"] --> B{"What is your primary AI security, SOC detection or dual-CLI governance bottleneck?"}
    B -- "Standard cloud OWASP WAF & SaaS CASB only" --> C["Select Cloud Managed PaaS<br/>(Azure WAF + Defender for Cloud Apps)"]
    B -- "Need self-hosted, zero-egress runtime policy enforcement & sensitive-data tracking across MCP/LangChain/CLIs" --> D["Select chrismsmr-celcom/cerbere-AG<br/>(Apache-2.0 · ★55 · pypi cerbere-ag · Runtime Security & Evidence Layer)"]
    B -- "Need a fail-closed execution firewall (ALLOW/DENY/ESCALATE) with offline-verified signed receipts & EvidencePacks" --> E["Select Mindburn-Labs/helm-ai-kernel<br/>(Apache-2.0 · ★53 · Go · Claude/Codex/Hermes/DeepSeek + Offline verify-decision)"]
    B -- "Need 0-FP static rules (9.9M reqs) + 127-feature behavioral detection to catch AI pentest agents shelling out to sqlmap/ffuf" --> F["Select Raven-Gt/ai-agent-attack-signatures<br/>(MIT · ★55 · 65 Frameworks Audited · 618 Rules [66 T1] + 19.5% Retry Behavioral Detector)"]
    B -- "Need 19 specialist agents & /spec-to-/ship ADR lifecycle gates across both Claude Code & GitHub Copilot CLI" --> G["Select rjmurillo/ai-agents<br/>(Apache-2.0 · ★50 · 18 Forks · 19 Specialist Agents + Serena Memory)"]
```

### 3.2 End-to-End Enterprise Perimeter AI Detection, 19-Agent Dual-CLI Governance & Fail-Closed Runtime Architecture

```mermaid
flowchart LR
    subgraph PerimeterSOC["1. Perimeter Static + Behavioral AI Detection Layer"]
        SIG["Raven-Gt/ai-agent-attack-signatures (MIT · ★55)<br/>66 Tier-1 0-FP Rules + 127-Feature Behavioral Detector (19.5% Same-Endpoint Retry)"]
    end

    subgraph DevGov["2. Claude & Copilot CLI 19-Agent Governance Layer"]
        SIG --> AIA["rjmurillo/ai-agents (Apache-2.0 · ★50 · 18 Forks)<br/>19 Specialist Agents · /spec➔/plan➔/build➔/test➔/review➔/ship · ADR Gates"]
    end

    subgraph RuntimeFirewall["3. Sensitive-Data Runtime & Fail-Closed Kernel Layer"]
        AIA --> CER["chrismsmr-celcom/cerbere-AG (Apache-2.0 · ★55)<br/>Pre-Execution Tool Policy · Sensitive Data Tracking · Zero Data Egress"]
        CER --> HLM["Mindburn-Labs/helm-ai-kernel (Apache-2.0 · ★53 · Go)<br/>Fail-Closed (ALLOW/DENY/ESCALATE) · Offline verify-decision & EvidencePacks"]
    end
```

### 3.3 Perimeter Behavioral Detection, 19-Agent `/spec➔/ship` Workflow & `Cerbere`+`HELM` Offline Receipt Verification Sequence

```mermaid
sequenceDiagram
    participant SOC as Security / Platform Architect
    participant Sigs as ai-agent-attack-signatures (66 T1 + 127 Behavioral)
    participant Toolkit as rjmurillo/ai-agents (19 Agents: Claude/Copilot)
    participant Cerbere as cerbere-AG (Runtime Policy & Data Tracker)
    participant Helm as helm-ai-kernel (Fail-Closed + Offline Receipt)

    SOC->>Sigs: 1. Perimeter lane: detect external AI pentest agents via 66 T1 rules & 127 behavioral features (19.5% retry)
    SOC->>Toolkit: 2. Dev lane: run /spec -> /plan -> /build -> /review across 19 specialist agents in Claude/Copilot CLI
    Toolkit->>Cerbere: 3. Runtime lane: evaluate tool calls & track sensitive data flows on-premise
    Cerbere->>Helm: 4. Kernel lane: enforce Fail-Closed gate, require TUI APPROVE on escalation & verify signed receipt offline
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `chrismsmr-celcom/cerbere-AG` (`★ 55`) | `Mindburn-Labs/helm-ai-kernel` (`★ 53`) | `ai-agent-attack-signatures` (`★ 55`) | `rjmurillo/ai-agents` (`18 forks`) | Cloud Managed PaaS (`Azure WAF + Defender`) | Commercial AI Firewalls + Static WAFs (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Self-hosted runtime security & sensitive-data observability layer | Fail-closed Go execution firewall with offline-verified signed receipts | 618 static rules + 127-feature behavioral detector for AI pentest agents | 19-specialist `/spec`-to-`/ship` toolkit for Claude Code & Copilot CLI | Cloud WAF, CASB & enterprise coding assistant | External cloud AI proxy SaaS + static-only WAF rules |
| **Key Quantified Metric** | **`Apache-2.0`; `pypi/cerbere-ag`; 0 customer data egress; MCP-ready** | **`Apache-2.0`; `ALLOW/DENY/ESCALATE`; offline `integrity_valid` + `signer_trusted`** | **`MIT`; `0` FP on `9.9M` reqs; catches `55/65` stealth frameworks (`19.5%` retry)** | **`Apache-2.0`; `19` specialist agents & `6` lifecycle commands across 2 CLIs** | Managed cloud SLAs & global threat feeds | Cloud data egress, blind to 84.6% of tool-delegating AI attackers & CLI drift |
| **Best-Fit Scenario** | On-premise policy & sensitive-data tracking across coding/business agents | Workstation & server fail-closed MCP/hook gating with offline audit proofs | SOC/blue-team attribution of autonomous AI red-team & pentest traffic | Platform teams standardizing ADR-governed workflows across Claude & Copilot | Standard public-cloud web apps | Legacy static User-Agent blocking |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` audit/telemetry node + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS/feeds + `42.0h` triage/rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `chrismsmr-celcom/cerbere-AG` (`★ 55`, `6 forks`, `Apache-2.0`), `Mindburn-Labs/helm-ai-kernel` (`★ 53`, `5 forks`, `Apache-2.0`), `Raven-Gt/ai-agent-attack-signatures` (`★ 55`, `14 forks`, `MIT`), and `rjmurillo/ai-agents` (`★ 50`, `18 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Upstream Reported Benchmarks (`anonymized_reported`, `independently_reproduced=false`)**: The `0` false positives across `9,905,794` internet requests and `142,705` WAF transactions, the `10 of 65` static-attribution boundary, and the behavioral metrics (`43%` failed requests vs. `97%` for scanners; `19.5%` same-endpoint retry after failure vs. `0.34%` for scanners) in `Raven-Gt/ai-agent-attack-signatures` are cited from the upstream paper and CI assertions and have not been independently re-evaluated in this worktree.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise AI security, SOC blue-team, and platform engineering team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly AI Security SaaS, WAF Rule Feeds & Governance Seats | Monthly Unblocked Tool Triage, Noisy WAF Tuning & Dual-CLI Governance Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Cloud AI Firewalls + Static-Only WAF Feeds + Manual CLI Governance** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure WAF + Defender + Copilot Enterprise`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`cerbere-AG` + `helm-ai-kernel` + `attack-signatures` + `ai-agents`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Out-of-Band Key Pinning (`--trusted-public-key-file`) in `HELM AI Kernel`]** Verify `Mindburn-Labs/helm-ai-kernel` hook receipts offline using `--trusted-public-key-file` and pair HELM with host OS sandboxing.
- [ ] **[On-Premise Sensitive-Data Tracking with `Cerbere AG`]** Deploy `chrismsmr-celcom/cerbere-AG` inside corporate infrastructure so MCP, Git, and filesystem tool evaluations never leave your network.
- [ ] **[Dual Static (`66` T1) + Behavioral (`127` Features) SOC Deployment for `ai-agent-attack-signatures`]** Combine `Raven-Gt/ai-agent-attack-signatures`'s 66 zero-FP static rules with its 127-feature behavioral model (`19.5%` post-failure same-endpoint retry) to detect tool-delegating AI attackers.
- [ ] **[Unified `/spec`-to-`/ship` Gates in `rjmurillo/ai-agents`]** Install `project-toolkit@ai-agents` across both Claude Code and GitHub Copilot CLI to enforce 19-specialist handoffs and ADR compliance.
- [ ] **[100% Permissive License Stack]** All four repositories are `Apache-2.0` or `MIT` licensed.
