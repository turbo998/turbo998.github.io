# BiteGo Multilingual Full-Duplex AI Voice Ordering Kiosk — Self-Service Operation Manual

> **Release**: `v2.0` (Azure AI Speech Voice Live `2026-07-15` · `gpt-realtime-2.1` · 100% Serverless Verified 24kHz Capture + Optional Browser Mic)  
> **Terminal Profile**: `BiteGo Kiosk S1` 24" Portrait Smart Kiosk (4-Mic Far-Field Linear Array + AEC + 60fps RMS Voice Orb)  
> **Manual Downloads**: Read inline via the top-right **Manual Drawer** button or click **Download Manual (`.md`)** to save directly to your folder (Chinese edition: [`operation-manual.md`](./operation-manual.md); Master Suite Manual: [`../operation-manual.en.md`](../operation-manual.en.md)).

---

## 1. Executive Value Proposition (30-Second Overview)

High-volume overseas Quick-Service Restaurant (QSR) kiosks struggle with three classic failures in chained `ASR -> LLM -> TTS` pipelines: **3.5s+ multi-hop turn latency**, **inability to interrupt the assistant mid-sentence**, and **"ghost cart mutations" when delayed tool calls from an interrupted turn arrive late**.

This Live Demo validates the production reference architecture built on **Azure AI Speech Voice Live (`2026-07-15`)** and **`gpt-realtime-2.1`**:
1. **Single-Socket 24kHz Multilingual Full-Duplex Audio**: Combines Deep Noise Suppression (DNS), Acoustic Echo Cancellation (AEC), semantic multilingual VAD, and native tool-calling over one regional WebSocket (`579 ms` measured handshake in `eastus2`).
2. **`< 30ms` Instant Barge-In Cutoff**: When a customer interrupts mid-sentence, the Web Audio engine executes `AudioBufferSourceNode.stop(0)` to silence stale assistant playback in **under 30 milliseconds**.
3. **`Turn-Epoch` Cart State Fence**: Atomically increments `Epoch #N -> Epoch #N+1` on every barge-in event and drops late `update_cart` tool calls from superseded turns (`⛔ [STALE BLOCKED]`), guaranteeing zero ghost items on the receipt.
4. **5-Country Native Locale, Tax & Regional Compliance Routing**: Spans New York (`USD` / 8.5% Sales Tax), London (`GBP` / 20% VAT), Madrid (`EUR` / 10% IVA), Paris (`EUR` / 10% TVA), and Berlin (`EUR` / 7%–19% MwSt), automatically routing US traffic to `omnipos-ai-us-east2` and UK/EU traffic to `omnipos-ai-eu-sweden` (EU Data Boundary).

---

## 2. 4-Step Customer Self-Service Walkthrough

Use the **Self-Service Operation Guide** card at the top of the right-hand architecture console to trigger Steps **1 -> 2 -> 3 -> 4** with one click, or operate the controls manually:

### Step 1: Baseline Multi-Modifier Voice Order (`$48.83`)
- **Action**: Click **Step 1 · Run Step** in the guide card, or click **`🇺🇸 US · Order 1 Americano + 2 Coke ($48.83)`** under the Multi-Accent Customer Voice Injector.
- **What to Observe**:
  1. Plays the captured 24kHz customer audio: *"I want a cup of Americano and two Coca-Cola, one with no ice, please."* while the 60fps voice orb reacts to live RMS amplitude.
  2. `gpt-realtime-2.1` invokes `switch_category("Drinks")` and `update_cart`, splitting **1x Americano**, **1x regular Coca-Cola**, and **1x Coca-Cola (`No Ice`)** into distinct line items.
  3. The bottom cart bar applies commercial half-up NY 8.5% sales tax (`$45.00` subtotal + `$3.83` tax = **`$ 48.83`**) as `en-US-Ava:DragonHDLatestNeural` confirms the order.

