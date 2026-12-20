# LiveKit after-sales scheduling: preserve commitments across interruptions and human handoff

Independent ROUND 5 · Overnight batch 2026-12-20 · Primary repository `livekit/agents`, pinned to `35ad2fe58cfece5de1b05b0d4d8036a86267e4e2`. The application is **enterprise equipment after-sales appointments and human service dispatch**, not medical advice, emergency handling, or automated repair instructions.

[中文 FAQ](2026-12-20-r5-livekit-service-handoff.md) · [Interactive H5](../deep-dives/2026-12-20-r5-livekit-service-handoff.en.html) · [Sealed evidence and inputs](../evidence/2026-12-20-r5-livekit-service-handoff.json) · [High-resolution SVG](../../../assets/github-ai-radar-2026-12-20-r5-livekit-service-handoff.en.svg)

**How to read the evidence:** repository sources are commit-pinned. Official online documentation is not claimed immutable upstream: its complete retrieved content and SHA-256 are sealed in the evidence JSON. Short source IDs refer to those records. `metadata` is retrieval-time information; `upstream_reported` means vendor descriptions, not our measurements; `synthetic` identifies planning assumptions; `local_reference` identifies only the local demonstration. No product deployment, real phone call, paid inference, or vendor performance test occurred. Unknown prices, audio latency, capacity, SLA, tenant isolation, and production readiness remain `null`.

## 1. Executive decision: keep the service desk and separate voice from booking transactions

**Recommendation: pilot one service region and one appointment type. Validate that callers can interrupt speech without duplicate bookings and reach a human without losing committed results.** A customer provides an equipment model, existing case, and available time. The assistant retrieves slots, reads back the intended appointment, and commits only after confirmation. If the caller interrupts with “wait, is this covered by warranty?” or requests a person, the enterprise must distinguish committed, not committed, and unknown booking status. Asking the model to repeat the tool call is not a recovery strategy.

LiveKit Agents fits teams needing programmable conversations, model choice, WebRTC/telephony, tools, and customized handoff. It is a voice-agent framework, not a complete contact-center operations suite or booking database. If the enterprise already uses Amazon Connect and chiefly needs queues, agent routing, and constrained booking intents, retain the managed contact center and integrate Lex V2 plus Lambda with the business service. Rebuilding all agent operations merely to gain a more flexible model is not the default.[L-README] [A-OVERVIEW] [A-LEX]

**Quick glossary:** STT converts speech to text, an LLM handles dialogue, and TTS speaks text. WebRTC transports realtime media; SIP connects phone systems. CAS means compare-and-swap: here a capacity revision rejects stale bookings. An outbox records events alongside a business commit for reliable later delivery. CCaaS means a managed contact center.

| Decision condition | First path to validate | Do not infer |
|---|---|---|
| Platform operations team; control of media/tool boundaries; deep voice customization | LiveKit Agents plus self-hosted LiveKit media | Open source removes operations, phone bills, or isolation validation |
| Custom voice; approved managed data boundary; limited infrastructure team | LiveKit Cloud plus enterprise booking gateway | Cloud validates customer identity or booking authorization |
| Existing audio processors and transport integrations | Pipecat plus approved transport/deployment | A pipeline framework supplies complete queues or booking transactions |
| Existing managed agents/queues; constrained appointment intents | Amazon Connect Customer + Lex V2 + Lambda | Managed retries make business writes idempotent |

**Deployment boundary:** start with verified customers and existing cases only. No payments, remote repair, bulk outbound calling, or shared multi-tenant deployment. The existing scheduling system remains the source of truth for bookings and cancellations. In a self-hosted pilot, separate media ingress, workers, business gateway, and stores inside an approved enterprise network. Allow only approved model egress. Self-hosting does not remove PSTN/SIP carriers or external model processors from the data path.[L-HOST] [S-README]

## 2. Customer Q&A: interruption, handoff, identity, and commit are separate states

### Q1: When should we choose open-source LiveKit instead of Pipecat or a managed contact center?

Choose LiveKit for a gap in **programmable realtime sessions**, not primarily workforce/agent operations, when the team can own media, worker lifecycle, phone integration, and observability. Pipecat emphasizes composable pipelines and frames and is relevant when existing processor/transport assets matter. We did not run either product and cannot rank their latency. Amazon Connect Customer documents queues, routing, agent workspace, and operations analytics; replacing those may be outside this project.[P-README] [P-FRAMES] [A-OVERVIEW]

