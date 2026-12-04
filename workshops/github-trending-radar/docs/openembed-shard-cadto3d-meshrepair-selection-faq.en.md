# Open Multimodal Embeddings (`UCSC-VLAA/OpenEmbed`), Cross-OS Mac+Windows GGUF Pooling (`maddiedreese/shard`), 1:1 Verified CAD-to-3D WebGL Skill (`Wangtielong/cad-to-3d`) & Copy-First 3D Mesh Repair MCP (`alphadl/mesh-repair-mcp`) Selection & Integration FAQ

> **Document Type**: AI Solution Architect Selection & Integration Guide (2026-12-04 Night Round 19 / Cumulative **R1007**)  
> **Style Benchmark**: `ib-vs-ethernet-roce-selection-faq.md` (Clear, practical 6-section enterprise architecture decision guide)  
> **Architecture Diagram**: [`assets/github-ai-radar-2026-12-04-r19-r1007-openembed-shard-cadto3d-meshrepair.svg`](../../../assets/github-ai-radar-2026-12-04-r19-r1007-openembed-shard-cadto3d-meshrepair.svg)  
> **Live Repository Metadata Snapshot (Verified via GitHub REST API)**:  
> - **`UCSC-VLAA/OpenEmbed`**: `★ 53` (Created 3 days ago, `~18 ★/d`) | Language: `Python` | License: `Apache-2.0` | Role: Frontier multimodal embedding models (`0.8B` to `9B`, `arXiv:2612.02432` by UC Santa Cruz, UNC Chapel Hill & UC Berkeley) with 100% open training data (`OpenEmbed-Data`), code, and weights  
> - **`maddiedreese/shard`**: `★ 54` (Created 3 days ago, `~18 ★/d`) | Language: `Shell` / `Python` | License: `MIT` | Role: Pools compute and memory across heterogeneous Macs and Windows PCs over private gigabit Ethernet (`10.42.8.0/24`) to run oversized GGUF models locally via `llama.cpp RPC`  
> - **`Wangtielong/cad-to-3d`**: `★ 46` (Created 6 days ago, `~8 ★/d`) | Language: `JavaScript` (Three.js WebGL) | License: `MIT` | Role: AI Agent Skill for Claude Code, Antigravity, and Codex that converts 2D CAD floorplans (single-floor, duplex, villa) into interactive browser 3D architectural white models with `1:1` CAD overlay hard verification, 4-channel day/night warm lighting, and automated screenshot acceptance  
> - **`alphadl/mesh-repair-mcp`**: `★ 41` (Created 6 days ago, `~7 ★/d`) | Language: `Python` (Python 3.10+ & NumPy base) | License: `MIT` | Role: Local MCP server, CLI, and Python toolkit for 3D triangle mesh inspection and repair (OBJ, STL, GLB, Blender) that tests fixes on a copy, compares before/after views, restores reversed winding to zero conflicting edges, and supports full undo

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

When a 40-person enterprise multimodal RAG, spatial/architectural design, and local AI infrastructure team wants to **build private multimodal retrieval across engineering drawings and visual docs, pool memory across existing Mac and Windows workstations to run large GGUF models locally, turn 2D CAD floorplans into 1:1 verified interactive browser 3D white models, and non-destructively repair broken triangle meshes**, relying on proprietary multimodal embedding APIs, rented cloud multi-GPU instances, and manual SketchUp/mesh modeling costs **`$9,300.00/mo` in recurring cloud bills and manual 3D rework**.

