# Smart Retail & Foodservice AI Interactive Live Demos — Customer Self-Service Master Manual

> **Scope**: Global Smart Retail & Quick-Service Restaurant (QSR) AI Reference Suite (`BiteGo` × `OmniPOS` × `Microsoft Azure AI Speech` / `Microsoft Foundry` / `Microsoft Web IQ v3`)  
> **Runtime Model**: 100% Serverless Static Browser Workbenches (zero local installation, zero plaintext API keys, zero voiceprint or PII disk retention)  
> **Bilingual Downloads**: Available in English ([`operation-manual.en.md`](./operation-manual.en.md)) and Simplified Chinese ([`operation-manual.md`](./operation-manual.md)), with dedicated `.md` manuals inside every demo folder.

---

## 1. Live Demo Entrypoints & Downloadable Manual Matrix

Every Live Demo page includes an **On-Page Self-Service Walkthrough Guide** (clicking any step button triggers that exact live scenario on the page), an **In-Page Slide-Over Markdown Manual Reader**, and **One-Click `.md` Manual Download Buttons**:

| Demo | Workbench Name | Core Architectural Validation | Live Demo URLs (`EN` / `zh-CN`) | Standalone `.md` Manual |
| :--- | :--- | :--- | :--- | :--- |
| **Demo 01** | **BiteGo Multilingual Full-Duplex AI Voice Ordering Kiosk** | Azure AI Speech Voice Live (`2026-07-15`) · `gpt-realtime-2.1` · 24kHz multi-accent turns · **`<30ms` mid-sentence Barge-In cutoff** · **`Turn-Epoch` anti-ghost-item cart fence** | [EN Demo](./voice-ordering-kiosk/index.en.html) · [ZH](./voice-ordering-kiosk/index.html) | [EN `.md`](./voice-ordering-kiosk/operation-manual.en.md) · [ZH `.md`](./voice-ordering-kiosk/operation-manual.md) |
| **Demo 02** | **OmniPOS × Microsoft Web IQ Store Surroundings & Operations Advisor** | Microsoft Web IQ v3 (`POST /v3/search/web` & `/v3/auto`) · **5-dimension catchment signals × 8-slot POS surge elasticity** · **4 executable terminal directives** · **`Scopes` anti-injection shield** | [EN Demo](./webiq-store-advisor/index.en.html) · [ZH](./webiq-store-advisor/index.html) | [EN `.md`](./webiq-store-advisor/operation-manual.en.md) · [ZH `.md`](./webiq-store-advisor/operation-manual.md) |
| **Demo 03** | **OmniPOS US & EU 3-Act Smart Retail Interactive Workbench** | **Act 1**: 10m Regional STS Keyless Direct (`590ms -> 285ms`) + Phrase List ASR<br>**Act 2**: Luna / Terra / Sol 3-tier FinOps + `99.8%` Prompt Cache (`-63.2%` cost)<br>**Act 3**: Web IQ domain-pinned recall check vs SEO poisoning trap | [EN Workbench](./smart-retail-pos/live-demo.en.html) · [ZH](./smart-retail-pos/live-demo.html)<br>([H5 Portal](./smart-retail-pos/index.en.html)) | [EN `.md`](./smart-retail-pos/operation-manual.en.md) · [ZH `.md`](./smart-retail-pos/operation-manual.md) |

---

## 2. Recommended 10-Minute Executive Self-Service Walkthrough

Follow this sequence to evaluate customer-facing voice UX, store-manager operational intelligence, and cloud-edge FinOps/governance end to end in under 10 minutes:

### Stop 1: BiteGo Full-Duplex AI Voice Ordering Kiosk (~3 Minutes)
1. Open **[Demo 01 · BiteGo Voice Ordering Kiosk](./voice-ordering-kiosk/index.en.html)** and locate the **Self-Service Operation Guide** at the top of the right-hand console.
2. Click **Step 1 — Baseline Multi-Modifier Order (`$48.83`)**: Listen to the 24kHz customer audio (`1 Americano + 2 Coca-Cola, one with no ice`) and watch `gpt-realtime-2.1` switch categories, split per-cup modifiers, and compute NY 8.5% sales tax (`$45.00 + $3.83 = $48.83`).
3. Click **Step 2 — 1.8s Mid-Sentence Barge-In Cutoff (`<30ms`)**: Watch the assistant get interrupted 1.8 seconds into speech, cut off Web Audio playback in **`< 30ms`**, advance `Turn-Epoch`, block stale tool calls (`⛔ [STALE BLOCKED]`), and cleanly replace the cart.
4. Click **Step 3 — 5-Country Native Locale & Tax Switch** and **Step 4 — Touch + Voice Modifier & Receipt Checkout** to inspect UK/EU regional routing (`omnipos-ai-eu-sweden`) and itemized VAT/IVA/TVA/MwSt receipts.