Cloud is an option only after data-processing boundaries and contracts are approved. Every candidate must use the same controlled booking service for a meaningful integration comparison. A framework, model API, PSTN carrier, and CCaaS platform are different architectural layers.

### Q2: What is the end-to-end enterprise integration?

A phone call enters through an approved SIP trunk and dispatch rules into a media room. A web client first authenticates with the enterprise backend, which issues a short-lived JWT scoped to a room, identity, and grants. The agent worker receives a job and uses an approved STT–LLM–TTS pipeline or realtime model. Tool parameters are model output, not evidence of tenant identity or authorization.[L-README] [L-AUTH] [L-GRANTS]

The **enterprise booking gateway** obtains verified subject/case permissions from the service session, retrieves slots, and creates a revision-bound intent. After readback and confirmation, it submits a stable business key, payload hash, and capacity condition. The business service atomically stores the appointment and idempotency receipt. A durable log/outbox supports receipt lookup, audit, and notifications. This transaction/outbox is **our proposed enterprise design**, not a claimed framework feature. Without a conditional/idempotent backend or an adapter enforcing it, retain human submission.

### Q3: If a caller interrupts, does the in-flight booking tool stop?

**A speech interruption does not automatically cancel the business work.** Official tool documentation says that interrupted tools continue in the background until returning; completed results can be retained. Pinned Python source explicitly handles tools completing despite interruption. Stopping TTS, changing chat history, cancelling a local task, and reversing a remote booking are different operations.[L-TOOLS] [L-ACTIVITY]

Cancellation can be propagated for read-only lookups using the appropriate SDK mechanism. Once a side-effecting request has reached the backend, query the actual receipt by idempotency key even if the connection is cancelled. Do not say “cancelled” until the scheduling system confirms cancellation. The local reference illustrates a changed speech epoch with a retained booking receipt; it does not exercise SDK scheduling or audio. Re-check behavior for the selected SDK version and language: current documentation can drift from the pinned commit.

### Q4: Can disabling interruptions eliminate booking races?

No. Non-interruptible tool controls can help conversation handling, but do not create database transactions, authorization, confirmation, or remote reversal. Network timeouts, worker restarts, repeated events, and competing customers still exist.[L-TOOLS]

Separate `speech_epoch`, which invalidates stale output, from `authority_epoch`, a fencing token for business writes. Caller speech changes only output state. Starting human handoff freezes new automated writes and advances the authority epoch. A request already inside a business transaction may still finish, so the handoff package must reconcile receipts. Real stale-worker protection requires checking the latest authority within the backend transaction, not only in the agent process.

### Q5: Is handing off to another AI Agent the same as transferring to a person?

No. A tool returning an Agent switches internal agent control; it does not connect a telephone operator. Official documentation says interrupted internal agent handoffs do not take effect, with different Python and Node.js history handling. A requested handoff is not a completed handoff.[L-TOOLS]

Human warm transfer typically places the caller on hold, dials the operator into a separate consultation room, supplies context, and moves the operator into the caller room. Failure can return control to the caller. Pinned source contains `beta.workflows.WarmTransferTask`; current documentation labels the prebuilt task **BETA, Python supported, Node.js not supported for this prebuilt task**. Manual examples do not remove that limitation. Outbound trunk, destination allowlists, ringing/consultation timeouts, number permissions, and carrier interoperability require separate review.[L-WARM] [L-TRANSFER]

### Q6: What happens if the operator never answers?

Use explicit enterprise states: `consulting / accepted / failed / uncertain`. Freeze new automated writes at handoff start. A structured package includes case, verification status, confirmed intent, committed receipts, unresolved requests, and authority epoch—not just model-generated prose. Only an authenticated acknowledgment bound to the transfer attempt grants the operator write authority; repeated acknowledgments must be idempotent.

If it is known that the operator did not join, restore automated handling with a new authority epoch. If media merge status is unknown, keep writes frozen and reconcile participants and business logs. Automatically restoring on any timeout risks two owners. Cold transfer uses SIP REFER and ends the caller’s LiveKit session; it is not warm transfer with continued control of both sessions.[L-TRANSFER] [L-COLD]

