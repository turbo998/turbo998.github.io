# Anarlog for enterprise meeting knowledge: local notes, Meetily, or managed Teams?

[中文](anarlog-meeting-knowledge-selection-faq.md) · [Workbench](workbench.en.html) · [7-Card](cards.en.html) · [Sealed report](report.json)

## 1. Executive summary

**Evaluate Anarlog for inspectable local meeting notes and model choice. Evaluate native managed capabilities first when Teams and OneDrive/SharePoint already provide the organization's collaboration and permissions.** Local is not automatically safer; open source is not automatically cheaper.

Anarlog provides device audio capture, local SQLite, optional on-device transcription, Markdown export and BYOK. It is not a complete enterprise knowledge-governance platform. The shift's `+532 stars today` comes from the 23:25 GitHub day badge; exact 24h growth is missing. `desktop_v2.0.20`, published December 18, is a recent release signal, not production acceptance.

**Recording basis, AI-processing permission and sharing authority are separate boundaries.** Bot-free capture does not establish recording consent. Local storage does not make every feature offline. Upstream states that Pro CloudSync is enabled after encryption setup, sharing and Cloud API can create server-readable copies, and Anarlog Cloud currently runs in the US. Upstream claims no SOC 2, ISO 27001 or HIPAA certification.

## 2. Customer and architect Q&A

### Q1. Which scenarios justify a pilot?

Sales reviews, engineering discussions and consulting meetings can start with a governed pilot: retain note ownership, use an approved model for draft summaries, then export only approved content to CRM, project systems or enterprise knowledge. Reduce preparation and revisions rather than bypassing meeting-platform recording policy.

Customer, employment, legal and regulated meetings require organizational and jurisdiction-specific review first. This report provides no legal certification; application settings do not replace privacy and legal owners.

### Q2. How do Anarlog, Meetily and Teams differ?

Anarlog fits teams wanting source inspection, local notes and separate transcription/summary model choices. Meetily is another local meeting assistant: community MIT does not automatically include PRO API/MCP, team features or advanced exports. Check the enabled cloud-model and export paths in either product rather than adopting a blanket “data never leaves” claim.

Teams fits an existing Microsoft 365 collaboration and identity environment. Private-meeting recordings use the organizer's OneDrive; channel recordings use SharePoint. Native permissions and governance apply. Copilot/intelligent recap depend on licensing and transcript conditions, not simply attending any meeting.

**Platform differences matter:** Anarlog currently requires macOS 15+; Windows x64/Linux builds are Beta. Live on-device transcription requires supported Apple Silicon Macs; other built-in Whisper paths use batches. macOS startup figures do not establish Windows ARM, transcription or end-to-end delivery performance.

### Q3. What should enterprise integration look like?

The device handles authorized capture, transcription, storage and user preview. The control plane owns route allowlists, classification, retention, sharing approval and versions. Before using an internal OpenAI-compatible gateway, verify client support, authentication, residency and quotas. A shared API key is not end-user identity.

An independent export service reauthenticates, checks recipients/destination, human review and retention, then writes to CRM or permission-aware knowledge. **Copied summaries do not automatically inherit meeting or local-note ACLs.** This is a proposed enterprise extension, not a built-in comprehensive Anarlog identity bridge.

### Q4. What remains risky in a local-first design?

Local databases and recordings need device encryption, least file permissions, backups and deletion policies. Encrypted sync and server-readable sharing copies are different paths. Disabling sync does not revoke existing shares; folder defaults and Cloud API need separate review. Check each model provider's retention, training, regions and subprocessors.

Teams explicit consent is an administrator policy with default behavior and endpoint limitations. Do not assume all guests made the same interactive consent choice. Align meeting, event and calling policies.

## 3. Visual decision and integration guide

```mermaid
flowchart TD
    A["Enterprise meeting knowledge"] --> B{"Primary bottleneck?"}
    B -->|Inspectable local notes and model choice| C["Evaluate Anarlog / Meetily"]
    B -->|Existing tenant collaboration and governance| D["Evaluate native Teams recording / recap"]
    C --> E{"Approved route meets residency and device requirements?"}
    E -->|No| F["Manual preparation or governed tenant route"]
    E -->|Yes| G["Small pilot + independent sharing approval"]
    D --> H["Verify licensing, transcripts, permissions and policy"]
    G --> I["Compare TCO at equivalent quality and rights"]
    H --> I
```

