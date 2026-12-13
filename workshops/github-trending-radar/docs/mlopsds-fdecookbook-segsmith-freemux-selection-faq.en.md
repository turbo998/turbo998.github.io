# 5-Part Modern MLOps Pipeline (`Future-Proof-DS/mlops-for-data-scientists`), Forward Deployed Engineer 30-Recipe Cookbook (`priyankavergadia/fde-cookbook`), SAM 3 + OneFormer Local Auto-Labeler (`savefimvasil/segsmith`) & 10-CLI Credit-Saving Orchestrator (`adam0307a/freemux`) Selection & Architecture FAQ (2026-12-13 Night Round 30 · R1155 Milestone!)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Forward Deployed Engineers (FDEs), MLOps Platform Leads, and Computer Vision Teams, this milestone guide (**R1155 Milestone!**) evaluates four high-velocity repositories from the 2026-12-13 GitHub radar spanning **modern notebook-to-production MLOps, customer-facing FDE system design recipes, local dual-model vision auto-labeling, and 10-CLI credit-offloading orchestration**:
> 1. **`Future-Proof-DS/mlops-for-data-scientists`** (`★ 146`, `19 forks`, `21★/day`, `MIT`, `Python`): A hands-on 5-part MLOps mini-course from notebook to production (`Python 3.12`) covering project structure with **`uv`**, model serving with **`FastAPI` + `Docker`**, experiment tracking with **`MLflow`**, CI/CD with **`GitHub Actions`**, and drift monitoring with **`Evidently`**;
> 2. **`priyankavergadia/fde-cookbook`** (`★ 123`, `30 forks`, **`62★/day` breakout**, `NOASSERTION`, `Python`): *The FDE Cookbook*—30 AI system design recipes for Forward Deployed Engineers, each paired with a runnable app requiring zero external API keys out-of-the-box, plus customer discovery and scoping playbooks;
> 3. **`savefimvasil/segsmith`** (`★ 129`, `1 fork`, `26★/day`, `MIT`, `Python`): Labels thousands of photos locally with text prompts—**`SAM 3` finds what you name, `OneFormer` double-checks it**, and exports masks directly to `PNG`, `COCO`, `YOLO`, and `Label Studio` with zero cloud uploads;
> 4. **`adam0307a/freemux`** (`★ 122`, `21 forks`, `20★/day`, `MIT`, `Rust`): A single `~12 MB` Rust binary (`fmx`, exposing MCP server + CLI + TUI) that orchestrates and shares memory across **10 coding CLI agents** (`OpenCode`, `Kilo`, `Claude Code`, `Codex`, `Cline`, `DeepSeek Harness`, `GitHub Copilot CLI`, `Devin CLI`, `Kiro CLI`, `Gemini CLI`)—turning Antigravity, Claude Desktop, or Codex into a manager that offloads simple and medium tasks to save premium IDE credits.