### Q7: Do caller ID, room tokens, MCP, or a tool schema prove booking authority?

No. Caller ID is ingress metadata, not a verified account. Room grants control media access, not case access. Production tokens must be generated on the backend; LiveKit explicitly describes its development token server as insecure for production.[L-AUTH] [L-GRANTS]

The business backend binds subject, customer, and case, and validates confirmed parameters against current capacity. Never derive tenant authority from a model, browser field, or phone number. Tools, MCP, and RPC provide calling protocols, not enterprise identity or approval. Use an approved verification method or secure link for phone callers. Unverified customers receive public information or human assistance, not privileged booking access or sensitive verification data stored in chat.

### Q8: What must we operate ourselves, and which upstream numbers are not sizing evidence?

Assign owners to LiveKit media, SIP/carrier interoperability, worker pool, model egress, booking gateway, and logs. Official documentation says workers register and receive jobs via WebSocket without needing public inbound ports; **media and telephony ingress still require separate network design**. Drain long sessions during rolling updates rather than terminating them like short HTTP requests.[L-HOST] [S-README]

The upstream self-hosting page’s 4-core/8GB and 10–25-job figures are starting guidance. Its 30-agent load example describes VAD, looping speech, and sine-wave output, not a complete booking pipeline with models, tools, and SIP. We do not turn it into a concurrency commitment. Define first-audio latency, false interruption, correct booking, handoff success, and drain-failure metrics before measuring. All such product metrics are `null` here.

### Q9: Why does Amazon Connect still need our own booking transaction?

Connect flows invoke Lambda business integrations; Lex V2 collects intents and slots. Security profiles control dashboard/CCP permissions, not the customer’s authority over a case.[A-LEX] [A-LAMBDA] [A-SECURITY]

The current Lambda block page distinguishes **up to 8 seconds synchronous** and **60 seconds asynchronous**. Async execution proceeds to the next block and can use Wait; errors and throttling can trigger retries. The general integration page also describes the synchronous 8-second and chained-function limits. Do not generalize either limit across modes, or mistake 60 seconds for unlimited durable workflow execution. Retried side effects still need stable keys, status queries, and Error/Timeout branches to human assistance.[A-LAMBDA-BLOCK] [A-LAMBDA]

### Q10: What can we promise about licensing, privacy, and production SLA?

Pinned `livekit/agents/LICENSE` and `livekit/livekit/LICENSE` are Apache-2.0; Pipecat’s root license is BSD-2-Clause. Agents also has a separate **MODEL_LICENSE**: covered proprietary LiveKit models may be used only with the LiveKit Agents framework, not standalone or with other frameworks. Do not infer that all weights are Apache-2.0 or transferable to Pipecat.[L-LICENSE] [S-LICENSE] [P-LICENSE] [L-MODEL-LICENSE]

Review Cloud, telephony, plugins, enhanced noise cancellation, third-party models, and support agreements independently. Open-source licensing does not establish managed SLA, region, or tenant isolation. We obtained no contract, isolation validation, RPO/RTO, or production acceptance, and promise none. The graphics use original official LiveKit/Pipecat banner/logo bytes and AWS’s official 2026-07-31 architecture package. Sources/hashes are sealed; documentation use implies no endorsement or transfer of trademark rights.[A-ICONS]

## 3. Three Mermaid views: select the gap, isolate boundaries, and trace failure

**Selection tree—our decision rules, not vendor scores:**

```mermaid
flowchart TD
  A["After-sales appointment project"] --> B{"Main gap: queues and agent operations"}
  B -->|Yes| C["Retain Amazon Connect Customer"]
  C --> D["Lex V2 + Lambda + business transaction"]
  B -->|No| E{"Existing pipeline and transport assets"}
  E -->|Yes| F["Evaluate Pipecat + handoff adapter"]
  E -->|No| G{"Can own media and worker operations"}
  G -->|Yes| H["LiveKit Agents + self-hosted media"]
  G -->|No| I{"Managed data boundary approved"}
  I -->|Yes| J["LiveKit Cloud + enterprise gateway"]
  I -->|No| K["Pause expansion; retain human service"]
  D --> L["Shared gates: identity / consent / idempotency / handoff"]
  F --> L
  H --> L
  J --> L
```

**Integration architecture—proposed design, not a deployment template:**

