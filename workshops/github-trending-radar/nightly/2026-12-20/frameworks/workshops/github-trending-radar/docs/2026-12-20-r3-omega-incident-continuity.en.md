# Omega incident investigation: evidence recovery and runtime selection

Independent overnight **Round 3**, research day 2026-12-20; verified at 2026-12-21T01:50:58.187377+08:00. Offline study asset; no paid inference, product deployment or production-readiness claim.

[中文](2026-12-20-r3-omega-incident-continuity.md) · [Interactive H5](../deep-dives/2026-12-20-r3-omega-incident-continuity.en.html) · [Sealed evidence](../evidence/2026-12-20-r3-omega-incident-continuity.json) · [SVG](../../../assets/github-ai-radar-2026-12-20-r3-omega-incident-continuity.en.svg)

## 1. Executive decision: start with read-only investigation, not autonomous production remediation

**Shortlist Omega for a bounded continuous incident-investigation pilot, not as an unattended remediation platform.** It fits a Node/TypeScript team composing schedules, investigation steps, tools and collaboration inside its own service, with owners for state, upgrades and recovery drills. Keep LangGraph when existing Python graphs and explicit checkpointed nodes already fit. Evaluate Amazon Bedrock AgentCore Runtime **plus a validated framework** when managed execution and session boundaries are the principal gap. These candidates occupy different layers; a feature-count winner would be misleading. [O-ARCH] [LG-PERSIST] [AWS-RUNTIME]

**Real application pattern: overnight e-commerce incident investigation and morning handover.** Consolidated monitoring events trigger bounded reads of metrics, redacted log summaries and deployment history. The assistant separates facts, hypotheses and missing evidence. It appends only an evidence-hashed investigation note to the existing ticket. A human decides remediation through the existing change platform. All incident records and volumes here are synthetic, not a customer implementation. The subject is hours-long work and durable evidence, not purchasing approvals.

| Decision condition | First candidate | Stop condition |
|---|---|---|
| TypeScript, owned service, composed long-running tools/work | Omega read-only pilot | No state, upgrade or on-call owner |
| Python or established graph assets with explicit nodes | LangGraph + persistent checkpointer | Treating RAM persistence as durable |
| Managed compute/session boundary is the missing layer | AgentCore Runtime + framework | Region, data transfer, private connectivity or serving contract unreviewed |
| Agent should change production configuration | Existing ITSM/change executor remains authoritative | None of these pilot tools receives production-write credentials |

**Deployment boundary:** one business domain, single-host state, read-only diagnostic tools and one append-only ticket interface initially. This is not evidence of multi-tenant SaaS isolation, multi-host failover or a 24×7 SLA. Omega's public framework and the private Future AGI hosted product have different ownership; public source does not establish private commercial capabilities. [O-BOUND] [O-MULTI]

## 2. Customer Q&A: separate recovery, tool permission and data ownership

### Q1: When should we choose open source rather than a cloud product?
Choose open source when your team must own workflow logic, checkpoint storage and tool implementation and can operate the resulting service. Omega suits this TypeScript composition pilot; LangGraph suits established Python graphs and explicit recovery nodes. AgentCore is a hosting layer, not the investigation logic or the ticket authorization system. Apache/MIT source licensing does not imply low total cost; managed hosting does not remove operational work. [O-LICENSE] [LG-LICENSE] [AWS-CONTRACT]

### Q2: What must the end-to-end application integrate?
Verify and deduplicate monitoring events at ingress. The BFF derives the business domain and incident access from a trusted principal. A queue assigns a stable work identity. Workers call enterprise data adapters and persist checkpoints, tool journal and evidence references. Evidence storage contains redacted summaries, source timestamps and hashes, not production tokens. Server-side policy bounds sources, fields, time windows, rows and total calls. An independent ticket adapter checks the current incident revision and implements idempotent append. Audit correlates the event, principal, work version, tool calls and external receipt. The human change platform is outside model authority.

