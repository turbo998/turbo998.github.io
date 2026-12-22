# Anarlog for enterprise meeting knowledge: local notes, model processing and sharing require separate authority

> Language: English | [中文](r9-anarlog.faq.md) | [H5](r9-anarlog.en.html) | [7-Card](r9-anarlog.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `887a0b1e8fcfc733d70b6d8ec3b4cdd765a21184`

## 01 · Executive summary

A local-first application for transcripts and notes from device audio, using on-device, chosen model-server or optional hosted paths according to configuration. It can suit cross-application work-note trials, without automatically supplying enterprise meeting-record governance.

For Teams/M365-centric organizations prioritizing governance, first check existing recap capabilities and real entitlements. Trial Anarlog for cross-app, locally controlled notes; consider components such as Whisper for custom transcription pipelines with engineering ownership.

Notes are draft evidence, not customer agreement, verified identity or authority to write to business systems. This study records no meetings, processes no real conversations and runs no transcription/models; it claims no measured savings, accuracy or compliance certification.

## 02 · Customer and architect Q&A

### Q1: Why discuss notice and lawful basis when no bot joins?

Capturing device audio processes participants' voices and conversation even when no bot appears in the attendee list. Check notice, consent or another applicable basis under law and organization policy, and make the recording/purpose clear. Do not treat it as covert recording, or infer permission for any model, cloud sync or recipient from permission to attend. Have the enterprise compliance owner confirm customer/cross-border boundaries.

### Q2: Which actual data flows are hidden by a local-first label?

Map capture, live/batch transcription, summarization/Q&A, web search, sync, export and sharing separately. The README describes on-device transcription/local model servers alongside chosen APIs, optional Pro/CloudSync and hosted search paths. Review actual configuration, defaults, domain-level egress and data location. Local SQLite alone does not establish that audio, prompts, search queries and backups never leave the device.

### Q3: How should notes join enterprise knowledge and follow-up without becoming unverified facts?

Confirm scope before capture and retain source timing/context in drafts. Have authorized people check names, amounts, commitments and owners. Speaker labels are not verified identity and a model summary is not customer approval. Publish only reviewed minimum content into permission-controlled knowledge, with access/retention attached to the published object. CRM, ticket, email and calendar updates remain separate commands under actual actor approval, not automatic effects of a note.

### Q4: What matters when comparing Anarlog with Teams intelligent recap?

Anarlog offers potential cross-app/device control while the team owns endpoint, model, backup, sync and sharing governance. Windows/Linux Beta status and platform-specific live/batch capabilities are not one uniform SLA. Teams recap aligns with existing meeting identity, licensing and policies, but capabilities vary by meeting/call/event, role and configuration. Official documentation distinguishes full recap from a specific scheduled-meeting mode without saved transcripts; neither universal recording requirements nor universal no-storage claims are correct. Verify actual feature entitlements/policies before comparing replacement effort.

### Q5: What do OSS licensing and existing M365 ownership actually prove?

MIT describes the relevant core code, not Anarlog Pro/cloud, models, meeting content or every external service. Whisper is a transcription component, not complete meeting authority/knowledge governance. Existing M365 ownership does not establish that a desired recap feature is licensed, enabled or available to every participant. Microsoft documentation was checked on 2026-12-23 with Medium evidence confidence; tenant, seats, region, legal applicability and contract prices were not checked. Synthetic economics below do not replace procurement/compliance review.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Enterprise meeting knowledge] --> B{Existing Teams governance and entitlement?}
  B -->|Yes| M[Evaluate actual managed recap configuration]
  B -->|Cross-app local control needed| L[Controlled Anarlog trial]
  A --> C{Custom transcription pipeline required?}
  C -->|Yes| W[Evaluate Whisper plus owned application controls]
  M --> R[Review notes and authorize publication]
  L --> R
  W --> R
  R --> S[Separate approved business actions]