```mermaid
flowchart LR
  subgraph EX["External: customer, carrier, approved models"]
    P["Customer phone / Web"]
    SIP["Approved SIP trunk"]
    M["Approved STT / LLM / TTS"]
  end
  subgraph RT["Realtime: media and workers"]
    R["LiveKit media room"]
    W["LiveKit Agents worker"]
    C["Private consultation room"]
  end
  subgraph BIZ["Enterprise: identity and durable transactions"]
    ID["Identity backend / room JWT"]
    G["Booking gateway / authority epoch"]
    DB["Scheduling / capacity CAS / receipts"]
    O["Audit / outbox / operator workspace"]
  end
  P --> SIP --> R
  P --> ID --> R
  R <--> W
  W <--> M
  W -->|"Parameters are not authority"| G
  ID -->|"Verified subject and case"| G
  G --> DB --> O
  W --> C --> O
  O -->|"Authenticated handoff ACK"| G
```

**Business sequence—an earlier commit can finish, so reconcile at handoff:**

```mermaid
sequenceDiagram
  participant C as Customer
  participant A as Voice agent
  participant G as Booking gateway
  participant D as Scheduler
  participant H as Human operator
  C->>A: Verified customer requests appointment
  A->>G: Retrieve slots and revision-bound intent
  G-->>A: Readback parameters and confirmation
  C->>A: Confirm this intent
  A->>G: Submit key, hash, authority epoch
  G->>D: Transaction checks identity, capacity, idempotency
  C->>A: Interrupt and request human
  Note over A,G: Stopping speech is not booking reversal
  D-->>G: Receipt or unknown status
  A->>G: Begin handoff, freeze new automated writes
  G-->>A: Receipts and unresolved requests
  A->>H: Private consultation and structured package
  alt Authenticated operator accepts and joins
    H->>G: Transfer-attempt acknowledgment
    G-->>H: New authority epoch
    H->>C: Continue from actual receipt
  else Known not connected
    A->>G: Failure, confirmed not joined
    G-->>A: Restore bot owner with new epoch
    A->>C: Explain status, continue or schedule callback
  else Unknown transfer state
    G-->>A: Remain frozen and reconcile media and booking
  end
```

## 4. Comparison matrix: compare the same business boundary, not mixed product layers

| Path | Fit and non-fit | Enterprise integration/handoff | Operations | Authorization, protocol, license | TCO questions |
|---|---|---|---|---|---|
| LiveKit Agents + self-hosted media | Custom conversations/boundary control; not complete CCaaS | WebRTC/SIP, tool gateway; Python beta warm transfer; existing operator workspace | Enterprise owns media, trunks, workers, rollout/drain, monitoring, stores | Room JWT grants are not case authorization; framework/media Apache-2.0; separate model review | Staffing, idle/redundant capacity, carrier, models, egress, support |
| LiveKit Cloud + enterprise gateway | Custom voice with less infrastructure ownership; approved managed boundary required | Retain business interfaces; confirm media/agent hosting mode in contract | Provider runs hosted components; enterprise owns application, tools, data, recovery | Hosted terms/regions not verified; OSS does not establish Cloud SLA | Platform/minutes/models/telephony bundle; consultation double-leg time |
| Pipecat + self-hosted transport | Existing processors/pipeline assets; not agent-operations replacement | Frames and service/transport adapters; custom human handoff and transaction layer | Enterprise owns selected transport, pipeline, hosting, monitoring, state | `InterruptionFrame` interrupts output, not proven remote rollback; BSD-2-Clause; dependencies separately reviewed | Integration work, selected media/models, idle capacity, diagnosis |
| Amazon Connect Customer + Lex V2 + Lambda | Managed queues/agents and constrained intents; free-form model needs separate design | Flows/Lex/Lambda gateway; use agents/queues, still reconcile bookings | AWS runs managed services; enterprise owns flows/IAM/API/regions/quotas | CCP profiles/resource policies do not authorize customer cases; managed terms, not OSS; mode-specific waits | Telephony, Lex, Lambda, enabled features, logs, flow maintenance, support |

Sources: [L-README] [L-HOST] [L-TOOLS] [L-TRANSFER] [P-README] [P-FRAMES] [A-OVERVIEW] [A-LAMBDA-BLOCK] [A-SECURITY]. No latency, accuracy, or production-readiness ranking is made. Regions, country/number rights, agreements, and tenant design require project-specific evidence.

