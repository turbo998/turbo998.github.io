# [🏆 R1055 Milestone] `~13MB` Single-Binary Rust App & Back-Office MCP (`Michaelzhao9/cms-harness`), Cross-Vendor 2-Agent PR Review Hub (`oliver-zehentleitner/maity`), Zero-Credential Incus/KVM Agent Sandbox (`Sanne/incus-spawn`) & Walk-Away Receipt-Verified Coding Agent (`griffinwork40/agent-afk`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 35 / **🏆 Cumulative Milestone Round `R1055`**)
> **Covered Repositories**: [`Michaelzhao9/cms-harness`](https://github.com/Michaelzhao9/cms-harness) (**`★ 77`**, `12 forks`, `AGPL-3.0`, Rust `1.98+`, built-in Glama-scored MCP server: a complete multi-system backend and customizable back-office in one **`~13 MB` Rust binary** backed by plain SQLite files [no Node, no Redis, no build step], where AI agents build pages, backend schemas, and data as **drafts** over MCP, users edit pages in place like Figma, and humans publish) · [`oliver-zehentleitner/maity`](https://github.com/oliver-zehentleitner/maity) (**`★ 71`**, `8 forks`, `MIT` badge, Python, `maity.team` / self-hostable hub: open-source hub connecting **Claude Code, Codex, Antigravity, Grok, ChatGPT, and custom agents** to one shared board and inbox with roles, handovers, and enforceable cross-vendor review policies—such as requiring **two approvals from agents of two vendors that did not write the code**) · [`Sanne/incus-spawn`](https://github.com/Sanne/incus-spawn) (**`★ 70`**, `34 forks`, `Apache-2.0`, Java + Quarkus + Tamboui + GraalVM native binary, `isx.run`: **`isx`**—an Incus system-container and 1-flag **KVM virtual machine** sandbox on Linux and macOS that gives each coding agent a full Linux machine [supporting `dnf install`, Docker Compose, `strace`, and instant copy-on-write branching] with **zero credential exposure** via a host-side outbound proxy that attaches API keys and GitHub tokens in flight) · [`griffinwork40/agent-afk`](https://github.com/griffinwork40/agent-afk) (**`★ 68`**, `17 forks`, `Apache-2.0`, TypeScript, `npm/agent-afk`, `docs.agentafk.com`: autonomous walk-away coding agent that auto-detects existing **Claude Code or Codex** accounts, builds and self-verifies features while you are away, stops to ask instead of guessing when uncertain, texts you when done, and returns a **complete step-by-step decision receipt**)
> **Core Enterprise Scenarios**: Full-stack product teams, platform security architects, and engineering managers face four persistent bottlenecks: **(1) spending weeks wiring boilerplate Node/Redis/admin backends for every new internal web product while fearing unreviewed AI mutations in production; (2) single-vendor AI code reviews missing model-specific blind spots because the same model family both writes and reviews the PR; (3) app-level Docker containers failing to run nested Docker Compose/systemd while exposing `~/.ssh`, GitHub tokens, and API keys inside the container; and (4) developers chained to their terminals watching agents work or cleaning up after agents that guessed on ambiguous requirements**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this milestone guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To run the backend, SQLite data store, Figma-like in-place page canvas, and adaptable back-office for any number of web products from a single `~13 MB` Rust binary with a built-in MCP server (where AI builds drafts and humans publish)** ➔ Select **[`Michaelzhao9/cms-harness`](https://github.com/Michaelzhao9/cms-harness) (`★ 77`, `12 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Eliminates Node, Redis, and build pipelines; your AI agent connects over MCP to create pages, backend tables, and back-office views as safe drafts, and you inspect/edit them in place before publishing.
2. **To unite Claude Code, Codex, Antigravity, Grok, and ChatGPT on one shared project board where every PR must be approved by two agents from different vendors that did not author the code** ➔ Select **[`oliver-zehentleitner/maity`](https://github.com/oliver-zehentleitner/maity) (`★ 71`, `8 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Joins any running agent session to a shared board and human inbox (`maity.team` or self-hosted hub), enforcing cross-vendor separation of duties (e.g., Claude writes the PR; Grok and Codex must both approve before human merge).
3. **To give each coding agent its own full Linux machine (Incus system container or 1-flag KVM VM) with instant copy-on-write branching and zero credential exposure inside the machine** ➔ Select **[`Sanne/incus-spawn`](https://github.com/Sanne/incus-spawn) (`★ 70`, `34 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Compiled to a native binary (`isx`) with Quarkus and GraalVM; a host-side proxy injects API keys and tokens only as requests leave the machine, so `claude`, `codex`, `pi`, `gh`, `git`, and Docker Compose run with full autonomy inside a disposable Linux environment that holds zero secrets to leak.
4. **To start a coding task, walk away (`afk`), get a text message when the feature is built and self-verified, and return to a step-by-step receipt of every decision** ➔ Select **[`griffinwork40/agent-afk`](https://github.com/griffinwork40/agent-afk) (`★ 68`, `17 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Auto-detects your logged-in Claude Code or Codex account (or local/API models), executes and verifies work autonomously, halts to ask rather than guessing on ambiguities, and produces a structured decision receipt.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component `~13MB` Rust `CMS Harness`, `Maity` cross-vendor review hub, `isx` zero-credential Linux/KVM sandbox & `Agent AFK` stack (Path C), Cloud Managed CMS & Dev Box PaaS (Contentful + GitHub Codespaces + Managed Dev Boxes, Path B), and commercial headless CMS + single-vendor self-review + host key exposure (Path A)?

- **Four-Layer Open-Source Cross-Vendor Review Hub, Zero-Credential Incus/KVM Sandbox, Walk-Away Receipt Agent & `~13MB` Draft-to-Publish CMS Stack (Path C)**:
  1. **Cross-Vendor Multi-Agent Board & 2-Vendor PR Gate Layer ➔ `oliver-zehentleitner/maity`**: Coordinates multi-vendor coding agents and enforces independent 2-vendor peer reviews before human escalation.
  2. **Zero-Credential Incus System Container & KVM Sandbox Layer ➔ `Sanne/incus-spawn` (`isx`)**: Provisions instant CoW-branched Linux machines where a host proxy injects credentials in flight.
  3. **Walk-Away Autonomous Execution & Decision Receipt Layer ➔ `griffinwork40/agent-afk`**: Runs unattended inside `isx`, verifying its own work, texting on completion, and logging every decision receipt.
  4. **`~13MB` Rust Multi-System Backend, Back-Office & Draft Canvas Layer ➔ `Michaelzhao9/cms-harness`**: Receives AI-built pages, backend schemas, and SQLite data as drafts over MCP for human visual sign-off and publishing.
- **When to choose Cloud Managed CMS & Dev Box PaaS (Path B)?**
  - Choose **Contentful + GitHub Codespaces + Managed Dev Boxes** when your organization mandates cloud-hosted SaaS content APIs and cloud VDI (`$2,550.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams want **`~13 MB` zero-build Rust/SQLite web backends with MCP draft publishing (`cms-harness`), zero-credential Incus/KVM Linux machines (`incus-spawn`), mandatory 2-vendor cross-agent PR reviews (`maity`), and walk-away coding with SMS/decision receipts (`agent-afk`)**—reducing monthly TCO for a 40-person team from `$9,800.00/mo` (Path A) to **`$300.00/mo`** (**`-96.94%`**, saving **`$9,500.00/mo`** or **`$114,000.00/yr`**).

### Q2: How do these four tools integrate into an unattended, high-trust software delivery pipeline?

1. **Stage 1 — Instant Zero-Credential Machine Branching (`isx`)**:
   - Branch a clean Linux system container (or hardware-isolated KVM VM) in milliseconds via `isx` on Linux or macOS; the host proxy handles outbound authentication for `claude`, `codex`, `gh`, and `git` without placing any credentials inside the guest.
2. **Stage 2 — Walk-Away Feature Construction & MCP Draft Staging (`Agent AFK` + `CMS Harness`)**:
   - Launch `afk` inside the `isx` machine to build features and stage full-stack web pages, backend schemas, and back-office views as drafts in `CMS Harness` (`~13 MB` Rust binary) over its built-in MCP server.
3. **Stage 3 — Cross-Vendor 2-Agent Review & Human Publish (`Maity` + `CMS Harness`)**:
   - Require two non-author vendor agents (e.g., Codex and Grok/Antigravity reviewing Claude's PR) to approve the changes on the `Maity` board; once approved, `Agent AFK` texts the developer, who reviews the decision receipt and clicks Publish in `CMS Harness`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Use `isx`'s Hardware-Isolated KVM Flag When Triaging Untrusted External Code**: While Incus system containers provide fast OS-level isolation for daily agent work, pass `isx`'s KVM virtual-machine flag whenever running untrusted third-party code or kernel-sensitive workloads.
  2. **Never Bypass the Draft-to-Publish Gate in `CMS Harness`**: Keep AI agents scoped to creating and updating drafts over `CMS Harness`'s MCP server, reserving final production publication for human review on the in-place canvas.
  3. **Respect License Boundaries (`Apache-2.0` / `MIT` vs. `AGPL-3.0`)**: `maity` (`MIT`), `incus-spawn` (`Apache-2.0`), and `agent-afk` (`Apache-2.0`) are permissive; `cms-harness` is `AGPL-3.0`, which is 100% free for internal enterprise tools or open-source web products.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 35 (R1055 Milestone) CMS-Harness + Maity + incus-spawn (isx) + Agent-AFK Architecture](../../../assets/github-ai-radar-2026-12-06-r35-r1055-cmsharness-maity-incusspawn-agentafk.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise ~13MB Rust CMS Harness, Maity 2-Vendor Review Hub, isx Zero-Credential Sandbox & Agent AFK Selection (🏆 R1055)"] --> B{"What is your primary web-app delivery, review quality or sandbox security bottleneck?"}
    B -- "Cloud-hosted SaaS CMS & cloud dev boxes only" --> C["Select Cloud Managed PaaS<br/>(Contentful + GitHub Codespaces)"]
    B -- "Need a ~13MB single Rust binary (SQLite, no Node/Redis) where AI builds pages/backends as drafts over MCP" --> D["Select Michaelzhao9/cms-harness<br/>(AGPL-3.0 · ★77 · Rust 1.98+ ~13MB · Built-In MCP + Figma-Like Canvas + Back Office)"]
    B -- "Need a shared team board enforcing 2-vendor cross-agent PR approvals (e.g., Claude codes, Grok+Codex review)" --> E["Select oliver-zehentleitner/maity<br/>(MIT · ★71 · maity.team / Self-Hosted Hub · Multi-Vendor Roles, Reviews & Inbox)"]
    B -- "Need each agent in its own Linux/KVM machine (with Docker Compose) where API/GitHub keys never enter the VM" --> F["Select Sanne/incus-spawn (isx)<br/>(Apache-2.0 · ★70 · 34 Forks · GraalVM Native Binary + Host Proxy Credential Injection)"]
    B -- "Want to start a coding task, walk away, get texted on completion & inspect a full decision receipt" --> G["Select griffinwork40/agent-afk<br/>(Apache-2.0 · ★68 · npm agent-afk · Auto-Detects Claude/Codex + Step-by-Step Receipts)"]
```

### 3.2 End-to-End Enterprise 2-Vendor Review Hub, Zero-Credential Incus/KVM Sandbox, Walk-Away Agent & `~13MB` Rust CMS Architecture

```mermaid
flowchart LR
    subgraph TeamBoard["1. Cross-Vendor 2-Agent PR Review Hub Layer"]
        MTY["oliver-zehentleitner/maity (MIT · ★71)<br/>Claude/Codex/AGY/Grok Shared Board · 2-Vendor Non-Author Approval Rule"]
    end

    subgraph SafeSandbox["2. Host-Proxy Zero-Credential Incus/KVM Layer"]
        MTY --> ISX["Sanne/incus-spawn / isx (Apache-2.0 · ★70 · 34 Forks)<br/>Full Linux Container / KVM VM · Instant CoW Branching · 0 Keys in VM"]
    end

    subgraph WalkAwayDelivery["3. Walk-Away Receipt Agent & ~13MB Rust Draft CMS Layer"]
        ISX --> AFK["griffinwork40/agent-afk (Apache-2.0 · ★68)<br/>Self-Verifying Walk-Away Loop · Stops on Uncertainty · SMS + Decision Receipt"]
        AFK --> CMS["Michaelzhao9/cms-harness (AGPL-3.0 · ★77 · ~13MB Rust)<br/>Built-In MCP · Plain SQLite Multi-System Backend & Back-Office Drafts"]
    end
```

### 3.3 `isx` CoW Sandbox Branching, `Agent AFK` Unattended Build, `CMS Harness` Draft Staging & `Maity` 2-Vendor Approval Sequence

```mermaid
sequenceDiagram
    participant Dev as Architect / Product Lead
    participant ISX as Sanne/incus-spawn (Zero-Credential Linux/KVM)
    participant AFK as griffinwork40/agent-afk (Walk-Away Agent)
    participant CMS as Michaelzhao9/cms-harness (~13MB Rust MCP)
    participant Maity as oliver-zehentleitner/maity (2-Vendor Review Hub)

    Dev->>ISX: 1. Branch clean CoW Linux machine; host proxy injects API/GitHub credentials in flight
    ISX->>AFK: 2. Start afk task & walk away; AFK builds feature, verifies tests & records decision receipt
    AFK->>CMS: 3. Stage new pages, backend schemas & SQLite data as drafts over CMS Harness MCP
    CMS->>Maity: 4. Enforce 2 approvals from non-author vendor agents (e.g., Codex + Grok), text human & publish
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `Michaelzhao9/cms-harness` (`★ 77`) | `oliver-zehentleitner/maity` (`★ 71`) | `Sanne/incus-spawn` (`34 forks`) | `griffinwork40/agent-afk` (`★ 68`) | Cloud Managed PaaS (`Contentful + Codespaces`) | Commercial CMS + Single-Vendor Slop + Host Keys (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | `~13 MB` single-binary Rust web backend, back-office & MCP draft canvas | Multi-vendor agent team board enforcing cross-vendor PR approvals | Incus/KVM full-Linux agent sandbox with host-proxy credential injection | Autonomous walk-away coding agent with SMS alerts & decision receipts | Cloud headless CMS & cloud dev VMs | Expensive headless CMS seats + single-model self-review + leaked host keys |
| **Key Quantified Metric** | **`~13 MB` Rust `1.98+`; plain SQLite; 0 Node/Redis; Glama-scored MCP** | **`MIT`; enforces 2 approvals from non-author vendor agents per PR** | **`34 forks`; `Apache-2.0`; GraalVM native binary; CoW branches; 0 keys in VM** | **`Apache-2.0`; reuses Claude/Codex logins; full step/decision receipts** | Managed cloud SLAs & global CDN | Weeks spent building admin UIs, single-model blind spots & exposed `~/.ssh` |
| **Best-Fit Scenario** | AI-built, human-published web products & adaptable back-office tools | Preventing single-model blind spots via multi-vendor agent peer review | Running unattended agents that need Docker Compose/root with zero secret risk | Walking away from long feature builds and reviewing a structured receipt | Cloud-only content marketing sites | Manual CRUD scaffolding & terminal babysitting |
| **License** | `AGPL-3.0` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$300.00/mo` combined stack** (`$60.00` SQLite/Incus host + `2.40h` ops) | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | Included in `$300.00/mo` stack | **`$2,550.00/mo`** (`$1,750.00` cloud + `8.0h` ops) | **`$9,800.00/mo`** (`$5,450.00` SaaS/VMs + `43.5h` admin/babysitting) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `Michaelzhao9/cms-harness` (`★ 77`, `12 forks`, `AGPL-3.0`), `oliver-zehentleitner/maity` (`★ 71`, `8 forks`, `MIT`), `Sanne/incus-spawn` (`★ 70`, `34 forks`, `Apache-2.0`), and `griffinwork40/agent-afk` (`★ 68`, `17 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise full-stack product delivery, multi-vendor QA, and platform security team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Headless CMS Seats, Cloud Dev VMs & Multi-Agent SaaS Spend | Monthly Back-Office Boilerplate, Single-Model Bug Fixes & Babysitting Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial Headless CMS + Single-Vendor Self-Review + Terminal Babysitting** | `$5,450.00` | `43.5h` | `$4,350.00` | **`$9,800.00`** | `$117,600.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Contentful + GitHub Codespaces + Dev Box`)** | `$1,750.00` | `8.0h` | `$800.00` | **`$2,550.00`** | `$30,600.00` | `-$7,250.00/mo` (`-73.98%`) |
| **Path C: Open-Source Stack (`cms-harness` + `maity` + `incus-spawn` + `agent-afk`)** | **`$60.00`** | **`2.40h`** | **`$240.00`** | **`$300.00`** | **`$3,600.00`** | **`-$9,500.00/mo` (`-96.94%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Host-Proxy Credential Isolation & KVM Mode in `incus-spawn (isx)`]** Run unattended coding agents inside `Sanne/incus-spawn` so API keys and GitHub tokens are injected by the host proxy outside the VM, and enable KVM hardware isolation for untrusted code.
- [ ] **[2-Vendor Non-Author PR Approval Policy in `Maity`]** Configure `oliver-zehentleitner/maity` so every agent-authored PR requires two approvals from distinct vendor models before reaching the human inbox.
- [ ] **[Decision Receipt Audit in `Agent AFK`]** Review `griffinwork40/agent-afk`'s step-by-step decision receipts before merging unattended feature branches.
- [ ] **[Draft-First MCP Staging & `AGPL-3.0` Scope in `CMS Harness`]** Keep AI mutations staged as drafts in `Michaelzhao9/cms-harness` (`~13 MB` Rust binary) for human canvas publication and scope `AGPL-3.0` usage to internal/compliant deployments.
