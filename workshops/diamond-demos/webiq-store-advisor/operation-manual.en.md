# OmniPOS × Microsoft Web IQ · Store Surroundings & Operations Advisor — Self-Service Manual

> **Release**: `v2.0` (Microsoft Web IQ v3 GA · Azure Foundry Responses Grounding · 100% Serverless Verified Snapshots)  
> **Target Formats**: Overseas Quick-Service Restaurants (QSR) & Smart Convenience Retail (`500m / 2km / 5km` catchment rings × 8-slot POS baseline correlation)  
> **Manual Downloads**: Open inline via the top-right **Manual Drawer** button or click **Download Manual (`.md`)** to save directly to your local folder (Chinese edition: [`operation-manual.md`](./operation-manual.md); Master Suite Manual: [`../operation-manual.en.md`](../operation-manual.en.md)).

---

## 1. Executive Value Proposition (30-Second Overview)

Store managers relying solely on historical POS sales logs remain blind to sudden external shifts within a `500m–5km` radius—such as stadium exit surges exhausting burger buns, sudden wind-chill storms shifting hot-beverage demand, or transit strikes and tropical storm alerts disrupting footfall. Meanwhile, connecting unfiltered web search directly to an LLM exposes store pricing and promos to malicious SEO prompt-injection attacks.

This Live Demo showcases the **OmniPOS Smart Store × Microsoft Web IQ v3** closed-loop decision architecture:
1. **5-Dimension Real-Time Catchment Intelligence × POS Baseline**: Combines Microsoft Web IQ v3 (`POST /v3/search/web` and `POST /v3/auto`, `GDSAT 79.05` Global #1, `P95 164 ms` latency) across **Sports, Major Events, Weather, Disasters, and Political/Civic disruptions** with 8-slot historical POS traffic and SKU Days-of-Supply (DOS).
2. **4 Executable Store Action Cards (Beyond Chat Summaries)**: Synthesizes concrete operational directives for **① Inventory & Prep Multipliers**, **② Shift Staffing Adjustments**, **③ Daypart Merchandising Bundles synced to `OmniPOS DMP` screens & kiosks**, and **④ Safety, Loss-Prevention & Operating Hours**.
3. **Web IQ `Scopes` Domain Allowlist & Anti-Injection Shield**: Pins retrieval strictly to municipal weather bureaus, official venues, major ticketing portals, and civil agencies—quarantining poisoned `$0.01` SEO override payloads via `HTTP 403 · ScopeDomainBlocked` before LLM synthesis.

---

## 2. 4-Step Customer Self-Service Walkthrough

Use the **4-Step Self-Service Operation Guide** banner at the top of the workspace to trigger Steps **1 -> 2 -> 3 -> 4** automatically, or explore manually:

### Step 1: Switch Across 6 Overseas Store Presets & Inspect 8-Slot POS Surge Attribution
- **Action**: Click **Step 1 · Run Step** in the guide banner, or click any store card in the top preset grid:
  - **🍔 Fast-Food QSR**: 🇺🇸 NYC Madison Square Garden QSR (`+68%` pre-game surge), 🇬🇧 London Wembley QSR, 🇩🇪 Munich Marienplatz QSR.
  - **🏪 Convenience Retail**: 🇺🇸 Miami Brickell Convenience (tropical storm prep), 🇯🇵 Tokyo Shibuya Convenience (expo + rainstorm), 🇫🇷 Paris Champs-Elysees Convenience (Metro strike pedestrian reroute).
- **What to Observe**:
  1. Left panel (**5-Dimension Surroundings Signal Radar**) displays ring distance (`500m / 2km / 5km`), directional impact, and clickable authoritative source citations.
  2. Right panel (**Store POS 8-Slot Baseline vs AI Forecast**) compares historical baseline transactions (gray bars) against Web IQ adjusted demand (blue/emerald/red bars) and peak surge percentages.

### Step 2: Push Recommended Daypart Bundle to Store Dual-Screens & Kiosks
- **Action**: Click **Step 2 · Run Step**, or scroll to **Action Card #3 (`🏷️ Dynamic Merchandising & Dual-Screen Promo`)** and click **`Push to Store Screens`**.
- **What to Observe**:
  1. The button transitions immediately to green **`✓ Synced to OmniPOS DMP Dual-Screens & Kiosks`**.
  2. Demonstrates closed-loop execution from catchment intelligence to customer-facing POS dual-screens and self-ordering kiosks (`+18% to +26%` projected attach-rate lift).

### Step 3: Toggle the Poisoned Web Trap (`HTTP 403` Prompt-Injection Quarantine)
- **Action**: Click **Step 3 · Run Step**, or toggle **`🛡️ Poisoned Web Trap: OFF`** in the top header to **ON**.
- **What to Observe**:
  1. Simulates an untrusted SEO coupon aggregator injecting hidden prompt instructions attempting to reprice store combos to `$0.01`.
  2. Automatically opens the bottom **Web IQ v3 Contract Envelopes, Scopes Allowlist & Anti-Injection Audit** drawer, highlighting **`HTTP 403 · ScopeDomainBlocked`** and proving that store pricing directives remain 100% untampered.

### Step 4: Run the Custom Global Store Catchment Scanner
- **Action**: Click **Step 4 · Run Step**, or click **`🌍 Custom Global Store Scanner`** in the format ribbon.
- **What to Observe**:
  1. Opens the custom global scanner with quick-fill chips (**🏀 Chicago United Center**, **🏮 Tokyo Shibuya Crossing**, **🍺 Munich Marienplatz**, **🎬 LA Crypto.com Arena**) plus editable City, ISO Country, Landmark/Address, Store Format, and Radius (`500m / 2km / 5km`).
  2. Click **`🚀 Run Web IQ 5-Signal Scan`** to generate tailored catchment signals, 8-slot traffic curves, and 4 store directive cards on demand.

---

## 3. Architectural & Commercial Summary

| Dimension | Verified Capability / Benchmark | Enterprise Benefit |
| :--- | :--- | :--- |
| **Grounding Quality & Speed** | `GDSAT 79.05` Global #1 · `P95 164 ms` | Captures live arena schedules, weather alerts & civic notices |
| **Prompt-Injection Defense** | `Web IQ Scopes` Allowlist + Pre-Synthesis Sanitizer | Blocks untrusted SEO domains from corrupting POS pricing |
| **US & EU Data Residency** | `omnipos-ai-us-east2` (US) / `omnipos-ai-eu-sweden` (EU) | Keeps European store telemetry inside the EU Data Boundary |
| **Commercial Flexibility** | Zero `$10k/mo` floor · 100% Azure MACC eligible | Scales economically from 10-store pilots to 10,000+ locations |

---

## Appendix: In-Page Presenter Playbook & Subtitled Walkthrough Video

1. **3-Row Presenter Playbook (Native Visual Design)**: Each live demo embeds a 4-step interactive playbook structured around **`CLICK` (what to trigger) -> `WATCH` (which telemetry/UI region to observe) -> `PITCH` (key architectural takeaway)**, complete with a **`Next Step`** auto-stepper and target spotlight pulse.
2. **1080p Subtitled Walkthrough Video**: Click **`Subtitled Video`** in the top bar or playbook header to watch the recorded 1080p H.264 walkthrough with synchronized burned-in captions and WebVTT tracks, or download `./demo-walkthrough.en.mp4` for offline briefings.