## 5. Synthetic business/TCO and local reference: quote headroom, not invented vendor prices

**All amounts are synthetic USD planning units, not vendor quotes.** Assume 10,000 calls/month at 6 minutes/call. Assume 30% genuinely complete an appointment and save 4 human minutes, valued at USD 40/hour. Then voice volume is `60,000 minutes`; opportunity value is `10,000 × 0.30 × 4 / 60 × 40 = 8,000`. This is reallocatable staff capacity, not a proven cash saving. The completion share is unmeasured; wrong bookings, failed transfers, and rework are not successful automation.

Assume engineering/operations at USD 80/hour and amortize implementation over 12 months. Allocated infrastructure below is also hypothetical. Zero in a managed row means **not allocated in this internal subtotal**, not free service.

| Path | Build hours | Monthly ops hours | Allocated monthly infrastructure | Internal pre-quote subtotal | Remaining external quote headroom |
|---|---:|---:|---:|---:|---:|
| LiveKit self-hosted | 360 | 60 | 600 | 7,800.00 | 200.00 |
| LiveKit Cloud | 300 | 32 | 0 | 4,560.00 | 3,440.00 |
| Pipecat self-hosted | 380 | 56 | 550 | 7,563.33 | 436.67 |
| Connect managed path | 200 | 20 | 0 | 2,933.33 | 5,066.67 |

`Subtotal = (build hours/12 + monthly ops hours) × 80 + allocated infrastructure`. `Headroom = opportunity value − subtotal`. Subtract the **unknown remaining external monthly quote Q** to obtain net value: without Q, `total/net = null`. Q must include otherwise unallocated phone/media/platform, consultation legs, STT/LLM/TTS, logs/retention, bandwidth, redundancy, support, and tax; do not double-count allocated items. The H5’s common Q is a user-entered synthetic sensitivity scenario, not equal actual vendor quotes.

**Sensitivity:** at 10%/30%/50% completion, opportunity value is 2,666.67 / 8,000 / 13,333.33. At 10%, even the Connect internal subtotal exceeds value. At 50%, LiveKit self-hosted headroom becomes 5,533.33, but that completion share is not validated. With 30% completion and only 2 saved minutes, value halves to 4,000. Fixed operations dominate at low volume. Different goals such as revenue creation or realtime agent assistance require different economics.

**Runnable reference, not a product benchmark:**

```text
node workshops\github-trending-radar\tools\2026-12-20-r5-livekit-service-handoff-reference.mjs
node --test workshops\github-trending-radar\tools\2026-12-20-r5-livekit-service-handoff.test.mjs
```

The default command runs reference/static checks and explicitly skips browser validation. With existing Puppeteer/Chromium, set `$env:R5_BROWSER_VALIDATION='1'` in PowerShell and rerun; `R5_BROWSER_EXECUTABLE` can select an installed headless-shell executable. `R5_SEAL_DIAGRAMS='1'` regenerates and seals Mermaid views, updating this round’s generated artifacts without deploying a product. This round actually ran 21 checks including the browser test; deferred Windows browser-profile cleanup was completed separately with local tools.

The reference models a booking boundary over synthetic verified claims. Its **12 fixtures** cover normal booking, interruption with retained receipt, retry after JSON checkpoint reload, wrong tenant, unverified caller, stale slot, changed payload requiring consent, handoff fencing, known failure recovery, uncertain transfer remaining frozen, repeated human acknowledgment, and wrong transfer ID. Actual local outcomes/wall-clock time are sealed in evidence. Timing includes only sequential JavaScript reference logic—not LiveKit latency, call capacity, or vendor success rate. This is not a seven-card model evaluation, and no vendor scores are generated.

**Limits:** no real authentication, consent-expiry policy, concurrent database, distributed transaction, SIP, ASR, or cloud call is implemented. JSON reload is not database crash safety. Production requires unique constraints/conditional writes, transaction-level fencing, consent TTL, reliable outbox, receipt reconciliation, and independent fault injection. The reference is enterprise design code, not a modification or benchmark of an upstream SDK.

## 6. Enterprise review checklist: accept safe booking and handoff before expanding

