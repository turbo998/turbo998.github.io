# 5-Architecture Featherweight Go Agent (`afjcjsbx/picoclaw`), Self-Hosted GitHub Actions PR Scan/Fix/Browser-Video Suite (`bts-io/codehawk`), Native KiCad 10 + ngspice/Gmsh/Elmer Power-Electronics Studio (`Open-Power-Electronics/OpenPE`) & Local-First Desktop AI Agent (`maomaochong-ai/open-astravia`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 36 / Cumulative Round `R1056`)
> **Covered Repositories**: [`afjcjsbx/picoclaw`](https://github.com/afjcjsbx/picoclaw) (**`★ 72`**, `20 forks`, `MIT`, Go `1.27.4+`, `afjcjsbx.github.io/picoclaw/`: featherweight, self-bootstrapped pure-Go personal and edge AI assistant [actively maintained continuation of `sipeed/picoclaw`] supporting **`x86_64 | ARM64 | MIPS | RISC-V | LoongArch`** architectures, SBCs, and embedded systems with WebUI, MCP, memory, multi-agent workflows, and plugins) · [`bts-io/codehawk`](https://github.com/bts-io/codehawk) (**`★ 61`**, `15 forks`, `GPL-3.0-or-later`, TypeScript, `codehawk.app`: reusable GitHub Actions workflows running in **your own Actions with your own model key** across 5 scoped jobs—**`PR scan`** [zero-model-call Semgrep CE, Gitleaks, zizmor, and OSV-Scanner], **`PR review`**, **`Verified fixes`** [draft PRs with a test that failed before the fix and passes after it], **`Browser flows`** [containerized video recordings + diagnosis], and **`Weekly review`**) · [`Open-Power-Electronics/OpenPE`](https://github.com/Open-Power-Electronics/OpenPE) (**`★ 60`**, `6 forks`, `Apache-2.0`, JavaScript, Windows x64 / macOS arm64 / Linux x64: open-source **Power-Electronics Electrical Engineering Studio** built on **native KiCad 10 project files** uniting an Agent pane with Schematic, Layout, Assembly, and Source views while bundling **OpenCASCADE, ngspice, Gmsh, and Elmer**) · [`maomaochong-ai/open-astravia`](https://github.com/maomaochong-ai/open-astravia) (**`★ 59`**, `26 forks`, `Apache-2.0`, TypeScript, `astravia.dev`, macOS / Windows / Linux: open-source, local-first desktop AI agent with BYOK, built-in **MCP, skills, plugins, workflows, knowledge base, database**, and reviewable execution trails)
> **Core Enterprise Scenarios**: Edge/embedded IoT, DevSecOps CI/CD, power-electronics hardware, and enterprise desktop teams face four recurring bottlenecks: **(1) heavy Python/Node agent runtimes that cannot deploy onto resource-constrained `RISC-V`, `MIPS`, or `LoongArch` edge gateways; (2) per-seat commercial PR review SaaS bots that exfiltrate source code to external servers and propose unverified fixes without regression tests; (3) fragmented file exports between KiCad schematics, SPICE circuit simulators (`ngspice`), 3D CAD (`OpenCASCADE`), and finite-element solvers (`Gmsh`/`Elmer`) in power-electronics design; and (4) opaque desktop chat clients that lack local databases, MCP workflows, and reviewable permission boundaries**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To deploy an ultra-lightweight pure-Go AI agent with WebUI, MCP, memory, and multi-agent workflows across `x86_64`, `ARM64`, `MIPS`, `RISC-V`, and `LoongArch` SBCs and embedded gateways** ➔ Select **[`afjcjsbx/picoclaw`](https://github.com/afjcjsbx/picoclaw) (`★ 72`, `20 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Rebuilt from the ground up in Go `1.27.4+` ("Small on purpose. Small is enough"), cross-compiling cleanly to 5 CPU instruction sets for edge and embedded deployments.
2. **To run PR static security scans (Semgrep CE, Gitleaks, zizmor, OSV-Scanner), line-level PR reviews, test-verified draft fixes (`@codehawk-app fix`), and video-recorded browser checks inside your own GitHub Actions using your own model API key** ➔ Select **[`bts-io/codehawk`](https://github.com/bts-io/codehawk) (`★ 61`, `15 forks`, `GPL-3.0-or-later`)**.
   - **Plain-English Mechanism**: Runs as 5 modular GitHub Actions jobs where `PR scan` uses zero LLM tokens, `Verified fixes` proves every bug fix with a test that failed before the patch and passes after it, and `Browser flows` records diagnostic video inside a container.
3. **To design and simulate power-electronics converters (e.g., EMC flyback transformers) in one desktop studio built on native KiCad 10 project files—bundling OpenCASCADE, ngspice, Gmsh, and Elmer alongside an AI agent** ➔ Select **[`Open-Power-Electronics/OpenPE`](https://github.com/Open-Power-Electronics/OpenPE) (`★ 60`, `6 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Keeps the AI Agent conversation on the left while displaying Schematic, Layout, 3D Assembly, and Source for the same local KiCad 10 project on the right, with built-in circuit (`ngspice`) and multiphysics FEM (`Gmsh` + `Elmer`) simulation.
4. **To equip macOS, Windows, and Linux desktops with an `Apache-2.0` local-first AI agent workspace combining BYOK models, MCP, skills, plugins, workflows, a knowledge base, and a database with reviewable execution trails** ➔ Select **[`maomaochong-ai/open-astravia`](https://github.com/maomaochong-ai/open-astravia) (`★ 59`, `26 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Unifies code, documents, spreadsheets, and media workflows on the local desktop while recording every tool call, plan, and permission boundary for audit.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component 5-arch `PicoClaw`, BYOK Actions `Code Hawk`, KiCad 10 `OpenPE` & `Astravia` desktop stack (Path C), Cloud Managed DevSecOps & EDA PaaS (GitHub Advanced Security + Cloud EDA Simulation + Copilot Studio, Path B), and commercial per-seat PR bots + proprietary FEM suites (Path A)?

- **Four-Layer Open-Source Local-First Desktop, Power-Electronics KiCad 10 Studio, BYOK GitHub Actions Verification & 5-Arch Edge Go Agent Stack (Path C)**:
  1. **Local-First Desktop Agent, MCP Workflow & Audit Trail Layer ➔ `maomaochong-ai/open-astravia`**: Orchestrates desktop coding, document/spreadsheet creation, local knowledge bases, and MCP tools on macOS, Windows, and Linux.
  2. **Native KiCad 10 Power-Electronics & Multiphysics Simulation Layer ➔ `Open-Power-Electronics/OpenPE`**: Unites Schematic, Layout, Assembly, and Source views with bundled `OpenCASCADE`, `ngspice`, `Gmsh`, and `Elmer`.
  3. **BYOK GitHub Actions 5-Job Security, Review & Browser-Video Layer ➔ `bts-io/codehawk`**: Runs `PR scan` (Semgrep CE/Gitleaks/zizmor/OSV), `PR review`, test-proven `Verified fixes`, and video-recorded `Browser flows` in your own Actions runners.
  4. **5-Architecture (`x86_64 | ARM64 | MIPS | RISC-V | LoongArch`) Edge Go Agent Layer ➔ `afjcjsbx/picoclaw`**: Deploys featherweight Go `1.27.4+` agents with WebUI and MCP onto SBCs and industrial gateways.
- **When to choose Cloud Managed DevSecOps & EDA PaaS (Path B)?**
  - Choose **GitHub Advanced Security + Cloud EDA Simulation + Copilot Studio** when your organization is a cloud-only software shop already licensed for GHAS across all seats (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your teams want **zero-seat-fee PR reviews and test-verified fixes in their own GitHub Actions (`codehawk`), integrated KiCad 10 + `ngspice`/`Gmsh`/`Elmer` power-electronics design (`OpenPE`), auditable local-first desktop workflows (`open-astravia`), and 5-architecture `RISC-V`/`LoongArch`/`MIPS` edge deployment (`picoclaw`)**—reducing monthly TCO for a 40-person team from `$9,400.00/mo` (Path A) to **`$290.00/mo`** (**`-96.91%`**, saving **`$9,110.00/mo`** or **`$109,320.00/yr`**).

### Q2: How do these four tools work together in an end-to-end hardware/software engineering workflow?

1. **Stage 1 — Local-First Desktop & Power-Electronics Design (`Astravia` + `OpenPE`)**:
   - Engineers use `Astravia` (`astravia.dev`) for local code, spreadsheet, and documentation workflows, and use `OpenPE` to design power-electronics schematics, magnetics, and layouts on native KiCad 10 files with `ngspice` and `Elmer` simulations.
2. **Stage 2 — 5-Job Self-Hosted GitHub Actions Verification (`Code Hawk`)**:
   - Every PR runs `Code Hawk` inside your repository's GitHub Actions: first executing zero-token static/supply-chain scans (`Semgrep CE`, `Gitleaks`, `zizmor`, `OSV-Scanner`), then running `PR review`, recording containerized `Browser flows` video, and generating test-verified draft fixes (`@codehawk-app fix`).
3. **Stage 3 — 5-Architecture Edge Gateway Rollout (`PicoClaw`)**:
   - Cross-compile and deploy `afjcjsbx/picoclaw` (`Go 1.27.4+`) to field `RISC-V`, `LoongArch`, `MIPS`, or `ARM64` gateways to run local MCP diagnostics and multi-agent monitoring.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Complete Full Production ERC/DRC & Qualification in Native KiCad 10 After `OpenPE` Simulation**: As explicitly documented in `Open-Power-Electronics/OpenPE`'s README, general KiCad import, complete ERC/DRC parity, autorouting, and production qualification are outside `OpenPE`'s current scope; always perform final ERC/DRC sign-off and safety qualification before manufacturing power boards.
  2. **Review Regression Test Assertions in `Code Hawk` `Verified fixes`**: While `bts-io/codehawk` guarantees that every draft fix includes a test that failed before the patch and passes after it, human reviewers should still verify that the test asserts the true domain invariant.
  3. **Respect License Boundaries (`Apache-2.0` / `MIT` vs. `GPL-3.0-or-later`)**: `picoclaw` (`MIT`), `OpenPE` (`Apache-2.0`), and `open-astravia` (`Apache-2.0`) are permissive; `codehawk` (`GPL-3.0-or-later`) runs as an external CI workflow in GitHub Actions without affecting the license of your application repository.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 36 (R1056) PicoClaw + CodeHawk + OpenPE + Open-Astravia Architecture](../../../assets/github-ai-radar-2026-12-06-r36-r1056-picoclaw-codehawk-openpe-astravia.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise 5-Arch Go Edge Agent, Self-Hosted Actions Code Hawk, KiCad 10 OpenPE & Astravia Desktop Selection"] --> B{"What is your primary edge hardware, CI quality gate or power-electronics EDA bottleneck?"}
    B -- "Cloud-only software with full GHAS enterprise licensing" --> C["Select Cloud Managed PaaS<br/>(GitHub Advanced Security + Copilot Enterprise)"]
    B -- "Need a featherweight pure-Go AI agent with WebUI & MCP across x86_64, ARM64, MIPS, RISC-V & LoongArch" --> D["Select afjcjsbx/picoclaw<br/>(MIT · ★72 · Go 1.27.4+ · 5 CPU Architectures + WebUI/MCP/Memory/Workflows)"]
    B -- "Need PR scans (Semgrep/Gitleaks/zizmor/OSV), reviews, test-proven fixes & browser videos in your own Actions" --> E["Select bts-io/codehawk<br/>(GPL-3.0 · ★61 · Reusable GitHub Actions + BYOK + Fail-Then-Pass Verified Fixes)"]
    B -- "Need power-electronics design on native KiCad 10 files with bundled OpenCASCADE, ngspice, Gmsh & Elmer" --> F["Select Open-Power-Electronics/OpenPE<br/>(Apache-2.0 · ★60 · Schematic/Layout/Assembly/Source + Circuit/FEM Simulation)"]
    B -- "Need an Apache-2.0 local-first desktop agent on macOS/Win/Linux with MCP, skills, KB, DB & audit trail" --> G["Select maomaochong-ai/open-astravia<br/>(Apache-2.0 · ★59 · 26 Forks · BYOK + Reviewable Tool Permissions & Artifacts)"]
```

### 3.2 End-to-End Enterprise Local Desktop, Power-Electronics KiCad 10 Studio, Actions CI & 5-Arch Edge Architecture

```mermaid
flowchart LR
    subgraph DesktopStudio["1. Local-First Desktop & Power-Electronics Studio Layer"]
        AST["maomaochong-ai/open-astravia (Apache-2.0 · ★59)<br/>macOS/Win/Linux · BYOK + MCP/Skills/Workflows/KB/DB · Reviewable Trail"]
        OPE["Open-Power-Electronics/OpenPE (Apache-2.0 · ★60)<br/>Native KiCad 10 (Schematic/Layout/Assembly/Source) + ngspice/Gmsh/Elmer"]
    end

    subgraph ActionsCI["2. Self-Hosted GitHub Actions 5-Job Verification Layer"]
        AST --> CHK["bts-io/codehawk (GPL-3.0 · ★61)<br/>PR Scan (Semgrep/Gitleaks/zizmor/OSV) · PR Review · Verified Fixes · Browser Video"]
        OPE --> CHK
    end

    subgraph EdgeArch["3. 5-Architecture Featherweight Edge Agent Layer"]
        CHK --> PCL["afjcjsbx/picoclaw (MIT · ★72 · Go 1.27.4+)<br/>x86_64 | ARM64 | MIPS | RISC-V | LoongArch · WebUI + MCP + Multi-Agent"]
    end
```

### 3.3 Desktop/OpenPE Co-Design, `Code Hawk` 5-Job Actions Gate & `PicoClaw` 5-Arch Edge Deployment Sequence

```mermaid
sequenceDiagram
    participant Eng as Hardware / Software / Edge Lead
    participant Studio as open-astravia + OpenPE (Local Desktop Studios)
    participant Hawk as bts-io/codehawk (GitHub Actions Workflows)
    participant Pico as afjcjsbx/picoclaw (5-Arch Go Edge Agent)

    Eng->>Studio: 1. Author control firmware in Astravia & simulate KiCad 10 power converter in OpenPE (ngspice/Elmer)
    Studio->>Hawk: 2. Open PR; run 0-token PR scan (Semgrep CE, Gitleaks, zizmor, OSV-Scanner) in GitHub Actions
    Hawk->>Hawk: 3. Run PR review, containerized Browser flows video & fail-then-pass Verified fixes with BYOK
    Hawk->>Pico: 4. Cross-compile & deploy Go 1.27.4+ PicoClaw binary to RISC-V / LoongArch / ARM64 edge gateways
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `afjcjsbx/picoclaw` (`★ 72`) | `bts-io/codehawk` (`★ 61`) | `Open-Power-Electronics/OpenPE` (`★ 60`) | `maomaochong-ai/open-astravia` (`26 forks`) | Cloud Managed PaaS (`GHAS + Cloud EDA`) | Commercial Per-Seat PR Bots + Proprietary FEM (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Pure-Go featherweight AI agent for 5 CPU architectures & SBCs | 5-job GitHub Actions suite for scan, review, verified fix & browser video | Native KiCad 10 power-electronics studio with bundled SPICE & FEM | Local-first desktop AI agent with MCP, skills, workflows, KB & DB | Cloud code-security scanning & cloud EDA suites | Per-seat PR SaaS bots + expensive proprietary SPICE/FEM licenses |
| **Key Quantified Metric** | **`MIT`; Go `1.27.4+`; runs on `x86_64`, `ARM64`, `MIPS`, `RISC-V`, `LoongArch`** | **`0`-model-call 4-scanner `PR scan` + fail-then-pass `Verified fixes` + video** | **`Apache-2.0`; KiCad 10 4-pane view + `OpenCASCADE`/`ngspice`/`Gmsh`/`Elmer`** | **`26 forks`; `Apache-2.0`; macOS/Win/Linux; reviewable execution trail** | Managed cloud SLAs & enterprise compliance | High per-seat PR bot fees, unverified fixes & costly FEM exports |
| **Best-Fit Scenario** | Deploying MCP/WebUI agents on RISC-V, LoongArch, MIPS & ARM64 gateways | Keeping PR review, security scans & browser checks inside your own Actions | Power-electronics schematic, magnetics & thermal/EM simulation on KiCad 10 | Auditable local-first desktop automation across code, docs & spreadsheets | Large cloud-only software orgs | Manual KiCad-to-FEM file conversion & per-seat SaaS bots |
| **License** | `MIT` | `GPL-3.0-or-later` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS | Proprietary Commercial Software |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` runner/edge host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,400.00/mo`** (`$5,250.00` SaaS/EDA + `41.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `afjcjsbx/picoclaw` (`★ 72`, `20 forks`, `MIT`), `bts-io/codehawk` (`★ 61`, `15 forks`, `GPL-3.0-or-later`), `Open-Power-Electronics/OpenPE` (`★ 60`, `6 forks`, `Apache-2.0`), and `maomaochong-ai/open-astravia` (`★ 59`, `26 forks`, `Apache-2.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise edge/embedded, DevSecOps CI, and power-electronics engineering team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Per-Seat PR Review Bots, Commercial FEM/SPICE Suites & Desktop SaaS | Monthly Unverified Fix Regressions, Manual KiCad-to-FEM Export & Cross-Compile Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial PR Review Bots + Proprietary SPICE/FEM Suites + Manual Exports** | `$5,250.00` | `41.5h` | `$4,150.00` | **`$9,400.00`** | `$112,800.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`GitHub Advanced Security + Cloud EDA + Copilot`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,000.00/mo` (`-74.47%`) |
| **Path C: Open-Source Stack (`picoclaw` + `codehawk` + `OpenPE` + `open-astravia`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,110.00/mo` (`-96.91%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Zero-Token `PR scan` & Fail-Then-Pass `Verified fixes` in `Code Hawk`]** Run `bts-io/codehawk`'s `PR scan` (`Semgrep CE`, `Gitleaks`, `zizmor`, `OSV-Scanner`) on every PR and require human maintainer sign-off on `Verified fixes` draft PRs.
- [ ] **[Final Native KiCad 10 ERC/DRC Qualification After `OpenPE` Simulation]** Use `Open-Power-Electronics/OpenPE` for integrated schematic/layout editing and `ngspice`/`Gmsh`/`Elmer` simulation, followed by full ERC/DRC qualification in native KiCad 10.
- [ ] **[5-Architecture Edge Isolation for `PicoClaw`]** Bind `afjcjsbx/picoclaw` WebUI and MCP endpoints to internal management VLANs on `RISC-V`, `LoongArch`, `MIPS`, and `ARM64` gateways.
- [ ] **[Permission Boundary Auditing in `Astravia`]** Enable explicit tool-permission gates and execution trail logging in `maomaochong-ai/open-astravia`.
