# Open-Source EU AI Act AI-GRC Platform (`SdSarthak/AegisAI`), FIPS 203/204/205 Post-Quantum Cryptography Migration Skill (`DrCintas/quantum-safe`), 31-Tool MCP-to-LSP Compiler Bridge (`bug-ops/mcpls`) & Host-Secret-Injected MicroVM Agent Sandbox (`inoio/agents-sandbox`) Selection & Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection & Integration Guide (GitHub Trending AI Radar — `2026-12-06` Night Round 31 / Cumulative Round `R1051`)
> **Covered Repositories**: [`SdSarthak/AegisAI`](https://github.com/SdSarthak/AegisAI) (**`★ 102`**, **`391 forks`**, `AGPL-3.0` badge, Python `3.11+` + FastAPI + React 18: open-source **AI Governance, Risk & Compliance [AI-GRC] platform** uniting **EU AI Act compliance assessment, an LLM Guard module, and RAG regulatory intelligence** with Docker, Manual, and keyless Ollama deployment profiles plus local MLflow tracking) · [`DrCintas/quantum-safe`](https://github.com/DrCintas/quantum-safe) (**`★ 133`**, `22 forks`, `MIT`, Python stdlib-only scanner, `SKILL.md`: Agent Skill that migrates any codebase to **NIST FIPS 203, 204, and 205 post-quantum cryptography [hybrid `X25519MLKEM768`, `ML-DSA`, `SLH-DSA`]** across a 5-stage `Inventory ➔ Prioritize ➔ Migrate ➔ Verify ➔ Report` pipeline, writing `QUANTUM_SAFE.md` and `CLAUDE.md`/`AGENTS.md` guardrails) · [`bug-ops/mcpls`](https://github.com/bug-ops/mcpls) (**`★ 93`**, `20 forks`, `MIT/Apache-2.0`, Rust `MSRV 1.100`, `crates.io/crates/mcpls`: universal Rust bridge between **MCP and LSP [`rust-analyzer`, `pyright`, `gopls`, etc.]**, exposing compiler-grade type info, references, diagnostics, and refactoring as **31 MCP tools** [`v0.11`]) · [`inoio/agents-sandbox`](https://github.com/inoio/agents-sandbox) (**`★ 93`**, `11 forks`, `GPL-3.0`, Go: per-project **`microsandbox` MicroVM launcher** for **Claude Code, Codex, OpenCode, and Pi** on Linux/KVM and macOS with self-contained runtime provisioning and **host-side secrets management** so agents cannot leak raw dev credentials)
> **Core Enterprise Scenarios**: Security, compliance, and platform-engineering leaders face four high-stakes challenges: **(1) preparing for EU AI Act audits and runtime LLM guardrails without six-figure proprietary GRC subscriptions; (2) migrating legacy RSA, ECDH, and ECDSA codebases to NIST FIPS 203/204/205 post-quantum cryptography ahead of 2027 mandates without breaking backward compatibility or TLS handshakes; (3) coding agents making broken edits because they rely on text `grep` instead of a compiler's Language Server Protocol (LSP) symbol graph; and (4) coding agents running directly on developer hosts where they can accidentally exfiltrate `.env` secrets to public pages**. Modeled on [`ib-vs-ethernet-roce-selection-faq.md`](https://github.com/turbo998/ai-infra-research/blob/main/docs/components/ib-vs-ethernet-roce-selection-faq.md), this guide delivers a 4-layer architecture, horizontal comparison matrix, and closed-form FinOps TCO evaluation.

---

## 1. 📌 Executive Summary (One-Sentence Selection Verdict)

1. **To self-host an open-source AI Governance, Risk & Compliance (AI-GRC) platform covering EU AI Act assessments, LLM Guard runtime protection, and RAG regulatory intelligence (with Docker or keyless Ollama)** ➔ Select **[`SdSarthak/AegisAI`](https://github.com/SdSarthak/AegisAI) (`★ 102`, `391 forks`, `AGPL-3.0`)**.
   - **Plain-English Mechanism**: Combines a FastAPI + React 18 compliance portal, an LLM Guard module, a regulatory document RAG pipeline, and local MLflow run tracking in one self-hostable stack.
2. **To migrate existing applications to NIST FIPS 203, 204, and 205 post-quantum cryptography (`X25519MLKEM768`, `ML-DSA`, `SLH-DSA`) behind a crypto-agile module verified by backward-compatibility and live TLS handshake tests** ➔ Select **[`DrCintas/quantum-safe`](https://github.com/DrCintas/quantum-safe) (`★ 133`, `22 forks`, `MIT`)**.
   - **Plain-English Mechanism**: Uses a zero-dependency stdlib scanner (that never prints secrets) to inventory classical crypto, prioritizes "harvest now, decrypt later" data, migrates to hybrid PQ algorithms, verifies tests and TLS handshakes, and outputs `QUANTUM_SAFE.md` (`file:line`) plus standing `CLAUDE.md`/`AGENTS.md` rules.
3. **To give AI coding agents a compiler's exact understanding of your codebase by exposing `rust-analyzer`, `pyright`, `gopls`, and other LSP servers as 31 standardized MCP tools (`v0.11`)** ➔ Select **[`bug-ops/mcpls`](https://github.com/bug-ops/mcpls) (`★ 93`, `20 forks`, `MIT/Apache-2.0`)**.
   - **Plain-English Mechanism**: Bridges `AI Client <--> MCP <--> mcpls <--> LSP` in native Rust (`MSRV 1.100`), providing exact type definitions, cross-references, compiler diagnostics, and safe symbol refactoring with untrusted-workspace guards.
4. **To isolate every coding agent (Claude Code, Codex, OpenCode, Pi) inside its own per-project `microsandbox` MicroVM on Linux/KVM or macOS with host-side secret protection** ➔ Select **[`inoio/agents-sandbox`](https://github.com/inoio/agents-sandbox) (`★ 93`, `11 forks`, `GPL-3.0`)**.
   - **Plain-English Mechanism**: Provisions an isolated MicroVM per project and agent under its own self-contained data directory (without touching `~/.microsandbox`), controlling host/network exposure and keeping dev secrets out of the agent's reach.

---

## 2. 🎯 Customer & Architect Deep-Dive Q&A

### Q1: How do we choose between this open-source 4-component `AegisAI` GRC platform, `quantum-safe` PQC Skill, 31-tool `mcpls` LSP bridge & `agents-sandbox` MicroVM stack (Path C), Cloud Managed Compliance & HSM PaaS (Microsoft Purview Compliance Manager + Azure Key Vault Managed HSM + GitHub Codespaces, Path B), and commercial GRC SaaS + manual PQC refactoring (Path A)?

- **Four-Layer Open-Source AI-GRC Governance, MicroVM Secret Isolation, Compiler-Grade LSP Bridge & Post-Quantum Migration Stack (Path C)**:
  1. **EU AI Act Governance, LLM Guard & Regulatory RAG Layer ➔ `SdSarthak/AegisAI`**: Assesses AI system risk tiers, enforces LLM Guard checks, and indexes regulatory texts in RAG.
  2. **Per-Project MicroVM Isolation & Secret Protection Layer ➔ `inoio/agents-sandbox`**: Launches Claude Code, Codex, OpenCode, and Pi inside isolated `microsandbox` MicroVMs on Linux/KVM and macOS.
  3. **31-Tool Compiler LSP-to-MCP Intelligence Layer ➔ `bug-ops/mcpls`**: Exposes `rust-analyzer`, `pyright`, and `gopls` type/reference/refactoring tools to agents over MCP.
  4. **NIST FIPS 203/204/205 Post-Quantum Cryptography Migration Layer ➔ `DrCintas/quantum-safe`**: Inventories classical crypto, migrates to hybrid `X25519MLKEM768` and `ML-DSA`/`SLH-DSA`, verifies TLS handshakes, and records `QUANTUM_SAFE.md`.
- **When to choose Cloud Managed Compliance & HSM PaaS (Path B)?**
  - Choose **Microsoft Purview Compliance Manager + Azure Key Vault Managed HSM + GitHub Codespaces** when your cryptographic keys live 100% inside cloud FIPS 140-3 HSMs and your compliance reporting is standardized on Microsoft Purview (`$2,400.00/mo` for a 40-person team).
- **When to choose the Open-Source Four-Component Stack (Path C)?**
  - Choose **Path C** when your organization needs **self-hosted EU AI Act GRC & LLM Guard (`AegisAI`), automated codebase migration to NIST FIPS 203/204/205 post-quantum crypto (`quantum-safe`), 31 compiler-grade LSP MCP tools (`mcpls`), and per-project MicroVM secret isolation (`agents-sandbox`)**—reducing monthly TCO for a 40-person team from `$9,600.00/mo` (Path A) to **`$290.00/mo`** (**`-96.98%`**, saving **`$9,310.00/mo`** or **`$111,720.00/yr`**).

### Q2: How do these four tools work together in an enterprise compliance and cryptographic modernization workflow?

1. **Stage 1 — AI-GRC & Cryptographic Risk Inventory (`AegisAI`)**:
   - Register AI services and regulatory obligations in self-hosted `AegisAI` (with persistent Docker volumes and local Ollama or cloud models) to track EU AI Act compliance and LLM Guard metrics in MLflow.
2. **Stage 2 — MicroVM-Isolated Agent Launch with Compiler LSP Tools (`agents-sandbox` + `mcpls`)**:
   - Launch Claude Code or Codex inside a dedicated `agents-sandbox` MicroVM with `bug-ops/mcpls` (`v0.11`) attached so the agent can query exact call graphs and type hierarchies across Rust, Python, and Go via 31 MCP tools without accessing raw host secrets.
3. **Stage 3 — Five-Step Post-Quantum Cryptography Migration (`quantum-safe`)**:
   - Invoke the `DrCintas/quantum-safe` skill inside the sandboxed agent to scan for classical RSA/ECDH/ECDSA, refactor to hybrid `X25519MLKEM768` and `ML-DSA`/`SLH-DSA` behind a versioned crypto-agile interface, run backward-compatibility and live TLS handshake tests, and commit `QUANTUM_SAFE.md`.

### Q3: What are the critical production guardrails and architectural pitfalls when deploying this stack?

- **Architect Guardrails**:
  1. **Use Hybrid Key Exchange (`X25519MLKEM768`) & Algorithm-ID Envelopes in `quantum-safe`**: Never rip out classical decryption paths for historical data at rest; follow `DrCintas/quantum-safe`'s crypto-agile pattern with explicit algorithm IDs and verify that larger PQ public keys/signatures (`ML-KEM`, `ML-DSA`, `SLH-DSA`) pass TLS handshake and packet-size checks.
  2. **Mount Persistent Volumes for `AegisAI` Regulatory Stores**: As noted in `SdSarthak/AegisAI`'s documentation, ephemeral hosting loses uploaded regulatory documents across restarts; always bind persistent Docker volumes in production and require compliance-officer sign-off on EU AI Act classifications.
  3. **Enable Untrusted-Workspace Safeguards in `mcpls` & Keep `agents-sandbox` MicroVM Isolation Active**: When inspecting third-party repositories with `bug-ops/mcpls`, apply its untrusted-workspace security configuration and run the entire session inside an `inoio/agents-sandbox` MicroVM.

---

## 3. 🧭 Visual Architecture & Decision Diagrams (Mermaid)

![Night Round 31 (R1051) AegisAI + quantum-safe + mcpls + agents-sandbox Architecture](../../../assets/github-ai-radar-2026-12-06-r31-r1051-aegisai-quantumsafe-mcpls-agentssandbox.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise EU AI Act GRC, FIPS Post-Quantum Skill, 31-Tool LSP-MCP Bridge & MicroVM Agent Sandbox Selection"] --> B{"What is your primary AI compliance, cryptographic or agent-isolation bottleneck?"}
    B -- "Cloud-only Purview portals & cloud HSMs" --> C["Select Cloud Managed PaaS<br/>(Microsoft Purview + Azure Key Vault Managed HSM)"]
    B -- "Need an open-source EU AI Act compliance, LLM Guard & regulatory RAG platform (Docker/Ollama)" --> D["Select SdSarthak/AegisAI<br/>(AGPL-3.0 · ★102 · 391 Forks · FastAPI + React 18 + MLflow Tracking)"]
    B -- "Need to migrate codebases to NIST FIPS 203/204/205 post-quantum crypto without breaking compatibility" --> E["Select DrCintas/quantum-safe<br/>(MIT · ★133 · Stdlib Scanner + X25519MLKEM768/ML-DSA/SLH-DSA + QUANTUM_SAFE.md)"]
    B -- "Need compiler-grade type info, references & refactoring exposed as 31 MCP tools from LSP servers" --> F["Select bug-ops/mcpls<br/>(MIT/Apache-2.0 · ★93 · Rust MSRV 1.100 · v0.11 31 LSP-to-MCP Tools)"]
    B -- "Need per-project microsandbox MicroVMs for Claude/Codex/OpenCode/Pi with host-side secret protection" --> G["Select inoio/agents-sandbox<br/>(GPL-3.0 · ★93 · Go · Linux/KVM & macOS MicroVM Launcher)"]
```

### 3.2 End-to-End Enterprise AI-GRC, MicroVM Sandbox, Compiler LSP Bridge & Post-Quantum Migration Architecture

```mermaid
flowchart LR
    subgraph GRC["1. EU AI Act GRC & Regulatory RAG Layer"]
        AEG["SdSarthak/AegisAI (AGPL-3.0 · 391 Forks)<br/>EU AI Act Assessment · LLM Guard · Regulatory RAG + MLflow"]
    end

    subgraph MicroVMSandbox["2. Per-Project MicroVM & Secret Isolation Layer"]
        AEG --> ASB["inoio/agents-sandbox (GPL-3.0 · ★93 · Go)<br/>Dedicated microsandbox VM per Project/Agent · Host Secret Protection"]
    end

    subgraph CompilerPQC["3. 31-Tool LSP Bridge & FIPS Post-Quantum Layer"]
        ASB --> MLS["bug-ops/mcpls v0.11 (MIT/Apache-2.0 · ★93 · Rust)<br/>31 MCP Tools Bridging rust-analyzer / pyright / gopls"]
        MLS --> PQC["DrCintas/quantum-safe (MIT · ★133)<br/>FIPS 203/204/205 · X25519MLKEM768 + ML-DSA · QUANTUM_SAFE.md"]
    end
```

### 3.3 `AegisAI` Compliance Audit, `agents-sandbox` MicroVM Launch, `mcpls` Call-Graph Resolution & `quantum-safe` Migration Sequence

```mermaid
sequenceDiagram
    participant Sec as Security / Compliance Architect
    participant Aegis as SdSarthak/AegisAI (EU AI Act GRC + RAG)
    participant Sandbox as inoio/agents-sandbox (Per-Project MicroVM)
    participant MCPLS as bug-ops/mcpls (31 LSP MCP Tools)
    participant Quantum as DrCintas/quantum-safe (FIPS 203/204/205 Skill)

    Sec->>Aegis: 1. Run EU AI Act risk classification & cryptographic compliance assessment
    Aegis->>Sandbox: 2. Launch coding agent inside isolated per-project microsandbox VM (secrets protected on host)
    Sandbox->>MCPLS: 3. Resolve exact symbol references & types across codebase via 31 LSP MCP tools
    MCPLS->>Quantum: 4. Migrate classical crypto to hybrid X25519MLKEM768 & ML-DSA, verify TLS handshakes & emit QUANTUM_SAFE.md
```

---

## 4. 📊 Horizontal Selection Decision Matrix

| Dimension | `SdSarthak/AegisAI` (`391 forks`) | `DrCintas/quantum-safe` (`★ 133`) | `bug-ops/mcpls` (`★ 93`) | `inoio/agents-sandbox` (`★ 93`) | Cloud Managed PaaS (`Purview + Managed HSM`) | Commercial GRC SaaS + Manual PQC Audit (`Path A`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Role** | Open-source AI-GRC platform (EU AI Act, LLM Guard & regulatory RAG) | 5-stage Agent Skill migrating codebases to FIPS 203/204/205 PQC | Universal Rust MCP-to-LSP bridge exposing 31 compiler tools | Per-project `microsandbox` MicroVM launcher with secret protection | Cloud compliance portal & cloud hardware HSMs | Six-figure GRC SaaS + manual crypto refactoring + un-sandboxed CLIs |
| **Key Quantified Metric** | **`391 forks`; Docker + keyless Ollama profiles; MLflow RAG tracking** | **`MIT`; stdlib-only scanner; hybrid `X25519MLKEM768` + `ML-DSA`/`SLH-DSA`** | **`MIT/Apache-2.0`; `v0.11` exposes `31` MCP tools over LSP servers** | **`GPL-3.0`; dedicated MicroVM per project/agent; prevents secret leaks** | Managed cloud SLAs & FIPS 140-3 HSMs | High GRC license costs, broken legacy decryption & leaked `.env` keys |
| **Best-Fit Scenario** | Self-hosted EU AI Act compliance assessments & LLM Guard evaluation | Upgrading repositories against "harvest now, decrypt later" quantum threats | Giving Claude Code/Codex IDE-accurate symbol search & refactoring | Isolating Claude Code, Codex, OpenCode & Pi on Linux/KVM and macOS | Cloud-only HSM key storage & M365 compliance | Manual spreadsheet compliance & regex crypto edits |
| **License** | `AGPL-3.0` | `MIT` | `MIT / Apache-2.0` | `GPL-3.0` | Commercial Cloud PaaS | Proprietary Commercial SaaS |
| **Monthly TCO (40-Person Team)** | **`$290.00/mo` combined stack** (`$58.00` GRC/KVM host + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | **`$2,400.00/mo`** (`$1,640.00` cloud + `7.6h` ops) | **`$9,600.00/mo`** (`$5,350.00` SaaS/tools + `42.5h` manual audit/rework) |

---

## 5. 🧪 Quantitative FinOps TCO Model & 7-Card Benchmark Summary

> **🛡️ Provenance & Quantitative Transparency Declaration**:
> - **Primary Measured Data (`measured`)**: `SdSarthak/AegisAI` (`★ 102`, `391 forks`, `AGPL-3.0`), `DrCintas/quantum-safe` (`★ 133`, `22 forks`, `MIT`), `bug-ops/mcpls` (`★ 93`, `20 forks`, `MIT/Apache-2.0`), and `inoio/agents-sandbox` (`★ 93`, `11 forks`, `GPL-3.0`) metadata and features are verified via GitHub REST API; because these repositories are drawn from the Search API discovery pool rather than the daily trending DOM, `stars_today` is explicitly labeled **`not_measured`**.
> - **Architect Parametric TCO Model (`synthetic`, `independently_reproduced=false`)**: Evaluated for a **40-person enterprise AI governance, cryptographic security, and platform engineering team** (`$100.00/h` loaded rate) and verified deterministically in `tests/radar-integration.cjs`:

| Architecture Path | Monthly AI-GRC SaaS, PQC Audit Tools & Cloud Sandbox Spend | Monthly Manual EU AI Act Documentation, PQC Refactoring & Grep Rework Hours | Labor Cost (`$100.00/h`) | **Monthly Total TCO** | **Annual Total TCO** | Net Savings vs. Path A |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Path A: Commercial AI-GRC SaaS + Manual PQC Audit + Un-Sandboxed Grep Rework** | `$5,350.00` | `42.5h` | `$4,250.00` | **`$9,600.00`** | `$115,200.00` | Baseline (`0.00%`) |
| **Path B: Cloud Managed PaaS (`Microsoft Purview + Managed HSM + Codespaces`)** | `$1,640.00` | `7.6h` | `$760.00` | **`$2,400.00`** | `$28,800.00` | `-$7,200.00/mo` (`-75.00%`) |
| **Path C: Open-Source Stack (`AegisAI` + `quantum-safe` + `mcpls` + `agents-sandbox`)** | **`$58.00`** | **`2.32h`** | **`$232.00`** | **`$290.00`** | **`$3,480.00`** | **`-$9,310.00/mo` (`-96.98%`)** |

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **[Persistent Storage & DPO Sign-Off in `AegisAI`]** Mount persistent Docker volumes for `SdSarthak/AegisAI` regulatory stores and require human compliance-officer sign-off on EU AI Act risk tiers.
- [ ] **[Crypto-Agile Hybrid Migration & TLS Verification in `quantum-safe`]** Use `DrCintas/quantum-safe` to migrate key exchange to hybrid `X25519MLKEM768` and signatures to `ML-DSA`/`SLH-DSA`, verifying backward compatibility and committing `QUANTUM_SAFE.md`.
- [ ] **[Untrusted-Workspace Mode & Allowlists in `mcpls`]** Enable `bug-ops/mcpls` (`v0.11`) HTTP allowlists and untrusted-workspace guards when running language servers on external code.
- [ ] **[Per-Project MicroVM Isolation in `agents-sandbox`]** Launch coding agents via `inoio/agents-sandbox` so each project runs in an isolated `microsandbox` VM with host-protected secrets.
- [ ] **[License Separation (`MIT` / `Apache-2.0` vs. `AGPL-3.0` / `GPL-3.0`)]** Embed `MIT`/`Apache-2.0` (`quantum-safe`, `mcpls`) freely while operating `AegisAI` (`AGPL-3.0`) as an internal GRC portal and `agents-sandbox` (`GPL-3.0`) as a standalone CLI launcher.
