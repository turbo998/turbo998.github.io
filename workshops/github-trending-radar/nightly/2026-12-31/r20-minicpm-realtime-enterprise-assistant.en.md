# MiniCPM-o enterprise realtime-assistant FAQ: separate audiovisual interaction from business execution

> English | [中文](r20-minicpm-realtime-enterprise-assistant.md) · OpenBMB/MiniCPM-o · 2026-12-31 · Round 20
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Assess a specific MiniCPM-o version for service/training assistants combining live vision/listening/conversation/tool tasks. Compare managed realtime audio or current speech pipelines for audio-only needs. Models perceive/converse; apps own authorization/tools/approval/job state. This supplemental source review does not revise sealed Top15 admission or reproduce model benchmarks/SOTA rankings.

Staff/customers show approved views and describe issues while assistants explain steps and propose backend queries/tickets. Reduce conversational handoff/transcription, not directly surrender customer-system control to a realtime model. Consequential actions/identity/sensitive views retain approval/data boundaries.

## Customer and architect Q&A

### Q1: How should I choose MiniCPM-o, composed ASR/LLM/TTS or Azure Realtime?

Confirm continuous audiovisual/tool needs first; document QA need not keep cameras open. Pinned MiniCPM-o 5.5 docs describe full-duplex audiovisual/tool interaction and list weights/API paths, not enterprise acceptance on every package/device. Separate ASR/LLM/TTS allows component choice but adds state/latency coordination. Azure GPT Realtime offers speech/audio through WebRTC/SIP/WebSocket; verify models/regions/modalities rather than inferring continuous-video model input from WebRTC codec support.

### Q2: How should sessions, media, tools and business state be separated?

Frontend obtains microphone/camera consent and shows capture state. Session services authenticate users/select models/cap budgets. Application APIs/gateways handle control/tool traffic; media uses actual direct/dedicated protocols, not assumed generic JSON forwarding. Realtime models explain/propose; backend job services own business IDs/versions/execution/cancellation, and gateways scope knowledge/ticket/API access. Barge-in stops appropriate playback/inference while backend execution is checked separately; business systems still approve required writes. Governance owns identity/models/tools/data/approval; execution streams/processes/queries/acts.

### Q3: What do full duplex, source licensing and upstream latency results not replace?

Full duplex is interaction capability, not reversal of every external effect on spoken stop. Session end/job cancellation/recording deletion/billing stop are separate states. Pinned project terms state Apache-2.0 code/weights with an optional questionnaire; verify actual packages/dependencies/hosting/input-output rights. Source device/latency/ranking claims have conditions and are not copied as measurements here. No weights/model/business-success tests were run. Accept equal-task interaction delay/barge-in/job completion/recovery/media retention/full cost.

## Visual selection and integration