### Q3: Does durability mean any killed process resumes exactly where it stopped?
No. The pinned documentation distinguishes workflow checkpoints, durable runs, runtime tool journal, sagas, work queues and governed processes. Application savers must actually persist workflow checkpoints. The **entire in-flight superstep** may repeat, including a parallel node that already finished. A durable run resumes after a usable committed tool turn; without one, or above the **1 MiB JSON** turn limit, it can restart from stored input. One “durability” switch cannot guarantee every recovery path. [O-DUR] [O-RESUME] [O-RUN-CODE]

### Q4: What if the ticket note succeeds but the journal is not committed before a crash?
That is an indeterminate-effect window between the external system and the local record. The pinned JSON-only journal path refuses to repeat a non-succeeded entry; it does not prove exactly-once. The enterprise adapter needs a domain/incident/revision idempotency key and a trustworthy receipt lookup. Reconcile the external payload/version before proceeding; absent or inconsistent receipts go to a human, not blind redrive. Changed evidence or arguments cannot reuse an old receipt, key or approval. This round's local reference demonstrates the boundary without the Omega SDK. [O-JOURNAL-CODE] [O-DUR]

### Q5: Why do read-only tools still require authorization?
Logs and metrics can expose tenant information, account identifiers or tokens. Login is not permission to read an incident: derive the domain from the server-side principal and bound sources, fields, rows and time windows. Do not authorize arbitrary browser-supplied tenant IDs. Omega resourceContext exposes persisted context to configured handlers; it does not automatically enforce owners. Unmatched handlers can retain allow-all behavior. Lists, analytics, copy, resume and streams need separate tests. Admitted streams are not continuously reauthorized; long sessions need application-level revocation/reauthentication. [O-AUTH]

### Q6: Are tool allowlists and durable approvals a sandbox?
No. A default-deny authorizer gates names and arguments but cannot contain the implementation of an allowed tool. Restrict execution and egress separately. Durable grants match tool names, identities and covered arguments; same-named tools can share coverage. Namespace tools, minimize credentials and scope, and use short expiry and exact arguments. Ticket annotation and production changes need different connectors and credentials. The production-change connector is not offered to this pilot. [O-DENY] [O-APPROVAL]

### Q7: Can we move the container or add replicas and call it highly available?
Do not infer that. The pinned self-hosting page binds **Omega Agents session/memory** to canonical path, device and inode; identity-changing replacement/rehosting is not supported for those records. This is not a universal constraint on every durable-run store. SQLite coordination is a single-host boundary, and multi-host Postgres tenant leases are marked experimental. Fencing can reject a stale journal write, not undo an external tool effect. Validate each mechanism's backup, identity and failure modes before selecting a replica topology. [O-SELF] [O-MULTI]

### Q8: Do AgentCore isolation and authentication replace enterprise tenant controls?
AWS documentation reports isolated microVM sessions with up to eight hours; Instances are a separate compute mode, not an unlimited-task promise. Session isolation is not ticket/log object authorization or a complete cross-session state policy. Runtime inbound auth chooses IAM SigV4 or JWT, not both on one Runtime. A user-id header is not verified end-user identity. Review framework serving port/path, token issuer/audience, short-lived outbound credentials, region and retention. This round performed no AWS deployment or isolation test and obtained neither an SLA nor a quote. [AWS-RUNTIME] [AWS-AUTH] [AWS-CONTRACT] [AWS-LIFE]

### Q9: May it self-improve from past incidents and deploy changes automatically?
Limit the pilot to evidence-linked rule/prompt proposals that enter offline regression and the human change process. Self-improvement primitives are not proof of a safe or deployed improvement. Version new tools, fields, query scopes and prompts; compare regressions and retain a rollback point. README quality/latency claims are not measurements here, and scripted model stand-ins do not establish autonomous root-cause accuracy. [O-ARCH] [O-README] [O-VERSION]

## 3. Selection tree, integration boundary and business sequence: identify the recovery unit

These three Mermaid blocks are copyable diagram source. The H5 also contains a high-resolution self-contained SVG summary. Policy and storage boxes are enterprise design recommendations, not verified product capabilities.

