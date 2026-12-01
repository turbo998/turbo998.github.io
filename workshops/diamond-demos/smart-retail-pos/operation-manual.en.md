# OmniPOS Global Smart Retail · 3-Act Interactive Demo Workbench — Self-Service Manual

> **Release**: `2026.11-omnipos-sanitized` (42 Sealed US East 2 & EU Sweden Central Telemetry Snapshots · 100% Serverless Self-Contained Workbench)  
> **Validation Scope**: `Act 01` AI Audio & 10m Regional STS Direct · `Act 02` Store POS 3-Tier FinOps & 99.8% Prompt Cache · `Act 03` Web IQ Domain-Pinned Guardrails  
> **Manual Downloads**: Read inline via the top **Manual Drawer** button or click **Download Manual (`.md`)** to save directly to your local folder (Chinese edition: [`operation-manual.md`](./operation-manual.md); Master Suite Manual: [`../operation-manual.en.md`](../operation-manual.en.md)).

---

## 1. Workbench Scope & Three Core Engineering Pillars

Designed for retail and foodservice CTOs, enterprise architects, and security officers, this 3-Act workbench validates the cloud-edge landing zone for 10,000+ US & EU smart store terminals:

1. **Act 01 — AI Audio & 10m Regional STS Keyless Direct**: Eliminates static API keys on store devices (`disableLocalAuth: true`) by minting **10-minute Regional STS tokens** via Microsoft Entra ID. Store terminals establish direct WebSockets to `eastus2` (`285 ms`) or `swedencentral` (`312 ms`), cutting first-packet latency by **`-51.7%`** versus `590 ms` backend proxies while applying Dynamic Phrase List hotword boosting across 6 store accents.
2. **Act 02 — Store POS 3-Tier FinOps & 99.8% Prompt Caching**: Pre-aggregates raw POS rows in local SQL (`-99.4%` input tokens) and routes store tasks across **`L1 Luna (70%) -> L2 Terra (22%) -> L3 Sol (8%)`** with **`2,249 / 2,252` (`99.8%`) cached prefix tokens**, reducing monthly inference spend by **`-63.2% to -65.8%`**.
3. **Act 03 — Web IQ v3 Authoritative Regulatory Guardrails**: Enforces `Web IQ Scopes` domain allowlists (`fda.gov`, `efsa.europa.eu`, `ec.europa.eu/safety-gate`) for food-safety recalls and municipal compliance, blocking untrusted SEO prompt-injection traps with **`403 ScopeDomainBlocked`**.

---

## 2. 4-Step Customer Self-Service Walkthrough

Use the **4-Step Self-Service Operation Guide** banner at the top of the workbench to trigger Steps **1 -> 2 -> 3 -> 4** with one click, or interact with each Act directly:

### Step 1: Act 01 — Multi-Accent 24kHz Store WAVs, 10m Regional STS & Phrase List Boost
- **Action**: Click **Step 1 · Run Act 01** in the guide banner, or in **ACT 01** select any of the 6 store WAV captures (`en-US`, `en-GB`, `en-IN`, `de-DE`, `fr-FR`, `es-ES`), toggle **`🇺🇸 US East 2`** / **`🇪🇺 EU Sweden`**, and enable **`Dynamic Phrase List Hotword Boost`**.
- **What to Observe**:
  1. Plays authentic store counter audio (or click **`🎙️ Simulate / Record Local Mic`** to test your own microphone).
  2. Compares **`285 ms` Regional STS Direct WebSocket** against **`590 ms` Application Proxy** latency alongside the keyless STS JWT claims.
  3. Toggle Phrase List Boost off and on to see exact recognition gains on specialty SKUs (`Matcha Oat Croissant`, `Cardamom Chai Latte`, flight/order codes).

