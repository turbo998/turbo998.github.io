# Virtual UniFi Protect AI Key/Port (`seeARMS/keystone`), Durable Embedded Agent SDK (`nanocodexyz/nanocode`), OWASP-Aligned Agentic System Stack (`agentic-os-org/ANOLISA`) & 6-Platform On-Device Flutter AI (`DenisovAV/flutter_edge_ai`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 17 / Cumulative Round `R1037`)
> **Covered Repositories**: [`seeARMS/keystone`](https://github.com/seeARMS/keystone) (**`★ 1,164`**, `130 forks`, `Apache-2.0`, Python, verified on UniFi Protect `7.3.74` / `7.4.112` / `7.4.x`: free, open-source virtual **AI Key** [replaces Ubiquiti's `$799` hardware appliance] and virtual **AI Port** [replaces `$199` per 3 cameras], adopted natively inside **UniFi Protect → UniFi Devices** to deliver plain-English video search, detailed event descriptions, face/license-plate recognition, and smart detections across UniFi and third-party ONVIF cameras) · [`nanocodexyz/nanocode`](https://github.com/nanocodexyz/nanocode) (**`★ 1,023`**, `125 forks`, `Apache-2.0`, Rust: SDK for frontier embedded agents running Codex and Claude harnesses in a terminal, server, Cloudflare/Vercel Worker, browser tab, or app with **Durable journaled turns**, **Code Mode**, on-demand **Hands** [`/hands listen`], and durable subagents) · [`agentic-os-org/ANOLISA`](https://github.com/agentic-os-org/ANOLISA) (**`★ 700`**, `239 forks`, `Apache-2.0`, Rust, Linux & macOS: multi-component system software stack for AI Agent workloads providing context management, Skills delivery, workspace recovery, observability, and **AgentSecCore** aligned with **AARM** and covering **OWASP Agentic Top 10 [7 Full, 3 Partial]**) · [`DenisovAV/flutter_edge_ai`](https://github.com/DenisovAV/flutter_edge_ai) (**`★ 673`**, `186 forks`, `MIT`, Dart/Flutter, `pub.dev/packages/flutter_edge_ai`: modular on-device AI framework across **Android, iOS, Web, macOS, Windows, and Linux** supporting text, vision, audio, function calling, embeddings, local RAG, and speech over `LiteRT-LM (.litertlm)` [CPU/GPU/NPU], `llama.cpp (.gguf)`, and OS-shipped models)
> **Core Enterprise Scenarios**: Enterprise edge-AI, physical-security, and mobile-engineering teams face four bottlenecks: **(1) high hardware capital expenditure (`$799` AI Key + `$199` AI Ports) required to unlock natural-language video search and smart detections across multi-site UniFi and ONVIF camera fleets; (2) ephemeral Serverless/Worker agent turns failing mid-execution and idle per-session sandboxes burning memory; (3) agent runtimes lacking system-level workspace recovery and OWASP Agentic Top 10 security controls; and (4) cross-platform Flutter apps failing in offline/air-gapped field operations due to cloud LLM dependencies**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To replace `$799` Ubiquiti AI Key and `$199` AI Port hardware appliances with a natively adopted open-source virtual appliance running open vision models on your own server** ➔ Select **[`seeARMS/keystone`](https://github.com/seeARMS/keystone) (`★ 1,164`, `130 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Adopted directly in **UniFi Protect → UniFi Devices** without database hacks or patched firmware, bringing plain-English video search, event descriptions, face/LPR recognition, and smart detections to both UniFi and third-party ONVIF cameras (Reolink, Amcrest, Nest via Scrypted).
2. **To embed Codex and Claude harnesses inside Serverless Workers, servers, or browser tabs with journaled Durable turns, Code Mode, and zero-idle-sandbox on-demand Hands** ➔ Select **[`nanocodexyz/nanocode`](https://github.com/nanocodexyz/nanocode) (`★ 1,023`, `125 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Every model and tool call is journaled so interrupted turns resume to completion after process restarts; **Code Mode** collapses tool chains into one program, and **Hands** (`/hands listen`) connect to execution hosts only for the specific calls that need a sandbox.
3. **To harden agent workloads on Linux and macOS with a Rust system software stack providing workspace recovery, AARM alignment, and OWASP Agentic Top 10 (`7 Full, 3 Partial`) security coverage** ➔ Select **[`agentic-os-org/ANOLISA`](https://github.com/agentic-os-org/ANOLISA) (`★ 700`, `239 forks`, `Apache-2.0`)**.
   - **Plain-English Mechanism**: Sits between the OS kernel and application agent frameworks, delivering standardized context management, Skills delivery, workspace recovery, and `AgentSecCore` security controls.
4. **To run offline, zero-cloud multimodal LLMs, function calling, embeddings, and RAG across Android, iOS, Web, macOS, Windows, and Linux in Flutter with CPU/GPU/NPU acceleration** ➔ Select **[`DenisovAV/flutter_edge_ai`](https://github.com/DenisovAV/flutter_edge_ai) (`★ 673`, `186 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Uses opt-in modular packages (`flutter_edge_ai_litertlm` via `dart:ffi` for `.litertlm` NPU acceleration and `flutter_edge_ai_llama` for `.gguf`) so cross-platform apps ship only the engines and stores they need with zero cloud server costs.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component edge, durable & security stack (Path C), Cloud Managed Video & Container PaaS (Azure AI Video Indexer + Azure Container Apps + Azure AI Foundry, Path B), and proprietary AI camera hardware + idle cloud sandboxes (Path A)?

- **Four-Layer Open-Source Physical Vision AI, Durable Agent Runtime, OWASP Security & 6-Platform Mobile Edge Stack (Path C)**:
  1. **Virtual Camera AI Appliance Layer ➔ `seeARMS/keystone`**: Processes UniFi and ONVIF video feeds locally for plain-English search, event descriptions, and face/plate recognition.
  2. **Durable Journaled & On-Demand Hand Execution Layer ➔ `nanocodexyz/nanocode`**: Orchestrates resilient Codex/Claude turns with Code Mode and on-demand `/hands` execution.
  3. **OWASP Agentic Top 10 & Workspace Recovery Layer ➔ `agentic-os-org/ANOLISA`**: Enforces system-level AARM/OWASP security controls and workspace recovery across Linux/macOS hosts.
  4. **6-Platform On-Device NPU/GPU Mobile & Desktop Layer ➔ `DenisovAV/flutter_edge_ai`**: Runs offline multimodal inference, function calling, and local RAG on field technicians' phones, tablets, and desktops.
- **When to choose Cloud Managed Video & Container PaaS (Path B)?**
  - Choose **Azure AI Video Indexer + Azure Container Apps** when all camera streams are already archived in cloud object storage and field apps operate with guaranteed high-bandwidth connectivity (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your enterprise requires **on-prem camera AI without `$799/$199` appliance markups, crash-proof durable Serverless agent turns with zero idle sandbox waste, OWASP Agentic Top 10 runtime compliance, and 100% offline NPU mobile AI (`100% Apache-2.0 / MIT`)**—reducing monthly TCO for a 40-person team from `$9,500.00/mo` (Path A) to **`$290.00/mo`** (**`-96.95%`**, saving **`$9,210.00/mo`** or **`$110,520.00/yr`**).

### Q2: How do these four components integrate end-to-end in an enterprise physical-ops & field-service architecture?

1. **Stage 1 — Local Video Event Detection & Natural-Language Indexing (`seeARMS/keystone`)**:
   - Adopt `Keystone` inside UniFi Protect (`7.3.74` / `7.4.112+`) as a virtual AI Key and AI Port to index UniFi and third-party ONVIF camera feeds locally.
2. **Stage 2 — Durable Incident Triage Under OWASP Guardrails (`nanocode` + `ANOLISA`)**:
   - Security alerts trigger a durable `nanocode` agent turn running atop `ANOLISA`'s OWASP-aligned `AgentSecCore`; `nanocode` uses Code Mode and an on-demand Hand (`/hands listen`) to correlate access logs and create incident tickets.
3. **Stage 3 — Offline Field Technician Dispatch (`flutter_edge_ai`)**:
   - Field responders receive the incident package on a cross-platform Flutter app powered by `flutter_edge_ai_litertlm` (NPU-accelerated `.litertlm`), querying local RAG maintenance manuals and vision models completely offline.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Install `nanocode` with `NANOCODE_NC=0` to Preserve System `netcat`**: By default, `nanocodexyz/nanocode` installs a binary named `nc`, shadowing `netcat` on Linux/macOS servers. Always install with `curl -fsSL https://nanocode.xyz/install | NANOCODE_NC=0 sh` in production environments so scripts relying on standard `netcat` do not break.
  2. **Prefer `flutter_edge_ai_litertlm` (`.litertlm`) Over Legacy MediaPipe (`.task`)**: As noted in `DenisovAV/flutter_edge_ai`, Google's MediaPipe LLM Inference API is maintenance-only; use `flutter_edge_ai_litertlm` for new apps to unlock CPU, GPU, and NPU acceleration across all five native platforms plus Web.
  3. **Right-Size GPU VRAM for `Keystone` Virtual AI Port Streams**: Follow `seeARMS/keystone`'s hardware sizing guide when pairing multiple high-bitrate third-party ONVIF cameras with the virtual AI Port so real-time object/face detection queues remain sub-second.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 17 (R1037) Keystone + Nanocode + ANOLISA + Flutter-Edge-AI Architecture](../../../assets/github-ai-radar-2026-12-06-r17-r1037-keystone-nanocode-anolisa-flutteredgeai.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Virtual Camera AI, Durable Embedded Agents, OWASP System Stack & 6-Platform Flutter Edge AI Selection"] --> B{"What is your primary edge or runtime architecture bottleneck?"}
    B -- "Cloud-archived video streams & always-connected cloud clients" --> C["Select Cloud Managed PaaS<br/>(Azure AI Video Indexer + Azure Container Apps)"]
    B -- "Replace $799 AI Key & $199 AI Ports on UniFi Protect with local open models & ONVIF support" --> D["Select seeARMS/keystone<br/>(Apache-2.0 · ★1,164 · Virtual AI Key/Port + Plain-English Search & Face/LPR)"]
    B -- "Need crash-proof journaled Codex/Claude turns in Workers/servers with on-demand Hands" --> E["Select nanocodexyz/nanocode<br/>(Apache-2.0 · ★1,023 · Rust Durable Turns + Code Mode + /hands)"]
    B -- "Need an OS-level agent software stack with workspace recovery & OWASP Agentic Top 10" --> F["Select agentic-os-org/ANOLISA<br/>(Apache-2.0 · ★700 · 239 Forks · AARM Aligned + OWASP 7 Full / 3 Partial)"]
    B -- "Need offline on-device LLM, vision, function calling & RAG across 6 Flutter platforms" --> G["Select DenisovAV/flutter_edge_ai<br/>(MIT · ★673 · 186 Forks · LiteRT-LM CPU/GPU/NPU + llama.cpp)"]
```

### 3.2 End-to-End Enterprise Edge Vision, Durable Runtime & Offline Mobile Architecture

```mermaid
flowchart LR
    subgraph VisionEdge["1. Virtual AI Key/Port Vision Layer"]
        KS["seeARMS/keystone (Apache-2.0 · ★1.1k)<br/>Native UniFi Protect Adopt · ONVIF + Face/LPR + English Search"]
    end

    subgraph DurableAgent["2. Durable Journaled & Hands Layer"]
        KS --> NC["nanocodexyz/nanocode (Apache-2.0 · ★1.0k)<br/>Journaled Durable Turns · Code Mode · On-Demand /hands"]
    end

    subgraph SecOS["3. OWASP Agentic System Stack"]
        NC --> AN["agentic-os-org/ANOLISA (Apache-2.0 · ★700)<br/>AgentSecCore (OWASP 7 Full, 3 Partial) · Workspace Recovery"]
    end

    subgraph MobileEdge["4. 6-Platform NPU Edge App Layer"]
        AN --> FE["DenisovAV/flutter_edge_ai (MIT · ★673)<br/>Android/iOS/Desktop/Web · LiteRT-LM NPU & Local RAG"]
    end
```

### 3.3 Camera Event Detection, Durable Nanocode Triage, ANOLISA Security & Offline Field Response Sequence

```mermaid
sequenceDiagram
    participant Cam as UniFi / ONVIF Camera Fleet
    participant Key as seeARMS/keystone (Virtual AI Key/Port)
    participant Nano as nanocodexyz/nanocode (Durable SDK)
    participant Ano as agentic-os-org/ANOLISA (AgentSecCore)
    participant App as DenisovAV/flutter_edge_ai (Field NPU App)

    Cam->>Key: 1. Stream video to local virtual AI Port / AI Key
    Key->>Nano: 2. Emit smart detection, face/plate match & plain-English event summary
    Nano->>Nano: 3. Journal model & tool calls so turn survives worker restarts (Durable)
    Nano->>Ano: 4. Execute Code Mode triage via on-demand Hand under ANOLISA OWASP policies
    Ano-->>App: 5. Dispatch work order to field responder tablet/phone
    App->>App: 6. Run offline NPU vision & local RAG SOP lookup via flutter_edge_ai_litertlm
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `seeARMS/keystone` (`★ 1,164`) | `nanocodexyz/nanocode` (`★ 1,023`) | `agentic-os-org/ANOLISA` (`★ 700`) | `DenisovAV/flutter_edge_ai` (`★ 673`) | Cloud Managed PaaS (`Azure Video Indexer + ACA`) | Proprietary AI Boxes + Cloud APIs (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Open-source virtual AI Key & AI Port for UniFi Protect | Rust SDK for durable embedded Codex/Claude agents | System software stack for agent context, recovery & OWASP security | 6-platform on-device Flutter AI SDK (`LiteRT-LM` / `llama.cpp`) | Cloud-hosted video indexing & serverless container runtime | `$799` AI Key + `$199` AI Port hardware + idle cloud sandboxes |
| **Key Quantified Metric** | **Replaces `$799` AI Key + `$199` AI Port; Protect `7.3/7.4` verified** | **Journaled Durable turns + Code Mode + zero-idle Hands** | **`239 forks`; AARM aligned; OWASP Agentic Top 10 (`7 Full, 3 Partial`)** | **`186 forks`; 6 platforms; `.litertlm` CPU/GPU/NPU + local RAG** | Elastic cloud video storage & managed APIs | High multi-site hardware CapEx & cloud mobile API latency/cost |
| **Best-Fit Scenario** | Local natural-language video search, LPR/face ID & ONVIF upgrades | Crash-resilient embedded agents across Workers, servers & browsers | Enterprise agent platforms requiring OWASP compliance & recovery | Offline-capable mobile/desktop Flutter apps with on-device RAG | Cloud-centralized media archives | Small single-camera sites |
| **License** | `Apache-2.0` | `Apache-2.0` | `Apache-2.0` | `MIT` | Commercial Cloud PaaS | Proprietary Hardware + SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` edge host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,620.00` cloud + `7.8h` ops) | **`$9,500.00/mo`** (`$5,300.00` hardware/cloud + `42.0h` rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `seeARMS/keystone` (`★ 1,164`, `130 forks`, `Apache-2.0`), `nanocodexyz/nanocode` (`★ 1,023`, `125 forks`, `Apache-2.0`), `agentic-os-org/ANOLISA` (`★ 700`, `239 forks`, `Apache-2.0`), and `DenisovAV/flutter_edge_ai` (`★ 673`, `186 forks`, `MIT`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise physical-security AI, embedded runtime, and mobile edge engineering team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly Camera AI Hardware Amortization, Idle Sandboxes & Cloud Mobile APIs | Monthly Interrupted Turn Recovery, OWASP Hardening & Multi-OS SDK Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Proprietary `$799/$199` Hardware + Idle Cloud Sandboxes + Cloud Mobile APIs** | `$5,300.00` | `42.0h` | `$4,200.00` | **`$9,500.00`** | `$114,000.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Azure Video Indexer + ACA`)** | `$1,620.00` | `7.8h` | `$780.00` | **`$2,400.00`** | `$28,800.00` | `-$7,100.00/mo` (`-74.74%`) |
| **Path C: Open-Source Stack (`keystone` + `nanocode` + `ANOLISA` + `flutter_edge_ai`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,210.00/mo` (`-96.95%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Camera VLAN Isolation for `Keystone`]** Deploy `seeARMS/keystone` inside an isolated camera/NVR VLAN with zero outbound internet access required for local vision inference.
- [ ] **[`NANOCODE_NC=0` Installation Guard]** Install `nanocodexyz/nanocode` with `NANOCODE_NC=0` on Linux/macOS servers so the system `nc` (`netcat`) binary is preserved.
- [ ] **[OWASP Agentic Top 10 Baseline in `ANOLISA`]** Enable `agentic-os-org/ANOLISA`'s `AgentSecCore` controls (`7 Full, 3 Partial` OWASP Agentic Top 10 coverage) and workspace recovery on agent hosts.
- [ ] **[`.litertlm` NPU Engine Selection in `flutter_edge_ai`]** Standardize new cross-platform Flutter apps on `flutter_edge_ai_litertlm` (`.litertlm`) for CPU/GPU/NPU acceleration rather than legacy MediaPipe `.task` bundles.
- [ ] **[100% Permissive `Apache-2.0 / MIT` Licensing]** All four repositories carry permissive `Apache-2.0` or `MIT` licenses suitable for commercial enterprise products.
