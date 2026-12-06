# SAP S/4HANA & BTP ABAP ADT MCP (`fr0ster/mcp-abap-adt`), Receipt-Sealed Governed Skill Runtime (`runxhq/runx`), Single-Binary DuckDB/SSO AI Web Analytics (`HitKeep/hitkeep`) & Brake-Equipped Claude/Copilot Software Factory (`cbeeswax/software-factory`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 29 / Cumulative Round `R1049`)
> **Covered Repositories**: [`fr0ster/mcp-abap-adt`](https://github.com/fr0ster/mcp-abap-adt) (**`★ 116`**, `31 forks`, `Apache-2.0`, TypeScript, `v26.1.0`: MCP server for **SAP ECC/S/4HANA [on-premise] and SAP BTP ABAP Cloud** via **ABAP Development Tools [ADT]** with JWT/XSUAA and service-key auth, engineered for **AIPNV [AI Pairing, Not Vibing]** with dedicated read-only `-ro` and `compact` binaries, `GetWhereUsed` impact analysis, DDIC/CDS/RAP inspection, and partial outline reads `part: "size"`) · [`runxhq/runx`](https://github.com/runxhq/runx) (**`★ 106`**, **`108 forks`**, `Apache-2.0`, Rust, `@runxhq/cli`, `runx.ai/spec`: governed Rust runtime for executable `SKILL.md` workflows enforcing **narrowing authority across skill handoffs, credential delivery only at the tool boundary, and verifiable receipts for every act**) · [`HitKeep/hitkeep`](https://github.com/HitKeep/hitkeep) (**`★ 109`**, `12 forks`, `MIT`, Go, OpenSSF Best Practices certified: 100% `MIT` sovereign web and **AI visibility** analytics in a **single Go binary with embedded DuckDB and NSQ**, including **custom tracking domains and team SSO in the public MIT codebase**) · [`cbeeswax/software-factory`](https://github.com/cbeeswax/software-factory) (**`★ 137`**, `21 forks`, `Unlicense`, JavaScript: deterministic agentic software factory for **Claude Code and GitHub Copilot**—`intake ➔ spec (spec check) ➔ build ➔ GATE ➔ reviews ➔ approve ➔ merge`—that **ships with the brakes on**: `approval.autoMerge = false`, `factory:triage` human gating, capped loops, and automatic human handoff if a gate fails the same way twice)
> **Core Enterprise Scenarios**: Enterprise ERP modernization, multi-skill agent orchestration, privacy-first analytics, and autonomous software delivery teams face four critical bottlenecks: **(1) ungrounded AI edits in SAP S/4HANA / ECC ABAP systems that break downstream CDS views, DDIC tables, or RAP behaviors because the agent cannot run `GetWhereUsed` over ADT; (2) ambient credential pass-through and missing audit receipts when one `SKILL.md` invokes another; (3) "SSO tax" and external DB/Redis operational overhead in web and AI-visibility analytics platforms; and (4) unbraked coding-agent pipelines turning Sentry alerts and GitHub issues into high-velocity PR slop**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To ground AI pair programming (`AIPNV`) in live SAP ECC/S/4HANA and SAP BTP ABAP Cloud systems via ADT—running `GetWhereUsed` impact analysis and reading DDIC, CDS, and RAP objects in parts (`v26.1.0`) with dedicated read-only (`-ro`) binaries** ➔ Select **[`fr0ster/mcp-abap-adt`](https://github.com/fr0ster/mcp-abap-adt) (`★ 116`, `31 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Connects agents to SAP ABAP repositories through official ADT endpoints using JWT/XSUAA or service-key authentication, allowing agents to inspect object sizes (`part: "size"`), outlines (`GetObjectOutline`), package trees, and where-used references before touching any ABAP code.
2. **To execute multi-step `SKILL.md` workflows under a governed Rust runtime where authority strictly narrows across handoffs, credentials are injected only at the tool boundary, and every action seals a verifiable receipt** ➔ Select **[`runxhq/runx`](https://github.com/runxhq/runx) (`★ 106`, `108 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Turns portable `SKILL.md` operating manuals into URL-addressable workflows (`@runxhq/cli`) while preventing privilege escalation across chained skills and producing cryptographic audit receipts.
3. **To self-host cookieless traffic, conversion, Search Console, and AI-visibility analytics in a single Go binary (with embedded DuckDB and NSQ) that includes team SSO and custom domains 100% free under `MIT`** ➔ Select **[`HitKeep/hitkeep`](https://github.com/HitKeep/hitkeep) (`★ 109`, `12 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Eliminates external Postgres/ClickHouse/Redis dependencies by embedding DuckDB and NSQ inside one OpenSSF-certified Go binary while keeping SSO and custom tracking domains in the open-source `MIT` edition.
4. **To run an issue-to-PR software factory for Claude Code and GitHub Copilot that ships with deterministic brakes (`factory:triage` gate, `spec check`, 2-strike identical-gate-failure circuit breaker, and `approval.autoMerge = false`)** ➔ Select **[`cbeeswax/software-factory`](https://github.com/cbeeswax/software-factory) (`★ 137`, `21 forks`, `Unlicense`)**.
   - **Plain-English Mechanism**: Uses a small deterministic state machine (`intake ➔ spec ➔ build ➔ GATE ➔ reviews ➔ approve ➔ merge`) to coordinate specialist Claude Code and GitHub Copilot agents, stopping immediately and alerting a human whenever a gate fails the same way twice in a row.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component SAP ABAP ADT MCP, `runx` governed skill runtime, `HitKeep` single-binary analytics & brake-equipped `Software Factory` stack (Path C), Cloud Managed ERP & Analytics PaaS (SAP Joule + Google Analytics 360 + GitHub Copilot Workspace, Path B), and commercial SAP add-ons + SSO-taxed SaaS (Path A)?

- **Four-Layer Open-Source Sovereign Analytics, Receipt-Sealed Skill Runtime, Brake-First Software Factory & SAP ABAP ADT Stack (Path C)**:
  1. **Sovereign Single-Binary Web & AI-Visibility Analytics Layer ➔ `HitKeep/hitkeep`**: Tracks traffic, conversions, Search Console, and AI visibility in embedded DuckDB + NSQ with built-in `MIT` SSO.
  2. **Narrowing-Authority & Receipt-Sealed Skill Runtime Layer ➔ `runxhq/runx`**: Supervises multi-skill handoffs (`SKILL.md`), narrowing authority at each hop, injecting credentials at the tool boundary, and sealing verifiable receipts.
  3. **Brake-Equipped Issue-to-PR Software Factory Layer ➔ `cbeeswax/software-factory`**: Drives Claude Code and GitHub Copilot through deterministic `spec check`, `GATE` (with 2-strike halt), and capped `reviews` loops.
  4. **SAP ECC/S/4HANA & BTP ABAP Cloud ADT Layer ➔ `fr0ster/mcp-abap-adt`**: Grounds ABAP, CDS, DDIC, and RAP changes in real `GetWhereUsed` impact analysis and `-ro` read-only binaries.
- **When to choose Cloud Managed ERP & Analytics PaaS (Path B)?**
  - Choose **SAP Joule + Google Analytics 360 + GitHub Copilot Workspace** when your landscape is 100% greenfield SAP S/4HANA Public Cloud with no on-premise ECC/ADT repositories (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your enterprise needs **on-premise SAP ECC/S/4HANA and BTP ABAP Cloud `GetWhereUsed` MCP grounding (`mcp-abap-adt`), cryptographic skill-execution receipts with narrowing authority (`runx`), zero-SSO-tax single-binary analytics (`hitkeep`), and a brake-equipped Claude/Copilot PR factory (`software-factory`)**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four projects integrate into an enterprise product and ERP engineering lifecycle?

1. **Stage 1 — Product & AI-Visibility Telemetry (`HitKeep`)**:
   - Deploy the single `HitKeep` Go binary (`pascalebeier/hitkeep`) with team SSO to monitor user conversion drops and AI search visibility without external database infrastructure.
2. **Stage 2 — Governed Cross-Skill Workflow Execution (`runx`)**:
   - Trigger multi-skill incident triage and release preparation workflows on `runxhq/runx`, ensuring authority narrows across every `SKILL.md` call and every action produces a signed receipt.
3. **Stage 3 — Brake-Governed Application & SAP ABAP Delivery (`Software Factory` + `mcp-abap-adt`)**:
   - Promote triaged tickets (`factory` label) into `Software Factory`, where Claude Code and GitHub Copilot build and review PRs under a 2-strike gate circuit breaker while querying live SAP S/4HANA / ECC dependencies via `mcp-abap-adt` (`GetWhereUsed`, `GetObjectOutline`).

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Deploy the `-ro` (Read-Only) Binary of `mcp-abap-adt` Against SAP Production & QA Systems**: Always use `fr0ster/mcp-abap-adt`'s dedicated `-ro` read-only binary when inspecting production or QA SAP ECC/S/4HANA systems, and require `GetWhereUsed` impact analysis before any DEV transport modification.
  2. **Keep `approval.autoMerge = false` and `factory:triage` Gating Active in `Software Factory`**: Never disable the built-in brakes in `cbeeswax/software-factory`; require human triage labeling (`factory`) to start work and human sign-off on protected paths and PR merges.
  3. **Verify Narrowing Authority Manifests in `runx`**: Audit `SKILL.md` definitions in `runxhq/runx` so child skills only request the narrowest scoped permissions required for their specific step.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 29 (R1049) mcp-abap-adt + runx + HitKeep + Software-Factory Architecture](../../../assets/github-ai-radar-2026-12-06-r29-r1049-abapadt-runx-hitkeep-softwarefactory.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise SAP ABAP ADT MCP, runx Governed Skill Runtime, HitKeep Single-Binary Analytics & Software Factory Selection"] --> B{"What is your primary ERP modernization, skill governance or PR delivery bottleneck?"}
    B -- "Greenfield cloud-only ERP & commercial SaaS analytics" --> C["Select Cloud Managed PaaS<br/>(SAP Joule + Google Analytics 360)"]
    B -- "Need grounded GetWhereUsed impact analysis & DDIC/CDS/RAP inspection across SAP ECC/S/4HANA & BTP Cloud" --> D["Select fr0ster/mcp-abap-adt<br/>(Apache-2.0 · ★116 · v26.1.0 · -ro Read-Only Binary + JWT/XSUAA + Outline Parts)"]
    B -- "Need multi-skill workflows where authority narrows, credentials stay at tool boundaries & every act seals a receipt" --> E["Select runxhq/runx<br/>(Apache-2.0 · ★106 · 108 Forks · Rust Governed Skill Runtime + Verifiable Receipts)"]
    B -- "Need 100% MIT single-binary web & AI-visibility analytics with embedded DuckDB/NSQ and free SSO" --> F["Select HitKeep/hitkeep<br/>(MIT · ★109 · OpenSSF Badge · Single Go Binary + Cookieless + Team SSO)"]
    B -- "Need a Claude Code + GitHub Copilot issue-to-PR factory with spec checks, 2-strike gate halts & brakes on" --> G["Select cbeeswax/software-factory<br/>(Unlicense · ★137 · Deterministic Line + factory:triage + autoMerge=false)"]
```

### 3.2 End-to-End Enterprise Sovereign Analytics, Receipt-Sealed Skill Runtime & Brake-First ERP/App Factory Architecture

```mermaid
flowchart LR
    subgraph Analytics["1. Sovereign Web & AI-Visibility Layer"]
        HK["HitKeep/hitkeep (MIT · ★109 · Single Go Binary)<br/>Embedded DuckDB + NSQ · Free MIT SSO · Traffic / Search Console / AI Visibility"]
    end

    subgraph SkillRuntime["2. Narrowing-Authority Skill Runtime Layer"]
        HK --> RX["runxhq/runx (Apache-2.0 · ★106 · 108 Forks · Rust)<br/>Authority Narrows · Tool-Boundary Credentials · Verifiable Receipts"]
    end

    subgraph DeliveryLines["3. Brake-Equipped Software Factory & SAP ABAP ADT Layer"]
        RX --> SF["cbeeswax/software-factory (Unlicense · ★137)<br/>Claude Code + Copilot · intake➔spec➔build➔GATE(2-Strike Halt)➔reviews➔approve"]
        RX --> SAP["fr0ster/mcp-abap-adt v26.1.0 (Apache-2.0 · ★116)<br/>SAP ECC/S/4HANA & BTP Cloud · -ro Binary / GetWhereUsed / CDS & RAP"]
    end
```

### 3.3 `HitKeep` Signal Detection, `runx` Receipt-Sealed Dispatch, `Software Factory` Gate Verification & `mcp-abap-adt` Impact Audit Sequence

```mermaid
sequenceDiagram
    participant Lead as Architect / SAP Lead / Maintainer
    participant Hit as HitKeep/hitkeep (DuckDB+NSQ Analytics)
    participant Runx as runxhq/runx (Governed Skill Runtime)
    participant Factory as cbeeswax/software-factory (Braked PR Line)
    participant ABAP as fr0ster/mcp-abap-adt (SAP ADT MCP)

    Hit->>Runx: 1. Surface conversion & AI-visibility drop; trigger triage SKILL.md workflow
    Runx->>Factory: 2. Narrow authority, inject tool-boundary credentials & seal receipt to file factory:triage issue
    Lead->>Factory: 3. Apply factory label; run spec check -> build -> GATE (halt to human on 2 identical gate failures)
    Factory->>ABAP: 4. Run GetWhereUsed & GetObjectOutline over SAP ADT MCP before generating reviewed PR
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `fr0ster/mcp-abap-adt` (`★ 116`) | `runxhq/runx` (`108 forks`) | `HitKeep/hitkeep` (`★ 109`) | `cbeeswax/software-factory` (`★ 137`) | Cloud Managed PaaS (`SAP Joule + GA360`) | Commercial SAP Add-Ons + SSO-Taxed SaaS (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | SAP ECC/S/4HANA & BTP ABAP Cloud MCP server over ADT | Governed Rust runtime for `SKILL.md` workflows with receipts | Single-binary Go/DuckDB/NSQ web & AI-visibility analytics with SSO | Deterministic issue-to-PR software factory for Claude Code & Copilot | Cloud ERP assistant & commercial analytics suite | Expensive SAP add-ons + paywalled SSO analytics + unbraked PR bots |
| **Key Quantified Metric** | **`v26.1.0`; `-ro` & `compact` binaries; `GetWhereUsed` + CDS/RAP/DDIC** | **`108 forks`; narrowing authority, boundary credentials & signed receipts** | **`MIT`; OpenSSF badge; 1 Go binary (DuckDB+NSQ); free SSO & AI visibility** | **`Unlicense`; `intake➔spec➔build➔GATE➔reviews➔approve`; 2-strike halt** | Managed cloud SLAs & vendor support | High SAP consulting rework, SSO paywalls & unbraked AI PR slop |
| **Best-Fit Scenario** | Grounded AI pair programming (`AIPNV`) on SAP S/4HANA, ECC & BTP ABAP | Chaining multi-step agent skills with strict authority narrowing & receipts | Self-hosting sovereign, cookieless web & AI-visibility analytics with SSO | Turning GitHub issues & Sentry errors into human-reviewed PRs safely | Greenfield public-cloud SAP deployments | Ad-hoc manual ABAP checks & unguarded PR scripts |
| **License** | `Apache-2.0` | `Apache-2.0` | `MIT` | `Unlicense` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` binary host/storage + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,630.00` cloud + `7.7h` ops) | **`$9,500.00/mo`** (`$5,300.00` SaaS/add-ons + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `fr0ster/mcp-abap-adt` (`★ 116`, `31 forks`, `Apache-2.0`), `runxhq/runx` (`★ 106`, `108 forks`, `Apache-2.0`), `HitKeep/hitkeep` (`★ 109`, `12 forks`, `MIT`), and `cbeeswax/software-factory` (`★ 137`, `21 forks`, `Unlicense`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise SAP S/4HANA modernization, skill governance, analytics, and software delivery team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly SAP Consulting Add-Ons, Enterprise SSO Analytics & Workflow SaaS | Monthly Manual SAP `Where-Used` Checks, Skill Audit & PR Slop Triage Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial SAP Add-Ons + SSO-Taxed Analytics + Unbraked PR Slop** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`SAP Joule + GA360 + Copilot Workspace`)** | `$1,630.00` | `7.7h` | `$770.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`mcp-abap-adt` + `runx` + `hitkeep` + `software-factory`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Read-Only `-ro` Binary & `GetWhereUsed` Gate in `mcp-abap-adt`]** Use `fr0ster/mcp-abap-adt`'s `-ro` binary on production/QA SAP systems and require `GetWhereUsed` impact checks before modifying DEV ABAP/CDS/RAP objects.
- [ ] **[Narrowing Authority & Receipt Archival in `runx`]** Verify that chained `SKILL.md` workflows on `runxhq/runx` narrow authority at every hop and archive cryptographic execution receipts.
- [ ] **[Embedded DuckDB Snapshots & SSO Setup in `HitKeep`]** Enable `HitKeep/hitkeep`'s built-in `MIT` team SSO and schedule daily backups of its embedded DuckDB store.
- [ ] **[Keep Brakes On (`autoMerge: false` & 2-Strike Halt) in `Software Factory`]** Maintain `approval.autoMerge = false` and `factory:triage` human gating in `cbeeswax/software-factory`.
- [ ] **[100% Permissive License Stack]** All four repositories use permissive licenses (`Apache-2.0`, `MIT`, `Unlicense`) with zero copyleft obligations.
