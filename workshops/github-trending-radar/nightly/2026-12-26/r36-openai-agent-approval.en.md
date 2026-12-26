# OpenAI Agents SDK enterprise tools: HITL, session recovery and service selection FAQ

> English | [中文](r36-openai-agent-approval.md) · openai/openai-agents-python · 2026-12-26 · Round 36
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Evaluate SDK tools/handoffs/manual pauses; LangGraph explicit state, MAF Microsoft stack, managed fewer runtime duties. Tool approval/run state/history/computer checks/domain transactions differ; identity/resource access/dedupe remain domain controls.

Support copilots retrieve data/tickets/propose actions, pause sensitive tools, resume approved API writes and receipt results. Reduce reconfirmation/lost tasks, not all tools as default HITL; scope shell/edits/local-hosted MCP/tools separately.

## Customer and architect Q&A

### Q1: How should I choose SDK, LangGraph, MAF and managed runtime?

SDK agents/tools/handoffs/sessions/HITL suit Python teams owning runtime. State graphs/Microsoft integration/managed runtime differ with retained access/data/approval. SDK/hosted tools/hosts/DB/gateways aren't one layer; define pauses/reviewers/state/receipts before stack/ops.

### Q2: How should identity, tools, run state, sessions and writes integrate?

Authenticate purpose/users, backend resource access and approvals tied to calls/actions/versions/reviewers/expiry, not broader nested/handoff scope. Secure paused state/same session-backend and original run; histories aren't progress. Domain dedupe/concurrency/receipts, inspect effects after cancel-timeout before retry; new tool IDs aren't old transaction IDs. Authorize/redact all trace/MCP/model/shell-edit paths.

### Q3: What local-tool defaults, computer checks, bad arguments and session compatibility matter?

Docs: local shell/apply-patch approval opt-in/False, callback alone doesn't enable; computer safety callbacks aren't pauses. Unsafe args fail closed, valid schema isn't domain truth. Sessions conflict with run continuations; concurrent paused-session runs can corrupt tool history. MIT not model-hosted-tool-host rights. No SDK/tools/transactions/success-latency-ROI execution.

## Visual selection and integration

![Numbered enterprise responsibility flow](r36-openai-agent-approval.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Python agents/tools/handoffs/HITL?"}
 B -->|Yes| C["openai/openai-agents-python + reviewed pilot"]
 B -->|No| D["Compare LangGraph / Microsoft Agent Framework / Managed agent runtime"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Entry / Identity, purpose, resource scope"]
 N1["Agent/tools / Handoffs, MCP, allowed actions"]
 N2["Approval / Calls, versions, reviewers, expiry"]
 N3["State / Complete run state, session, backend"]
 N4["Resume / Original run, bad args, refusal, pause"]
 N5["Domain APIs / Dedupe keys, concurrency, receipts"]
 N6["Reconciliation / Cancel, timeout, missing output, effects"]
 N7["Operations / Traces, keys, retention, TCO"]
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
| OpenAI Agents SDK | Python agents/tools/handoffs/HITL | Apps/tools/state/models, medium–high | Own hosts/approval/sessions/transactions | MIT SDK; models/tools separate | Less wiring, retained runtime/data |
| LangGraph | Explicit state/tools/human pauses | Graphs/stores/APIs/deployment, high | Checkpoints/node effects/access | MIT framework; models/platform separate | State control versus engineering |
| Microsoft Agent Framework | Python/.NET enterprise agents/workflows | Languages/models/state/services, medium–high | Owned-hosted options, retain approval | MIT/language/model/cloud terms | Count skills/real runtime duties |
| Managed agent runtime | Standard agents/hosted tools | Identity/data/models/tools, medium | Less runtime, retain domain/effects | Commercial; check tools/regions/retention | Count usage/support/review/human |

SDK simplifies tools/pauses, not authority/atomicity from state/history/callbacks. Enable sensitive-tool approval, reconcile missing outputs and compare runtimes at equal access/quality.

## Planning ROI / TCO and 7-card evidence

Synthetic teaching scenario: 500 tasks/month at equal data/tools/approval/recovery/transactions, baseline 0.2h/item with state/bad args/missing effects review. USD assumptions, not SDK/model/platform quotes.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 500 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual support-task baseline | 0.2 | 0 | 0 | 0 | 0 | 0 | 8000.00 |
| Controlled SDK-tool scenario | 0.09 | 12 | 70 | 250 | 400 | 0 | 5676.67 |
| State-graph framework scenario | 0.09 | 14 | 90 | 250 | 400 | 0 | 5970.00 |
| Managed runtime/tool scenario | 0.09 | 5 | 40 | 350 | 400 | 300 | 5316.67 |

Add wrong actions/session compatibility/tokens/state-traces/cancel reconciliation/support. Pauses not success; no SDK/ROI measurements.

[7-card evidence deck](r36-openai-agent-approval.cards.en.html) · [Interactive learning page](r36-openai-agent-approval.en.html) · [Sealed topic data](r36-openai-agent-approval.report.json)

## Enterprise adoption checklist

- [ ] Backend verifies subjects/resources/tool scope.
- [ ] Configure approval per shell/edit/MCP/hosted tool.
- [ ] Separate callbacks/computer checks/pause HITL.
- [ ] Bind calls/actions/versions/reviewers/expiry.
- [ ] Define state integrity/session-backend/continuation compatibility.
- [ ] No concurrent paused-session runs corrupting history.
- [ ] Reconcile cancellation/missing outputs with domain keys/receipts.
- [ ] Compare errors/reconciliation/tokens/review/TCO at equal quality.

**Public sources**:
- [Pinned Agents SDK README · eb04526e37a33840685cdb8e5ff51c5a16574e43](https://github.com/openai/openai-agents-python/blob/eb04526e37a33840685cdb8e5ff51c5a16574e43/README.md)
- [Current nested/local/computer approval and bad-argument behavior](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- [Current session/continuation, paused-run and side-effect recovery](https://openai.github.io/openai-agents-python/sessions/)
- [Pinned MIT SDK license](https://github.com/openai/openai-agents-python/blob/eb04526e37a33840685cdb8e5ff51c5a16574e43/LICENSE)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.
