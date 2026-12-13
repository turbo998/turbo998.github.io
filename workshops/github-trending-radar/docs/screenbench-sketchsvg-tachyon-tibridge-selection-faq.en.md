# Multi-Screen UI Design MCP Workbench (`xintu1314/screenbench`), Zero-Dependency Sketch-to-SVG Matcher (`antfu/sketch-svg-match`), Single-Binary Rust World Geocoder (`marselnenaj/tachyon`) & Heterogeneous Database CDC Platform (`motease/tibridge-ce`) Selection & Architecture FAQ (2026-12-13 Night Round 19 · R1144)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Frontend Design System Leads, Geospatial AI Engineers, and Data Platform Architects, this guide evaluates four high-velocity open-source projects from the 2026-12-13 GitHub radar spanning **multi-screen UI MCP workbenches, zero-dependency SVG visual matching, high-throughput single-binary geocoding, and real-time heterogeneous CDC**:
> 1. **`xintu1314/screenbench`** (`★ 366`, `55 forks`, `28★/day`, `MIT`, `HTML`): Multi-Screen UI Design Systems & Local MCP Visual Workbench (`68 Styles & 50 Motions`) for Claude Code, Cursor, Codex, and Antigravity—providing structured design tokens, reference user flows, spring micro-motions, and click-to-annotate DOM feedback;
> 2. **`antfu/sketch-svg-match`** (`★ 367`, `17 forks`, `92★/day`, `MIT`, `TypeScript`): Zero-dependency pure-ESM freehand sketch and visual similarity matching engine for SVG icons (extracted from `Icônes` by Anthony Fu), featuring a built-in pure-TS SVG rasterizer that runs in browsers, Web Workers, and Node.js without Canvas, DOM, or native bindings;
> 3. **`marselnenaj/tachyon`** (`★ 374`, `35 forks`, `94★/day`, `MIT`, `Rust`): A world geocoder in a single Rust binary—no JVM, no OpenSearch, no external database, drop-in `Photon` API compatible, nearly **10x smaller on disk than Photon** via read-only memory-mapped `.idx` shards, sustaining **`3,250 req/s` on 8 GB RAM** and **`625 req/s` on 2 GB RAM**;
> 4. **`motease/tibridge-ce`** (`★ 387`, `17 forks`, `43★/day`, `Apache-2.0`, `Go`): The open-source edition of `TiBridge DTS`, offering a web console for schema migration, column mapping, full copy, and log-based real-time Change Data Capture (`CDC`) across `MySQL`, `Oracle`, `SQL Server`, `PostgreSQL`, and `TiDB`.

