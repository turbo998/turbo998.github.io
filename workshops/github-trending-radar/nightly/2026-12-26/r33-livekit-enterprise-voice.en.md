# LiveKit enterprise voice agents: media plane, tool rights and Voice Live FAQ

> English | [中文](r33-livekit-enterprise-voice.md) · livekit/agents · 2026-12-26 · Round 33
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate LiveKit for programmable voice/WebRTC-phone/modular STT-LLM-TTS, Voice Live managed standard paths, deterministic IVR-human for fixed flows. Media/dispatch/models/state/tools differ; room grants/voices aren't identity/domain-write approval.

Voice service assistants answer product/ticket questions from approved data and hand off to humans. Improve service at equal facts/identity/handoff/receipts, not naturalness/single-stage latency. Sensitive accounts/actions require identity/explicit approval.

## Customer and architect Q&A

### Q1: How should I choose LiveKit, modular voice, Voice Live and fixed IVR?

LiveKit programmable participants/WebRTC/dispatch/telephony combine STT-LLM-TTS-realtime for owned media/agent operations. Modular chains add interface/latency/failure duties; managed Voice Live reduces orchestration, not domain identity/tools/data. Fixed/high-risk paths may use IVR-human. Select channels/languages/state/handoff/regions/ops, not advertised latency/model names.

### Q2: How do media, control plane, models and tools integrate?

Identity/session control scopes rooms/phone media and dispatch tasks. State carries subject/purpose/data/versions; govern each STT-LLM-TTS-realtime provider/region/retention/key and reauthorize retrieval. Bind tools to user/resource/action/expiry with independent approval/dedupe/receipts, not stale approval after interruption/handoff. Govern recordings/transcripts/traces/human transfer/cancel/failure; spoken answers aren't transaction completion.

### Q3: What turn detection, model licenses, console tests and SLA boundaries matter?

Apache framework/turn-model license differ from phone/cloud rights. Test noise/silence/languages/latency/tool effects; console/judges aren't real media SLA. Voice Live events have compatibility exceptions with current capability/region/cost checks. LiveKit docs transport failed, don't guess defaults. No mic/calls/models/media/latency-quality-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r33-livekit-enterprise-voice.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Programmable WebRTC-phone realtime agents?"}
 B -->|Yes| C["livekit/agents + reviewed pilot"]
 B -->|No| D["Compare Modular STT / LLM / TTS application / Voice Live managed API / Deterministic IVR / human service"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["User/phone / Identity, purpose, session, recording consent"]
 N1["Media / WebRTC, SIP, audio, network"]
 N2["Dispatch / Agent jobs, hosts, session scope"]
 N3["Voice chain / STT, LLM, TTS or realtime"]
 N4["Retrieval/state / Access, versions, minimum context"]
 N5["Tools/approval / Resources, actions, reviewers, receipts"]
 N6["Interaction/handoff / Interruptions, failure, cancel, ownership"]
 N7["Operations / Retention, media quality, usage, TCO"]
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
| LiveKit Agents | Programmable WebRTC-phone realtime agents | Media/dispatch/models/tools/identity, high | Hosts/network/state/retention/handoff | Apache framework; models/cloud/phone separate | Flexibility versus end-to-end operations |
| Modular STT / LLM / TTS application | Independent speech components/domain orchestration | Interfaces/streams/network/models, high | Own per-stage latency/failure/version/media | Model/SDK/speech-service terms | Count flexibility/integration/support |
| Voice Live managed API | Managed voice-model/tool-trigger interface | Identity/audio/data/tools, medium | Less chain orchestration, retain domain/data | Commercial; check events/regions/models | Count audio/models/integration/support/review |
| Deterministic IVR / human service | Fixed phone flows/complex human handling | Flows/phone/identity/domain, medium | Rules/escalation/queues/human duties | Phone/platform/domain terms | Less model risk, retained labor/waiting |

Voice improves interaction but broadens media/models/state/tools/recording duties. Validate channels/identity/handoff and approve effects independently, not voices/room tokens/stage latency as completion.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 400 service conversations/month at equal languages/identity/facts/handoff/transactions, baseline 0.25h/item with speech errors/tools/recordings/handoff review. USD assumptions, not product/phone/Voice Live quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 400 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual service-conversation baseline | 0.25 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled LiveKit voice scenario | 0.12 | 16 | 80 | 300 | 450 | 0 | 6403.33 |
| Modular voice-chain scenario | 0.12 | 18 | 100 | 300 | 450 | 0 | 6696.67 |
| Managed voice-API scenario | 0.12 | 6 | 50 | 400 | 450 | 300 | 5803.33 |

Add turns/interruptions/audio-phone/tokens/network/recordings-transcripts/escalation/support. Not all calls accepted; no voice/ROI measurements.

[7-card evidence deck](r33-livekit-enterprise-voice.cards.en.html) · [Interactive learning page](r33-livekit-enterprise-voice.en.html) · [Sealed topic data](r33-livekit-enterprise-voice.report.json)

## Enterprise adoption checklist

- [ ] Define channels/languages/identity/purpose/recording consent.
- [ ] Separate media/dispatch/models/domain tools.
- [ ] Room/voice isn't domain access; reauthorize data.
- [ ] Recheck state/versions/approval after interruption/handoff.
- [ ] Check provider/retention/keys per voice path.
- [ ] Test noise/silence/languages/network/failure/handoff.
- [ ] Separate framework/turn-model/cloud-phone/service rights.
- [ ] Compare errors/audio/tokens/review/TCO at equal quality.

**Public sources**:
- [Pinned LiveKit Agents README · a1e3c415fa81fb5f2dee61e68ea5eca2fa58fe61](https://github.com/livekit/agents/blob/a1e3c415fa81fb5f2dee61e68ea5eca2fa58fe61/README.md)
- [Official Voice Live managed voice/function/event boundaries](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live)
- [LiveKit dispatch documentation; current retrieval failed](https://docs.livekit.io/agents/build/dispatch/)
- [Pinned Apache framework license](https://github.com/livekit/agents/blob/a1e3c415fa81fb5f2dee61e68ea5eca2fa58fe61/LICENSE)
- [Pinned separate turn-model license](https://github.com/livekit/agents/blob/a1e3c415fa81fb5f2dee61e68ea5eca2fa58fe61/MODEL_LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2026-12-27 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)