### Step 2: Act 02 — Run the L1 -> L2 -> L3 3-Tier FinOps Funnel & 99.8% Cache Waterfall
- **Action**: Click **Step 2 · Run Act 02**, or switch to **ACT 02**, pick any US/EU store dataset (NYC, London, Berlin, Paris, Chicago, Madrid), and click **`🚀 Run Full L1 -> L2 -> L3 Funnel Comparison`**.
- **What to Observe**:
  1. Executes **L1 `Luna`** (routine shift checks, 70% share), **L2 `Terra`** (margin & waste diagnostics, 22% share), and **L3 `Sol`** (complex multi-factor root cause, 8% share) side by side.
  2. Displays the **`2,249 / 2,252` (`99.8%`) prompt cache hit rate** and **`-63.2%` monthly FinOps waterfall**—plus a custom operator prompt box to compare model tiers interactively.

### Step 3: Act 03 — Test Web IQ Scopes Allowlist vs Poisoned Search Injection Trap
- **Action**: Click **Step 3 · Run Act 03**, or switch to **ACT 03**, keep both **`Enforce Web IQ Scopes Allowlist`** and **`Inject Poisoned SEO Trap Page`** checked, and click **`🛡️ Execute Web IQ Grounded Verification`**.
- **What to Observe**:
  1. With the allowlist active, only statutory regulators (`fda.gov`, `efsa.europa.eu`, `ec.europa.eu/safety-gate`) are admitted while poisoned third-party pages are quarantined (`403 ScopeDomainBlocked`).
  2. Uncheck **Enforce Web IQ Scopes Allowlist** and re-run to contrast how unfiltered web search gets hijacked by spoofed recall notices.

### Step 4: Dual-Region STS Warmup & Standalone Deep-Dive PoCs
- **Action**: Click **Step 4 · Warmup & Explore PoCs** (or click **`⚡ Warmup / Refresh STS Token & Prompt Cache`** in the top bar), then jump directly to the two companion deep-dive terminals:
  - **[BiteGo Multilingual Full-Duplex Voice Ordering Kiosk](../voice-ordering-kiosk/index.en.html)** (`<30ms` Barge-In & `Turn-Epoch` Cart Fence)
  - **[OmniPOS × Web IQ Store Surroundings & Operations Advisor](../webiq-store-advisor/index.en.html)** (5-Signal Catchment Radar × 8-Slot POS Surge & DMP Screen Push)

---

## 3. Verified Architectural Benchmarks

| Workbench Pillar | Mechanism | Verified Benchmark |
| :--- | :--- | :--- |
| **Keyless Regional Direct** | `Entra ID RBAC` + `10m Regional STS JWT` | US `285 ms` / EU `312 ms` (`-51.7%` vs proxy) |
| **Noise-Resilient Store ASR** | `Azure AI Speech` + Dynamic `Phrase List` | Clean WER `1.7%–2.0%` · 70dB noisy store `5.1%` |
| **3-Tier Store FinOps** | SQL Pre-Aggregation + `Luna / Terra / Sol` + Cache | `99.8%` cache hit (`2,249/2,252`) · `-63.2%` cost |
| **Regulatory Grounding** | `Microsoft Web IQ v3 Scopes` Allowlist | `GDSAT 79.05 #1` · `P95 164 ms` · `403` trap block |

---

## Appendix: In-Page Presenter Playbook & Subtitled Walkthrough Video

1. **3-Row Presenter Playbook (Native Visual Design)**: Each live demo embeds a 4-step interactive playbook structured around **`CLICK` (what to trigger) -> `WATCH` (which telemetry/UI region to observe) -> `PITCH` (key architectural takeaway)**, complete with a **`Next Step`** auto-stepper and target spotlight pulse.
2. **1080p Subtitled Walkthrough Video**: Click **`Subtitled Video`** in the top bar or playbook header to watch the recorded 1080p H.264 walkthrough with synchronized burned-in captions and WebVTT tracks, or download `./demo-walkthrough.en.mp4` for offline briefings.