```mermaid
flowchart TD
  A{"What is the main gap?"} -->|"Owned long-work composition"| B{"Team and existing assets?"}
  B -->|"TypeScript / owned tools"| O["Omega read-only pilot"]
  B -->|"Python / existing graph"| L["LangGraph + persistent checkpointer"]
  A -->|"Managed execution/session boundary"| C{"AWS region/data boundary approved?"}
  C -->|"Yes; serving contract validated"| M["AgentCore Runtime + validated framework"]
  C -->|"No / not reviewed"| S["Self-host / defer"]
  O --> G["Common gates: object auth, state recovery, ticket idempotency, on-call"]
  L --> G
  M --> G
  G --> H["Existing change platform owns production remediation"]
```

```mermaid
flowchart LR
  subgraph CP["Enterprise control plane: not model-editable prompt text"]
    ID["Trusted identity + domain permissions"]
    P["Tool policy / budget / version / retention"]
    CA["Human ITSM change platform"]
  end
  subgraph DP["Enterprise investigation data plane"]
    E["Monitoring + dedup"] --> B["BFF + incident object authorization"]
    B --> Q["Persistent queue / stable work identity"]
    Q --> W["Investigation worker"]
    W --> ST[("Checkpoint / journal / redacted evidence")]
    W --> T["Read-only data adapters"]
    T --> D[("Metrics / deployment / redacted logs")]
    W --> A["Ticket append adapter: key / revision / receipt"]
    A --> I[("Existing ITSM")]
  end
  ID --> B
  P --> W
  I --> CA
  W -. "Optional; reviewed data only" .-> R["Managed runtime or model boundary"]
  ST --> AU["Correlated audit and handover"]
```

```mermaid
sequenceDiagram
  participant M as Monitoring ingress
  participant B as Enterprise backend
  participant W as Investigation worker
  participant S as Checkpoint/evidence store
  participant T as Ticket adapter
  participant H as On-call engineer
  M->>B: Signed event, deduplicate
  B->>W: Trusted incident scope and stable work identity
  W->>S: Persist redacted evidence and completed steps
  W->>S: Mark ticket call started
  W->>T: Idempotent append by incident/revision/evidence
  T-->>W: External receipt
  Note over W,S: Crash window, effect succeeded but journal not committed
  B->>W: Restart with the same work identity
  W->>S: Read started, stop blind replay
  W->>T: Look up trustworthy receipt by business key
  alt Receipt matches version and digest
    W->>S: Reconcile succeeded, do not append again
    W-->>H: Handover evidence and unverified hypotheses
  else Missing or inconsistent
    W-->>H: Indeterminate effect, human reconciliation
  end
  H->>H: Decide remediation in the separate change platform
```

Current incident validation, stable work identity and external idempotency keys are distinct layers. Read-only queries may repeat, but stale evidence must be refreshed. Redaction is not permission for indefinite retention. Multiple agents are not automatically better than a deterministic workflow; first measure handover omissions before adding roles.

## 4. Comparison matrix: compare ownership and integration layers, not invented scores

| Candidate | Fit | Integration | Operations | Authorization / protocol / license | TCO focus |
|---|---|---|---|---|---|
| Self-hosted Omega framework | TypeScript, composed long investigations/tools/teams pilot | SDK in an owned Node service or protected serve; mechanism-specific checkpoint/journal storage | Enterprise owns supervision, state, backup, trace egress, upgrades; advanced surfaces have different stability tiers | Root Apache-2.0; configured resourceContext/pre-action policy; HTTP/MCP/A2A do not imply business permission; hosted terms separate | Source fee is not the dominant question; migration, on-call, connector review and regression can dominate |
| Self-hosted LangGraph framework | Python/JS, explicit graph nodes, established assets | Graph + persistent checkpointer + Store; app-governed thread IDs/namespaces | Enterprise owns database, checkpoint pruning, workers and observability; RAM saver is not durable | Root MIT; interrupt resumes can repeat pre-interrupt code; application owns business auth | Reuse can reduce rewrite effort; database/runtime ownership remains |
| AgentCore Runtime + framework | Managed execution/session boundary priority; AWS data boundary allowed | Adapt Runtime serving contract; review inbound/outbound identity, sessions and persistence | AWS manages hosted compute; customer owns application state, framework, permission, region, data and alerts | Commercial service terms, not OSS license; microVM isolation is upstream-reported; IAM/JWT inbound choice; not incident object auth | Runtime, models, observability, network and persistent services need real quotes; analysis gives pre-quote headroom only |
| Existing rules + human investigation | Low volume, unstandardized process or weak evidence | Existing monitoring and ITSM, no new agent authority | Existing on-call procedures and queries | Existing platform access/contracts; no new framework does not mean zero risk | Avoids new build; manual time may be higher, but this round did not measure it |

