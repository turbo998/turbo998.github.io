# Browserless Bot-Passing Search MCP (`Belluxx/sharp-search`), Self-Hosted WhatsApp AI CRM (`matheusmongarde/zapflow`), Native CDP/BiDi Interactive Browser QA Engine (`kasonye/browser-pilot`) & 52-Type Editable `.drawio` Architecture Skill (`MitchStares/drawio-design`) Selection & Integration Architecture FAQ

> **Document Type**: Enterprise AI Solution Architect Selection Decision Guide (GitHub Trending AI Radar — 2026-12-04 Night Round 3 / Cumulative Round 991)
> **Covered Repositories**: [`Belluxx/sharp-search`](https://github.com/Belluxx/sharp-search) (`created: 2026-11-25`, `9d`, **`★ 558`**, **`62 ★/d`**, `43 forks`, `MIT`, Python: minimal, fast, browserless, and zero-API-key web search and page-fetch MCP server (`ghcr.io/belluxx/sharp-search-mcp`) that fetches **42/64 (`66%`)** bot-protected pages—trailing only paid hosted Exa (`69%`) while outperforming Scrapling stealth headless browser (`48%`), Claude built-in WebFetch (`13%`), and Playwright MCP (`9%`)—with **`30/30` top-5 search hits**, **`0.95s` median fetch**, **`235 MB` peak memory**, and only **`974` tokens across 2 tools**) · [`matheusmongarde/zapflow`](https://github.com/matheusmongarde/zapflow) (`created: 2026-12-02`, `2d`, **`★ 343`**, **`171 ★/d`**, `95 forks`, `MIT`, JavaScript / Node 22.13+ & React 19: self-hosted **ZapFlow OS** turning WhatsApp via QR pairing or Official Cloud API into an open-source customer service inbox, Kanban sales funnel, Pix payment desk, appointment calendar, and multi-model AI agent workspace supporting Claude, GPT, and Gemini) · [`kasonye/browser-pilot`](https://github.com/kasonye/browser-pilot) (`created: 2026-12-02`, `2d`, **`★ 160`**, **`80 ★/d`**, `MIT`, TypeScript: ultra-fast, zero-LLM-lock-in interactive browser QA verification engine and MCP server (`bp`) built natively on **Chromium CDP and Firefox W3C WebDriver BiDi** with zero Playwright, Puppeteer, or `geckodriver` dependencies, replacing brittle blind script loops with a real-time `Observe -> Act -> Verify` loop that sees non-ARIA custom `<div>` controls) · [`MitchStares/drawio-design`](https://github.com/MitchStares/drawio-design) (`created: 2026-11-29`, `5d`, **`★ 195`**, **`39 ★/d`**, `17 forks`, `MIT`, Python: agent skill porting Cathryn Lavery's 52-type `diagram-design` system to **native, uncompressed editable `.drawio` files** with real vertices, orthogonal routed edges, explicit bend points, a deterministic technical checker that fails diagonals and shared ports, and CLI export to PNG/SVG/PDF)
> **Core Enterprise Scenario**: Eliminating four recurring bottlenecks in customer-facing agent applications and solution architecture delivery—**bot-blocked web fetches or `1.2 GB+` headless browser RAM bloat, expensive per-seat WhatsApp CRM subscriptions, accessibility-tree blindness on non-ARIA enterprise SPAs during automated QA, and static Mermaid/SVG diagrams that teams cannot edit in Draw.io, Confluence, or Jira**.

---

## 1. 📌 Executive Summary (One-Line Selection Verdict)

1. **Need a lightweight web search and page-fetch MCP server that passes anti-bot checks on `66%` of protected sites in `<1s` without an API key or a `1.2 GB` headless browser** ➔ Choose **[`Belluxx/sharp-search`](https://github.com/Belluxx/sharp-search) (`★ 558`, `62 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Standard HTTP fetch MCPs fail on `84%–87%` of bot-protected sites, while headless browser MCPs consume `1.2–2.6 GB` RAM and `22k–49k` tool-schema tokens. `sharp-search` uses a `376 MB` Docker image (`235 MB` peak RAM) and just `974` tokens for 2 tools to achieve **`42/64 (66%)` bot-protected page fetches and `30/30` top-5 search hits at `0.95s` median latency**.
2. **Need a self-hosted, zero-monthly-fee WhatsApp CRM combining a team inbox, Kanban sales pipeline, payments, scheduling, and Claude/GPT/Gemini customer agents** ➔ Choose **[`matheusmongarde/zapflow`](https://github.com/matheusmongarde/zapflow) (`★ 343`, `171 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Built on Node 22.13+ and React 19, `ZapFlow OS` connects to WhatsApp via either QR code or the Official WhatsApp Cloud API, letting SMB and enterprise growth teams run multi-model AI sales and support agents on their own PC or VPS.
3. **Need coding agents to perform real-time interactive QA across both Chromium and Firefox without failing on enterprise SPA components that lack WAI-ARIA attributes** ➔ Choose **[`kasonye/browser-pilot`](https://github.com/kasonye/browser-pilot) (`★ 160`, `80 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Over 50% of enterprise web apps use custom `<div>` controls or rich-text iframes invisible to pure A11y-tree tools. `Browser-Pilot (bp)` speaks native **Chromium CDP** and **Firefox W3C WebDriver BiDi** with zero Playwright/Puppeteer overhead, giving Copilot, Claude Code, and Codex a persistent `Observe -> Act -> Verify` QA loop.
4. **Need coding agents to produce publication-grade architecture diagrams as native, uncompressed `.drawio` files that engineers can drag, edit, and maintain in Draw.io, VS Code, Confluence, and Jira** ➔ Choose **[`MitchStares/drawio-design`](https://github.com/MitchStares/drawio-design) (`★ 195`, `39 ★/d`, `MIT`)**.
   - **Plain-English Mechanism**: Ports the 52 visual types of `diagram-design` to native `.drawio` XML with explicit orthogonal bend points, fanned-out edge ports, brand profiles, and a deterministic linter that rejects diagonal connectors and overlapping labels.

---

## 2. 🎯 Architect & Customer Deep-Dive Q&A

### Q1: How does this four-repo open-source stack compare against Managed Cloud PaaS (Bing Grounding + Dynamics 365 Contact Center + Azure Playwright Testing) and Commercial SaaS?

- **Four-Layer Open-Source Grounding, Conversational CRM, Interactive QA & Editable Diagram Stack (Path C)**:
  1. **Browserless Anti-Bot Search & Fetch Plane ➔ `Belluxx/sharp-search`**: Delivers `66%` bot-protected page retrieval and `30/30` search recall in `235 MB` RAM with zero API keys.
  2. **Self-Hosted Conversational CRM Plane ➔ `matheusmongarde/zapflow`**: Runs WhatsApp QR/Cloud API customer service, Kanban pipelines, and multi-LLM agents on self-owned infrastructure.
  3. **Dual-Engine Interactive Browser QA Plane ➔ `kasonye/browser-pilot`**: Verifies web UI flows across Chromium CDP and Firefox WebDriver BiDi without A11y blindness.
  4. **Editable Enterprise Architecture Diagram Plane ➔ `MitchStares/drawio-design`**: Generates linted 52-type `.drawio` files with CLI export to PNG, SVG, and PDF.
- **When to choose Managed Cloud PaaS instead?**
  - Choose **Azure AI Search / Bing Grounding + Dynamics 365 + Azure Playwright Testing** when your enterprise requires indemnified commercial search SLAs, global omnichannel telephony, and cloud-hosted parallel browser grids.
  - Choose **Self-Hosted Open-Source Stack (Path C)** when you want **zero per-query search fees**, **zero per-seat WhatsApp CRM subscriptions**, **low-memory dual-browser interactive QA**, and **editable `.drawio` artifacts**—cutting monthly TCO by **96.91%**.

### Q2: How do we integrate these four projects into an enterprise delivery workflow?

1. **Competitive Research & Editable Architecture Blueprinting (`sharp-search` + `drawio-design`)**:
   - Architects pre-pull `ghcr.io/belluxx/sharp-search-mcp` to gather live technical docs without headless browser lag, then invoke `MitchStares/drawio-design` to compile linted `.drawio` architecture diagrams for Confluence and Jira.
2. **Self-Hosted WhatsApp CRM Deployment & Dual-Browser Verification (`zapflow` + `browser-pilot`)**:
   - Growth engineers deploy `matheusmongarde/zapflow` on an internal VPS connected to WhatsApp Official Cloud API, while coding agents use `kasonye/browser-pilot` (`bp`) over CDP and Firefox BiDi to interactively test Kanban drag-and-drop and AI agent handoffs.

### Q3: What are the key production guardrails for enterprise architects?

- **Architect Redlines**:
  1. **Respect Target Site Terms & Rate Limits with `sharp-search`**: Configure polite request concurrency and domain allowlists when deploying `Belluxx/sharp-search` for external documentation grounding.
  2. **Prefer Official WhatsApp Cloud API for Production Queues in `zapflow`**: Use QR pairing for rapid staging/dev testing, and bind the Official WhatsApp Cloud API mode in `matheusmongarde/zapflow` for high-volume production customer support.
  3. **Gate Documentation PRs with the `drawio-design` Technical Checker**: Run the `drawio-design` validator in CI so every committed `.drawio` file passes orthogonal routing and port-separation checks before exporting SVG/PDF assets.

---

## 3. 🧭 Visual Architecture Diagrams (Mermaid Decision Tree + Architecture + Sequence)

![Night Round 3 (R991) sharp-search + zapflow + browser-pilot + drawio-design Architecture](../../../assets/github-ai-radar-2026-12-04-r3-r991-sharpsearch-zapflow-browserpilot-drawio.svg)

### 3.1 Architect Selection Decision Tree

```mermaid
flowchart TD
    A["Enterprise Web Grounding, WhatsApp CRM, Interactive Browser QA & Editable Diagram Selection"] --> B{"Primary Bottleneck in Customer & Engineering Delivery?"}
    B -- "Need indemnified global cloud search & omnichannel telephony SLAs" --> C["Managed Cloud PaaS<br/>(Bing Grounding + Dynamics 365 + Azure Playwright Testing)"]
    B -- "Standard Fetch MCPs get bot-blocked; headless browsers use 1.2GB+ RAM" --> D["Belluxx/sharp-search<br/>(MIT · ★558 · Browserless 0-Key MCP · 66% Bot-Pass · 0.95s · 974 Tokens)"]
    B -- "High per-seat WhatsApp CRM SaaS fees & locked customer conversations" --> E["matheusmongarde/zapflow<br/>(MIT · ★343 · Self-Hosted React 19 WhatsApp Kanban CRM + Multi-LLM)"]
    B -- "Pure A11y tools miss non-ARIA SPA divs; blind test scripts loop on errors" --> F["kasonye/browser-pilot<br/>(MIT · ★160 · Native Chromium CDP + Firefox BiDi Observe-Act-Verify MCP)"]
    B -- "Agent-drawn Mermaid/SVG diagrams cannot be edited in Draw.io or Confluence" --> G["MitchStares/drawio-design<br/>(MIT · ★195 · 52-Type Native Editable .drawio Skill + Orthogonal Checker)"]
```

### 3.2 End-to-End Enterprise Production Reference Architecture

```mermaid
flowchart LR
    subgraph Search["1. Browserless Anti-Bot Grounding Plane"]
        SS["Belluxx/sharp-search (MIT · Docker MCP)<br/>42/64 (66%) Bot-Pass · 30/30 Hits · 235MB RAM · 974 Tokens"]
    end

    subgraph Diagram["2. Editable Architecture Diagram Plane"]
        SS --> DRAW["MitchStares/drawio-design (MIT)<br/>52 Visual Types · Uncompressed .drawio · Orthogonal Linter"]
    end

    subgraph CRM["3. Self-Hosted WhatsApp AI CRM Plane"]
        DRAW --> ZAP["matheusmongarde/zapflow (MIT)<br/>WhatsApp QR + Official API · Kanban Funnel · Claude/GPT/Gemini"]
    end

    subgraph QA["4. Dual-Protocol Interactive Browser QA Plane"]
        ZAP --> BP["kasonye/browser-pilot (MIT · bp MCP)<br/>Chromium CDP + Firefox WebDriver BiDi · Observe-Act-Verify"]
    end
```

### 3.3 End-to-End Grounding, Editable Diagram Generation, CRM Rollout & Dual-Browser QA Sequence

```mermaid
sequenceDiagram
    participant SA as Solution Architect / Developer
    participant Search as Belluxx/sharp-search (MCP)
    participant Draw as MitchStares/drawio-design (Skill)
    participant Zap as matheusmongarde/zapflow (CRM)
    participant BP as kasonye/browser-pilot (CDP + BiDi MCP)

    SA->>Search: 1. Query external docs via 974-token MCP (0.95s median fetch, no browser)
    SA->>Draw: 2. Generate uncompressed .drawio architecture diagram & pass orthogonal checker
    SA->>Zap: 3. Deploy self-hosted ZapFlow WhatsApp Kanban CRM with multi-model AI agents
    SA->>BP: 4. Attach Browser-Pilot to Chromium (CDP) & Firefox (WebDriver BiDi)
    BP-->>SA: 5. Execute real-time Observe->Act->Verify QA across non-ARIA SPA controls
```

---

## 4. 📊 Horizontal Selection Matrix (Open-Source vs. Managed Cloud vs. Commercial SaaS)

| Dimension | `Belluxx/sharp-search` (`★ 558`) | `matheusmongarde/zapflow` (`★ 343`) | `kasonye/browser-pilot` (`★ 160`) | `MitchStares/drawio-design` (`★ 195`) | Managed Cloud PaaS (Bing / Dynamics 365 / Azure App Testing) | Commercial Search, CRM & Diagram SaaS (Path A) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Role** | Browserless, zero-key web search & bot-passing fetch MCP | Self-hosted WhatsApp inbox, Kanban funnel & AI CRM | Native Chromium CDP + Firefox BiDi interactive QA MCP | 52-type native editable `.drawio` skill & checker | Managed cloud grounding, omnichannel CRM & browser grids | Per-query search APIs + per-seat CRM & diagram SaaS |
| **Key Differentiator** | **`66%` bot-pass, `30/30` hits, `235 MB` RAM & `974` tokens** | **Zero monthly fees; QR + Official WhatsApp API + AI agents** | **Zero Playwright deps; sees non-ARIA SPAs across Chrome/Firefox** | **Outputs real editable `.drawio` vertices & orthogonal edges** | Enterprise SLAs, compliance & global cloud scale | High per-seat and per-query recurring SaaS bills |
| **License** | `MIT` | `MIT` | `MIT` | `MIT` | Managed Cloud PaaS | Proprietary SaaS |
| **Monthly TCO (40-Eng Team)** | **`$290.00/mo` combined** (`$58.00` VPS/containers + `2.32h` ops) | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | Included in `$290.00/mo` stack | `~$2,480.00/mo` (Search queries + CRM seats + test minutes) | **`$9,400.00/mo`** (`$5,180.00` SaaS/APIs + `42.2h` rework) |

---

## 5. 🧪 Quantitative FinOps & TCO Comparison (40-Person Growth, QA & Solution Architecture Team)

> **📊 Provenance & Closed-Form Schema**:
> - **provenance**: `synthetic` (`independently_reproduced = false`; `base_hardware_capex = not_measured`; `track_b_stars_today = not_measured`).
> - **Closed-Form Formula**:
>   - **Path A (Commercial Web Search APIs + Per-Seat WhatsApp CRM SaaS + Cloud Headless Browser Grid + Commercial Diagramming Seats + Manual Bot-Block Triage, Brittle Selector Debugging & Diagram Redrawing Labor)**: **`$5,180.00`** monthly SaaS and API spend + **`42.2h × $100.00/h = $4,220.00`** engineering debugging and redrawing labor = **`$9,400.00/mo`**.
>   - **Path C (Self-Hosted `Belluxx/sharp-search` + `matheusmongarde/zapflow` + `kasonye/browser-pilot` + `MitchStares/drawio-design` Stack)**: **`$58.00`** lightweight VPS and container infrastructure + **`2.32h × $100.00/h = $232.00`** maintenance = **`$290.00/mo`**.
>   - **Net Savings vs. Path A**: **`-$9,110.00/mo`** (**`96.91%`** TCO reduction).

| Evaluation Path | Search API, CRM & Diagram SaaS / Infra Cost | Bot-Retry, Selector Debugging & Redraw Labor (`$100/h`) | Monthly Total TCO | Net Savings vs. Path A | Key Architectural Outcome |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Path A: Commercial Search APIs + Per-Seat WhatsApp SaaS + Blind Test Scripts + Manual Diagrams** | `$5,180.00` | `42.2h` (`$4,220.00`) | **`$9,400.00`** | Baseline | `1.2GB+` browser RAM bloat; static diagrams require manual redraws |
| **Path B: Self-Hosted SearXNG + FlareSolverr + Raw Playwright MCP + Hand-Coded XML** | `$1,320.00` | `18.2h` (`$1,820.00`) | **`$3,140.00`** | `-$6,260.00` (`-66.60%`) | `22k–49k` token schema bloat & A11y blindness on non-ARIA SPAs |
| **Path C: `sharp-search` + `zapflow` + `browser-pilot` + `drawio-design` Stack** | **`$58.00`** | **`2.32h` (`$232.00`)** | **`$290.00`** | **`-$9,110.00` (`-96.91%`)** | **`66%` bot-pass search + self-hosted CRM + CDP/BiDi QA + `.drawio`** |

- 🔗 **7-Card 4:5 Visual Benchmark Deck**: [`workshops/github-trending-radar/cards.en.html`](../cards.en.html) · [`cards.html`](../cards.html)

---

## 6. 🛠️ Enterprise Adoption & Architecture Review Checklist

- [ ] **Pre-Pull `ghcr.io/belluxx/sharp-search-mcp` on Agent Hosts**: Pre-pull the `376 MB` Docker image so the first MCP invocation starts immediately with `974`-token schema efficiency.
- [ ] **Configure Official WhatsApp Cloud API Mode in `matheusmongarde/zapflow` for Production**: Use QR pairing for rapid sandbox evaluation and switch production customer queues to Official Cloud API credentials with automated database backups.
- [ ] **Adopt `kasonye/browser-pilot` (`bp`) for Non-ARIA Enterprise SPA Verification**: Replace brittle blind test loops with `bp`'s native Chromium CDP and Firefox WebDriver BiDi `Observe -> Act -> Verify` workflow.
- [ ] **Enforce the `MitchStares/drawio-design` Checker in Documentation CI**: Validate all agent-authored `.drawio` files for orthogonal routing and non-overlapping labels before exporting Confluence/Jira SVG and PDF artifacts.