### Stop 2: OmniPOS × Microsoft Web IQ Store Operations Advisor (~3.5 Minutes)
1. Open **[Demo 02 · Web IQ Store Advisor](./webiq-store-advisor/index.en.html)** and use the **4-Step Self-Service Guide** banner at the top of the workspace.
2. Click **Step 1 — Overseas Catchment & 8-Slot POS Surge**: Inspect NYC Madison Square Garden QSR (`+68%` game-night surge) or switch across London Wembley, Munich Marienplatz, Miami Brickell (tropical storm alert), Tokyo Shibuya, and Paris Champs-Elysees (Metro strike rerouting).
3. Click **Step 2 — Push Bundle to Store Screens & Kiosks**: Sync the recommended daypart combo on Action Card #3 directly to `OmniPOS DMP` digital menu boards and self-ordering kiosks.
4. Click **Step 3 — Toggle Poisoned Web Trap (`HTTP 403`)**: Inject a simulated malicious SEO snippet attempting a `$0.01` price override and verify `HTTP 403 · ScopeDomainBlocked` quarantine in the bottom governance drawer.
5. Click **Step 4 — Custom Global Store Catchment Scan**: Scan any global landmark and catchment radius (`0.5km / 2km / 5km`).

### Stop 3: OmniPOS 3-Act Serverless AI Landing Zone Workbench (~3.5 Minutes)
1. Open **[Demo 03 · 3-Act Interactive Workbench](./smart-retail-pos/live-demo.en.html)** and step through **Steps 1–4**:
   - **Act 01 (AI Audio & 10m Regional STS)**: Compare `285ms` regional direct WebSocket vs `590ms` proxy (`-51.7%` latency) across 6 store accents with Dynamic Phrase List hotword boosting.
   - **Act 02 (3-Tier Store FinOps & 99.8% Prompt Cache)**: Run the `L1 Luna (70%) -> L2 Terra (22%) -> L3 Sol (8%)` routing funnel with `2,249 / 2,252` cached prefix tokens (`99.8%` hit rate, `-63.2%` monthly cost reduction).
   - **Act 03 (Web IQ Regulatory Allowlist vs Search Poisoning)**: Verify `fda.gov / efsa.europa.eu / ec.europa.eu/safety-gate` recall grounding and untrusted domain blocking.

---

## 3. Control Plane & Data Plane Reference Topology

```
[Store Edge Fleet: BiteGo Kiosk S1 / OmniPOS Dual-Screen POS / Mobile Store Tablet]
       │  1. Device attestation -> mint 10-minute Regional STS token (zero static keys on device)
       ▼
[Control Plane: Microsoft Entra ID Keyless RBAC + US/EU Regional STS Token Broker]
       │
       ├──► [Data Plane A · Full-Duplex Voice] Direct 24kHz WebSocket to Azure AI Speech Voice Live
       │      • US East 2 (579ms WS / 285ms STS) & EU Sweden Central (312ms STS)
       │      • <30ms Web Audio instant stop + Turn-Epoch cart state fence
       │
       ├──► [Data Plane B · Catchment Grounding] Microsoft Web IQ v3 (/v3/search/web · /v3/auto)
       │      • GDSAT 79.05 #1 · P95 164ms · Scopes domain allowlist anti-injection shield (HTTP 403)
       │
       └──► [Data Plane C · Store FinOps Routing] Microsoft Foundry 3-Tier Funnel
              • L1 Luna / L2 Terra / L3 Sol + 99.8% Prompt Caching (-63.2% inference TCO)
```

---

## 4. Self-Service Troubleshooting & FAQ

1. **No audio plays when I click a voice clip?**
   - Modern browsers require one user click on the page before unlocking Web Audio playback. Clicking any step button in the Self-Service Guide or any clip card unlocks 24kHz audio immediately; also check that your device volume is unmuted.
2. **Do I need a physical microphone or Azure credentials to run the demos?**
   - **No.** Every workbench ships with sealed 24kHz multi-accent WAV captures and verified US East 2 / EU Sweden Central Azure telemetry snapshots so every feature works out of the box. If a microphone is connected, you can optionally switch to Browser Local Mic mode in Demo 01 and Demo 03.
3. **How do I download the manuals for offline team review?**
   - Click **Download Manual (`.md`)** in the top bar, Self-Service Guide, or Slide-Over Manual Drawer on any page to save the standalone Markdown file directly to your local folder.

---

## Appendix: In-Page Presenter Playbook & Subtitled Walkthrough Video

1. **3-Row Presenter Playbook (Native Visual Design)**: Each live demo embeds a 4-step interactive playbook structured around **`CLICK` (what to trigger) -> `WATCH` (which telemetry/UI region to observe) -> `PITCH` (key architectural takeaway)**, complete with a **`Next Step`** auto-stepper and target spotlight pulse.
2. **1080p Subtitled Walkthrough Video**: Click **`Subtitled Video`** in the top bar or playbook header to watch the recorded 1080p H.264 walkthrough with synchronized burned-in captions and WebVTT tracks, or download `./demo-walkthrough.en.mp4` for offline briefings.