Evidence: [O-LICENSE] [O-AUTH] [O-DENY] [O-VERSION] [LG-LICENSE] [LG-PERSIST] [LG-INT] [AWS-RUNTIME] [AWS-AUTH] [AWS-CONTRACT].

**Exclusion gates:** disallow unreviewed managed paths when data cannot leave the enterprise boundary; defer self-built long-running services without state/on-call ownership. Requirements for proven multi-host isolation or SLA need dedicated evidence and contracts. Omega and managed hosting may be combined, but this round did not verify that adapter or claim one-click deployment.

## 5. Reproducible evidence and TCO sensitivity: USD 1,020 is synthetic quote headroom

**Four evidence classes:** metadata identifies repositories/revisions/counts; upstream_reported describes pinned source or official documentation; synthetic denotes explicit assumptions/fixtures; measured_local_reference denotes this machine's reference tests only. Product quality, product latency, cloud bills, SLA and verified production tenant isolation remain **null**. Omega pin `0e367bdd8232eba95d01b646d172df6fb7647ca1`; LangGraph code `88bcebd3ffcc98d1ddc0ec80ce65283b8f43e99e` and docs `43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875`. Mutable AWS latest pages are sealed with retrieval time, raw-byte SHA-256 and short excerpts, not misrepresented as immutable URLs.

**Synthetic monthly business/TCO inputs (USD):** 240 incidents; 24 baseline minutes versus 16 assisted minutes, saving 8; loaded labor 60/hour. Self-host: 28 operations hours/month, infrastructure placeholder 180/month, initial build 120 hours. Managed path: 8 operations hours/month, shared-infrastructure placeholder 120/month, initial build 60 hours. Amortize builds over 12 months. These are not vendor prices, customer savings or production measurements. Model, Runtime, observability, network, taxes and commercial support are unquoted, never coerced to zero.

```text
benefit = incidents × saved_minutes / 60 × loaded_hourly_rate
self_base = 28 × 60 + 180 + 120 × 60 / 12 = 2,460
managed_base = 8 × 60 + 120 + 60 × 60 / 12 = 900
benefit = 240 × 8 / 60 × 60 = 1,920
self_pre_quote_margin = 1,920 - 2,460 = -540
managed_quote_headroom = 1,920 - 900 = 1,020
managed_after_quote_margin = 1,020 - real_remaining_quote
```

Headroom is the amount remaining for unmodeled quotes, not actual total TCO or net savings. Quote defaults to null. A **hypothetical** remaining quote of 1,100/month yields -80. Integer break-even thresholds of 308 incidents/month self-hosted and 113 managed **before quotes** share these assumptions and exclude unquoted items. At zero saved minutes the threshold is null.

| Incidents/month | Minutes saved | Synthetic benefit USD | Self pre-quote margin USD | Managed quote headroom USD |
|---|---|---|---|---|
| 120 | 4 | 480 | -1,980 | -420 |
| 120 | 8 | 960 | -1,500 | 60 |
| 120 | 12 | 1,440 | -1,020 | 540 |
| 240 | 4 | 960 | -1,500 | 60 |
| 240 | 8 | 1,920 | -540 | 1,020 |
| 240 | 12 | 2,880 | 420 | 1,980 |
| 480 | 4 | 1,920 | -540 | 1,020 |
| 480 | 8 | 3,840 | 1,380 | 2,940 |
| 480 | 12 | 5,760 | 3,300 | 4,860 |

