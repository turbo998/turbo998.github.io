# Knowledge-Augmented PCB Design Agent (`pyl312/pcb-knowledge-agent`), Korean HWPX Document & PII Inspector MCP (`yoorrard/hangeul-gosu`), Physically Constrained EXAFS Workflow (`i-am-y/Harmonia`) & Real-Time Audio DSP Manual (`georgi/dsp-for-vibecoders`) Selection & Architecture FAQ (2026-12-13 Night Round 33 · R1158)

> **Executive Reader Guide (modeled after `ib-vs-ethernet-roce-selection-faq.md`)**: Built for Enterprise AI Solution Architects (SAs), Hardware/EDA Automation Leads, Public-Sector Proposal Teams, Materials Science R&D Centers, and Real-Time Audio Engineers, this guide evaluates four **`MIT`-licensed** repositories from the 2026-12-13 GitHub radar that exemplify **neuro-symbolic domain guardrails—combining LLM reasoning with hard physical/regulatory constraints and deterministic verifiers**:
> 1. **`pyl312/pcb-knowledge-agent`** (`★ 146`, `16 forks`, **`73★/day` velocity**, `MIT`, `Python`): `PCB-K Agent`—encodes hardware PCB design rules (decoupling capacitor proximity, crystal ground shielding, USB differential pair length matching, power trace width, and LCSC part numbers) into pre-design constraints and post-design checklists driving **`lceda-pro` CLI** to achieve **4-layer auto-routing with 0 DRC violations**;
> 2. **`yoorrard/hangeul-gosu`** (`★ 159`, `28 forks`, `23★/day`, `MIT`, `Python`): An open-source AI document builder and verifier (`v3.9.0`) for **HWPX** (the mandatory Korean government/enterprise Hancom Office 2018–2024 document standard), supporting Claude Skills, ChatGPT, Gemini, and MCP with native table/diagram generation, bottom-margin page fitting, numerical reconciliation, and PII auditing;
> 3. **`i-am-y/Harmonia`** (`★ 153`, `0 forks`, `15★/day`, `MIT`, `Python`): An agent-based workflow (`harmonia-paper` CLI + `xafs-science-mcp` MCP server) for **physically constrained EXAFS fitting and evidence-grounded scientific reporting**, combining `FEFF`/`Larch` numerical solvers with `WeKnora` literature verification;
> 4. **`georgi/dsp-for-vibecoders`** (`★ 147`, `14 forks`, `25★/day`, `MIT`, `TeX`): *DSP for Vibecoders: Engineering Real-Time Audio Software with AI Coding Agents* (44-page manual in `PDF + LaTeX + Markdown`), codifying hard real-time safety (zero audio-thread allocations/locks), zero-delay feedback filters, anti-aliased nonlinearities, tail-latency bounds, and adversarial verification.

![2026-12-13 Night Round 33 R1158 Architecture Summary](../../../assets/github-ai-radar-2026-12-13-r33-r1158-pcbkagent-hangeulgosu-harmonia-dspvibecoders.svg)

---

## ① 📌 Executive Summary (TL;DR Selection Verdict)

1. **Knowledge-Augmented Hardware PCB Design (`lceda-pro` + `0 DRC`) vs. Naive LLM Schematic Generation**:
   - **Choose `pyl312/pcb-knowledge-agent` (`MIT`, `73★/day`)** when automating EasyEDA Pro (`lceda-pro`) PCB design. While raw LLMs routinely place decoupling capacitors far from IC pins or mismatch USB differential traces, `PCB-K Agent` injects structured hardware rules pre-layout and verifies 0 DRC violations post-routing (backed by quantitative A/B benchmarks).
2. **Native Korean Government/Enterprise `HWPX` Authoring & PII Auditing (`hangeul-gosu`)**:
   - **Choose `yoorrard/hangeul-gosu` (`MIT`)** when submitting public-sector proposals, grant reports, or enterprise RFPs in South Korea that mandate native `.hwpx` (Hancom Office) files. It generates native HWPX tables and vector shapes, fills pages cleanly to the bottom margin, and audits numerical totals and PII leaks via Claude Skill or MCP.
3. **Physically Constrained Scientific MCP (`Harmonia`) & Hard Real-Time Audio DSP (`dsp-for-vibecoders`)**:
   - **Choose `i-am-y/Harmonia` (`MIT`)** (`xafs-science-mcp`) to ground spectroscopy analysis in `FEFF`/`Larch` physical bounds and `WeKnora` literature citations.
   - **Choose `georgi/dsp-for-vibecoders` (`MIT`)** as your `AGENTS.md` reference manual so coding agents never introduce heap allocations, mutex locks, or aliasing into real-time audio callbacks.