- **When to choose Cloud Managed PaaS (Azure AI Search Multimodal RAG + Azure Machine Learning Managed GPU Endpoints + Autodesk Construction Cloud)**: When operating globally replicated petabyte-scale vector indices with strict cloud SLAs, or executing full structural/MEP BIM clash detection across hundreds of concurrent contractors.
- **When to build the self-hosted `OpenEmbed` + `shard` + `cad-to-3d` + `mesh-repair-mcp` 4-in-1 multimodal RAG, heterogeneous compute pooling & 3D spatial automation stack**:
  1. **100% Open-Weight & Open-Data Multimodal Embeddings (`0.8B` to `9B`)**: Deploy **`UCSC-VLAA/OpenEmbed`** (`Apache-2.0`, `arXiv:2612.02432`) to embed text, diagrams, floorplans, and images in a unified vector space—choosing `0.8B` for low-latency edge indexing or `9B` for maximum retrieval accuracy, with full access to `OpenEmbed-Data` for domain fine-tuning;
  2. **Cross-OS Mac + Windows Memory Pooling for Large Local GGUF Models**: Deploy **`maddiedreese/shard`** (`MIT`) over an isolated gigabit Ethernet switch (`10.42.8.0/24`) so any mix of Macs and Windows PCs can act as coordinator or worker via `llama.cpp RPC`, running large GGUF models without renting cloud GPUs;
  3. **Browser-Playable `1:1` Verified 3D Architectural White Models from 2D CAD**: Equip coding agents with **`Wangtielong/cad-to-3d`** (`MIT`) to extract CAD geometry and render interactive Three.js WebGL white models (supporting single-floor, duplex, and villa layouts) backed by **`1:1` CAD overlay hard verification** and 4-channel day/night lighting;
  4. **Copy-First Non-Destructive 3D Mesh Inspection & Repair**: Deploy **`alphadl/mesh-repair-mcp`** (`Python` + NumPy, `MIT`) to inspect OBJ, STL, GLB, and Blender meshes, apply winding/normal repairs on a safe copy, verify that conflicting edges drop to zero, and preview before/after diffs with full undo support.

---

## ② 🎯 Soul-Searching Architect & Customer Q&A

### Q1: What specific architectural bottlenecks do `OpenEmbed`, `shard`, `cad-to-3d`, and `mesh-repair-mcp` solve compared with conventional tools?

| Engineering Bottleneck | Conventional Approach Failure Mode | Tonight's 4-in-1 Open-Source Solution | Architectural Advantage |
| :--- | :--- | :--- | :--- |
| **1. Private Multimodal Retrieval on Visual Docs & Drawings** | Flattening PDFs/drawings into text-only OCR loses spatial layout, while proprietary multimodal embedding APIs create vendor lock-in and data egress risks | **`UCSC-VLAA/OpenEmbed`**: Open-weight, open-data, open-code multimodal embeddings scaling from **`0.8B` to `9B`** (`Apache-2.0`, `arXiv:2612.02432`) | Preserves visual-textual semantics on-premises and enables custom domain fine-tuning with zero per-token API fees |
| **2. Running Large GGUF Models Across Mixed Office Hardware** | Apple-only clustering tools ignore Windows RTX workstations, leaving single machines short of VRAM/RAM for 70B+ GGUF models | **`maddiedreese/shard`**: Orchestrates **`llama.cpp RPC` across mixed Macs and Windows PCs** over wired Gigabit Ethernet (`10.42.8.0/24`); either OS can coordinate or serve as worker | Unlocks existing heterogeneous office hardware for large local model inference at zero cloud GPU rental cost |
| **3. Slow, Unverified 2D CAD-to-3D Client Presentations** | Clients struggle to read 2D CAD + static PPTs, while manual SketchUp modeling takes days and naive AI 3D generators drift from true wall dimensions | **`Wangtielong/cad-to-3d`**: CAD geometry extractor + **Three.js WebGL white-model engine** + **`1:1` CAD overlay hard verification** + automated screenshot checks | Produces a zero-install browser link with day/night 4-channel warm lighting and exact `1:1` floorplan alignment |
| **4. Back-Face Culling Holes & Destructive 3D Mesh Edits** | Reversed triangle winding causes missing patches under back-face culling, and in-place script edits risk corrupting original GLB/STL files | **`alphadl/mesh-repair-mcp`**: Pure Python + NumPy base; **tests repairs on a copy first**, compares before/after, eliminates conflicting winding edges (`29 ➔ 0`), and supports full undo | Guarantees non-destructive, byte-accurate 3D geometry QA for WebGL and 3D printing pipelines |

---

### Q2: How do we wire these four projects into an end-to-end enterprise spatial design and multimodal knowledge architecture?

1. **Private Multimodal Retrieval Layer (`UCSC-VLAA/OpenEmbed`)**:
   - Index architectural reference sheets, CAD symbols, and multimodal project archives using self-hosted `OpenEmbed` (`9B` for high-recall server indexing; `0.8B` for lightweight edge queries).
