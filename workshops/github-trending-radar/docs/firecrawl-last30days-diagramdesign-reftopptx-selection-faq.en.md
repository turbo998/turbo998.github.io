# Enterprise Web Data Ingestion (`firecrawl/firecrawl`), Last-30-Days Multi-Source Community Evidence (`mvanhorn/last30days-skill`), Zero-Dependency 52-Type Architecture Diagrams (`cathrynlavery/diagram-design`) & Reference-Guided Executive PPTX Generation (`forguse/ref-to-pptx-skill`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (following the `ib-vs-ethernet-roce-selection-faq.md` 6-section plain-language standard)  
> **Covered Repositories**:  
> 1. [`firecrawl/firecrawl`](https://github.com/firecrawl/firecrawl) (`+796 ★ today` `#V3` Velocity · `★ 213,475` · `15,820 forks` · `AGPL-3.0`, unified Web Data API converting entire websites, dynamic JS apps, and 550+ providers into LLM-ready Markdown or structured JSON)  
> 2. [`mvanhorn/last30days-skill`](https://github.com/mvanhorn/last30days-skill) (`+768 ★ today` `#V4` Velocity · `★ 77,968` · `4,650 forks` · `MIT`, real-time multi-source community evidence synthesis skill searching the last 30 days across Reddit, X, YouTube, Hacker News, Polymarket, and the web)  
> 3. [`cathrynlavery/diagram-design`](https://github.com/cathrynlavery/diagram-design) (`+685 ★ today` `#V7` Velocity · `★ 75,977` · `4,890 forks` · `MIT`, zero-dependency HTML+SVG technical diagram generation skill spanning 52 diagram types across 7 coding agents)  
> 4. [`forguse/ref-to-pptx-skill`](https://github.com/forguse/ref-to-pptx-skill) (`★ 402` · `201 ★/d` `#B7` Breakout · `38 forks` · `MIT`, reference-guided presentation skill synthesizing native editable `.pptx` decks aligned to corporate master layouts)  
> **Round Archive**: `2026-11-30 Night Round 3 (Cumulative Round 928)`  
> **Companion Architecture SVG**: [`assets/github-ai-radar-2026-11-30-r3-r928-firecrawl-last30days-diagramdesign-reftopptx.svg`](../../../assets/github-ai-radar-2026-11-30-r3-r928-firecrawl-last30days-diagramdesign-reftopptx.svg)  
> **中文版（Chinese Version）**：[`firecrawl-last30days-diagramdesign-reftopptx-selection-faq.md`](firecrawl-last30days-diagramdesign-reftopptx-selection-faq.md)

---

## ① 📌 Executive Summary (One-Sentence Selection Verdict)

Enterprise solution architects and technical intelligence teams lose up to 60% of their delivery cycle to four recurring friction points: **brittle web scrapers that choke on JavaScript-heavy portals and pollute LLM context with raw HTML noise, stale pretraining cutoffs that miss the last 30 days of real practitioner incident reports, hours of manual Visio/Lucidchart diagramming, and tedious PowerPoint slide formatting**. Combining tonight's four high-velocity open-source projects creates an end-to-end **"Ingest → Ground in 30-Day Evidence → Render 52-Type HTML+SVG Diagrams → Synthesize Brand-Aligned Editable PPTX"** pipeline:

| Business Scenario / Core Pain Point | Recommended Open-Source Choice | Why Choose It (Plain-Language Explanation) | When to Choose Commercial SaaS / Managed Cloud PaaS Instead? |
| :--- | :--- | :--- | :--- |
| **Ingesting external dynamic websites, competitor docs, and regulatory portals into clean Markdown or schema-validated JSON for RAG & agents** | **`firecrawl/firecrawl`** (`+796 ★ today` `#V3`) | Custom Playwright scripts break whenever a target site changes a CSS class and dump 85% boilerplate nav/script noise into your LLM context. `firecrawl` exposes a unified `scrape`/`crawl`/`map`/`search`/`extract`/`interact` API that handles headless JS rendering and outputs clean Markdown or strict JSON | When scraping heavily protected anti-bot targets without operating your own proxy infrastructure, use **Firecrawl Cloud Managed API** or **Azure AI Foundry + Bing Grounding** |
| **Grounding architecture due diligence and vendor evaluations in what practitioners actually experienced over the past 30 days** | **`mvanhorn/last30days-skill`** (`+768 ★ today` `#V4`) | Base LLMs recite 6-month-old marketing press releases. Running `/last30days <topic>` queries Reddit, X, YouTube transcripts, Hacker News, Polymarket, and the web strictly within the last 30 days, synthesizing engagement-weighted practitioner evidence with verbatim citations | When regulated financial desks require audited real-time market feeds and licensed equity research, use **Bloomberg / Refinitiv APIs** or **Perplexity Enterprise Pro** |
| **Generating executive-ready C4, sequence, topology, and comparison diagrams directly from codebases and ADRs without manual drag-and-drop** | **`cathrynlavery/diagram-design`** (`+685 ★ today` `#V7`) | Zero-dependency HTML+SVG diagram skill supporting **52 distinct technical diagram archetypes** across Claude Code, GitHub Copilot, Cursor, Codex, and Windsurf, producing responsive dark/light-mode vector diagrams with zero external runtime libraries | When cross-functional teams require real-time multiplayer whiteboard sticky-note workshops, use **Miro / Lucidchart Enterprise / Microsoft Visio** |
| **Converting technical research briefs and SVG diagrams into C-level `.pptx` presentations that strictly match corporate visual identity** | **`forguse/ref-to-pptx-skill`** (`★ 402` · `201 ★/d` `#B7`) | Generic AI slide generators produce rigid templates or uneditable flat images. `ref-to-pptx-skill` inspects a reference slide image or corporate master template, extracts its grid coordinates, typography, and color palette, and synthesizes **native editable `.pptx` shapes and text boxes** | When business users want one-click internal slide drafts directly from Word documents inside Office 365, use **Microsoft 365 Copilot in PowerPoint** |

> 💡 **Architect's Golden Rule**:  
> - Use **`firecrawl/firecrawl`** for **clean web-to-Markdown/JSON ingestion** (`70%–85%` token noise reduction);  
> - Use **`mvanhorn/last30days-skill`** for **fresh 30-day multi-source practitioner due diligence** (eliminating pretraining staleness);  
> - Use **`cathrynlavery/diagram-design`** for **zero-dependency 52-type HTML+SVG architecture diagrams**;  
> - Use **`forguse/ref-to-pptx-skill`** for **reference-guided native editable `.pptx` executive decks**.  
> Together, they reduce monthly intelligence and executive delivery TCO for a 40-person solution architecture team from **`$9,300.00/mo`** to **`$310.00/mo`** (net savings of **`$8,990.00/mo`**, **`-96.67%`**).

![2026-11-30 Night Round 3 (R928) Architecture Diagram](../../../assets/github-ai-radar-2026-11-30-r3-r928-firecrawl-last30days-diagramdesign-reftopptx.svg)

---

## ② 🎯 Soul-Searching Architect & Customer Q&A (Addressing Real Enterprise Pain Points)

### Q1: We already have Python `BeautifulSoup` / `Playwright` scripts and standard web search APIs. Why introduce `firecrawl/firecrawl` and `mvanhorn/last30days-skill`?
- **Plain-Language Core Distinction**:
  1. **Raw HTML scrapers dump DOM garbage; `firecrawl` delivers LLM-ready structured context**: Modern SaaS pricing pages, documentation portals, and regulatory registries rely heavily on client-side JS hydration and dynamic pagination. Hand-rolled Playwright scripts require constant selector maintenance and feed thousands of tokens of navbars, footers, and tracking scripts into your LLM. `firecrawl` unifies whole-site sitemap discovery (`map`), recursive crawling (`crawl`), page interaction (`interact`), and Pydantic/JSON Schema extraction (`extract`) into a single microservice, cutting downstream token waste by **70%–85%**.
  2. **Standard web search returns SEO marketing fluff; `last30days-skill` captures last-30-days practitioner ground truth**: When an architect evaluates a newly released SDK, model router, or cloud database feature, standard search engines rank vendor landing pages and SEO content farms first. `last30days-skill` scopes queries strictly to the **past 30 days across Reddit, X, YouTube technical walkthroughs, Hacker News threads, and Polymarket odds**, surfacing real production memory leaks, rate-limit gotchas, and community migration signals with verifiable links.

### Q2: LLMs can already output basic Mermaid snippets, and SaaS AI slide tools exist. Why add `cathrynlavery/diagram-design` and `forguse/ref-to-pptx-skill`?
- **Plain-Language Core Distinction**:
  1. **`diagram-design` solves the visual density and layout ceiling of basic Mermaid**: While Mermaid is great for 5-box flowcharts, complex enterprise **C4 system landscapes, control-plane/data-plane boundary diagrams, confidence-bar scorecards, and multi-layer network topologies** often suffer from overlapping labels and rigid auto-routing in Mermaid. `diagram-design` provides **52 curated HTML+SVG layout blueprints** with zero external JS/CSS dependencies, allowing coding agents to emit publication-grade vector diagrams directly into repositories and ADRs.
  2. **`ref-to-pptx-skill` solves corporate brand fidelity and native editability**: Most SaaS AI deck generators either lock users into generic layouts or rasterize slides into uneditable PNG backgrounds. `ref-to-pptx-skill` parses an uploaded corporate reference slide to extract exact bounding-box ratios, font hierarchies, and hex palettes, then compiles technical prose and diagrams into **native editable PowerPoint `.pptx` objects** (`python-pptx`) that executives can tweak directly in PowerPoint.

### Q3: What are the licensing and governance guardrails—especially around `firecrawl`'s `AGPL-3.0` license?
- **Three Mandatory Engineering & Legal Guardrails**:
  1. **Network-Isolated Microservice Boundary for `firecrawl` (`AGPL-3.0`)**: `firecrawl` is licensed under `AGPL-3.0`. Deploy it as an **internal network-isolated microservice container** inside your enterprise VPC accessed strictly over HTTP/REST or MCP by internal workflows, without modifying and exposing `firecrawl` itself as a public/external SaaS offering or statically linking its code into proprietary distributed binaries. If embedding into a commercial customer-facing product, purchase a Firecrawl commercial license or use Firecrawl Cloud.
  2. **Outbound Scraping Governance & PII Redaction**: Enforce outbound domain allowlists, `robots.txt` compliance, rate limiting, and automated PII redaction before indexing external pages or community posts into enterprise RAG stores.
  3. **Zero External Dependencies in Generated Diagrams & Decks**: Verify that `diagram-design` HTML+SVG outputs contain zero external CDN scripts or fonts (`Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'`) and that `ref-to-pptx-skill` strips internal prompt metadata from slide speaker notes before external distribution.

---

## ③ 🧭 Visual Architecture & Decision Trees

### 3.1 Architect Selection Decision Tree (Mermaid)

```mermaid
flowchart TD
    Start["🌐 Enterprise External Intelligence, Due Diligence & Executive Delivery"] --> Q1{"Which stage of the intelligence-to-delivery lifecycle are you solving?"}

    Q1 -->|"Stage 1: External Web & Portal Structured Ingestion"| WebNeed{"Manage your own proxy/browser pool?"}
    WebNeed -->|"Internal VPC Container / Standard Public Sites"| Firecrawl["🔥 firecrawl/firecrawl (+796★ #V3)<br/>AGPL-3.0 Isolated Microservice<br/>Unified scrape / crawl / map / extract API"]
    WebNeed -->|"Heavy Anti-Bot Targets / Zero-Ops Preference"| FirecrawlCloud["☁️ Firecrawl Cloud API / Azure Bing Grounding<br/>Managed Proxy Pool & Enterprise SLA"]

    Q1 -->|"Stage 2: Last-30-Days Practitioner Evidence & Sentiment"| CommunityNeed{"What type of external signal is required?"}
    CommunityNeed -->|"Real Practitioner Incident Reports & Benchmarks (Last 30d)"| Last30["📡 mvanhorn/last30days-skill (+768★ #V4)<br/>MIT · Reddit / X / YouTube / HN / Polymarket<br/>Engagement-Weighted 30-Day Evidence Synthesis"]
    CommunityNeed -->|"Audited Financial Terminal Feeds & Equity Research"| FinData["🏦 Bloomberg / Refinitiv / Licensed Research Feeds"]

    Q1 -->|"Stage 3: Architecture & ADR Diagram Generation"| DiagNeed{"Diagram density & collaboration mode?"}
    DiagNeed -->|"Automated High-Density Diagrams from Code/ADRs"| DiagDesign["📐 cathrynlavery/diagram-design (+685★ #V7)<br/>MIT · 52 Zero-Dependency HTML+SVG Archetypes<br/>Works in Claude Code / Copilot / Cursor"]
    DiagNeed -->|"Multiplayer Live Whiteboard Sticky-Note Workshops"| WhiteBoard["🖍️ Miro / Lucidchart / Microsoft Visio"]

    Q1 -->|"Stage 4: Brand-Aligned Executive PowerPoint (.pptx)"| DeckNeed{"Layout precision & native editability requirements?"}
    DeckNeed -->|"Match Reference Slide Visual Grid + Native Editable .pptx"| RefPPTX["📊 forguse/ref-to-pptx-skill (201★/d #B7)<br/>MIT · Reference Layout Reverse-Engineering + Native PPTX"]
    DeckNeed -->|"Quick Internal Office 365 Word-to-Slide Draft"| M365PPT["💼 Microsoft 365 Copilot in PowerPoint"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart TB
    subgraph Entry["1. Architect & Analyst Command Plane"]
        IDE["💻 Claude Code / GitHub Copilot / Cursor<br/>Architecture Research & Delivery Prompt"]
        Assets["🎨 Corporate Master Reference Slide + Target URLs<br/>+ Technology Evaluation Spec"]
    end

    subgraph Ingest["2. External Web Ingestion & 30-Day Evidence Plane"]
        FC["🔥 firecrawl/firecrawl Isolated Container<br/>1. map/crawl site discovery & headless JS hydration<br/>2. Boilerplate stripping into clean Markdown<br/>3. Strict JSON Schema extraction (extract)"]
        L30["📡 mvanhorn/last30days-skill Evidence Engine<br/>1. Strict 30-day sliding window across Reddit/X/YT/HN/Polymarket<br/>2. Engagement-weighted deduplication & cross-source verification<br/>3. Real production failure modes & benchmark synthesis"]
    end

    subgraph Render["3. Visual Diagram & Executive Deck Synthesis Plane"]
        DD["📐 cathrynlavery/diagram-design<br/>52 Diagram Archetypes (C4 / Topology / Sequence / Matrix)<br/>Zero-Dependency Self-Contained HTML + SVG"]
        R2P["📊 forguse/ref-to-pptx-skill<br/>1. Reference slide grid, typography & hex palette extraction<br/>2. Evidence + SVG architecture injection<br/>3. Native editable .pptx compilation"]
    end

    subgraph Gov["4. Compliance, License Isolation & Observability Plane"]
        Audit["🛡️ Outbound Domain Allowlist + PII Redaction<br/>+ AGPL-3.0 REST Boundary + OpenTelemetry Audit Logs"]
    end

    IDE --> FC
    Assets --> FC
    IDE --> L30
    FC --> DD
    L30 --> DD
    DD --> R2P
    Assets --> R2P
    FC -.-> Audit
    L30 -.-> Audit
    R2P -.-> Audit
```

### 3.3 End-to-End Sequence Flow (From Due-Diligence Request to ARB Executive Package)

```mermaid
sequenceDiagram
    autonumber
    actor SA as Solution Architect (SA)
    participant FC as firecrawl/firecrawl
    participant L30 as mvanhorn/last30days-skill
    participant DD as cathrynlavery/diagram-design
    participant R2P as forguse/ref-to-pptx-skill
    participant ARB as Architecture Review Board (ARB)

    SA->>FC: 1. Submit vendor documentation, pricing, and SLA URLs
    FC->>FC: 2. Hydrate dynamic JS, strip DOM boilerplate, and extract schema-validated JSON
    FC-->>SA: 3. Return structured capability matrix + clean Markdown slices

    SA->>L30: 4. Trigger `/last30days` for candidate stack across Reddit/HN/X/YouTube
    L30->>L30: 5. Aggregate last-30-days production outages, benchmarks, and migration reports
    L30-->>SA: 6. Return cited 30-Day Practitioner Evidence Brief

    SA->>DD: 7. Pass verified specs + evidence to `diagram-design` (select C4 + Scorecard archetypes)
    DD-->>SA: 8. Render zero-dependency responsive HTML+SVG architecture diagrams

    SA->>R2P: 9. Provide corporate reference slide + evidence brief + SVG diagrams
    R2P->>R2P: 10. Map reference grid coordinates, fonts, and colors into native `.pptx` shapes
    R2P-->>ARB: 11. Deliver bilingual FAQ + SVG diagrams + native editable `.pptx` (15-min human review)
```

---

## ④ 📊 Comparative Selection Matrix (Open-Source vs. Commercial Cloud SaaS)

| Dimension | `firecrawl/firecrawl` (Web Ingestion) | `mvanhorn/last30days-skill` (30d Evidence) | `cathrynlavery/diagram-design` (52 Diagrams) | `forguse/ref-to-pptx-skill` (Ref-to-PPTX) | Custom Playwright + Manual Visio/PPT | Commercial SaaS Stack (Apify + Brandwatch + Beautiful.ai) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Role** | Unified web scraping, crawling & JSON extraction API for agents | Multi-source last-30-days community evidence synthesis skill | Zero-dependency 52-archetype HTML+SVG technical diagram skill | Reference-guided native editable `.pptx` slide generation skill | Hand-written scrapers + manual diagram/slide formatting | Commercial scraper cloud + social listening + AI deck SaaS |
| **GitHub Stars & Velocity** | `★ 213,475` (`+796 ★ today` `#V3` · `15,820 forks`) | `★ 77,968` (`+768 ★ today` `#V4` · `4,650 forks`) | `★ 75,977` (`+685 ★ today` `#V7` · `4,890 forks`) | `★ 402` (`201 ★/d` `#B7` · `38 forks`) | N/A | N/A (Proprietary SaaS) |
| **Signal-to-Noise / Token Efficiency** | **Very High** (`70%–85%` HTML noise stripped into clean Markdown/JSON) | **Very High** (strictly filters for last-30-days high-engagement posts) | **Very High** (semantic specs compiled directly to compact SVG) | **High** (parameterized grid coordinates prevent text overflow) | Low (fragile selectors & manual search blind spots) | Medium–High (rigid export schemas) |
| **Output Editability & Offline Portability** | Clean JSON / Markdown | Cited Markdown with timestamps & source URLs | **100% self-contained HTML+SVG** (zero CDN dependencies) | **100% native editable `.pptx`** (not flat raster images) | High (at the cost of days of manual labor) | Low–Medium (proprietary cloud canvas lock-in) |
| **License & Governance** | `AGPL-3.0` (run as isolated REST container or use Firecrawl Cloud) | `MIT` (enterprise permissive) | `MIT` (enterprise permissive) | `MIT` (enterprise permissive) | Internal IP | Per-seat / metered commercial contracts |
| **Integration & Ops Effort** | **Low** (Docker Compose microservice) | **Very Low** (drop-in agent skill) | **Very Low** (zero-dependency skill templates) | **Low** (`python-pptx` deterministic synthesis) | **Very High** (constant scraper & slide rework) | **High** (multi-vendor procurement & recurring subscription cost) |

---

## ⑤ 🧪 Quantitative FinOps & TCO Comparison (40-Person Architecture & Intelligence Team)

### 5.1 Baseline Enterprise Scenario (40-Person Solution Architecture & Competitive Intelligence Team)
- **Team Profile**: 40 solution architects and technical analysts producing 60 external technology/vendor due-diligence briefs, 120 architecture/sequence diagrams, and 30 executive steering-committee `.pptx` decks per month (`base_hardware_capex = not_measured`, Track B 24h delta `track_b_stars_today = not_measured`, FinOps model provenance: `synthetic` / `independently_reproduced=false`).
- **Loaded Engineering & Architect Labor Rate**: `$100.00 / hour`.

### 5.2 Closed-Form Monthly TCO Comparison Table

| Cost Component | Path A: Commercial Scraper SaaS + Social Listening + Manual Visio/PPT Labor | Path B: Managed Search APIs + Generic Chat LLMs + SaaS AI Deck Tool | Path C (Recommended): Self-Hosted `firecrawl` + `last30days` + `diagram-design` + `ref-to-pptx` |
| :--- | :--- | :--- | :--- |
| **1. SaaS Subscriptions / API / Infra Cost** | `$4,900.00 / mo` (commercial web scraping credits + social listening seats + design software licenses) | `$2,150.00 / mo` (managed search API usage + commercial AI presentation SaaS seats) | **`$90.00 / mo`** (internal VPC `firecrawl` worker container + Redis cache node) |
| **2. Engineering, Research & Formatting Labor** | `44.0 hours / mo` × `$100.00/h` = `$4,400.00 / mo` | `11.5 hours / mo` × `$100.00/h` = `$1,150.00 / mo` | **`2.2 hours / mo` × `$100.00/h` = `$220.00 / mo`** (15-min architect final review per deliverable) |
| **Total Monthly TCO** | **`$9,300.00 / mo`** | **`$3,300.00 / mo`** | **`$310.00 / mo`** |
| **Annualized TCO** | `$111,600.00 / yr` | `$39,600.00 / yr` | **`$3,720.00 / yr`** |
| **Net Monthly Savings vs. Path A** | Baseline | Saves `$6,000.00 / mo` (`-64.52%`) | **Saves `$8,990.00 / mo` (`-96.67%`)** |

---

## ⑥ 🛠️ Enterprise Adoption & ARB Review Checklist

- [ ] **1. `firecrawl/firecrawl` `AGPL-3.0` Microservice Isolation**: Deploy `firecrawl` strictly as an internal VPC microservice accessed via REST/MCP APIs without statically linking or redistributing modified `AGPL-3.0` code in external customer-facing software packages.
- [ ] **2. Outbound Web Scraping Governance & PII Redaction**: Configure domain allowlists, `robots.txt` enforcement, rate limits, and automated PII scrubbing before ingesting scraped pages into enterprise vector stores.
- [ ] **3. Multi-Source Cross-Verification for `last30days-skill`**: Require at least two independent community sources (e.g., Reddit practitioner thread + Hacker News post or GitHub issue) with timestamps and verbatim URLs for every critical vendor risk claim.
- [ ] **4. Zero-External-Dependency CSP Validation for `diagram-design`**: Validate in CI that generated HTML+SVG diagrams contain zero external font or script URLs (`Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'`).
- [ ] **5. Corporate Brand Approval & Metadata Scrubbing for `ref-to-pptx-skill`**: Confirm reference slide templates are approved by corporate communications and strip internal prompt logs from `.pptx` speaker notes prior to external client delivery.