### Step 2: 1.8s Mid-Sentence Full-Duplex Barge-In & Cart Fence (Signature Highlight)
- **Action**: Click **Step 2 · Run Step** in the guide card, or click the amber **`⚡ One-Click Full-Duplex Barge-In Demo (1.8s Cutoff)`** button.
- **What to Observe**:
  1. Starts the `$48.83` drinks order and begins speaking the assistant confirmation.
  2. **At 1.8 seconds into assistant playback**, the customer barges in: *"Wait—actually cancel the drinks, just give me one Big Mac and French fries instead!"*
  3. The kiosk bezel flashes amber, assistant audio cuts off in **`< 30 ms`**, and **Turn-Epoch** increments immediately.
  4. The **Turn-Epoch Cart Fence & Protocol Audit Log** records `⛔ [STALE BLOCKED] update_cart dropped by Turn-Epoch Cart Fence` before applying `set_items` for the replacement meal—preventing stale drinks from staying in the bag.

### Step 3: 5-Country Native Store, Currency & EU GDPR Routing Switch
- **Action**: Click **Step 3 · Run Step** (switches to `🇪🇸 Madrid Gran Via` and plays a native Spanish voice order), or click **`🇺🇸 US` / `🇬🇧 UK` / `🇪🇸 ES` / `🇫🇷 FR` / `🇩🇪 DE`** at the top of the kiosk screen.
- **What to Observe**:
  1. Switching to any UK/EU store automatically updates the **Azure Regional Node** from `omnipos-ai-us-east2` to **`omnipos-ai-eu-sweden` (EU Sweden Central)**.
  2. Greeting prompts, suggestion chips, currency symbols (`$` / `£` / `€`), and statutory tax rates (`UK VAT 20%`, `ES IVA 10%`, `FR TVA 10%`, `DE MwSt 7%`) update instantaneously.
  3. Click any of the 7 real 24kHz multi-accent voice clips (British English, Castilian Spanish, Parisian French, German) to test cross-lingual ordering.

### Step 4: Hybrid Touch Modifier Customization & Receipt Checkout
- **Action**: Click **Step 4 · Run Step**, or tap `+` / `Options` on any menu card on the kiosk screen and press the green **`Pay`** button.
- **What to Observe**:
  1. Opens the **Order Confirmation** modal with **`Dine-In`** and **`Takeaway`** toggles.
  2. Displays itemized modifiers, pre-tax subtotal, store-specific tax breakdown, and grand total—validating seamless voice + touch multimodal synchronization.

---

## 3. Optional: Test Your Own Browser Microphone

If your device has an active microphone, you can speak directly to the kiosk without any backend setup:
1. Click **`🎙️ Test Browser Microphone (Local Web Audio + Speech Intent)`** (or tap the central animated voice orb) and grant browser mic permission.
2. Try saying:
   - *"I want two Lattes and one French fries"*
   - *"Add a Big Mac"*
   - *"Clear my cart"*
3. Your live voice drives the 60fps Web Audio orb and updates the cart immediately. Click the mic button again to stop capture.

---

## 4. Architectural Benchmarks & Customer FAQ

| Engineering Pillar | Verified Metric / Mechanism | Production Impact |
| :--- | :--- | :--- |
| **Zero-Key Edge Security** | `Entra ID Keyless RBAC` + `10m TTL Regional STS` | Zero static API secrets inside kiosk APK or browser client |
| **Connection & Turn Latency** | `579 ms` WS handshake (`eastus2`) · `~1.5 s` TTFA | Eliminates proxy audio double-hop for human-grade counter speed |
| **Barge-In Audio Cutoff** | `< 30 ms` Web Audio `stop(0)` | Natural mid-sentence corrections even in 70dB noisy dining rooms |
| **Cart State Consistency** | Monotonic `Turn-Epoch` Fence | Blocks 100% of out-of-order tool calls during rapid order changes |
| **Privacy & Data Residency** | EUDB Sweden Central + Zero Voiceprint Storage | Satisfies EU GDPR residency and US BIPA biometric exemptions |

---

## Appendix: In-Page Presenter Playbook & Subtitled Walkthrough Video

1. **3-Row Presenter Playbook (Native Visual Design)**: Each live demo embeds a 4-step interactive playbook structured around **`CLICK` (what to trigger) -> `WATCH` (which telemetry/UI region to observe) -> `PITCH` (key architectural takeaway)**, complete with a **`Next Step`** auto-stepper and target spotlight pulse.
2. **1080p Subtitled Walkthrough Video**: Click **`Subtitled Video`** in the top bar or playbook header to watch the recorded 1080p H.264 walkthrough with synchronized burned-in captions and WebVTT tracks, or download `./demo-walkthrough.en.mp4` for offline briefings.