![Numbered enterprise responsibility flow](r20-minicpm-realtime-enterprise-assistant.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Model capability for realtime audiovisual/tool collaboration?"}
 B -->|Yes| C["OpenBMB/MiniCPM-o + reviewed pilot"]
 B -->|No| D["Compare ASR + LLM + TTS application / Azure GPT Realtime API / Existing staffed service workflow"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["User interaction / Microphone-view consent and capture state"]
 N1["Session governance / Identity, model, short-lived credentials, budget"]
 N2["Realtime frontend / Approved media route, conversation state"]
 N3["Job service / Business IDs, versions, completion, cancellation"]
 N4["Tool gateway / Current identity, least privilege, sources"]
 N5["Business execution / Review, idempotency, actual receipts"]
 N6["Interaction recovery / Barge-in, reconnect, jobs, handoff"]
 N7["Operations assessment / Media retention, full cost, accepted tasks"]
 N0 --> N1
 N1 --> N2
 N2 --> N3
 N3 --> N4
 N4 --> N5
 N5 --> N6
 N6 --> N7
```

```mermaid
sequenceDiagram
 participant U as Requester
 participant P as Policy
 participant A as Agent
 participant D as Enterprise data
 participant H as Reviewer
 U->>P: Scoped business task
 P->>A: Approved identity and limits
 A->>D: Permission-trimmed read
 A->>H: Evidence and proposed change
 H->>P: Separate write approval
 P-->>U: Audited completion or explicit failure
```

## Open-source and managed-service decision matrix

| Option | Position / use case | Integration cost | Operations | Protocol / license | TCO boundary |
| --- | --- | --- | --- | --- | --- |
| MiniCPM-o selected release | Model capability for realtime audiovisual/tool collaboration | High session/media/state/tool/deployment integration | Owned mode operates inference/capacity/state/upgrades/recovery | Pinned project declares Apache-2.0 code/weights; verify packages/APIs | Do not promise enterprise outcomes from SOTA/device latency |
| ASR + LLM + TTS application | Replaceable recognition/reasoning/synthesis pipeline | Coordinate text/turns/events/barge-in | Own component observation/scaling/failures/versions | Review speech/model/tool/voice terms separately | Explicit boundaries, but include serial delay/state costs |
| Azure GPT Realtime API | Managed realtime speech/audio sessions | Medium session backend/client media/tool integration | Managed models; own application state/access | Verify commercial models/regions/protocols/billing | Compare for audio; do not infer every video modality |
| Existing staffed service workflow | Retain current service/training with scoped assistance | Low with adequate systems; add queries/content | Reuse business state/human handoff/operations | Review existing platform/data/content contracts | Avoid a realtime platform without continuous-media needs |

Natural interaction is not business control. Separate media sessions from durable jobs and define who sees/acts/what may still complete after stop, rather than choosing by model latency alone.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 200 equally accepted service/training sessions monthly with 0.1 human-review hours. Runtime/model amounts are monthly assumptions, not API-minute rates/model speed/customer ROI.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 200 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Human service baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 4000.00 |
| Owned realtime-model application scenario | 0.1 | 16 | 40 | 600 | 0 | 0 | 3746.67 |
| Managed realtime-application scenario | 0.1 | 6 | 24 | 150 | 450 | 0 | 2840.00 |
| Composed speech-pipeline scenario | 0.1 | 10 | 32 | 150 | 400 | 0 | 3163.33 |

Actual cost depends on duration/media tokens/idle capacity/concurrency/barge-in/tools/handoff/media storage. Use equal tasks/current model-region quotes; interaction/business metrics remain unmeasured.

[7-card evidence deck](r20-minicpm-realtime-enterprise-assistant.cards.en.html) · [Interactive learning page](r20-minicpm-realtime-enterprise-assistant.en.html) · [Sealed topic data](r20-minicpm-realtime-enterprise-assistant.report.json)

## Enterprise adoption checklist

- [ ] Confirm continuous-media needs before persistent capture.
- [ ] Pin model/weights-or-API/protocol/region/terms.
- [ ] Govern capture/session control/media routes separately.
- [ ] Keep long-lived credentials backend and scope client sessions.
- [ ] Bind tools to current users and independently approve sensitive writes.
- [ ] Accept session end/barge-in/job cancellation/billing/deletion separately.
- [ ] Verify reconnect/failure/handoff on equal real business cases.
- [ ] Compare accepted-task full TCO, not device latency/rankings.

**Public sources**:
- [Pinned MiniCPM-o current audiovisual/tool interaction and model-versus-vision scope](https://github.com/OpenBMB/MiniCPM-o/blob/7b03afe0852a3507a8177b5c75f831679dcb195b/README.md)
- [Pinned 5.5 model guide and listed weights; upstream measurements not reproduced](https://github.com/OpenBMB/MiniCPM-o/blob/7b03afe0852a3507a8177b5c75f831679dcb195b/docs/minicpm_o5dot5_en.md)
- [Pinned Apache-2.0 code/weights and optional-registration terms](https://github.com/OpenBMB/MiniCPM-o/blob/7b03afe0852a3507a8177b5c75f831679dcb195b/docs/project_en.md)
- [Microsoft official realtime audio protocols and session-control versus direct-media flows; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/realtime-audio-webrtc)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)