![2026-12-13 Night Round 30 R1155 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r30-r1155-mlopsds-fdecookbook-segsmith-freemux.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Forward Deployed Engineering (`FDE`) POCs + Lightweight Production MLOps**:
   - **Use `priyankavergadia/fde-cookbook` (`62★/day`)** to train Solution Architects and FDEs on 30 runnable, zero-API-key enterprise AI system design patterns and customer scoping playbooks.
   - **Use `Future-Proof-DS/mlops-for-data-scientists` (`MIT`)** as your standardized 5-part production template (`uv` + `FastAPI` + `Docker` + `MLflow` + `GitHub Actions` + `Evidently`) to promote approved notebooks into monitored microservices without heavy Kubeflow overhead.
2. **Local Dual-Model Vision Auto-Labeling (`SAM 3` + `OneFormer`) vs. Cloud Labeling SaaS**:
   - **Choose `savefimvasil/segsmith` (`MIT`)** when labeling thousands of proprietary manufacturing, medical, or retail images on-premise. By cross-checking `SAM 3` masks against `OneFormer` semantic predictions before exporting to `COCO`/`YOLO`/`Label Studio`, it eliminates single-model false positives at **$0** per-image cloud cost.
3. **10-CLI Shared-Memory Offloading (`freemux` / `fmx`) vs. Burning Premium IDE Credits**:
   - **Choose `adam0307a/freemux` (`MIT`, Rust `~12 MB` binary)** to turn Antigravity, Claude Desktop, or Codex into a high-level manager that delegates routine coding/testing tasks across 10 CLI workers (`OpenCode`, `Kilo`, `DeepSeek Harness`, etc.) over a shared memory layer.
4. **FinOps 45-Person Team Milestone TCO (`R1155 Milestone!`)**:
   - Replacing **Path A (`$9,800.00/mo`: outsourced manual polygon labeling + uncapped premium IDE credit burn + bespoke POC/MLOps rework)** with **Path C (`$300.00/mo`: `mlops-for-data-scientists` + `fde-cookbook` + `segsmith` + `freemux`)** saves **`$9,500.00/mo` (`-96.94%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: How do `priyankavergadia/fde-cookbook` and `Future-Proof-DS/mlops-for-data-scientists` bridge the gap between "48-hour customer POCs" and "monitored production systems"?

- **Front-Line Customer Scoping (`fde-cookbook`, `★ 123`, `62★/day`)**:
  - Forward Deployed Engineers win trust by shipping working software against real customer problems in days, not months. `fde-cookbook` provides 30 end-to-end AI system design recipes with self-contained runnable apps (no API keys required to test) alongside field-tested guidance on stakeholder alignment and scope control.
- **Notebook-to-Production Discipline (`mlops-for-data-scientists`, `★ 146`, `MIT`)**:
  - Once the POC is approved, data scientists follow five clean modules: (1) reproducible packaging with **`uv`**, (2) **`FastAPI` + `Docker`** serving, (3) **`MLflow`** experiment tracking, (4) **`GitHub Actions`** CI/CD, and (5) **`Evidently`** drift monitoring.

### Q2: Why does single-model text-prompted segmentation fail on industrial datasets, and how does `savefimvasil/segsmith` fix it?

- **The Hallucinated Mask Problem**:
  - Prompting a single segmentation model (`SAM` alone or `GroundingDINO`) across 10,000 factory or street photos produces noisy false-positive masks on shadows and background clutter.
- **How `segsmith` (`★ 129`, `MIT`) Cross-Checks Locally**:
  - **`SAM 3` proposes candidate masks** from your text prompt, and **`OneFormer` cross-checks semantic consistency**, exporting clean `PNG`, `COCO`, `YOLO`, and `Label Studio` datasets 100% locally.

### Q3: How does `adam0307a/freemux` (`~12 MB` Rust binary) save 70%+ of premium IDE credits across 10 coding CLIs?

- **Manager-Worker CLI Orchestration (`★ 122`, `MIT`)**:
  - Instead of burning expensive Antigravity or Claude Desktop credits on boilerplate file edits, `freemux` (`fmx`) exposes a Rust MCP server, CLI, and TUI with a **shared memory layer** across 10 CLI agents (`OpenCode`, `Kilo`, `Claude Code`, `Codex`, `Cline`, `DeepSeek Harness`, `GitHub Copilot CLI`, `Devin CLI`, `Kiro CLI`, `Gemini CLI`), offloading simple and medium tasks to cost-efficient workers.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise FDE Scoping, Local Vision Labeling, Multi-CLI Offloading & MLOps"] --> Q1{"Which lifecycle stage is the bottleneck?"}
    Q1 -->|"Stage 1: Customer discovery & 30 runnable AI system design POCs"| FDENode["Adopt priyankavergadia/fde-cookbook<br/>30 AI system design recipes + zero-API-key runnable apps"]
    Q1 -->|"Stage 2: Air-gapped batch photo segmentation from text prompts"| SegNode["Adopt savefimvasil/segsmith (MIT)<br/>SAM 3 mask generation + OneFormer cross-check ➔ COCO/YOLO"]

    Q1 -->|"Stage 3: Offload routine coding across 10 CLIs to save IDE credits"| MuxNode["Adopt adam0307a/freemux (MIT, Rust)<br/>~12MB fmx binary + shared memory across OpenCode/Kilo/Claude/Codex"]
    Q1 -->|"Stage 4: Productionize data science notebooks with drift monitoring"| MLOpsNode["Adopt Future-Proof-DS/mlops-for-data-scientists (MIT)<br/>uv + FastAPI + Docker + MLflow + GitHub Actions + Evidently"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph Phase1["① FDE Customer Scoping & POC"]
        FDE["fde-cookbook (30 Recipes)<br/>Zero-Key Runnable System Prototypes"]
    end

    subgraph Phase2["② Local Dual-Model Vision Labeling"]
        RawPhotos["Private On-Prem Image Corpus"] --> Seg["savefimvasil/segsmith (MIT)<br/>SAM 3 + OneFormer Cross-Check"]
        Seg --> Dataset["COCO / YOLO / Label Studio Exports"]
    end

    subgraph Phase3["③ 10-CLI Shared-Memory Bus"]
        Freemux["adam0307a/freemux (MIT, Rust)<br/>IDE Manager ➔ Offload to OpenCode/Kilo/Codex"]
    end

    subgraph Phase4["④ 5-Part Modern MLOps Runtime"]
        MLOps["mlops-for-data-scientists (MIT)<br/>uv + FastAPI + Docker + MLflow + Evidently"]
    end

    Phase1 --> Phase2
    Phase2 --> Phase4
    Phase3 --> Phase4
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor FDE as Forward Deployed Engineer / SA
    participant Cook as fde-cookbook (30 Recipes)
    participant Seg as savefimvasil/segsmith
    participant FMX as adam0307a/freemux (10-CLI)
    participant Ops as mlops-for-data-scientists

    FDE->>Cook: 1. Demo runnable zero-key AI system recipe with customer stakeholders to lock scope
    FDE->>Seg: 2. Run segsmith locally on customer images; SAM 3 proposes masks & OneFormer cross-checks
    Seg-->>FDE: Export verified COCO / YOLO / Label Studio training sets (zero cloud upload)
    FDE->>FMX: 3. Use freemux (`fmx`) to plan in primary IDE & offload service scaffolding to OpenCode/Kilo
    FMX->>Ops: 4. Package model with uv + FastAPI + Docker, track in MLflow & deploy via GitHub Actions
    Ops-->>FDE: 5. Monitor production data/prediction drift continuously via Evidently
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `mlops-for-data-scientists` (★ 146) | `fde-cookbook` (★ 123) | `savefimvasil/segsmith` (★ 129) | `adam0307a/freemux` (★ 122) | Peer OSS (`Kubeflow` / Static Docs / Raw `SAM` / Isolated CLIs) | Managed Cloud (SageMaker / Roboflow Pro / Uncapped IDE Seats) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | 5-part hands-on MLOps template (`uv`, `FastAPI`, `Docker`, `MLflow`, `Evidently`) | 30 AI system design recipes with zero-key runnable apps for FDEs | Local text-prompted photo labeler (`SAM 3` cross-checked by `OneFormer`) | `~12 MB` Rust orchestrator & shared memory across 10 coding CLIs | Heavy K8s ML platform / static diagrams / single-model masks / siloed CLIs | Managed cloud MLOps / per-image labeling SaaS / premium IDE tiers |
| **Best-Fit Scenario** | Data scientists shipping production microservices & drift monitors | Customer-facing FDE/SA workshops, rapid POC scoping & architecture training | Air-gapped batch labeling exported to `COCO`, `YOLO` & `Label Studio` | Saving premium Antigravity/Claude/Codex credits by offloading routine tasks | Large platform engineering orgs / unverified auto-labeling | Cloud-locked enterprise ML teams |
| **Key Differentiator** | Modern `Python 3.12` + `uv` + `Evidently` end-to-end working code | Combines 30 runnable apps with real-world customer engagement playbooks | `OneFormer` double-checks `SAM 3` masks locally to eliminate false positives | Single Rust binary (`fmx`) uniting 10 coding CLIs with shared context memory | High operational complexity or lacks cross-model mask verification | Turnkey SLA at high recurring cloud/seat cost |
| **Integration Effort** | Very Low (5 progressive, self-contained Python modules) | Very Low (apps run locally with no API key required) | Low (`Python 3.10+` local CLI or Colab notebook) | Very Low (single `~12 MB` Rust binary exposing MCP, CLI & TUI) | Medium to High | Low (billed per instance-hour, image, or seat) |
| **License** | `MIT` | `NOASSERTION` (reference & training) | `MIT` | `MIT` | `Apache-2.0` / `MIT` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary (Milestone R1155)

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `Future-Proof-DS/mlops-for-data-scientists` (`★ 146`, `19 forks`, `21★/d`, `MIT`, `stars_today=not_measured`), `priyankavergadia/fde-cookbook` (`★ 123`, `30 forks`, `62★/d`, `NOASSERTION`, `stars_today=not_measured`), `savefimvasil/segsmith` (`★ 129`, `1 fork`, `26★/d`, `MIT`, `stars_today=not_measured`), and `adam0307a/freemux` (`★ 122`, `21 forks`, `20★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **45-person Forward Deployed Engineering (FDE), MLOps, and computer vision team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / Labeling / Credit Spend | Monthly Labeling, Scoping & MLOps Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Outsourced manual polygon labeling + uncapped premium IDE credit overages + custom POC/MLOps rework)** | `$5,500.00` | `43.0h` | `$4,300.00` | **`$9,800.00`** | `$117,600.00` | — (Baseline) |
| **Path B (Metered cloud auto-labeling SaaS + always-on managed cloud MLOps instances)** | `$1,720.00` | `7.8h` | `$780.00` | **`$2,500.00`** | `$30,000.00` | Saves `$7,300.00/mo` (`-74.49%`) |
| **Path C (Hybrid OSS: `mlops-for-data-scientists` + `fde-cookbook` + `segsmith` + `freemux`)** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **Saves `$9,500.00/mo` (`-96.94%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Manual Labeling & Uncapped IDE Credits", "category": "SaaS & Labeling Spend", "cost": 5500 },
      { "path": "Path A: Manual Labeling & Uncapped IDE Credits", "category": "Engineering Labor", "cost": 4300 },
      { "path": "Path B: Cloud Labeling & Heavy MLOps", "category": "SaaS & Labeling Spend", "cost": 1720 },
      { "path": "Path B: Cloud Labeling & Heavy MLOps", "category": "Engineering Labor", "cost": 780 },
      { "path": "Path C: Open-Source Stack (R1155)", "category": "SaaS & Labeling Spend", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1155)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer FDE, MLOps & vision labeling TCO by 96.94% ($9,800 to $300)",
    "subtitle": "Monthly FinOps TCO breakdown in USD (synthetic benchmark, $100/h engineering rate)",
    "encodings": {
      "x": "path",
      "y": "cost",
      "color": "category"
    }
  }
}
```

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Standardized 5-Part MLOps Gate (`mlops-for-data-scientists`)**: Require every notebook transitioning to production to adopt the `Future-Proof-DS/mlops-for-data-scientists` (`MIT`) scaffold (`uv.lock`, `FastAPI` + `Docker`, `MLflow` tracking, `GitHub Actions`, and `Evidently` drift checks).
- [ ] **FDE Recipe Playbook & License Hygiene (`fde-cookbook`)**: Use `priyankavergadia/fde-cookbook` for internal SA/FDE training and customer discovery workshops, while writing production deliverables on `MIT`/`Apache-2.0` scaffolds (`NOASSERTION` on the cookbook repo).
- [ ] **Dual-Model Cross-Checked Vision Labeling (`segsmith`)**: Run `savefimvasil/segsmith` (`MIT`) on-premise so `OneFormer` validates `SAM 3` masks before exporting to `Label Studio` for human spot-checking.
- [ ] **Multi-CLI Credit Offloading (`freemux`)**: Deploy `adam0307a/freemux` (`MIT`) so lead IDEs (`Antigravity`, `Claude Desktop`, `Codex`) delegate unit tests and boilerplate generation to lower-cost CLI workers (`OpenCode`, `Kilo`) over shared memory.
