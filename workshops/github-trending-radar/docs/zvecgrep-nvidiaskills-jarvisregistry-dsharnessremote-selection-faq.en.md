# Unified Local Hybrid Search (`zvec-ai/zvec-grep`), Official NVIDIA-Verified Agent Skills & Plugins (`NVIDIA/skills`), Entra ID/OIDC Enterprise MCP & A2A Gateway (`ascending-llc/jarvis-registry`) & E2EE P2P Remote DeepSeek Harness & ACP Bridge (`liguobao/ds-harness-remote`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-07` Night Round 19 / Cumulative Round `R1083`)
> **Covered Repositories**: [`zvec-ai/zvec-grep`](https://github.com/zvec-ai/zvec-grep) (**`★ 4,400`**, `273 forks`, `Apache-2.0`, Rust: local-first workspace search CLI and agent integration `zg`, powered by [`alibaba/zvec`](https://github.com/alibaba/zvec), unifying **`ripgrep`, BM25, and local vector search [`local/potion-retrieval-32m`]** with `fuse: true` to return ranked, line-cited evidence across source code, documents, and structured data in a single tool call) · [`NVIDIA/skills`](https://github.com/NVIDIA/skills) (**`★ 4,381`**, `602 forks`, `Apache-2.0`, Python: official catalog of **NVIDIA-Verified** Agent Skills and Plugins [`docs.nvidia.com/skills`] for `Claude Code`, `Codex`, `Cursor`, and other coding agents—covering Physical AI & robotics, simulation, CUDA-X libraries, and RAG/AI Blueprints, with every skill and bundled MCP plugin **signed, scanned, and evaluated** before shipping) · [`ascending-llc/jarvis-registry`](https://github.com/ascending-llc/jarvis-registry) (**`★ 4,343`**, `665 forks`, `Apache-2.0`, Python: enterprise **MCP [SSE/Streamable HTTP] and A2A Agent Gateway & Workflow Orchestration platform** with built-in **OAuth 2.0/OIDC [`Microsoft Entra ID`, `Amazon Cognito`, `Keycloak`]**, role scopes & resource ACLs, server-wide tool kill-switches, semantic runtime skill discovery, and OpenTelemetry + Prometheus observability) · [`liguobao/ds-harness-remote`](https://github.com/liguobao/ds-harness-remote) (**`★ 4,321`**, `322 forks`, `MIT`, TypeScript: zero-public-IP **end-to-end encrypted [E2EE] P2P + TURN/Server Relay** remote access plugin for **DeepSeek Harness [DSH]**—also bridging `Codex`, `Cursor`, `Google Antigravity`, `Pi`, `OpenCode`, and `Claude Code` over **ACP [Agent Client Protocol]** across **Web, Android, HarmonyOS, iOS, DSH Go, and Linux TUI** with isolated per-client RPC streams and Remote Tool context injection)
> **Core Enterprise Scenarios**: Enterprise AI engineering teams building local code/document search, GPU/RAG workflows, governed MCP/A2A gateways, and mobile-accessible development environments face four recurring bottlenecks: **(1) regex-only search (`ripgrep`) misses conceptual matches while cloud vector databases add network latency, data-egress risk, and multi-call token overhead; (2) unverified community skills for CUDA-X, robotics simulation, and enterprise RAG lack cryptographic signatures, security scanning, and benchmark validation; (3) organizations connecting dozens of MCP servers and A2A agents lack a unified gateway with native Microsoft Entra ID / Keycloak OIDC and role-scoped ACLs; and (4) engineers want to monitor or steer long-running DeepSeek Harness, Codex, or Claude Code sessions on their office workstations from mobile/web devices without exposing public IPs**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers an end-to-end reference architecture, horizontal selection matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To unify `ripgrep`, BM25, and local vector search (`local/potion-retrieval-32m`) into one local-first CLI and agent tool (`zg`) that returns exact line citations in a single fused call** ➔ Select **[`zvec-ai/zvec-grep`](https://github.com/zvec-ai/zvec-grep) (`★ 4,400`, `273 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Powered by `alibaba/zvec`, `zg --index --embedding local/potion-retrieval-32m` builds a local `.zvec-grep/` index so agents fuse keyword (`fts`) and semantic vector queries (`fuse: true`) across source code, docs, and data without sending files off-machine.
2. **To equip `Claude Code`, `Codex`, and `Cursor` with officially signed, security-scanned, and benchmark-evaluated skills and local MCP plugins for NVIDIA RAG Blueprints, CUDA-X, and Physical AI simulation** ➔ Select **[`NVIDIA/skills`](https://github.com/NVIDIA/skills) (`★ 4,381`, `602 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Synced daily from official NVIDIA product teams, every NVIDIA Verified Skill and Plugin (bundling instructions + local MCP server) passes signing, vulnerability scanning, and automated evaluation before publication.
3. **To govern all enterprise MCP servers (SSE/Streamable HTTP) and A2A autonomous agents behind a single gateway with native `Microsoft Entra ID`, `Amazon Cognito`, or `Keycloak` OAuth 2.0/OIDC, ACLs, and semantic tool discovery** ➔ Select **[`ascending-llc/jarvis-registry`](https://github.com/ascending-llc/jarvis-registry) (`★ 4,343`, `665 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Provides zero-custom-code OIDC authentication, role scopes & resource ACLs, a separate server-wide tool kill-switch, runtime semantic search over registered MCP/A2A skills, and OpenTelemetry + Prometheus observability.
4. **To securely access local `DeepSeek Harness` sessions—plus `Codex`, `Cursor`, `Claude Code`, `Antigravity`, and `OpenCode` via ACP—from Web, Android, HarmonyOS, or iOS over E2EE P2P without a public IP** ➔ Select **[`liguobao/ds-harness-remote`](https://github.com/liguobao/ds-harness-remote) (`★ 4,321`, `322 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Connects directly to the native DSH desktop or TUI over bidirectional end-to-end encrypted P2P (with TURN and self-hosted Docker Server Relay fallback), isolating RPC streams across simultaneous clients and supporting Remote Tool context injection.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component stack (Path C), Cloud Managed PaaS (Managed AI Search + Cloud APIM OIDC + Cloud Dev Box, Path B), and Cloud Vector Clusters + Custom OIDC Proxies + Cloud GPU Desktops (Path A)?

- **Four-Layer Open-Source E2EE Remote Access, Entra ID MCP/A2A Gateway, NVIDIA Verified Skills & Local 3-Way Hybrid Search Stack (Path C)**:
  1. **Zero-Public-IP E2EE Remote Access Layer ➔ `liguobao/ds-harness-remote`**: Connects Web, Android, HarmonyOS, and iOS clients to office workstations running DeepSeek Harness and ACP-bridged coding agents.
  2. **Enterprise OIDC MCP & A2A Governance Layer ➔ `ascending-llc/jarvis-registry`**: Enforces Microsoft Entra ID / Cognito / Keycloak OIDC, role ACLs, and OpenTelemetry auditing across all internal MCP servers and A2A worker agents.
  3. **Signed Domain Skill & Local MCP Layer ➔ `NVIDIA/skills`**: Installs signed, scanned, and evaluated NVIDIA AI Blueprints, CUDA-X, and simulation plugins into coding agents.
  4. **Local `ripgrep + BM25 + Vector` Search Layer ➔ `zvec-ai/zvec-grep`**: Executes single-call fused retrieval (`fuse: true`) over local `.zvec-grep/` indexes using `local/potion-retrieval-32m`.
- **When to choose Cloud Managed PaaS (Path B)?**
  - Choose **Azure AI Search + Azure API Management (Entra ID) + Microsoft Dev Box** when your organization manages multi-terabyte cloud document corpora and operates 100% on cloud-hosted virtual desktops (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when you want **zero-egress local `ripgrep+BM25+vector` search, signed NVIDIA Verified skills, out-of-the-box Entra ID/Keycloak MCP & A2A governance, and E2EE P2P mobile/web access to local DeepSeek Harness workstations**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise engineering workflow?

1. **Stage 1 — Local Hybrid Indexing & Signed Skill Installation (`zvec-grep` + `NVIDIA/skills`)**:
   - Index repositories locally with `zg --index --embedding local/potion-retrieval-32m`, register `zg` with your coding agents (`zg --install`), and install signed `NVIDIA/skills` plugins for RAG Blueprints and GPU/simulation workflows.
2. **Stage 2 — OIDC-Governed Enterprise MCP & A2A Gateway (`ascending-llc/jarvis-registry`)**:
   - Deploy `Jarvis Registry` backed by Microsoft Entra ID or Keycloak OIDC so copilots and orchestrator agents discover and invoke internal MCP servers and A2A worker agents under strict role ACLs.
3. **Stage 3 — E2EE Multi-Device Remote Continuity (`liguobao/ds-harness-remote`)**:
   - Install `ds-harness-remote` on office DSH workstations (with a self-hosted Docker relay for strict NAT traversal) so engineers can monitor, interrupt, or steer DSH, Codex, Cursor, and Claude Code sessions from Web, Android, or HarmonyOS.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Pin `local/*` Embedding Models in `zvec-ai/zvec-grep` for Confidential Repositories**: Keep `--embedding local/potion-retrieval-32m` as the mandatory default in enterprise repos so source files and `.zvec-grep/` vector indexes never leave developer workstations.
  2. **Combine Role Scopes with `jarvis-registry`'s Server-Wide Tool Kill-Switch**: Configure OAuth 2.0/OIDC role scopes for day-to-day least-privilege access, and train SREs to use `Jarvis Registry`'s independent server-wide tool disabling switch to quarantine misbehaving downstream MCP servers instantly.
  3. **Self-Host the `ds-harness-remote` Docker Relay and Gate Remote File/Preview Permissions**: While `ds-harness-remote` uses end-to-end encryption (E2EE), enterprise deployments should self-host `apps/server` via Docker inside corporate infrastructure and explicitly scope authorized file transfers and local dev-service previews.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 19 (R1083) zvec-grep + NVIDIA Verified Skills + Jarvis Registry + DS-Harness-Remote Architecture](../../../assets/github-ai-radar-2026-12-07-r19-r1083-zvecgrep-nvidiaskills-jarvisregistry-dsharnessremote.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Local Hybrid Search, Signed NVIDIA Skills, OIDC MCP/A2A Gateway & E2EE Remote DSH Selection"] --> B{"What is your primary architectural requirement?"}
    B -- "Multi-TB cloud search index & 100% cloud-hosted virtual desktops" --> C["Select Cloud Managed PaaS<br/>(Azure AI Search + APIM OIDC + Microsoft Dev Box)"]
    B -- "Fuse ripgrep + BM25 + local vector search into one low-token workspace tool" --> D["Select zvec-ai/zvec-grep<br/>(Apache-2.0 · ★4,400 · alibaba/zvec + local/potion-retrieval-32m)"]
    B -- "Install signed, scanned & evaluated NVIDIA AI Blueprints, CUDA-X & robotics skills" --> E["Select NVIDIA/skills<br/>(Apache-2.0 · ★4,381 · Official NVIDIA Verified Skills & Plugins)"]
    B -- "Govern internal MCP servers & A2A agents with Entra ID/Cognito/Keycloak OIDC" --> F["Select ascending-llc/jarvis-registry<br/>(Apache-2.0 · ★4,343 · OIDC ACLs, Semantic Discovery & OTel)"]
    B -- "Access local DSH & ACP coding agents from Web/Android/HarmonyOS via E2EE P2P" --> G["Select liguobao/ds-harness-remote<br/>(MIT · ★4,321 · Zero-Public-IP E2EE P2P + Self-Hosted Docker Relay)"]
```

### 3.2 End-to-End Enterprise Integration Architecture

```mermaid
flowchart LR
    subgraph RemoteAccess["1. E2EE P2P Multi-Client Access"]
        DSHR["liguobao/ds-harness-remote (MIT · ★4.3k)<br/>E2EE P2P · Web/Android/HarmonyOS/iOS · ACP Multi-Harness"]
    end

    subgraph Gateway["2. OIDC MCP &amp; A2A Gateway"]
        DSHR --> JARV["ascending-llc/jarvis-registry (Apache-2.0 · ★4.3k)<br/>Entra ID/Keycloak OIDC · ACLs &amp; Kill-Switch · OTel/Prom"]
    end

    subgraph Skills["3. NVIDIA Verified Skills &amp; Plugins"]
        JARV --> NVSK["NVIDIA/skills (Apache-2.0 · ★4.3k)<br/>Signed, Scanned &amp; Evaluated · RAG Blueprints &amp; Simulation"]
    end

    subgraph LocalSearch["4. Fused Local Hybrid Search"]
        NVSK --> ZG["zvec-ai/zvec-grep (Apache-2.0 · ★4.4k)<br/>alibaba/zvec · ripgrep + BM25 + Local Vector (fuse: true)"]
    end
```

### 3.3 End-to-End Mobile E2EE Connection, Entra ID OIDC Gateway Auth, NVIDIA Skill Invocation & `zvec-grep` Fused Search Sequence

```mermaid
sequenceDiagram
    participant Eng as Architect / Engineer (Web / Android / HarmonyOS)
    participant DshR as liguobao/ds-harness-remote (E2EE P2P Host & ACP)
    participant Jarv as ascending-llc/jarvis-registry (Entra ID OIDC Gateway)
    participant Nv as NVIDIA/skills (Signed Skill & Local MCP Plugin)
    participant Zg as zvec-ai/zvec-grep (ripgrep + BM25 + Vector Fuse)

    Eng->>DshR: 1. Reconnect to office DeepSeek Harness / Claude Code session over E2EE P2P channel
    DshR->>Jarv: 2. Authenticate with Microsoft Entra ID OIDC token & semantically discover MCP/A2A tools
    Jarv->>Nv: 3. Verify role ACLs & load signed NVIDIA Verified AI Blueprint skill/plugin
    Nv->>Zg: 4. Execute single fused query (fuse: true) combining BM25, local vector & ripgrep
    Zg-->>Eng: 5. Return exact line-cited code/doc evidence with OpenTelemetry audit trail in Jarvis Registry
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `zvec-ai/zvec-grep` (`★ 4,400`) | `NVIDIA/skills` (`★ 4,381`) | `ascending-llc/jarvis-registry` (`★ 4,343`) | `liguobao/ds-harness-remote` (`★ 4,321`) | Cloud Managed PaaS (`AI Search + APIM + Dev Box`) | Cloud Vector DB + Custom Auth + Cloud Desktops (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Local-first `ripgrep + BM25 + vector` fused workspace search (`zg`) | Official signed, scanned & evaluated NVIDIA skills & plugins catalog | OIDC-governed MCP (SSE/HTTP) & A2A agent orchestration gateway | Zero-public-IP E2EE P2P remote access for DSH & ACP coding agents | Managed cloud hybrid search, API gateway & cloud virtual desktops | Metered cloud vector clusters + custom auth proxies + cloud GPU VMs |
| **Key Quantified Metric** | **`★ 4,400`; 3-way fused search (`ripgrep + BM25 + local vector`)** | **`★ 4,381` (`602 forks`); 100% signed, scanned & evaluated** | **`★ 4,343` (`665 forks`); `3` enterprise OIDC providers + A2A** | **`★ 4,321`; `8` client surfaces + `7+` ACP-bridged harnesses** | 99.9% SLA, elastic cloud scale, managed VM lifecycle | Multi-call search token waste, unsigned skill risk, high cloud VM cost |
| **Best-Fit Scenario** | Low-token, zero-egress semantic + regex search across local repos | Building NVIDIA RAG Blueprints, CUDA-X & robotics simulation agents | Governing internal MCP servers & A2A agents with Entra ID / Keycloak | Mobile/web E2EE remote control of office DSH, Codex & Claude Code | Multi-TB cloud enterprise search & 100% cloud VDI teams | Organizations paying for cloud dev desktops and writing custom OIDC glue |
| **License** | `Apache-2.0` | `Apache-2.0` (`+ CC-BY-4.0`) | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` gateway/relay pods + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` cloud/VMs + `42.5h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: Repository metadata (`zvec-ai/zvec-grep` `★ 4,400`, `NVIDIA/skills` `★ 4,381`, `ascending-llc/jarvis-registry` `★ 4,343`, and `liguobao/ds-harness-remote` `★ 4,321`) is verified via the GitHub REST API with `stars_today = not_measured`.
> - **Upstream Reported Metrics (`anonymized_reported`, `independently_reproduced=false`)**: `zvec-ai/zvec-grep`'s `alibaba/zvec`-powered `ripgrep + BM25 + vector` fusion and `local/potion-retrieval-32m` embedding support, `NVIDIA/skills`'s signing/scanning/evaluation pipeline, `ascending-llc/jarvis-registry`'s Entra ID/Cognito/Keycloak OIDC and A2A orchestration, and `liguobao/ds-harness-remote`'s E2EE P2P + ACP multi-harness support are cited from upstream README documentation.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise hybrid search, NVIDIA AI engineering, OIDC MCP governance, and remote DSH team** (`$100.00/h` loaded engineering rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Cloud Search, Auth Gateways & Remote VM Spend | Monthly Search Round-Trips, GPU Skill Debugging & OIDC Wiring Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Cloud Vector Cluster + Custom OIDC Proxies + Cloud GPU Desktops** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`AI Search + APIM OIDC + Cloud Dev Box`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`zvec-grep` + `NVIDIA/skills` + `jarvis-registry` + `ds-harness-remote`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[`zvec-grep` Local Embedding Lock & `.gitignore` Hygiene]** Index workspaces with `zg --index --embedding local/potion-retrieval-32m` so embeddings stay 100% local, and add `.zvec-grep/` to `.gitignore`.
- [ ] **[`NVIDIA/skills` Cryptographic Signature & Evaluation Verification]** Use signed, scanned, and benchmark-evaluated plugins from `NVIDIA/skills` for CUDA-X, RAG Blueprints, and simulation tasks rather than unverified third-party prompts.
- [ ] **[`jarvis-registry` Entra ID / Keycloak OIDC & Tool Kill-Switch]** Configure OAuth 2.0/OIDC (`Microsoft Entra ID`, `Cognito`, or `Keycloak`) and role-scoped ACLs in `ascending-llc/jarvis-registry`, and test the server-wide tool disabling switch.
- [ ] **[`ds-harness-remote` Self-Hosted Docker Relay & Remote Tool Scoping]** Deploy `liguobao/ds-harness-remote`'s server relay via Docker on internal infrastructure and enforce explicit authorization on remote file transfers and dev-server previews.