**Local reference, not a product benchmark:** 8 passing Node tests include **20 actual child-process terminations** after the synthetic ticket effect but before journal success. Restart stops blind replay, looks up the file-backed external receipt and reconciles. Twenty isolated repeats use the same synthetic incident fixture; each ends with one note, with 0 duplicate notes observed. Focused tests reject wrong domains, missing scope, changed evidence, key conflicts, missing receipts and inconsistent digests.

`Node v26.13.0` / Windows ARM64; the local end-to-end “child boot + checkpoint/receipt writes + forced termination + reconciliation” wall time has median **487.92 ms** and nearest-rank p95 **696.45 ms** over 20 repeats. Raw samples, including the un-warmed maximum 1911.78 ms, are sealed in JSON. This combines process, disk and host load and predicts neither cloud throughput nor latency. No power-loss, network-partition, real authentication or production-ticket test was performed. The synchronous single-process file ledger is not a multi-writer transaction implementation.

```powershell
node workshops\github-trending-radar\tools\2026-12-20-r3-omega-incident-continuity-reference.mjs
node --test workshops\github-trending-radar\tools\2026-12-20-r3-omega-incident-continuity.test.mjs
```

Offline only: no model calls or cloud deployment. The H5 calculator uses the same formulas. No model scores or seven-card evaluation were fabricated, and the reference timing is not a model benchmark.

## 6. Enterprise review checklist: expand only after the gates pass

- [ ] Define the read-only business domain, incident object owner and human accountability; separate facts and root-cause hypotheses.
- [ ] Signed/deduplicated ingress; derive tenant/owner from trusted identity; negative tests for thread/run/list/stream/resume.
- [ ] Server-side windows, fields, rows, rates and total budget; redaction and egress allowlist; no production tokens in prompts/logs.
- [ ] Document each recovery unit: failed saver, partially completed superstep, oversized turn and missing checkpoint.
- [ ] Business-domain/incident/revision idempotency key; external receipt lookup bound to payload digest; human reconciliation for unknown effects.
- [ ] Review backup/restore and encryption by store; never infer that file-store encryption covers SQLite or all state.
- [ ] Start single-host; review container identity, persistent paths, lease fencing and experimental multi-host surfaces individually.
- [ ] Separate names and credentials for differently privileged tools; deny by default, exact arguments, short-lived grants; no production-change tool.
- [ ] Pin dependencies/tools/prompts; inventory stable/evolving/experimental surfaces; regression, upgrade drill and rollback owner.
- [ ] Check trace collector destination and content so a self-hosted service does not send traces to an unreviewed default endpoint. [O-SELF]
- [ ] Managed path: review selected region, lifecycle, persistence, private network, identity, retention/deletion; obtain contract and actual quote.
- [ ] Replace synthetic volume/time with field data; track duplicates, recovery failure and handover omissions, not just answer speed.

**Suggested pilot exit gates (design, not results):** negative authorization and indeterminate-effect tests pass; recovery/rollback drills are auditable; on-call and cost owners are named; data/legal/procurement review is complete. Availability targets and incident response belong to enterprise policy/contracts; this round supplies no SLA promise.

**Primary sources and asset provenance:** all links below are first-party. Repository files use full SHA pins. AWS latest documentation is hash-snapshotted, not immutable. The Amazon Bedrock AgentCore SVG icon is from AWS's official 2026-07-31 package, embedded as exact original bytes without recoloring/redrawing. Other rectangles are ordinary capabilities, not invented service icons. No personal byline, private URL, credential or customer data is archived.