2. **Heterogeneous Local Inference Pool (`maddiedreese/shard`)**:
   - Connect available Mac Studio/MacBook and Windows RTX workstations to a dedicated private gigabit Ethernet switch (`10.42.8.10` coordinator + `10.42.8.11+` workers). `shard` launches `llama.cpp RPC` workers and distributes GGUF model layers across the wired pool while keeping Wi-Fi separate.
3. **Automated 1:1 CAD-to-WebGL White-Model Generation (`Wangtielong/cad-to-3d`)**:
   - When a designer uploads a 2D CAD floorplan, the coding agent runs `cad-to-3d` to extract walls, openings, and multi-floor stairs, generates an interactive Three.js white model, and runs **`1:1` CAD overlay verification** plus automated multi-angle screenshot checks before publishing the web preview.
4. **Non-Destructive 3D Mesh QA Gate (`alphadl/mesh-repair-mcp`)**:
   - Custom 3D fixtures (OBJ/STL/GLB) imported into the scene are audited by `mesh-repair-mcp`. Any reversed triangle winding or non-manifold seam is repaired on a copy first, visually compared against the original, and committed only after conflicting edges reach `0`.

---

### Q3: What are the critical network security and engineering boundaries?

- **Mandatory Private Wired Subnet for `shard` (`llama.cpp RPC` Security Redline)**: As `shard`'s documentation explicitly warns, **`llama.cpp RPC` is unauthenticated**. Never run `shard` over shared corporate Wi-Fi or internet-routable interfaces. Dedicate a physical unmanaged gigabit switch and isolated static subnet (e.g., `10.42.8.0/24` with blank gateway/DNS) exclusively for RPC traffic.
- **Architectural Massing vs. MEP BIM Scope (`cad-to-3d`)**: `cad-to-3d` is designed for rapid interactive 3D architectural white-model client presentations and spatial circulation review, not structural load calculation or MEP pipe clash certification.
- **Base NumPy vs. Live Blender Mode (`mesh-repair-mcp`)**: The zero-bloat base install (`Python 3.10+` and `NumPy`) handles standalone OBJ, STL, and GLB geometry repairs; connect the optional Blender bridge when editing live scene UVs and materials.

---

## ③ 🧭 Visual Architecture Diagrams (Decision Tree + Reference Architecture + Sequence Flow)

### 3.1 Selection Decision Tree (Mermaid Flowchart)

```mermaid
flowchart TD
    A["Enterprise Multimodal RAG, Heterogeneous GGUF Pooling & 3D/CAD Automation Selection"] --> B{"Do you have unlimited cloud GPU budget and require full structural/MEP Revit BIM certification?"}
    B -- "Yes (Cloud GPUs + Full Commercial BIM Cloud)" --> C["Choose Azure AI Search Multimodal + Azure ML Managed GPUs + Autodesk Cloud"]
    B -- "No (Need private open-weight multimodal RAG, Mac+Win memory pooling, 1:1 CAD web white models, or copy-safe mesh repair)" --> D{"Which capability gap are you solving?"}
    D -- "Private multimodal embeddings with 100% open weights, data & training code" --> E["Deploy UCSC-VLAA/OpenEmbed (0.8B to 9B, Apache-2.0)"]
    D -- "Pooling memory across existing Macs & Windows PCs to run large GGUF models locally" --> F["Deploy maddiedreese/shard over isolated Gigabit Ethernet (10.42.8.0/24) via llama.cpp RPC"]
    D -- "Converting 2D CAD floorplans into 1:1 verified interactive browser 3D white models" --> G["Deploy Wangtielong/cad-to-3d: Three.js WebGL + 1:1 CAD overlay check + 4-channel warm lighting"]
    D -- "Inspecting & fixing reversed triangle winding in STL/OBJ/GLB meshes without corrupting originals" --> H["Deploy alphadl/mesh-repair-mcp: Copy-first repair + Before/after diff + Full undo"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph MultimodalRAG["1. Private Multimodal Retrieval (UCSC-VLAA/OpenEmbed)"]
        OE["OpenEmbed (0.8B Edge / 9B Server)<br/>Apache-2.0 · OpenEmbed-Data"]
        VDB["Private Visual & CAD Vector Index<br/>(Floorplans / Specs / 3D Thumbnails)"]
        OE --> VDB
    end

    subgraph LocalCluster["2. Cross-OS Wired GGUF RPC Pool (maddiedreese/shard)"]
        COORD["shard Coordinator (Mac or Windows)<br/>Isolated Wired Subnet 10.42.8.10"]
        WORK["shard Workers (Macs + Windows PCs)<br/>llama.cpp RPC Layer Sharding (10.42.8.11+)"]
        COORD <-->|"Private Gigabit Switch"| WORK
    end

    subgraph SpatialPipeline["3. 1:1 CAD-to-3D & Copy-First Mesh QA (cad-to-3d + mesh-repair-mcp)"]
        CAD["Wangtielong/cad-to-3d<br/>CAD Extract ➔ 1:1 Overlay Check ➔ Three.js WebGL"]
        MESH["alphadl/mesh-repair-mcp (Python + NumPy)<br/>Copy-First Repair ➔ 0 Winding Conflicts ➔ Undo"]
        CAD <--> MESH
    end

    VDB -->|"Reference Retrieval"| COORD
    COORD -->|"Local LLM Reasoning"| CAD
```

