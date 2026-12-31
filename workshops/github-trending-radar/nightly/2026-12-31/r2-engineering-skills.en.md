# Enterprise engineering-skills FAQ: clarify requirements and acceptance before choosing libraries, native guidance or managed workflows

> English | [中文](r2-engineering-skills.md) · mattpocock/skills · 2026-12-31 · Round 2
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Curate a few engineering skills when teams repeatedly misunderstand requirements, lack shared terms or cannot accept deliverables. Native guidance/current CI is simpler for formatting or one team convention. mattpocock/skills emphasizes engineering practices; awesome-copilot provides Copilot customization resources; anthropics/skills demonstrates varied tasks. Select by team process and host compatibility, not collection size.

Turn ambiguous business requests into accepted small changes: clarify users, inputs, access, failure handling and completion before implementation/review. Measure clarification labor, rework, first-pass acceptance and waiting time. Do not treat advertised token savings as measured outcomes.

## Customer and architect Q&A

### Q1: What do practice libraries, native instructions, custom agents and managed workflows each solve?

Native instructions fit stable general conventions; skills load detailed task-specific methods/resources; custom agents define standing roles/tool sets and may use skills; business workflows own explicit steps/state/approval. These are complementary layers, not a mandatory platform stack. The reviewed library separates discovery/specification/tickets/implementation/diagnosis/retrospectives; pilot the current bottleneck. Existing Copilot teams should use supported skill locations and preserve team documentation before changing hosts. Compare managed workflows where fixed steps/connectors dominate rather than letting a model interpret every business rule.

### Q2: How can skills integrate with requirements, repositories, knowledge and CI without creating unmaintained documents?

Product owners provide the business goal and accountable acceptor. A skill reads authorized requirements/domain terms/designs, exposes missing conditions and produces small tasks. Preserve stable work-item/change links and one authoritative source for vocabulary/acceptance rather than conflicting copies. Backend authorization scopes code tools and model context contains only needed excerpts. Existing CI/acceptance fixtures verify implementation; accountable owners decide completion. The control plane governs skill versions/tools/egress/remote-write policy, while execution produces proposals and bounded checks. Retain citations/versions/failures/human edits, not full customer requests by default.

### Q3: Can library automation and licensing be treated as enterprise guarantees?

No. The pinned 558baad… README distinguishes user-invoked orchestration from reusable model-selectable practices, but actual host enforcement needs separate verification. Some practices publish specifications/tickets or prepare PRs; their text does not authorize remote writes and must respect approvals/time windows/target scope. MIT permits use under its terms, not correct output. Review other libraries/dependencies/models/assets separately; a null root API license for anthropics/skills does not establish uniform directory terms. Pilot missing requirements, contradictory acceptance and tool failure, requiring explicit escalation rather than success-shaped output. This shift reviewed sources, not upstream skill/model execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r2-engineering-skills.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Task-oriented engineering discovery/implementation/learning?"}
 B -->|Yes| C["mattpocock/skills + reviewed pilot"]
 B -->|No| D["Compare github/awesome-copilot / Repository guidance + CI / Managed business workflow"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Business request / Goal, users, acceptor"]
 N1["Practice policy / Skill, version, scope"]
 N2["Discovery / Terms, gaps, small tasks"]
 N3["Scoped context / Access and minimal egress"]
 N4["Code and tools / Authorized access, checks"]
 N5["Existing CI / Behavior and failure evidence"]
 N6["Owner acceptance / Quality, scope, outcome"]
 N7["Learning metrics / Rework, waiting, full cost"]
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
| mattpocock/skills | Task-oriented engineering discovery/implementation/learning | Low–medium for curated practices; count adaptation | Own practices/scripts/host compatibility | Pinned library MIT; external dependencies separate | Measure rework/acceptance rather than assuming improvement |
| github/awesome-copilot | Copilot agents/plugins/practice resources | Low with Copilot; select relevant resources | Review community updates rather than blanket trust | Pinned root MIT; dependencies/host separate | Avoid host migration; retain review/maintenance costs |
| Repository guidance + CI | Stable conventions and executable acceptance | Low; reuse current team assets | Maintain one source of truth, fewer distribution layers | Separate team-content/tool terms | Usually less added maintenance for simple requirements |
| Managed business workflow | Fixed steps/connectors/state and approval | Medium connector/access/data-model setup | Less runtime work; own business rules | Verify commercial/connector terms | Not a same-layer engineering-quality ranking |

A practice library standardizes how, not business decisions about what, executable checks or backend access. Prove a small set reduces rework before scaling across teams instead of increasing documents/agents.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 200 equally accepted discovery/small-change tasks per month, including review/rework. Seat allocations are planning assumptions, not vendor prices; production benefits remain unmeasured.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 200 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Human-led current process | 0.75 | 0 | 0 | 0 | 0 | 0 | 12000.00 |
| Curated engineering-skills scenario | 0.5 | 6 | 24 | 100 | 200 | 400 | 9340.00 |
| Native guidance/current CI scenario | 0.55 | 4 | 12 | 100 | 200 | 400 | 9900.00 |
| Custom agent plus skills scenario | 0.5 | 8 | 36 | 100 | 250 | 400 | 9630.00 |

Measure difficulty/first-pass acceptance/rework/waiting/tool costs. Fewer errors and faster delivery are different outcomes; synthetic hour differences are not model-quality findings.

[7-card evidence deck](r2-engineering-skills.cards.en.html) · [Interactive learning page](r2-engineering-skills.en.html) · [Sealed topic data](r2-engineering-skills.report.json)

## Enterprise adoption checklist

- [ ] Choose one discovery/acceptance bottleneck before installing a whole library.
- [ ] Keep one vocabulary/acceptance source and name the business acceptor.
- [ ] Pin skill/script/version provenance and verify host compatibility.
- [ ] Authorize advice/tool execution/remote writes separately.
- [ ] Permission-scope customer requirements/code and minimize model context.
- [ ] Accept behavior through fixtures/current CI/observable outcomes.
- [ ] Check explicit escalation on missing/conflicting requirements and tool failures.
- [ ] Measure rework/labor/waiting/full TCO at equal quality.

**Public sources**:
- [Pinned engineering-practice library, 558baad362af1352fb24c7998d758ba15ed8d581](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/README.md)
- [Pinned Copilot customization collection, a76e5d427864407dd014a49602153da65083da3e](https://github.com/github/awesome-copilot/blob/a76e5d427864407dd014a49602153da65083da3e/README.md)
- [Pinned task-skill examples; component licenses require review](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/README.md)
- [Official Copilot Agent Skills surface boundaries; accessed 2026-12-31](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.