| ID | Primary source / classification |
|---|---|
| O-LICENSE | [LICENSE](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/LICENSE) · pinned_primary_source |
| O-ARCH | [ARCHITECTURE.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/ARCHITECTURE.md) · pinned_primary_source |
| O-BOUND | [product-boundary.json](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/product-boundary.json) · pinned_primary_source |
| O-README | [README.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/README.md) · pinned_primary_source |
| O-DUR | [docs/public-docs/concepts/durability.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/concepts/durability.md) · pinned_primary_source |
| O-RESUME | [docs/public-docs/how-to/workflows/resume-after-a-crash.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/how-to/workflows/resume-after-a-crash.md) · pinned_primary_source |
| O-AUTH | [docs/public-docs/deploy/thread-resource-auth.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/thread-resource-auth.md) · pinned_primary_source |
| O-DENY | [docs/public-docs/how-to/tools/deny-tools-by-default.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/how-to/tools/deny-tools-by-default.md) · pinned_primary_source |
| O-APPROVAL | [docs/public-docs/components/approvals-and-hitl-durable.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/components/approvals-and-hitl-durable.md) · pinned_primary_source |
| O-SELF | [docs/public-docs/deploy/self-hosting.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/self-hosting.md) · pinned_primary_source |
| O-MULTI | [docs/public-docs/deploy/multinode.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/multinode.md) · pinned_primary_source |
| O-VERSION | [docs/public-docs/help/versioning.md](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/help/versioning.md) · pinned_primary_source |
| O-JOURNAL-CODE | [packages/core/src/runtime.ts](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/packages/core/src/runtime.ts) · pinned_primary_source |
| O-RUN-CODE | [packages/core/src/runs.ts](https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/packages/core/src/runs.ts) · pinned_primary_source |
| LG-LICENSE | [LICENSE](https://github.com/langchain-ai/langgraph/blob/88bcebd3ffcc98d1ddc0ec80ce65283b8f43e99e/LICENSE) · pinned_primary_source |
| LG-PERSIST | [src/oss/langgraph/persistence.mdx](https://github.com/langchain-ai/docs/blob/43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875/src/oss/langgraph/persistence.mdx) · pinned_primary_source |
| LG-INT | [src/oss/langgraph/interrupts.mdx](https://github.com/langchain-ai/docs/blob/43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875/src/oss/langgraph/interrupts.mdx) · pinned_primary_source |
| AWS-RUNTIME | [AWS-RUNTIME](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html) · mutable_primary_documentation_snapshot |
| AWS-AUTH | [AWS-AUTH](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html) · mutable_primary_documentation_snapshot |
| AWS-CONTRACT | [AWS-CONTRACT](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-service-contract.html) · mutable_primary_documentation_snapshot |
| AWS-LIFE | [AWS-LIFE](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-lifecycle-settings.html) · mutable_primary_documentation_snapshot |

[AWS official icon permission and package](https://aws.amazon.com/architecture/icons/).

[O-LICENSE]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/LICENSE
[O-ARCH]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/ARCHITECTURE.md
[O-BOUND]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/product-boundary.json
[O-README]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/README.md
[O-DUR]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/concepts/durability.md
[O-RESUME]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/how-to/workflows/resume-after-a-crash.md
[O-AUTH]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/thread-resource-auth.md
[O-DENY]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/how-to/tools/deny-tools-by-default.md
[O-APPROVAL]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/components/approvals-and-hitl-durable.md
[O-SELF]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/self-hosting.md
[O-MULTI]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/deploy/multinode.md
[O-VERSION]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/docs/public-docs/help/versioning.md
[O-JOURNAL-CODE]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/packages/core/src/runtime.ts
[O-RUN-CODE]: https://github.com/future-agi/omega/blob/0e367bdd8232eba95d01b646d172df6fb7647ca1/packages/core/src/runs.ts
[LG-LICENSE]: https://github.com/langchain-ai/langgraph/blob/88bcebd3ffcc98d1ddc0ec80ce65283b8f43e99e/LICENSE
[LG-PERSIST]: https://github.com/langchain-ai/docs/blob/43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875/src/oss/langgraph/persistence.mdx
[LG-INT]: https://github.com/langchain-ai/docs/blob/43e52eefd92eecd5dce3ac61f3e4a3b9dfcc5875/src/oss/langgraph/interrupts.mdx
[AWS-RUNTIME]: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html
[AWS-AUTH]: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html
[AWS-CONTRACT]: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-service-contract.html
[AWS-LIFE]: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-lifecycle-settings.html