4. **FinOps 45-Person Team Quantitative ROI (`R1158`)**:
   - Replacing **Path A (`$9,700.00/mo`: failed PCB prototype respins + outsourced Korean HWPX proposal formatting + manual EXAFS fitting and audio glitch debugging)** with **Path C (`$300.00/mo`: `pcb-knowledge-agent` + `hangeul-gosu` + `Harmonia` + `dsp-for-vibecoders`)** saves **`$9,400.00/mo` (`-96.91%`)**.

---

## ② 🎯 Architect & Customer Soul-Searching Q&A

### Q1: Why do raw LLMs fail at hardware PCB layout even when given CLI tools like `lceda-pro`, and how does `pyl312/pcb-knowledge-agent` solve it?

- **The "Amateur Hardware Mistakes" of Unconstrained LLMs**:
  - Without domain rules, LLMs place decoupling capacitors centimeters away from MCU power pins, forget ground guard rings around crystals, route USB differential pairs with unequal lengths, use thin traces on power rails, and omit valid LCSC component IDs.
- **How `PCB-K Agent` (`★ 146`, `MIT`) Enforces Hardware Rigor**:
  1. **Pre-Design Rule Injection**: Injects structured constraints for power, MCU minimal systems, and high-speed interfaces before invoking `lceda-pro`.
  2. **End-to-End 4-Layer Routing + 0 DRC Verification**: Automates project creation -> component placement -> net wiring -> PCB import -> board outline -> 4-layer copper pour -> auto-routing -> **DRC 0-violation check** and post-design checklist review. *(Note: Human engineers still review stackup impedance and final Gerber/BOM exports per `docs/limitations.md`).*

### Q2: Why does naive "vibe coding" produce audio glitches in real-time DSP software, and how does `georgi/dsp-for-vibecoders` prevent them?

- **The Hard Real-Time Audio Thread Invariant**:
  - In a 48kHz audio callback (`64-sample` buffer = `1.33 ms` deadline), any heap allocation (`malloc`/`new`), mutex lock, or denormal float spike causes audible clicks and dropouts.
- **How `dsp-for-vibecoders` (`★ 147`, `MIT`) Trains Engineers & Agents**:
  - Provides a 44-page manual (`PDF`, `LaTeX`, and agent-ingestible `Markdown`) covering hard real-time safety, zero-delay feedback filters, anti-aliased nonlinearities, fractional delays, tail-latency profiling, and adversarial audio verification.

### Q3: How do `yoorrard/hangeul-gosu` and `i-am-y/Harmonia` enforce domain compliance in public-sector documents and materials science?

- **`yoorrard/hangeul-gosu` (`★ 159`, `MIT`)**: Builds submission-ready Korean `.hwpx` documents with native tables/charts, exact page-bottom density fitting, and automated verification of prose, numerical table sums, and PII redaction across Claude, ChatGPT, Gemini, and MCP.
- **`i-am-y/Harmonia` (`★ 153`, `MIT`)**: Exposes `xafs-science-mcp` and `harmonia-paper` to couple `FEFF`/`Larch` physically constrained EXAFS fitting with `WeKnora` literature retrieval, ensuring every reported structural parameter obeys physical degrees-of-freedom limits.

---

## ③ 🧭 Visual Architecture & Selection Diagrams

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    Start["🏢 Enterprise Domain-Constrained AI: Hardware EDA, HWPX Docs, XAFS & Audio DSP"] --> Q1{"Which specialized engineering domain are you targeting?"}
    Q1 -->|"EasyEDA Pro (lceda-pro) schematic & 4-layer PCB automation"| PCBNode["Adopt pyl312/pcb-knowledge-agent (MIT)<br/>Pre-injected PCB rules + lceda-pro CLI + 0-DRC checklist"]
    Q1 -->|"Korean government/enterprise HWPX document generation & QA"| HWPXNode["Adopt yoorrard/hangeul-gosu (MIT)<br/>Native HWPX tables/charts + page-fit + numerical & PII audit MCP"]

    Q1 -->|"Physically constrained EXAFS spectroscopy fitting & reporting"| XAFSNode["Adopt i-am-y/Harmonia (MIT)<br/>xafs-science-mcp + FEFF/Larch solvers + WeKnora source review"]
    Q1 -->|"Hard real-time audio DSP software with coding agents"| DSPNode["Adopt georgi/dsp-for-vibecoders (MIT)<br/>44-page manual (PDF/LaTeX/MD) on lock-free DSP & adversarial tests"]