- [ ] **Business owner:** define eligible cases, booking/cancellation semantics, success and rework; exclude remote repair/emergency handling.
- [ ] **Identity/authorization:** caller ID cannot authorize; backend-issued room-scoped web JWT; verified subject/case relation; human fallback when unverified.
- [ ] **Transactions:** consent binds tenant/case/slot/revision/hash/TTL; capacity CAS, stable key, atomic receipt; query after timeout rather than blind retry.
- [ ] **Handoff:** freeze new automated writes; transactional fencing; authenticated attempt-bound ACK; structured committed/unresolved package; never create two owners on unknown failure.
- [ ] **Audio/telephony:** test languages/accents/noise/silence/interruption/DTMF, destination allowlists, trunk failure, carrier transfers; consultation must not leak into the caller audio track.
- [ ] **Network/operations:** separate media ingress from worker egress; owners for deployment/scaling/drain/restore; staging separate from production; rotate secrets and redact logs.
- [ ] **Data governance:** legitimate recording/transcription basis; minimization, regions, retention/deletion, model egress, processor contracts; OSS is not compliance evidence.
- [ ] **Selection/contracts:** distinguish framework/model/plugin licenses; obtain formal evidence for managed regions, quotas, number rights, SLA/support, and prices.
- [ ] **Acceptance:** separately measure first audio, false interruption, correct booking/cancellation, handoff, abnormal recovery, and human rework against project SLOs; this round supplies no product numbers.
- [ ] **Exit:** keep booking facts, audit, and interfaces independent of generated summaries; disable auto-commit and return to the existing desk; this package is committed locally, not published.

**Sealed source directory:** a repository commit is not necessarily a stable release. The evidence contains retrieved source text, hashes, license snapshots, original official graphics, and quantitative inputs. A public LiveKit documentation repository was not retrievable; official documentation is therefore content-hash sealed, not falsely commit-pinned. Current AWS documentation explicitly uses the new **Amazon Connect Customer** name.

[L-README]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/README.md
[L-LICENSE]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/LICENSE
[L-MODEL-LICENSE]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/MODEL_LICENSE
[L-ACTIVITY]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/livekit-agents/livekit/agents/voice/agent_activity.py
[L-WARM]: https://github.com/livekit/agents/blob/35ad2fe58cfece5de1b05b0d4d8036a86267e4e2/livekit-agents/livekit/agents/beta/workflows/warm_transfer.py
[S-README]: https://github.com/livekit/livekit/blob/1aa082dced71248e669f6be91cee42f4cf1afbb8/README.md
[S-LICENSE]: https://github.com/livekit/livekit/blob/1aa082dced71248e669f6be91cee42f4cf1afbb8/LICENSE
[P-README]: https://github.com/pipecat-ai/pipecat/blob/a5dc0dd4782b5df7a6750de03d47fa6d44b2a832/README.md
[P-LICENSE]: https://github.com/pipecat-ai/pipecat/blob/a5dc0dd4782b5df7a6750de03d47fa6d44b2a832/LICENSE
[P-FRAMES]: https://github.com/pipecat-ai/pipecat/blob/a5dc0dd4782b5df7a6750de03d47fa6d44b2a832/src/pipecat/frames/frames.py
[L-TOOLS]: https://docs.livekit.io/agents/logic/tools/definition.md
[L-TRANSFER]: https://docs.livekit.io/telephony/features/transfers/warm.md
[L-COLD]: https://docs.livekit.io/telephony/features/transfers/cold.md
[L-HOST]: https://docs.livekit.io/deploy/custom/deployments.md
[L-AUTH]: https://docs.livekit.io/frontends/build/authentication.md
[L-GRANTS]: https://docs.livekit.io/frontends/reference/tokens-grants.md
[A-OVERVIEW]: https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html
[A-LEX]: https://docs.aws.amazon.com/connect/latest/adminguide/amazon-lex.html
[A-LAMBDA]: https://docs.aws.amazon.com/connect/latest/adminguide/connect-lambda-functions.html
[A-LAMBDA-BLOCK]: https://docs.aws.amazon.com/connect/latest/adminguide/invoke-lambda-function-block.html
[A-SECURITY]: https://docs.aws.amazon.com/connect/latest/adminguide/connect-security-profiles.html
[A-ICONS]: https://aws.amazon.com/architecture/icons/
