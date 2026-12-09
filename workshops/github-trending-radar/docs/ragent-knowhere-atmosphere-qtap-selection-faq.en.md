# Production Java Agentic RAG (`nageoffer/ragent`), Hierarchy-Preserving Progressive Document Memory (`Ontos-AI/knowhere`), 12-Adapter Portable JVM Agent Runtime (`Atmosphere/atmosphere`) & Linux eBPF Pre-TLS Traffic Auditor (`qpoint-io/qtap`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Decision & Selection Guide (GitHub Trending AI Radar `2026-12-09` Night Round 10 / Cumulative Round `R1118`)
> **Covered Repositories**: [`nageoffer/ragent`](https://github.com/nageoffer/ragent) (**`★ 4,567`**, `946 forks`, `Apache-2.0`, Java: production-grade Java Agentic RAG platform covering 4-way parallel hybrid retrieval [vector, keyword, knowledge graph, and web search with deduplication, RRF fusion, and reranking], tree-structured intent routing, AgentScope MCP tool discovery, first-token latency probing with circuit-breaker fallback, and Redis fair queuing) · [`Ontos-AI/knowhere`](https://github.com/Ontos-AI/knowhere) (**`★ 4,303`**, `343 forks`, `Apache-2.0`, Python: document intelligence and retrieval infrastructure that turns complex files into persistent, navigable agent memory via native heading hierarchy reconstruction, **agenda/divider-aware PowerPoint section tree building**, **progressive ingestion [`ingestion_mode=progressive` publishing a readable baseline immediately while enriching asynchronously]**, and API-exposed corpus navigation tools) · [`Atmosphere/atmosphere`](https://github.com/Atmosphere/atmosphere) (**`★ 3,843`**, `765 forks`, `Apache-2.0`, Java: real-time portable JVM agent runtime for Spring Boot and Quarkus where one `@Agent` class runs across **12 runtime adapters [including Spring AI and LangChain4j]**, featuring WebSocket/SSE/gRPC/WebTransport streaming, **thread-free durable HITL approvals [hibernating without holding a thread]**, `@AgentScope` cost ceilings/PII rewriting/kill switches, and native MCP [`2026-07-28` spec] + A2A endpoints) · [`qpoint-io/qtap`](https://github.com/qpoint-io/qtap) (**`★ 1,466`**, `59 forks`, `Apache-2.0`, C: Linux kernel eBPF agent that attaches to TLS/SSL functions to capture unencrypted payloads before encryption and after decryption out-of-band with zero code changes or CA certificate installation)
> **Core Enterprise Scenarios**: Enterprise Java engineering, knowledge management, and SecOps teams face four recurring bottlenecks: **① Naive fixed-size chunking destroys the section hierarchy of enterprise PowerPoint decks and complex PDFs while blocking ingestion pipelines for tens of minutes; ② Java backend teams lack a battle-tested Agentic RAG stack with 4-way RRF retrieval, first-token circuit breaking, and Redis fair queuing; ③ Implementing human-in-the-loop (HITL) approvals in JVM services often blocks threads, while switching between Spring AI and LangChain4j requires rewriting agent endpoints; ④ Auditing outbound HTTPS traffic from AI agents for PII leaks or debugging malformed 3rd-party API payloads via MITM proxies breaks TLS certificate pinning**. Modeled after [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide provides a 4-tier integration architecture, horizontal selection matrix, and closed-form FinOps TCO analysis for a 40-person team.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **When turning complex PowerPoint decks and unstructured PDFs into hierarchy-preserving, navigable agent memory with instant progressive ingestion (`ingestion_mode=progressive`)** ➔ Choose **[`Ontos-AI/knowhere`](https://github.com/Ontos-AI/knowhere) (`★ 4,303`, `343 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `Knowhere` reconstructs native document headings and PowerPoint agenda/divider hierarchies, publishes an immediate readable baseline (`ingestion_mode=progressive`) while enriching visual elements in the background, and exposes corpus navigation tools directly to agents.
2. **When building a production Java Agentic RAG platform with 4-way hybrid retrieval (vector + keyword + graph + web), AgentScope MCP tools, and Redis fair queuing** ➔ Choose **[`nageoffer/ragent`](https://github.com/nageoffer/ragent) (`★ 4,567`, `946 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `Ragent` gives Java teams a complete pipeline—query rewriting, tree intent routing, RRF + reranking, first-token health probes with automatic model fallback, and Redis distributed concurrency protection.
3. **When shipping portable `@Agent` services on the JVM (Spring Boot / Quarkus) across 12 AI frameworks with thread-free durable HITL hibernation and native MCP/A2A endpoints** ➔ Choose **[`Atmosphere/atmosphere`](https://github.com/Atmosphere/atmosphere) (`★ 3,843`, `765 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `Atmosphere` streams tokens over WebSocket/SSE/gRPC/WebTransport, hibernates pending human approvals to disk without holding JVM threads, enforces `@AgentScope` PII rewriting and cost ceilings, and exposes the same `@Agent` over browser endpoints, MCP (`2026-07-28`), and A2A.
4. **When auditing unencrypted HTTPS payloads sent by AI agents or debugging 3rd-party API failures out-of-band without MITM certificates** ➔ Choose **[`qpoint-io/qtap`](https://github.com/qpoint-io/qtap) (`★ 1,466`, `59 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: `Qtap` uses Linux eBPF to hook TLS/SSL library functions inside the kernel before encryption and after decryption, giving SecOps and developers full visibility into raw payloads with zero application changes.

---

## 2. 🎯 Architect & Customer Q&A (Deep Architectural Breakdown)

### Q1: How do we choose between this all-`Apache-2.0` open-source 4-pillar stack (Path C), Cloud Managed PaaS (Azure AI Document Intelligence + Azure AI Search + Azure Spring Apps, Path B), and metered document APIs + custom JVM glue + MITM proxies (Path A)?

- **4-Tier Enterprise Navigable Document Memory, Java Agentic RAG, Portable JVM Runtime & eBPF Audit Reference Architecture (Path C)**:
  1. **Progressive Document Hierarchy & Navigation Layer ➔ `Ontos-AI/knowhere`**: Parses PPT decks and PDFs along native hierarchies (`ingestion_mode=progressive`) and serves corpus navigation tools.
  2. **Java 4-Way Hybrid Agentic RAG Layer ➔ `nageoffer/ragent`**: Executes intent routing, 4-way RRF + rerank retrieval, AgentScope MCP calls, and Redis fair queuing.
  3. **Portable JVM Streaming, Durable HITL & Governance Layer ➔ `Atmosphere/atmosphere`**: Hosts `@Agent` services across 12 runtime adapters with thread-free HITL hibernation, PII redaction, and MCP/A2A exposure.
  4. **Out-of-Band Kernel eBPF TLS Audit Layer ➔ `qpoint-io/qtap`**: Captures pre-encrypted outbound LLM/MCP traffic in the Linux kernel to verify zero PII leakage.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Document Intelligence + Azure AI Search + Azure Spring Apps** when serverless per-page document billing and zero cluster administration are prioritized (`$2,380.00/mo` for a 40-person team).
- **When to choose the Open-Source 4-Pillar Stack (Path C)?**
  - Choose **Path C** when your Java and platform teams want **100% `Apache-2.0` self-hosted document hierarchy memory, 4-way hybrid Java RAG, portable 12-adapter JVM agents with thread-free HITL, and zero-cert eBPF TLS auditing**, reducing 40-person monthly TCO from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (net savings **`-$9,210.00/mo`**, **`-96.95%`**).

### Q2: How do we integrate these four projects end-to-end in production?

1. **Step 1: Ingest enterprise slide decks and manuals via `Ontos-AI/knowhere`**:
   - Enable `ingestion_mode=progressive` so newly uploaded PowerPoint decks and PDFs are immediately searchable while vision-model hierarchy enrichment finishes asynchronously.
2. **Step 2: Wire `nageoffer/ragent` and `Atmosphere/atmosphere` in Spring Boot / Quarkus**:
   - Use `ragent` for 4-way hybrid retrieval and Redis fair queuing, and expose the service via `Atmosphere`'s `@Agent` with durable HITL approvals, `@AgentScope` cost caps, and MCP/A2A endpoints.
3. **Step 3: Attach `qpoint-io/qtap` on Linux worker nodes**:
   - Run `qtap` out-of-band to verify that `Atmosphere`'s PII rewriting strips all sensitive fields before requests hit external LLM APIs.

### Q3: What are the critical security and operational guardrails when adopting these four projects?

- **Architect Guardrails**:
  1. **Restrict access to `qpoint-io/qtap` pre-TLS capture streams and mask auth headers**: Because `qtap` intercepts raw plaintext before TLS encryption, route its output strictly to encrypted SecOps storage and mask `Authorization` / API key headers.
  2. **Always enable `@AgentScope` cost ceilings and admin kill switches in `Atmosphere/atmosphere`**: Prevent runaway multi-turn loops across WebSocket, MCP, and A2A clients by enforcing per-session token ceilings.
  3. **Configure first-token timeout probes in `nageoffer/ragent`**: Use `ragent`'s built-in first-packet probe to fail over automatically when primary LLM endpoints experience TTFT spikes.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Reference Architecture + Sequence Flow)

![Night Round 10 (R1118) ragent + knowhere + Atmosphere + qtap Architecture](../../../assets/github-ai-radar-2026-12-09-r10-r1118-ragent-knowhere-atmosphere-qtap.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Java Agentic RAG, Navigable Doc Memory, JVM Runtime & eBPF Audit Selection"] --> B{"What is your primary Java backend, document RAG, or observability bottleneck?"}
    B -- "Serverless per-page cloud parsing & zero cluster ops" --> C["Select Cloud Managed PaaS<br/>(Azure Document Intelligence + AI Search + Spring Apps)"]
    B -- "Java team needs 4-way hybrid RAG, tree intent routing, TTFT circuit breaker & Redis fair queue" --> D["Select nageoffer/ragent<br/>(Apache-2.0 · ★4,567 · Production Java Agentic RAG + AgentScope MCP)"]
    B -- "PPT decks & complex PDFs lose hierarchy in naive chunking; need progressive navigable memory" --> E["Select Ontos-AI/knowhere<br/>(Apache-2.0 · ★4,303 · Agenda-Aware PPT Hierarchy + progressive Ingestion)"]
    B -- "Spring/Quarkus needs 1 @Agent across 12 adapters, thread-free durable HITL & MCP/A2A" --> F["Select Atmosphere/atmosphere<br/>(Apache-2.0 · ★3,843 · Portable JVM Runtime + Durable HITL + PII Guard)"]
    B -- "Need zero-cert, out-of-band plaintext inspection of outbound HTTPS agent API traffic" --> G["Select qpoint-io/qtap<br/>(Apache-2.0 · ★1,466 · Linux Kernel eBPF Pre-TLS Traffic Capture & Audit)"]
```

### 3.2 End-to-End Enterprise Integration Reference Architecture

```mermaid
flowchart LR
    subgraph DocMem["1. Progressive Navigable Doc Memory"]
        KNO["Ontos-AI/knowhere (Apache-2.0 · ★4.3k)<br/>PPT Agenda Tree · progressive Ingestion · Nav API"]
    end

    subgraph JavaRAG["2. Java 4-Way Hybrid Agentic RAG"]
        KNO --> RAG["nageoffer/ragent (Apache-2.0 · ★4.5k)<br/>4-Way RRF+Rerank · Tree Intent · Redis Fair Queue"]
    end

    subgraph JVMRuntime["3. Portable JVM @Agent Runtime"]
        RAG --> ATM["Atmosphere/atmosphere (Apache-2.0 · ★3.8k)<br/>12 Adapters · Thread-Free Durable HITL · MCP/A2A"]
    end

    subgraph KernelAudit["4. eBPF Pre-TLS Traffic Auditor"]
        ATM --> QTP["qpoint-io/qtap (Apache-2.0 · ★1.4k)<br/>Kernel TLS Hooks · Out-of-Band PII & API Audit"]
    end
```

### 3.3 End-to-End Progressive PPT Ingestion, 4-Way Java RAG, Durable HITL & eBPF Audit Sequence

```mermaid
sequenceDiagram
    participant User as Enterprise User / Approver
    participant Kno as Ontos-AI/knowhere (Navigable Memory)
    participant Rag as nageoffer/ragent (Java Agentic RAG)
    participant Atm as Atmosphere/atmosphere (JVM @Agent Runtime)
    participant Qtp as qpoint-io/qtap (eBPF Pre-TLS Probe)

    User->>Kno: 1. Uploads complex PPT deck; knowhere publishes progressive baseline & agenda section tree
    User->>Atm: 2. Submits query & action request over WebSocket / MCP / A2A
    Atm->>Rag: 3. Dispatches via Redis fair queue for 4-way hybrid retrieval + knowhere corpus navigation
    Rag-->>Atm: 4. Sensitive action triggered; Atmosphere hibernates state without holding a JVM thread
    User->>Atm: 5. Approver resumes run via REST; Atmosphere rewrites PII and streams response
    Qtp-->>User: 6. Kernel eBPF probe verifies outbound TLS payload contains zero unredacted PII
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source Peers vs. Cloud PaaS vs. Commercial SaaS)

| Comparison Dimension | `nageoffer/ragent` (`★ 4,567`) | `Ontos-AI/knowhere` (`★ 4,303`) | `Atmosphere/atmosphere` (`★ 3,843`) | `qpoint-io/qtap` (`★ 1,466`) | Cloud Managed PaaS (Azure Doc Intel + AI Search + Spring) | Metered Doc APIs + Custom JVM Glue + MITM Proxy (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Full-lifecycle Java Agentic RAG & concurrency protection platform | Hierarchy-preserving, progressive document memory engine | Portable 12-adapter JVM agent runtime with durable HITL | Linux eBPF agent capturing pre-encrypted TLS payloads | Managed cloud document OCR, hybrid search & Spring hosting | Per-page parsing APIs + thread-blocking HITL + fragile MITM proxies |
| **Key Verified Metrics** | **`★ 4,567`; 4-way RRF + TTFT probe + Redis fair queue** | **`★ 4,303`; PPT agenda hierarchy + `progressive` mode** | **`★ 3,843`; 12 runtime SPIs + thread-free HITL + MCP/A2A** | **`★ 1,466`; zero-cert kernel eBPF TLS plaintext capture** | 99.9% SLA, zero self-hosted vector/kernel maintenance | High per-page parsing bills, broken TLS pinning from MITM certs |
| **Best-Fit Scenario** | Enterprise Java knowledge bases & high-concurrency RAG | Ingesting executive slide decks & complex hierarchical PDFs | Spring Boot / Quarkus agents needing HITL & framework portability | Out-of-band PII egress auditing & 3rd-party API debugging | Cloud-first teams wanting serverless document extraction | Legacy Java teams chunking PPTs blindly & debugging blind TLS errors |
| **License** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | Commercial Cloud PaaS (metered by page / index / vCPU) | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **Combined 4-Pillar Stack: `$290.00/mo`** (`$58.00` VPC/local nodes + `2.32h` ops) | Included at left (`Apache-2.0` eliminates per-page fees) | Included at left (`Apache-2.0` protects JVM investments) | Included at left (`Apache-2.0` zero-overhead eBPF audit) | **`$2,380.00/mo`** (`$1,620.00` cloud + `7.6h` ops) | **`$9,500.00/mo`** (`$5,300.00` API/APM + `42.0h` debug rework) |

---

## 5. 🧪 Quantitative Enterprise ROI / FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Data Provenance & Quantitative Transparency**:
> - **Primary Measured Evidence (`measured`)**: All four `Apache-2.0` repositories are verified via GitHub REST API: `nageoffer/ragent` (`★ 4,567`, `946 forks`, `Apache-2.0`), `Ontos-AI/knowhere` (`★ 4,303`, `343 forks`, `Apache-2.0`), `Atmosphere/atmosphere` (`★ 3,843`, `765 forks`, `Apache-2.0`), and `qpoint-io/qtap` (`★ 1,466`, `59 forks`, `Apache-2.0`). Because they are not on today's Daily Trending HTML page, their 24h `stars_today` is strictly marked **`not_measured`**.
> - **Upstream Reported Claims (`anonymized_reported`, `independently_reproduced=false`)**: `Ontos-AI/knowhere`'s `ingestion_mode=progressive` and PowerPoint agenda tree parsing, plus `Atmosphere/atmosphere`'s 12 runtime SPI adapters and MCP `2026-07-28` support, are cited from their upstream documentation.
> - **Architect Parametric FinOps Model (`synthetic`, `independently_reproduced=false`)**: The **40-person enterprise Java backend, document RAG, and SecOps team** (`$100.00/h` loaded engineering rate) monthly TCO comparison is computed from closed-form equations and verified in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Metered Document API & APM SaaS Spend | Monthly PPT Chunking Rework, Thread-Blocked HITL & TLS Debug Hours | Labor Cost (`$100.00/h`) | **Monthly Total Cost (TCO)** | **Annual Total Cost (TCO)** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Metered Doc-Parse APIs + Custom JVM Glue + Intrusive MITM Proxy** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure Doc Intel + AI Search + Spring`)** | `$1,620.00` | `7.6h` | `$760.00` | **`$2,380.00`** | `$28,560.00` | `-$7,120.00/mo` (`-74.95%`) |
| **Path C: Open-Source 4-Pillar Stack (`ragent` + `knowhere` + `Atmosphere` + `qtap`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **【`knowhere` Progressive Ingestion & PPT Hierarchy Validation】** Have you enabled `ingestion_mode=progressive` in `Ontos-AI/knowhere` so large slide decks and manuals publish a readable baseline immediately while background enrichment runs?
- [ ] **【`ragent` Redis Fair Queuing & First-Token Circuit Breaking】** Are Redis distributed concurrency limits and TTFT health probes active in `nageoffer/ragent` to protect downstream LLM endpoints during traffic spikes?
- [ ] **【`Atmosphere` Thread-Free Durable HITL & `@AgentScope` Ceilings】** Have you configured `Atmosphere/atmosphere` to hibernate HITL approvals to persistent storage and enforced `@AgentScope` cost ceilings and PII rewriting?
- [ ] **【`qtap` eBPF Plaintext Capture RBAC & Token Redaction】** Is `qpoint-io/qtap` telemetry restricted to SecOps audit pipelines with automatic masking of `Authorization` headers and bearer tokens?