```

### 3.2 End-to-End Enterprise Reference Architecture

```mermaid
flowchart LR
    subgraph HardwareEDA["① Knowledge-Augmented PCB EDA"]
        Rules["PCB Rule KB (Decoupling/Diff-Pair/LCSC)"] --> PCBK["pcb-knowledge-agent (MIT)<br/>lceda-pro CLI 4-Layer Routing (0 DRC)"]
    end

    subgraph AudioDSP["② Hard Real-Time Audio DSP"]
        DSPMan["dsp-for-vibecoders (MIT)<br/>Zero-Alloc / Lock-Free / Anti-Aliasing Rules"] --> AudioCode["Low-Tail-Latency Audio Engine"]
    end

    subgraph ScienceMCP["③ Physically Constrained Science MCP"]
        Spectrum["Measured EXAFS Spectrum"] --> Harmonia["i-am-y/Harmonia (MIT)<br/>xafs-science-mcp (FEFF/Larch + WeKnora)"]
    end

    subgraph GovDoc["④ HWPX Compliance & PII Audit Gate"]
        Hangeul["yoorrard/hangeul-gosu (MIT)<br/>Native HWPX Layout + Numerical & PII Inspector"]
    end

    HardwareEDA --> GovDoc
    AudioDSP --> GovDoc
    ScienceMCP --> GovDoc
```

### 3.3 End-to-End Execution Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Eng as Solution Architect / Domain Lead
    participant PCB as pcb-knowledge-agent (lceda-pro)
    participant DSP as dsp-for-vibecoders
    participant HM as i-am-y/Harmonia (xafs-science-mcp)
    participant HG as yoorrard/hangeul-gosu (HWPX MCP)

    Eng->>PCB: 1. Inject hardware design rules & drive lceda-pro CLI to route 4-layer PCB with 0 DRC errors
    Eng->>DSP: 2. Apply dsp-for-vibecoders constraints to generate lock-free, anti-aliased embedded audio DSP code
    Eng->>HM: 3. Run physically constrained FEFF/Larch EXAFS fits via xafs-science-mcp with WeKnora citation checks
    Eng->>HG: 4. Compile technical & financial deliverables into HWPX via hangeul-gosu with automated sum & PII audits
```

---

## ④ 📊 Peer Open-Source vs. Commercial Cloud Selection Matrix

| Dimension | `pcb-knowledge-agent` (★ 146) | `hangeul-gosu` (★ 159) | `i-am-y/Harmonia` (★ 153) | `dsp-for-vibecoders` (★ 147) | Peer OSS (Raw CLI / `python-docx` / Manual Larch) | Commercial Suites (Cadence Allegro AI / Agencies / Proprietary Suites) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Core Positioning** | Knowledge-augmented EasyEDA Pro (`lceda-pro`) PCB agent with 0-DRC check | Native Korean `HWPX` document builder, layout fitter & PII/math auditor | Physically constrained EXAFS fitting & `WeKnora`-grounded reporting MCP | 44-page engineering manual for real-time audio DSP with coding agents | Unconstrained scripts / DOCX-only tools / manual GUI fitting | `$50k+/yr` enterprise EDA / local translation agencies / proprietary lab suites |
| **Best-Fit Scenario** | Automating MCU/power/USB 4-layer PCBs with verified design rules | Public-sector & enterprise `.hwpx` proposals and reports in South Korea | Automated synchrotron XAFS material characterization & paper drafting | Guiding Claude/Codex to write glitch-free C++/Rust audio plugins & voice DSP | Simple netlists / English Word docs / single-spectrum manual fits | 16+ layer high-speed server boards / regulated manual filings |
| **Key Differentiator** | Pre-design rule injection + post-design checklist + A/B benchmark proof | Native `HWPX` tables/shapes + bottom-margin fill + numerical & PII checks | Enforces Nyquist independent-point bounds + `xafs-science-mcp` + claim review | Specifically targets LLM failure modes in real-time audio (locks, allocs, aliasing) | High rate of physical/formatting violations without domain guardrails | High enterprise support at steep licensing cost |
| **Integration Effort** | Low (Python + `lceda-pro` CLI) | Very Low (Claude Skill, ChatGPT, Gemini & MCP support with CI self-tests) | Low (`harmonia-paper` CLI + `xafs-science-mcp` server) | Very Low (drop Markdown chapters into repository `AGENTS.md`) | Medium | High (multi-month procurement) |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | `MIT` / `GPL-3.0` | Commercial Proprietary SLA |

---

## ⑤ 🧪 Quantitative ROI / FinOps TCO & 7-Card Report Summary