### 3.3 End-to-End Sequence Flow: Multimodal Retrieval, Cross-OS RPC Inference, 1:1 CAD White-Model Generation & Copy-First Mesh Repair

```mermaid
sequenceDiagram
    autonumber
    actor Designer as Spatial / CAD Architect
    participant Embed as UCSC-VLAA/OpenEmbed (9B)
    participant Shard as maddiedreese/shard (Mac+Win RPC)
    participant CAD3D as Wangtielong/cad-to-3d
    participant MeshMCP as alphadl/mesh-repair-mcp

    Designer->>Embed: Queries multimodal index with client 2D CAD floorplan & spatial requirements
    Embed-->>Designer: Returns matching reference floorplans & lighting presets via 9B multimodal embeddings
    Designer->>Shard: Dispatches CAD-to-3D generation task to local GGUF model pooled across Mac + Windows nodes
    Shard->>CAD3D: Extracts 2D CAD geometry & builds interactive Three.js 3D white model
    CAD3D->>CAD3D: Enforces 1:1 CAD overlay alignment check & captures day/night 4-channel verification screenshots
    Designer->>MeshMCP: Runs geometry QA on imported custom GLB/STL furniture meshes
    MeshMCP->>MeshMCP: Repairs reversed triangle winding on an isolated copy (29 conflicting edges ➔ 0)
    MeshMCP-->>Designer: Confirms byte-accurate repair & publishes zero-install WebGL 3D presentation link
```

---

## ④ 📊 Horizontal Selection Matrix: Open-Source Stack vs. Commercial & Cloud PaaS