```

```mermaid
flowchart TB
  P[Notice, policy and lawful processing scope] --> A[Approved device capture]
  A --> T[Chosen transcription path]
  T --> D[Local draft and source context]
  D --> M[Approved local or remote summary model]
  M --> H[Authorized human review]
  H --> K[Permission-controlled knowledge]
  H --> B[Separate business-action approval]
  B --> S[CRM, ticket or calendar authority]
  E[Explicit sync, search and sharing policy] -.-> D
  E -.-> M
```

```mermaid
sequenceDiagram
  participant Owner as Meeting owner
  participant App as Notes application
  participant Model as Approved processing path
  participant Human as Authorized reviewer
  participant System as Business authority
  Owner->>App: Approved scope and processing settings
  App->>Model: Permitted audio or text only
  Model-->>App: Draft with source context
  App->>Human: Review transcript and proposed actions
  Human->>System: Separate object-bound action request
  System-->>Human: Actual authorized result
  Human-->>App: Publish only approved knowledge
```

![fastrepl/anarlog](r9-anarlog.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| Anarlog: Local-first meeting-notes application | Cross-app meetings and device-path control | Endpoint, models, knowledge publication and policy; moderate/high | Own platform differences, backups, sync, egress and updates | MIT core; separate Pro/cloud and model terms | Device/models, review, operations and any cloud services |

| Whisper + owned workflow: Transcription component, not a full meeting platform | Engineering teams needing custom data/application flows | Own capture, identity, storage, UI, summaries and governance; high | Own models, devices, queues and application stack | MIT core; review dependencies/distributions separately | Licensing is not total cost; include engineering/devices |

| Teams intelligent recap / M365: Managed recap for meetings, calls and events | Existing Teams identity, policy and collaboration | Verify actual license, role and recording/transcription mode | Less app ownership; organization data configuration remains | Commercial feature/policy conditions, not inferred from existing seats | Verify incremental entitlement, storage and governance costs |

## 05 · Synthetic economics and seven-card report

A unit is note preparation/review for one meeting, excluding meeting duration. All inputs are assumed. Incremental entitlements, actual accuracy, sensitive-content handling and compliance cost were not measured and are not treated as zero.

Assumptions: 80 units/month × 30 min/unit × $60.00/h. Manual baseline: $2,400.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Local notes path (assumed) | 12 | 6 | 24 | $80.00 | $1,520.00 | $880.00 |

| Owned transcription app (assumed) | 15 | 8 | 40 | $100.00 | $1,980.00 | $420.00 |

| Managed recap (assumed, not a quote) | 10 | 3 | 12 | $400.00 | $1,440.00 | $960.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Check notice, applicable basis and participant rights under law/organization policy.

- [ ] Map capture, transcription, models, search, sync, backup and sharing separately.

- [ ] Check Beta/live/batch platform differences; do not infer a uniform device SLA.

- [ ] Review configuration/domain-level egress; local SQLite is not zero-egress proof.

- [ ] Have humans verify owners, amounts and commitments with source timing/context.

- [ ] Authorize knowledge publication and CRM/email/calendar actions separately; summaries cannot self-authorize.

- [ ] Review core, model, hosted-cloud and exact M365 entitlement/policy terms.

- [ ] Include review, endpoint, storage and governance cost; note-generation speed is not measured ROI.

## Sources and provenance

- [Pinned Anarlog README](https://github.com/fastrepl/anarlog/blob/887a0b1e8fcfc733d70b6d8ec3b4cdd765a21184/README.md)

- [Official Anarlog documentation](https://docs.anarlog.so)

- [Whisper official repository / core MIT license](https://github.com/openai/whisper)

- [Teams intelligent recap requirements; verified 2026-12-23](https://learn.microsoft.com/en-us/microsoftteams/intelligent-recap-calls-meetings)

[Sealed report](r9-anarlog.report.json) · 2026-12-23T03:01:56.567+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.