```mermaid
flowchart LR
    P["Control plane: classification, retention, routes, approval"] -.-> L
    U["Authorized meeting capture"] --> L["Device transcription and local notes"]
    L --> M["Approved local model or model gateway"]
    M --> R["Human summary and action-item review"]
    R --> E["Enterprise exporter: identity and authorization"]
    E --> K["CRM / permission-aware knowledge"]
    P -.-> E
    E -.-> O["Redacted version, recipient and deletion records"]
```

```mermaid
sequenceDiagram
    participant U as Meeting owner
    participant L as Local notes
    participant M as Approved model route
    participant E as Enterprise exporter
    U->>L: Verify recording basis and device permissions
    L->>M: Send only classification- and contract-approved content
    M-->>U: Draft summary; no automatic share
    U->>E: Current summary version and recipients
    alt Authorization or retention information is missing
        E-->>U: Hold for review
    else Human approves and destination permits access
        E-->>U: Knowledge-system version and audit record
    end
```

## 4. Selection matrix

| Dimension | Anarlog | Meetily | Teams + Copilot/recap | Custom Azure-component workflow |
|---|---|---|---|---|
| Role | Local-first notes and optional models | Local assistant; community/PRO tiers | Tenant meetings, records and collaboration | Custom Speech/model/retrieval application |
| Initial fit | User control, editable source, edge pilot | Local transcription and summaries | Existing M365 permissions and meetings | Specialized business systems and data boundaries |
| Permissions | Govern local and online copies separately | Verify community and PRO team features | Native file permissions; verify policies | Application implements user authorization |
| Operations | Devices, models, versions and backup | Devices, models and enterprise deployment | Less client building; tenant governance remains | Integration, monitoring, budgets and lifecycle |
| Protocol/license | Core MIT; Pro service terms separate | Community MIT; PRO separately reviewed | Commercial licensing and terms | Component agreements and APIs |
| TCO | Labor, devices, models and governance | Labor, deployment, models and PRO | Labor, licenses, capacity and governance | Engineering and complete component bills |
| Boundary | Local-first does not make every feature offline | Cloud summaries send transcript text | Not every meeting supports Copilot | No ready-made capture client |

## 5. Quantitative TCO and seven-card report

**All inputs are synthetic assumptions, not vendor quotes, product measurements or actual ROI.** Assume 1,000 monthly preparation tasks, $60/hour labor and setup amortized over three months.

| Path | Assumed monthly labor | Other assumed inputs | Monthly total |
|---|---:|---|---:|
| Existing manual preparation | 6 minutes/task = $6,000 | Shared meeting-platform cost not counted twice | $6,000 |
| Local-first pilot | 2 minutes/task = $2,000 | Operations $480; model $200; device $100; setup $480 | $3,260 |
| Managed-recap scenario | 1.5 minutes/task = $1,500 | Operations $240; assumed licensing $1,000; setup $160 | $2,900 |

The local scenario's $2,740/month delta is hypothetical opportunity, not promised cash savings. Managed licensing of $1,000 is a placeholder, **not Microsoft pricing**. Keeping the other assumptions unchanged, licensing above $1,360/month ($27.20/user-month for 50 users) reverses the modeled cost order. First establish equivalent quality, revisions, residency, permissions and retention.

The seven-card deck's `4,404.8 → 248.7 ms` is an upstream macOS 5,000-note startup fixture, labeled `anonymized_reported / independently_reproduced=false`, not meeting latency. This shift did not install Anarlog, invoke ASR/LLMs or test cloud services. Meeting quality, latency and real benefits are `not_measured`.

## 6. Adoption and architecture-review checklist

- [ ] Establish recording basis, organizational policy and participant notice; bot-free is not consent.
- [ ] Approve capture, AI processing, sync, sharing, Cloud API and export separately.
- [ ] Verify target versions/platforms and live versus batch on-device transcription.
- [ ] Govern device encryption, database/recording backup, access and deletion.
- [ ] Separate encrypted sync from readable sharing copies; inspect folder defaults.
- [ ] Use trusted identity, destination permissions and current-version human review at export.
- [ ] Measure preparation, quality, revisions and full bills; synthetic TCO is not ROI.
- [ ] Verify Teams licenses, transcripts, meeting/event/call policies and endpoint consent limits.

Sources: [Pinned Anarlog README](https://github.com/fastrepl/anarlog/blob/874f0e1eb36b878a5837942c2d64ae65733a383f/README.md), [sharing](https://docs.anarlog.so/sharing), [security](https://anarlog.so/security), [Meetily](https://github.com/Zackriya-Solutions/meetily), [Teams recording](https://learn.microsoft.com/en-us/microsoftteams/meeting-recording), and [Teams consent](https://learn.microsoft.com/en-us/microsoftteams/participant-agreement-recording-transcription). Timestamps and scope are in [sources.json](sources.json).