> **Provenance & Guardrails**:
> - **GitHub Telemetry (`measured`)**: Captured on 2026-12-13 via GitHub REST API: `pyl312/pcb-knowledge-agent` (`★ 146`, `16 forks`, `73★/d`, `MIT`, `stars_today=not_measured`), `yoorrard/hangeul-gosu` (`★ 159`, `28 forks`, `23★/d`, `MIT`, `stars_today=not_measured`), `i-am-y/Harmonia` (`★ 153`, `0 forks`, `15★/d`, `MIT`, `stars_today=not_measured`), and `georgi/dsp-for-vibecoders` (`★ 147`, `14 forks`, `25★/d`, `MIT`, `stars_today=not_measured`).
> - **FinOps TCO Model (`synthetic`, `independently_reproduced=false`)**: Modeled for a **45-person hardware engineering, materials R&D, and APAC public-sector delivery team** at a loaded rate of **`$100.00/h`**, governed by the closed-form identity $\text{Monthly Total} = \text{Infra/SaaS Spend} + (\text{Hours} \times \$100.00)$.

### 5.1 Closed-Form Monthly & Annual FinOps TCO Comparison Table

| Architecture Path | Monthly Prototyping / Agency / SaaS Spend | Monthly Respin, Fitting & Formatting Hours | Engineering Labor (`$100.00/h`) | Monthly Total Cost | Annual Total Cost | Net Savings vs. Path A |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Path A (Baseline: Failed PCB prototype respins + outsourced Korean HWPX formatting + manual EXAFS fitting & audio glitch debugging)** | `$5,400.00` | `43.0h` | `$4,300.00` | **`$9,700.00`** | `$116,400.00` | — (Baseline) |
| **Path B (Commercial auto-router add-ons + manual cross-checking of HWPX tables and PII redaction)** | `$1,680.00` | `7.7h` | `$770.00` | **`$2,450.00`** | `$29,400.00` | Saves `$7,250.00/mo` (`-74.74%`) |
| **Path C (100% `MIT` Domain-Constrained Stack: `pcb-knowledge-agent` + `hangeul-gosu` + `Harmonia` + `dsp-for-vibecoders`)** | `$60.00` | `2.40h` | `$240.00` | **`$300.00`** | `$3,600.00` | **Saves `$9,400.00/mo` (`-96.91%`)** |

### 5.2 Visual TCO Breakdown Chart

```chart
{
  "data": {
    "values": [
      { "path": "Path A: PCB Respins & Doc Outsourcing", "category": "Prototyping & Outsourcing", "cost": 5400 },
      { "path": "Path A: PCB Respins & Doc Outsourcing", "category": "Engineering Labor", "cost": 4300 },
      { "path": "Path B: Commercial EDA & Manual Audit", "category": "Prototyping & Outsourcing", "cost": 1680 },
      { "path": "Path B: Commercial EDA & Manual Audit", "category": "Engineering Labor", "cost": 770 },
      { "path": "Path C: Open-Source Stack (R1158)", "category": "Prototyping & Outsourcing", "cost": 60 },
      { "path": "Path C: Open-Source Stack (R1158)", "category": "Engineering Labor", "cost": 240 }
    ]
  },
  "semantic_types": {
    "path": "Category",
    "category": "Category",
    "cost": "Amount"
  },
  "chart_spec": {
    "chartType": "Stacked Bar Chart",
    "title": "Path C cuts monthly 45-engineer PCB EDA, HWPX doc & scientific MCP TCO by 96.91% ($9,700 to $300)",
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

- [ ] **Human Sign-Off on Stackup Impedance & Gerber/BOM (`pcb-knowledge-agent`)**: Use `pyl312/pcb-knowledge-agent` (`MIT`) to achieve 0-DRC 4-layer layouts in `lceda-pro`, then require a hardware engineer to verify physical dielectric stackup parameters and final Gerber/BOM exports (`docs/limitations.md`) before fabrication.
- [ ] **Automated Numerical & PII Audit on HWPX Deliverables (`hangeul-gosu`)**: Run `yoorrard/hangeul-gosu` (`MIT`) verification gates on every generated `.hwpx` proposal to guarantee table sum accuracy and zero PII leakage.
- [ ] **Physically Bounded Spectroscopy Fitting (`Harmonia`)**: Route XAFS analysis through `i-am-y/Harmonia` (`MIT`) `xafs-science-mcp` so candidate fits respect Nyquist degree-of-freedom bounds and `WeKnora` source verification.
- [ ] **Real-Time Audio Thread Linting (`dsp-for-vibecoders`)**: Embed the hard real-time rules from `georgi/dsp-for-vibecoders` (`MIT`) into audio project `AGENTS.md` files and run tail-latency / anti-aliasing verification in CI.