![2026-12-13 Night Round 19 R1144 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r19-r1144-screenbench-sketchsvg-tachyon-tibridge.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Multi-Screen UI Consistency & DOM Annotation vs. Generic AI Purple-Gradient Templates**:
   - **Choose `xintu1314/screenbench` (`MIT`)** to give Claude Code, Cursor, and Codex 68 production design systems, 50 spring micro-motions, multi-screen user flows, and **click-to-annotate DOM feedback** over local MCP.
2. **Zero-Dependency SVG Shape Matching vs. Hallucinated LLM `<path>` Coordinates**:
   - **Choose `antfu/sketch-svg-match` (`MIT`)** to match freehand sketches or agent-proposed icons against your verified official SVG icon library in pure TypeScript without loading headless browsers or heavy vision models.
3. **Single-Binary Rust Geocoding (`3,250 req/s`) vs. JVM/OpenSearch Bloat or Metered Maps APIs**:
   - **Choose `marselnenaj/tachyon` (`MIT`)** as a drop-in replacement for `komoot/photon` when building high-throughput geo-search tools for AI agents. It eliminates JVM and OpenSearch overhead, shrinks planet-scale OSM index size by **~10x**, and delivers **`3,250 req/s` on 8 GB RAM** (`625 req/s` on 2 GB RAM).
4. **Lightweight Go Web-Console CDC vs. Heavy Kafka + Debezium Clusters**:
   - **Choose `motease/tibridge-ce` (`Apache-2.0`)** when replicating operational tables across `Oracle`, `SQL Server`, `MySQL`, `PostgreSQL`, and `TiDB` into AI RAG stores without operating a multi-node Kafka Connect cluster.
5. **FinOps 45-Person Team Quantitative ROI (`R1144`)**:
   - Replacing **Path A (`$9,700.00/mo`: metered commercial geocoding APIs + commercial CDC licenses + multi-screen UI rework)** with **Path C (`$300.00/mo`: `ScreenBench` + `sketch-svg-match` + `Tachyon` + `TiBridge CE`)** yields **`$9,400.00/mo` in net savings (`-96.91%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: How do `xintu1314/screenbench` and `antfu/sketch-svg-match` solve the two biggest frontend coding-agent anti-patterns ("purple gradient template drift" and "hallucinated SVG icons")?

- **Solving Multi-Screen Drift with `ScreenBench` (`★ 366`, `MIT`)**:
  - Standard one-shot prompts produce isolated screens with inconsistent spacing, typography, and motion curves. `ScreenBench` exposes 68 curated multi-screen styles and 50 spring micro-motions through a local MCP workbench, allowing engineers to click any DOM element on canvas (`Click-to-Annotate`) and feed exact structural context back to Claude Code, Cursor, or Codex.
- **Eliminating Hallucinated SVGs with `antfu/sketch-svg-match` (`★ 367`, `MIT`)**:
  - When an LLM tries to draw an icon from scratch, it produces broken `<path>` geometry. Extracted from `Icônes` by Anthony Fu, `sketch-svg-match` includes a built-in pure-TS SVG rasterizer (`<path>` curves, arcs, `<g>` transforms) with zero DOM/Canvas dependencies, matching sketches or candidate shapes against official vendor icon sets in milliseconds.

### Q2: How does `marselnenaj/tachyon` achieve `3,250 req/s` planet-scale geocoding on just 8 GB RAM while remaining drop-in compatible with `Photon`?

- **The Pain of Legacy Open-Source Geocoders**:
  - Running `komoot/photon` or `Pelias` requires managing a JVM + OpenSearch/Elasticsearch cluster consuming 32–64 GB of RAM and hundreds of gigabytes of disk.
- **`Tachyon` (`★ 374`, `MIT`) Architectural Design**:
  1. **Read-Only Memory-Mapped Shards (`.idx`)**: Compiles every country into a compact memory-mapped `.idx` file (220 prebuilt shards on GHCR), making the full OpenStreetMap planet **nearly 10x smaller on disk than Photon**.
  2. **Extreme Throughput on Commodity RAM**: Sustains **`3,250 req/s` on 8 GB RAM** and **`625 req/s` on 2 GB RAM** with full typo tolerance, accent insensitivity, abbreviation expansion, and mixed-script support—all behind a drop-in `Photon` HTTP API.

### Q3: When should data architects choose `motease/tibridge-ce` (`Apache-2.0`) over Kafka + Debezium or Cloud Managed Replication?

- **Choose `motease/tibridge-ce` (`★ 387`, `Apache-2.0`)** when you need a single Go binary with a built-in Web Console to perform schema migration, table/column renaming, full copy, and log-based CDC across **`MySQL`, `Oracle`, `SQL Server`, `PostgreSQL`, and `TiDB`** without standing up ZooKeeper/Kafka brokers.
- **Choose Managed Cloud Mirroring (e.g., Microsoft Fabric Mirroring / Azure Data Factory)** when ingesting directly into OneLake with zero VM management.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Multi-Screen UI, SVG Matching, Geocoding & CDC Needs"] --> Q1{"What is the primary architectural bottleneck?"}
    Q1 -->|"Multi-screen design consistency & DOM annotation for agents"| UINode["Adopt xintu1314/screenbench (MIT)<br/>68 styles + 50 spring motions + Local MCP DOM feedback"]
    Q1 -->|"Sketch-to-icon search & official SVG verification"| SVGNode["Adopt antfu/sketch-svg-match (MIT)<br/>Zero-dep pure-TS SVG rasterizer & visual matcher"]

    Q1 -->|"High-throughput address/POI geocoding"| GeoNode["What are the QPS & memory constraints?"]
    GeoNode -->|"625–3,250 req/s on 2–8 GB RAM (self-hosted)"| PickTachyon["✅ marselnenaj/tachyon (MIT)<br/>Single Rust binary · ~10x smaller than Photon · Drop-in API"]
    GeoNode -->|"Low-volume serverless lookup"| PickCloudGeo["☁️ Azure Maps / Google Geocoding API"]

    Q1 -->|"Real-time CDC across MySQL/Oracle/SQL Server/PG/TiDB"| CDCNode["Self-hosted lightweight binary or managed lakehouse?"]
    CDCNode -->|"Self-hosted Go engine + Web Console CDC"| PickTiBridge["✅ motease/tibridge-ce (Apache-2.0)<br/>Schema mapping + full copy + log-based CDC"]
    CDCNode -->|"Zero-ops OneLake ingestion"| PickFabric["☁️ Microsoft Fabric Mirroring / ADF"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph DataPlane["① Heterogeneous Real-Time CDC Plane"]
        LegacyDB["Oracle / SQL Server / MySQL"] --> TiBridge["motease/tibridge-ce (Apache-2.0)<br/>Web Console · Schema Mapping & Log CDC"]
        TiBridge --> TargetDB["PostgreSQL (pgvector) / TiDB<br/>Live Operational & RAG Store"]
    end

    subgraph GeoPlane["② High-Throughput Geocoding Tool Plane"]
        GHCR["220 Prebuilt .idx Shards"] --> Tachyon["marselnenaj/tachyon (MIT)<br/>Single Rust Binary · 3,250 req/s on 8GB RAM"]
        Tachyon --> AgentTool["LBS / Logistics Agent Tool-Calling"]
    end

    subgraph UIPlane["③ Multi-Screen UI & Official SVG Governance"]
        Screen["xintu1314/screenbench (MIT)<br/>68 Styles + 50 Motions + Local MCP DOM"]
        Sketch["antfu/sketch-svg-match (MIT)<br/>Pure-TS Sketch & Official SVG Matcher"]
        Screen --> Sketch
    end

    DataPlane --> AgentTool
    GeoPlane --> UIPlane
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Solution Architect / Full-Stack Lead
    participant TB as motease/tibridge-ce (CDC)
    participant Tac as marselnenaj/tachyon (Geocoder)
    participant SB as xintu1314/screenbench (MCP)
    participant SVG as antfu/sketch-svg-match

    Dev->>TB: 1. Configure Oracle/SQL Server to PostgreSQL/TiDB full copy + CDC in Web Console
    TB-->>Dev: Stream real-time operational updates with sub-second replication lag
    Dev->>Tac: 2. Agent invokes Tachyon (drop-in Photon API) to geocode noisy customer addresses
    Tac-->>Dev: Return exact coordinates & POIs at 3,250 req/s from memory-mapped .idx
    Dev->>SB: 3. Select multi-screen design system & send Click-to-Annotate DOM feedback via MCP
    SB->>SVG: 4. Match sketch placeholders against official SVG icon library via sketch-svg-match
    SVG-->>Dev: 5. Ship production multi-screen UI backed by live CDC and geocoded data
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `xintu1314/screenbench` (★ 366) | `antfu/sketch-svg-match` (★ 367) | `marselnenaj/tachyon` (★ 374) | `motease/tibridge-ce` (★ 387) | Peer OSS (`Photon` / `Debezium` / Raw Prompts) | Managed Cloud (v0.dev / Google Maps API / AWS DMS) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Multi-screen UI design system (68 styles/50 motions) & local MCP workbench | Zero-dependency pure-TS sketch & SVG visual similarity engine | Single-binary Rust world geocoder (drop-in `Photon` API) | Web-console schema migration & log-based CDC across 5 major RDBMSs | JVM+OpenSearch geocoder / Kafka Connect CDC stack | Hosted single-page UI gen / metered maps API / cloud DMS |
| **Best-Fit Scenario** | Enforcing multi-screen design tokens & DOM-level feedback in Claude/Cursor | Sketch-to-icon search, icon deduplication, blocking hallucinated SVGs | High-QPS self-hosted geocoding & agent geo-tool calling on 2–8 GB RAM | Real-time CDC from Oracle/SQL Server/MySQL into PostgreSQL/TiDB | Large GIS servers / heavy streaming data pipelines | Quick single-page mocks / low-QPS maps / cloud-native sync |
| **Key Differentiator** | Click-to-Annotate DOM feedback + 68 styles & 50 spring micro-motions | Pure ESM, zero DOM/Canvas/C++ deps, built-in TS `<path>` rasterizer | ~10x smaller than Photon, `3,250 req/s` on 8 GB RAM, no JVM or DB | Lightweight Go binary + built-in Web Console + Oracle/SQL Server support | Mature ecosystem but high memory and operational overhead | Turnkey cloud SLA |
| **Integration Effort** | Low (local MCP server for Claude Code, Cursor, Codex, Antigravity) | Very Low (`npm install`, runs identically in Node, Workers & browsers) | Very Low (single Rust binary + prebuilt `.idx` shards from GHCR) | Low (guided Web Console for schema mapping and CDC monitoring) | High (JVM/OpenSearch/Kafka tuning) | Low (high per-request or per-table cloud billing) |
| **License** | `MIT` | `MIT` | `MIT` | `Apache-2.0` | `Apache-2.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `xintu1314/screenbench` (`★ 366`, `55 forks`, `28★/d`, `MIT`, `stars_today=not_measured`), `antfu/sketch-svg-match` (`★ 367`, `17 forks`, `92★/d`, `MIT`, `stars_today=not_measured`), `marselnenaj/tachyon` (`★ 374`, `35 forks`, `94★/d`, `MIT`, `stars_today=not_measured`), and `motease/tibridge-ce` (`★ 387`, `17 forks`, `43★/d`, `Apache-2.0`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **45-person full-stack, data engineering, and geospatial AI team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Infra / API / License Spend | Monthly Ops & Rework Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Metered commercial geocoding APIs + commercial CDC licenses + multi-screen UI rework)** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | — (Baseline) |
| **Path B (64GB OpenSearch Photon cluster + managed Kafka/Debezium pipeline)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | Saves `$7,250.00/mo` (`-74.74%`) |
| **Path C (Hybrid OSS: `ScreenBench` MCP + `sketch-svg-match` + `Tachyon` 8GB node + `TiBridge CE`)** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **Saves `$9,400.00/mo` (`-96.91%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: Commercial Geo API & UI Rework", "category": "SaaS & Cloud Infra", "cost": 5400 },
      { "path": "Path A: Commercial Geo API & UI Rework", "category": "Engineering Labor", "cost": 4300 },
      { "path": "Path B: Heavy Photon & Kafka Stack", "category": "SaaS & Cloud Infra", "cost": 1680 },
      { "path": "Path B: Heavy Photon & Kafka Stack", "category": "Engineering Labor", "cost": 770 },
      { "path": "Path C: Open-Source Stack (R1144)", "category": "SaaS & Cloud Infra", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1144)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer UI, geo & CDC TCO by 96.91% ($9,700 to $300)",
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

- [ ] **Multi-Screen Design Tokens & DOM Annotation (`ScreenBench`)**: Connect `xintu1314/screenbench` (`MIT`) via local MCP to Claude Code and Cursor so agents inherit multi-screen design tokens and receive exact Click-to-Annotate DOM selectors during UI revisions.
- [ ] **Official SVG Icon Verification Gate (`sketch-svg-match`)**: Run `antfu/sketch-svg-match` (`MIT`) in CI/CD or agent post-processing to match sketched/generated icons against verified vendor SVG packs, blocking hand-drawn LLM `<path>` hallucinations.
- [ ] **Read-Only `.idx` Shards for High-QPS Geocoding (`Tachyon`)**: Deploy `marselnenaj/tachyon` (`MIT`) with read-only memory-mapped `.idx` shards from GHCR behind your internal API gateway, replacing JVM-heavy `Photon` nodes while maintaining 100% API compatibility.
- [ ] **Least-Privilege Log-Based CDC (`TiBridge CE`)**: Provision dedicated read-only + binlog/redo-log accounts when configuring `motease/tibridge-ce` (`Apache-2.0`) across Oracle, SQL Server, MySQL, PostgreSQL, and TiDB, and apply column-level PII masking rules in the web console.
