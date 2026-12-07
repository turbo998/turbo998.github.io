# Built-In Retrieval Low-Latency Inference (`usemoss/moss`), `<20ms` Unikraft Unikernel Browser Images (`kernel/kernel-images`), Audited Source-Built Autonomous AI Pentester (`failsafe-security/artex`) & Offline-Verifiable Signed-Receipt PR Factory (`asklokesh/loki-mode`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 37 / Cumulative Round `R1101`)
> **Covered Repositories**: [`usemoss/moss`](https://github.com/usemoss/moss) (**`★ 1,196`**, `116 forks`, `BSD-2-Clause + PolyForm Shield`, Python/TypeScript: low-latency LLM inference [`moss/fastlane-1`] with built-in retrieval and reply caching for voice, web, and long-running agents via an OpenAI-compatible `/v1/responses` API [`pip install moss`, `npm: @moss-js/moss`]) · [`kernel/kernel-images`](https://github.com/kernel/kernel-images) (**`★ 1,190`**, `103 forks`, `Apache-2.0`, Go/Docker/Unikraft: Browsers-as-a-Service headful Chromium images for Playwright/Puppeteer and web agents supporting **Unikraft unikernels** with **automated idle sleep/standby snapshots** [preserving auth cookies, local files, page scroll, and window zoom], **`<20ms` cold restarts**, WebRTC live-view streaming, and controllable session video replays) · [`failsafe-security/artex`](https://github.com/failsafe-security/artex) (**`★ 1,163`**, `419 forks`, `AGPL-3.0`, Go `1.26`: **FailSafe ARTEX `v0.3.32-failsafe.1`**—the audited, source-built English edition of the ARTEX autonomous multi-agent AI pentester with a published audit report [`audit/artex-v0.3.32-audit.md`], Burp-style Repeater, live-scaling multi-model worker pools, optional `/mcp` server, opt-in HTTP OAST callback fabric [`oast_token` / `oast_poll`], and `diff_identity` authorization comparison) · [`asklokesh/loki-mode`](https://github.com/asklokesh/loki-mode) (**`★ 1,129`**, `207 forks`, `BUSL-1.1`, Shell/Bun: autonomous software factory [`npm install -g loki-mode`] that turns a GitHub issue, spec, or one-line task [`loki start "..."`] into a verified pull request with a **signed receipt anyone can re-verify offline with zero API keys or model spend** across `Claude Code`, `Codex`, and `OpenCode`)
> **Core Enterprise Scenarios**: Enterprise voice/web agent, browser automation, AppSec, and autonomous software delivery teams face four recurring bottlenecks: **(1) voice and real-time agents suffer high latency when chaining separate vector database lookups and LLM inference calls; (2) keeping headful Chromium containers running 24/7 just to preserve logged-in cookies wastes 90% of cloud RAM during idle periods; (3) security teams refuse to run unverified pentesting forks with opaque binaries or hardcoded external callbacks; and (4) autonomous coding agents open pull requests without cryptographic, offline-verifiable proof that tests and checks actually ran**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To eliminate multi-hop RAG latency in voice, web, and long-running agents by combining streaming inference, built-in retrieval, and reply caching in one OpenAI-compatible `/v1/responses` call** ➔ Select **[`usemoss/moss`](https://github.com/usemoss/moss) (`★ 1,196`, `116 forks`, `BSD-2-Clause + PolyForm Shield`)**.
   - **Plain-English Mechanism**: Grounds `moss/fastlane-1` responses in your project data within the same inference round-trip via Python (`moss`) and TypeScript (`@moss-js/moss`) SDKs.
2. **To run sandboxed headful Chrome browsers for Playwright/Puppeteer agents that snapshot state on network idle and cold-restart in `<20ms` via Unikraft unikernels** ➔ Select **[`kernel/kernel-images`](https://github.com/kernel/kernel-images) (`★ 1,190`, `103 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Freezes exact browser state (auth cookies, local files, page position, window zoom) when idle and restores it in `<20ms`, with WebRTC live views and session video replay.
3. **To run an audited, source-built English multi-agent AI pentester with Burp-style Repeater, OAST callbacks (`oast_token` / `oast_poll`), and `diff_identity` authorization testing** ➔ Select **[`failsafe-security/artex`](https://github.com/failsafe-security/artex) (`★ 1,163`, `419 forks`, `AGPL-3.0`, `v0.3.32-failsafe.1`)**.
   - **Plain-English Mechanism**: Locally bound (`docker-compose.safe.yml`) autonomous pentester built from audited `v0.3.32` Go source that proves real exploits and exposes an optional `/mcp` server.
4. **To turn a GitHub issue, spec, or one-line command (`loki start "..."`) into a verified Pull Request with a signed receipt that anyone can re-check offline for `$0`** ➔ Select **[`asklokesh/loki-mode`](https://github.com/asklokesh/loki-mode) (`★ 1,129`, `207 forks`, `BUSL-1.1`)**.
   - **Plain-English Mechanism**: Orchestrates `Claude Code`, `Codex`, or `OpenCode` to build, verify, and seal a replayable receipt verifiable offline without provider keys (`npx loki-mode tour`).

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this 4-component stack (Path C), Cloud Managed PaaS (Commercial Hosted Browser Grid + Managed Voice API + Cloud DAST Scanner, Path B), and Always-On Idle Browser VMs + Multi-Hop Voice RAG + Unaudited Pentest Binaries + Unverified PRs (Path A)?

- **Four-Layer Built-In Retrieval Fastlane Inference, `<20ms` Unikraft Unikernel Browser Pool, FailSafe ARTEX Audited Pentesting & Loki Mode Signed-Receipt PR Stack (Path C)**:
  1. **Single-Hop Retrieval + Low-Latency Inference Layer ➔ `usemoss/moss`**: Streams grounded responses and reply-cache hits over `/v1/responses`.
  2. **`<20ms` Snapshot-Resumable Sandboxed Browser Layer ➔ `kernel/kernel-images`**: Runs headful Chrome in Docker or Unikraft unikernels with auto-sleep and WebRTC monitoring.
  3. **Audited Multi-Agent Pentesting & Authz Diff Layer ➔ `failsafe-security/artex`**: Proves real vulnerabilities using `diff_identity`, OAST callbacks, and browser automation.
  4. **Signed-Receipt Autonomous Remediation Layer ➔ `asklokesh/loki-mode`**: Converts discovered security issues or specs into verified PRs with offline-verifiable receipts.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Commercial Hosted Browser Grid + Managed Voice API + Cloud DAST Scanner** when your team prefers per-minute SaaS billing over running Docker/Unikraft hosts (`$2,400.00/mo` for a 40-person team).
- **When to choose the Self-Hosted Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **`<20ms` unikernel browser snapshots (`kernel-images`), single-hop voice/web retrieval (`moss`), audited source-built pentesting (`failsafe-security/artex`), and offline-verifiable PR receipts (`loki-mode`)**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate into a continuous AppSec, browser automation, and delivery pipeline?

1. **Stage 1 — Stateful `<20ms` Browser Pool (`kernel/kernel-images`)**:
   - Provision headful Chromium instances on Unikraft unikernels or Docker with `ENABLE_WEBRTC=true` so both web agents and security workers attach via CDP and auto-sleep when idle.
2. **Stage 2 — Audited Multi-Agent Exploit & Authz Verification (`failsafe-security/artex`)**:
   - Launch `FailSafe ARTEX` (`v0.3.32-failsafe.1`) via `docker-compose.safe.yml` to test staging endpoints with `diff_identity` and opt-in OAST callbacks (`oast_token` / `oast_poll`).
3. **Stage 3 — Signed-Receipt Auto-Remediation & Low-Latency Serving (`loki-mode` + `usemoss/moss`)**:
   - Feed verified findings to `loki start` to produce a patched PR with an offline-verifiable receipt, while customer-facing voice/web agents serve responses via `moss/fastlane-1`.

### Q3: What are the critical production guardrails and licensing pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Respect Non-Compete and Source-Available License Boundaries (`BSD-2-Clause + PolyForm Shield`, `AGPL-3.0`, `BUSL-1.1`)**: `usemoss/moss` includes PolyForm Shield, `failsafe-security/artex` is `AGPL-3.0`, and `asklokesh/loki-mode` is `BUSL-1.1` (`kernel/kernel-images` is `Apache-2.0`); internal enterprise usage and internal security testing are permitted, but never repackage them as competing commercial SaaS offerings.
  2. **Always Use `docker-compose.safe.yml` and `.env.safe` (`chmod 600`) for `failsafe-security/artex`**: Keep the ARTEX console bound to localhost and enable OAST callbacks only against explicitly authorized targets.
  3. **Verify `loki-mode` Receipts Offline in CI**: Configure CI pipelines to re-verify the signed receipt attached to every `loki-mode` PR with zero API keys before human review.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 37 (R1101) Moss + Kernel Images + FailSafe ARTEX + Loki Mode Architecture](../../../assets/github-ai-radar-2026-12-07-r37-r1101-moss-kernelimages-artex-lokimode.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Low-Latency Retrieval Inference, Unikernel Browsers, Audited AI Pentest & Signed-Receipt PR Selection"] --> B{"What is your primary architectural priority?"}
    B -- "Per-minute cloud browser SaaS & hosted DAST without container/unikernel ops" --> C["Select Cloud Managed PaaS<br/>(Commercial Hosted Browser Grid + Managed Voice API + Cloud DAST)"]
    B -- "Low-latency voice/web LLM inference with built-in retrieval & reply caching" --> D["Select usemoss/moss<br/>(BSD-2-Clause+ · ★1,196 · moss/fastlane-1 · OpenAI-Compatible /v1/responses)"]
    B -- "Sandboxed Chrome with <20ms unikernel cold restart, idle sleep snapshots & WebRTC" --> E["Select kernel/kernel-images<br/>(Apache-2.0 · ★1,190 · Docker & Unikraft Unikernel · Playwright/Puppeteer)"]
    B -- "Audited source-built English AI pentester with Repeater, OAST & diff_identity" --> F["Select failsafe-security/artex<br/>(AGPL-3.0 · ★1,163 · v0.3.32-failsafe.1 · docker-compose.safe.yml + /mcp)"]
    B -- "Turn GitHub issues/specs into verified PRs with $0 offline-verifiable signed receipts" --> G["Select asklokesh/loki-mode<br/>(BUSL-1.1 · ★1,129 · loki start · Claude Code, Codex & OpenCode)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph Fastlane["1. Moss Fastlane Inference &amp; Retrieval"]
        MOSS["usemoss/moss (★1.1k)<br/>/v1/responses · moss/fastlane-1 · Built-In Retrieval &amp; Cache"]
    end

    subgraph Unikernel["2. Kernel &lt;20ms Unikernel Browsers"]
        MOSS --> KERN["kernel/kernel-images (Apache-2.0 · ★1.1k)<br/>Unikraft Sleep Snapshots · &lt;20ms Wake · WebRTC &amp; Video Replay"]
    end

    subgraph Pentest["3. FailSafe ARTEX Audited Pentester"]
        KERN --> ARTX["failsafe-security/artex (AGPL-3.0 · ★1.1k)<br/>v0.3.32-failsafe.1 · OAST Callbacks · diff_identity Authz"]
    end

    subgraph PRFactory["4. Loki Mode Signed-Receipt PR Factory"]
        ARTX --> LOKI["asklokesh/loki-mode (BUSL-1.1 · ★1.1k)<br/>loki start Auto-Patch ➔ Offline-Verifiable Signed Receipt PR"]
    end
```

### 3.3 End-to-End Unikernel `<20ms` Browser Wake, `FailSafe ARTEX` Exploit Proof & `Loki Mode` Signed-Receipt PR Sequence

```mermaid
sequenceDiagram
    participant AppSec as Security Architect / Reviewer
    participant Kern as kernel/kernel-images (<20ms Unikernel Browser)
    participant Artx as failsafe-security/artex (v0.3.32-failsafe.1)
    participant Loki as asklokesh/loki-mode (Signed-Receipt PR Factory)
    participant Moss as usemoss/moss (Fastlane Retrieval API)

    AppSec->>Artx: 1. Start audited ARTEX pentest run via locally bound docker-compose.safe.yml
    Artx->>Kern: 2. Wake snapshotted headful Chrome unikernel in <20ms with preserved session cookies
    Artx-->>AppSec: 3. Prove authorization bypass & missing rate limit via diff_identity & oast_poll
    AppSec->>Loki: 4. Run loki start "add rate limiting to /api/login" to patch, verify & seal signed receipt
    Loki->>Moss: 5. Verify PR receipt offline with $0 spend; serve production voice/web agent via Moss fastlane-1
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `usemoss/moss` (`★ 1,196`) | `kernel/kernel-images` (`★ 1,190`) | `failsafe-security/artex` (`★ 1,163`) | `asklokesh/loki-mode` (`★ 1,129`) | Cloud Managed PaaS (`Browser Grid + Cloud DAST`) | Always-On Idle VMs + Unaudited Forks (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Low-latency LLM inference with built-in retrieval & reply cache | Unikraft unikernel & Docker headful Chrome Browsers-as-a-Service | Audited source-built English multi-agent AI pentester (`v0.3.32-failsafe.1`) | Autonomous software factory emitting PRs with offline signed receipts | Commercial metered browser grid & cloud vulnerability scanner | 24/7 idle browser VMs, high-latency RAG hops & unverified PRs |
| **Key Quantified Metric** | **`★ 1,196`; single-call `/v1/responses` retrieval + reply cache** | **`★ 1,190`; `<20ms` unikernel cold restart + auto-sleep snapshots** | **`★ 1,163`; audited `v0.3.32` source + `diff_identity` + OAST** | **`★ 1,129`; `$0` offline-verifiable cryptographic PR receipt** | 99.9% SLA, zero host ops | 90% wasted RAM on idle browsers & slow manual PR verification |
| **Best-Fit Scenario** | Real-time voice agents & low-latency grounded web assistants | High-density stateful Playwright/Puppeteer browser pools | Authorized internal pentesting, BOLA/IDOR `diff_identity` & OAST proof | Turning issues into verified PRs using existing Claude/Codex/OpenCode keys | Small teams on metered cloud plans | Teams overpaying for idle browser VMs and unverified agent PRs |
| **License** | `BSD-2-Clause + PolyForm Shield` | `Apache-2.0` | `AGPL-3.0` | `BUSL-1.1` | Commercial Cloud PaaS | Proprietary SaaS + Manual Ops |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` self-hosted node + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` VMs/SaaS + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`usemoss/moss` `★ 1,196`, `kernel/kernel-images` `★ 1,190`, `failsafe-security/artex` `★ 1,163`, and `asklokesh/loki-mode` `★ 1,129`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `usemoss/moss`'s `/v1/responses` built-in retrieval and reply caching, `kernel/kernel-images`'s Unikraft unikernel sleep snapshots and `<20ms` cold restarts, `failsafe-security/artex`'s (`v0.3.32-failsafe.1`) source audit report, Burp-style Repeater, OAST fabric (`oast_token` / `oast_poll`), and `diff_identity`, and `asklokesh/loki-mode`'s offline-verifiable signed PR receipts are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise voice/web agent, unikernel browser, and AppSec automation team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Idle Browser VMs, Pentest SaaS & Voice RAG Infra Spend | Monthly VM Ops, Latency Tuning, Authz Pentesting & PR Verification Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Always-On Idle Browser VMs + Multi-Hop RAG + Manual Pentest & PR Check** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Hosted Browser Grid + Voice API + Cloud DAST`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Self-Hosted Stack (`moss` + `kernel-images` + `artex` + `loki-mode`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`usemoss/moss` Single-Hop Built-In Retrieval & `PolyForm Shield` Compliance]** Migrate latency-sensitive voice and web agents to `moss` (`/v1/responses`) with reply caching, ensuring internal/application usage complies with `BSD-2-Clause + PolyForm Shield`.
- [ ] **[`kernel/kernel-images` Unikraft `<20ms` Sleep Snapshots & Read-Only WebRTC]** Run stateful Playwright/Puppeteer browser sessions on `kernel-images` with automated idle snapshots and read-only WebRTC live monitoring.
- [ ] **[`failsafe-security/artex` Hardened `docker-compose.safe.yml` & `diff_identity` Authz Testing]** Deploy `FailSafe ARTEX` (`v0.3.32-failsafe.1`) with `.env.safe` (`chmod 600`) and run `diff_identity` across role tokens on authorized staging targets.
- [ ] **[`asklokesh/loki-mode` Offline Receipt Verification in CI & `BUSL-1.1` Compliance]** Require offline verification of `loki-mode` signed receipts in CI before merging autonomous PRs.