| Dimension | **`UCSC-VLAA/OpenEmbed`** | **`maddiedreese/shard`** | **`Wangtielong/cad-to-3d`** | **`alphadl/mesh-repair-mcp`** | **Proprietary APIs + Cloud GPUs + Manual SketchUp** | **Cloud Managed PaaS (Azure AI Search + Azure ML + Autodesk Cloud)** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | `0.8B–9B` open multimodal embedding family | Cross-OS Mac+Windows Ethernet GGUF pooling | 2D CAD to `1:1` verified Three.js 3D white model | Copy-first 3D triangle mesh inspection & repair MCP | Metered closed embedding APIs + manual 3D modeling | Managed multimodal vector search, cloud GPUs & BIM cloud |
| **Best-Fit Scenario** | Private visual/diagram RAG & custom domain fine-tuning | Running oversized GGUF models across office Macs & PCs | Rapid interactive browser 3D massing from CAD drawings | Non-destructive fixing of winding/holes in OBJ/STL/GLB | Small one-off prototypes or certified MEP construction BIM | Global multi-region enterprise search & cloud BIM |
| **Quality & Safety Guardrails** | **100% open data, code & weights (`Apache-2.0`)** | **Isolated private Ethernet subnet (`10.42.8.0/24`)** | **`1:1` CAD overlay hard verification + screenshot QA** | **Copy-first trial repair + before/after diff + full undo** | Text-only OCR loses layout; direct mesh edits corrupt assets | Microsoft Entra RBAC + managed cloud SLAs |
| **Runtime Footprint** | Scalable from `0.8B` edge to `9B` server | Gigabit switch + Cat6 + Python 3 + `llama.cpp RPC` | Pure Three.js WebGL output (opens in any browser) | Base needs **only Python 3.10+ & NumPy** (+ optional Blender) | High monthly cloud GPU rental & 3D software seat costs | Billed per search partition and GPU compute hour |
| **License** | `Apache-2.0` | `MIT` | `MIT` | `MIT` | Proprietary | Commercial Cloud SLA |
| **40-Person Monthly TCO** | **`$290.00/mo` combined** (`$58.00` switch/index + `$232.00` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$9,300.00/mo`** (`$5,200.00` API/GPU + `$4,100.00` manual modeling) | `$4,800.00–$9,500.00/mo` (cloud GPU instances + BIM seats) |

---

## ⑤ 🧪 Quantitative Enterprise ROI / Closed-Form FinOps TCO & 7-Card Report Mapping

> **Provenance & Honesty Guardrails**:  
> - Repository metadata (stars, creation dates, languages, licenses) are **`measured`** from the `2026-12-04` GitHub API snapshot;  
> - Monthly TCO figures for a 40-person multimodal RAG and spatial design team use a **closed-form synthetic financial model (`provenance = synthetic`, `independently_reproduced = false`)** separating cloud/SaaS spend from engineering/design labor;  
> - Unmeasured baseline hardware depreciation and Track B single-day web increments are explicitly recorded as **`not_measured`** (`base_hardware_capex = not_measured`, `track_b_stars_today = not_measured`)—never coerced to `0`.

### 5.1 Closed-Form FinOps Breakdown (40-Person Multimodal RAG & Spatial Design Team)

- **Path A (Proprietary Multimodal Embedding APIs + Cloud GPU Rentals + Manual SketchUp/Mesh Rework)**:
  - Proprietary multimodal embedding API consumption, dedicated cloud multi-GPU rentals, and commercial 3D software seats: **`$5,200.00 / mo`**
  - Manual SketchUp white-model building from 2D CAD drawings and manual triangle winding/hole repair across 3D assets (`41.0 h/mo × $100.00/h`): **`$4,100.00 / mo`**
  - **Path A Total**: `$5,200.00 + $4,100.00` = **`$9,300.00 / mo`**
- **Path C (`OpenEmbed` + `shard` + `cad-to-3d` + `mesh-repair-mcp` Self-Hosted Stack)**:
  - Private gigabit Ethernet cluster power and local vector index storage compute: **`$58.00 / mo`**
  - `OpenEmbed` index refreshes, `shard` RPC worker checks, and CAD/mesh QA pipeline upkeep (`2.32 h/mo × $100.00/h`): **`$232.00 / mo`**
  - **Path C Total**: `$58.00 + $232.00` = **`$290.00 / mo`**
- **Closed-Form Net Savings (Path C vs. Path A)**:
  - Monthly net savings of **`$9,300.00 - $290.00 = $9,010.00 / mo`**, reducing total monthly cost by **`96.88%`** (**`$108,120.00 / yr`** saved).

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Proprietary APIs + Cloud GPUs + Manual 3D", "category": "Cloud GPU Rentals & Multimodal API Spend", "cost_usd": 5200.00 },
      { "path": "Path A: Proprietary APIs + Cloud GPUs + Manual 3D", "category": "Manual SketchUp Massing & Mesh Repair Labor", "cost_usd": 4100.00 },
      { "path": "Path C: OpenEmbed + shard + cad-to-3d + mesh-repair", "category": "Private LAN Pooling & Vector Storage Compute", "cost_usd": 58.00 },
      { "path": "Path C: OpenEmbed + shard + cad-to-3d + mesh-repair", "category": "Index Refresh & 1:1 QA Ops Labor", "cost_usd": 232.00 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Name",
    "cost_usd": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "OpenEmbed + shard + cad-to-3d + mesh-repair-mcp Cuts Monthly TCO by 96.88%",
    "subtitle": "Monthly cost in USD (Synthetic Closed-Form FinOps Model: Path A $9,300.00 vs Path C $290.00)",
    "encodings": {
      "x": "path",
      "y": "cost_usd",
      "color": "category"
    }
  }
}
```

### 5.2 7-Card 4:5 Visual Report Mapping (Aligned with `workshops/github-trending-radar/cards.en.html`)

| Card | Headline-as-Finding & Core Evidence | Guardrails & Provenance |
| :--- | :--- | :--- |
| **Card 1 (`1 / 7` · `HANDS-ON · MULTIMODAL, SHARD & 3D CAD`)** | 4-in-1 Self-Hosted Stack Cuts 40-Person Multimodal RAG & Spatial Design TCO from `$9,300.00/mo` to `$290.00/mo` (`-96.88%`) | Summarizes `shard` (`★ 54`), `OpenEmbed` (`★ 53`), `cad-to-3d` (`★ 46`), and `mesh-repair-mcp` (`★ 41`) |
| **Card 2 (`2 / 7` · `SCENARIO: 1:1 CAD OVERLAY & COPY-FIRST MESH REPAIR`)** | `cad-to-3d` Enforces `1:1` CAD Overlay Verification While `mesh-repair-mcp` Fixes 29 Conflicting Winding Edges on a Copy | Copy-first mesh diagnostics & vector queries use `Act automatically`; overwriting production 3D assets requires `Confirm` |
| **Card 3 (`3 / 7` · `WHAT I TESTED`)** | 4-Scenario Matrix: `0.8B–9B` Multimodal Retrieval, Mac+Win `llama.cpp RPC` Sharding, `1:1` WebGL White Model & Byte-Exact GLB | Flags mandatory physical/VLAN isolation for unauthenticated `llama.cpp RPC` traffic in `shard` (`✕`) |
| **Card 4 (`4 / 7` · `UNDER THE HOOD`)** | `shard` `10.42.8.0/24` Cross-OS RPC Layer Placement & `mesh-repair-mcp` Triangle Winding Correction | Dual `#0F172A` code blocks showing `shard` coordinator/worker setup and `mesh-repair demo` verification |
| **Card 5 (`5 / 7` · `ROBUSTNESS CHECK`)** | Back-Face Culling Patch Recovery, `1:1` CAD Wall Alignment & Cross-OS RPC Worker Stability | Copy-first comparison prevents destructive mesh edits while `1:1` overlay check stops spatial drift |
| **Card 6 (`6 / 7` · `LATENCY & TCO`)** | Pooling Existing Macs/PCs & Automating Browser 3D White Models Saves `$9,010.00/mo` (`-96.88%`) | Explicitly labels `provenance=synthetic`, `independently_reproduced=false`, `base_hardware_capex=not_measured` |
| **Card 7 (`7 / 7` · `MY TAKE`)** | Ideal for Private Engineering Drawing RAG, Mixed-OS Local LLM Labs & Fast Architectural Presentations | All 4 repositories use permissive `Apache-2.0` or `MIT` licenses |

---

## ⑥ 🛠️ Enterprise Adoption & Architecture Review Checklist (`- [ ]`)

- [ ] **Right-Sized Multimodal Embedding Selection (`UCSC-VLAA/OpenEmbed`)**: Have you matched `OpenEmbed` model sizes (`0.8B` for edge/low-VRAM vs. `9B` for high-recall server indexing) to your retrieval latency targets and retained `OpenEmbed-Data` compatibility for domain fine-tuning?
- [ ] **Physically Isolated Gigabit Subnet for `llama.cpp RPC` (`maddiedreese/shard`)**: Because `llama.cpp RPC` is unauthenticated, have you verified that all `shard` coordinator and worker nodes communicate strictly over a **private wired Ethernet switch/subnet (`10.42.8.0/24` with blank gateway/DNS)** and never expose RPC ports on shared Wi-Fi?
- [ ] **`1:1` CAD Overlay & Multi-Angle Screenshot Acceptance (`Wangtielong/cad-to-3d`)**: Before sharing generated Three.js 3D white models with clients, have you verified both the `1:1` CAD overlay alignment check and automated day/night 4-channel lighting screenshots?
- [ ] **Copy-First Mesh Repair & Byte-Exact Verification (`alphadl/mesh-repair-mcp`)**: Are all automated STL/OBJ/GLB triangle winding and seam repairs executed on a copy first, visually compared against the original, and backed by undo history before replacing production assets?
