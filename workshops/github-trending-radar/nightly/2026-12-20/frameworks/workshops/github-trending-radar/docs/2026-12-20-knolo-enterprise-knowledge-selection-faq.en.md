# Enterprise Agent Knowledge Handoff FAQ: Knolo vs LlamaIndex RAG vs Copilot Studio

> **English** · [中文](2026-12-20-knolo-enterprise-knowledge-selection-faq.md) · [Nightly radar](../daily/2026-12-20.en.md)
> Round 1 · 2026-12-20 · **Architecture assessment, not product certification.** Repository facts come from primary sources; the economic model is synthetic. Local reference-contract checks are not Knolo, cloud-service or model benchmarks.

## 1. Executive summary

**Trial Knolo when several agents must use the same inspectable version of business knowledge. Prefer mature RAG or managed knowledge sources when the main problem is finding relevant answers across large, changing enterprise collections.**

Knolo packages knowledge into portable files, pins their digests and lets a recipient check that the bytes remain unchanged. It does not run agents or call models. **Integrity is not factual correctness, user authorization or regulatory certification.** [S1][S2]

Support-policy handoffs, shared engineering standards and offline operating manuals are suitable initial trials. Do not migrate enterprise search merely because a component requires no vector database.

| Business problem | Potential value | Capability still required |
| --- | --- | --- |
| Answering and reviewing agents cite different refund policies | Reproducible policy version and source location | Policy-owner approval, jurisdiction and validity |
| Engineering agents maintain inconsistent knowledge copies | Repeatable knowledge handoff | Code authorization, secret filtering and revocation |
| Manuals must remain readable without network access | Local retrieval independent of model hosting | Cloud-hosted answer generation still needs connectivity |

## 2. Customer and architect Q&A

### Q1. When should we choose each option?

**Knolo** fits controlled knowledge packages that may lawfully be copied to the receiving environment, genuinely require version-pinned handoff, and have an owner for distribution and operations. It is a component, not a complete enterprise support platform.

**LlamaIndex** fits programmable document ingestion, indexing, retrieval and answer generation. Storage, authorization, deployment and operations remain architecture decisions. RAG can combine lexical and semantic retrieval; it is not limited to vectors. [S3]

**Copilot Studio** fits Microsoft-centric business teams needing agents grounded in SharePoint, Dataverse and enterprise connectors. Authentication differs by source: uploaded documents must not be assumed to inherit the source system's ACLs. Verify the source, channel and licensing. [S4]

**Azure AI Search / Microsoft Foundry managed retrieval** fits centralized enterprise indexing and scalable querying. Native ACL support and application-managed filtering are different mechanisms. With application-managed filters, every query must apply trusted server-derived identity and grants, not arbitrary group identifiers supplied by a browser. [S5]

### Q2. What does the end-to-end architecture look like?

The frontend presents requests, citations and approvals without holding global credentials. The API/AI gateway authenticates and controls traffic. The orchestration layer chooses tools and retains checkpoints. Fixed knowledge packages use isolated local MCP sessions; changing enterprise collections use permission-aware retrieval.

**Do not expose local stdio MCP as though it were already a remote HTTP endpoint.** Knolo documents a local stdio process. Remote deployment needs a separately reviewed service boundary for identity, tenancy, authorization and protocol conversion. APIM can govern remote MCP, A2A and model APIs, but does not automatically supply user-level permissions inside a local knowledge component. [S2][S6]

The control plane owns publication, approval, permission changes and revocation. The data plane executes queries, reads citations and invokes approved model endpoints. Publication and retrieval require separate permissions.

### Q3. What are the benefits and limits of the mechanism?

Knolo pins a knowledge image, mounts it locally and records query receipts. The recipient can verify the same image and compare a quotation at the specified object and byte range. **The receipt file remains on the querying machine; do not assume MCP transmits the complete receipt to the next agent.** [S1][S2]

Caller identity and permitted mounts come from startup configuration, not freely selectable tool arguments. A shared stdio process does not automatically distinguish every chatting user. Enterprise deployment must evaluate process isolation, per-user authorization or a trusted identity bridge. A fixed service principal is not a substitute for end-user permissions. [S2]

An unchanged incorrect policy remains incorrect. An intact expired policy remains expired. Revoking source-system access does not automatically recall sensitive copies already distributed. Missing decisive evidence should cause a refusal or human review, not a fabricated answer justified by an integrity check.

## 3. Visual decision and integration guides

### Selection tree

```mermaid
flowchart TD
    A["Enterprise knowledge / agent handoff"] --> B{"What is the actual bottleneck?"}
    B -->|"Pinned version and offline handoff"| C{"Copying and revocation manageable?"}
    C -->|"Yes"| K["Trial Knolo + separate identity / approval"]
    C -->|"No"| M["Centralized retrieval with source permissions"]
    B -->|"Large changing collections"| R["LlamaIndex + selected search/storage services"]
    B -->|"Microsoft business delivery"| P["Copilot Studio + verified knowledge sources"]
    K --> V["Validate on real business cases before production"]
    R --> V
    P --> V
```

### Enterprise reference architecture

```mermaid
flowchart LR
    U["User / support reviewer"] --> UI["Enterprise Web / Teams interface"]
    UI --> G["API/AI gateway: identity, traffic, budget"]
    G --> A["Agent orchestration: checkpoints, tools, approval"]
    A --> L["Isolated local MCP session"]
    L --> K["Authorized version-pinned knowledge image"]
    A --> D["Permission-aware enterprise retrieval"]
    A --> F["Approved model endpoint"]
    A --> O["Redacted logs: source digest, citations, refusal"]
    P["Control plane: owner, approval, revocation"] -.-> K
    P -.-> D
```

APIM, Microsoft Foundry and Azure AI Search are possible implementation choices, not built-in Knolo components. Plain capability boxes are not substitutes for vendor product icons.

### Support-policy handoff sequence

```mermaid
sequenceDiagram
    participant U as Support reviewer
    participant A as Answering agent
    participant K as Local knowledge service
    participant R as Review service
    U->>A: Ask about refund policy
    A->>K: Query an authorized knowledge image
    K-->>A: Hits, digest, object offsets, receipt identifier
    A->>R: Proposed answer and source location
    R->>K: Verify image and read the same location
    alt Bytes match and business approval conditions hold
        R-->>U: Display citation and permitted recommendation
    else Changed, expired or unauthorized
        R-->>U: Block and escalate
    end
```

## 4. Open-source and managed-service decision matrix

| Dimension | Knolo | LlamaIndex self-managed RAG | Copilot Studio | Azure AI Search / managed retrieval |
| --- | --- | --- | --- | --- |
| Role | Pinned knowledge handoff component | Programmable retrieval framework | Business-agent platform | Central indexing and query service |
| Best initial fit | Policies, engineering standards, offline manuals | Heterogeneous sources and custom retrieval | Microsoft business workflows | Enterprise-scale search |
| Integration work | Identity bridge, approvals, updates | Connectors, storage and serving | Configuration plus custom extensions | Index, identity, networking and application |
| Operations | Distribution, revocation, processes, auditing | Framework plus storage/search stack | Managed platform still requires governance | Managed service; indexes/apps remain your responsibility |
| Authorization | Mount configuration/policy; no automatic source ACL inheritance | Implemented by app and data layers | Depends on source and authentication | Verify native ACLs or every-query filtering |
| Protocol / license | Local MCP; Apache-2.0 | Framework API; MIT, dependencies separately reviewed | Commercial license/service terms | REST/SDK; commercial terms |
| TCO drivers | Integration and labor, not just software price | Ingestion, index, model and operations | License, capacity, extensions and governance | Region/SKU, index, model and network |

**There is no evidence-backed universal price winner.** Obtain customer-specific quotes covering region, contract, workload, retention and SLA. Recheck licenses at the exact version adopted.

## 5. Quantitative value, TCO and seven-card report

The following is a **synthetic decision example**, not a customer measurement or a promised Knolo saving. Assume 1,000 handoffs reviewed monthly, review time falling from four to two minutes, and labor valued at USD 60/hour:

| Item | Formula | Illustrative result |
| --- | --- | --- |
| Review capacity released | 1,000 × (4−2) / 60 | 33.33 hours/month |
| Opportunity value | 33.333… × 60 | USD 2,000/month |
| Incremental run cost | 20 operations hours × 60 + 300 infrastructure | USD 1,500/month |
| Net opportunity benefit | 2,000−1,500 | USD 500/month |
| Initial integration | 80 hours × 60 | USD 4,800 |
| Simple payback | 4,800 / 500 | 9.6 months |

Above approximately **28.33 operations hours/month**, the assumed net benefit becomes nonpositive. Released capacity is not cash savings unless the work can actually be reassigned. USD 300 infrastructure is a budget assumption, not an Azure or vendor quote. Add model, migration, compliance, training and exit costs.

[English seven-card deck](../deep-dives/2026-12-20-knolo.cards.en.html) · [中文七卡](../deep-dives/2026-12-20-knolo.cards.html) · [Sealed data](../report-2026-12-20-knolo.json). These independent entrypoints do not change with the homepage's current deck. Local integrity/citation contract checks use synthetic policy text, no customer records and no model calls. They demonstrate reference controls, not product readiness.

## 6. Enterprise adoption and architecture-review checklist

- [ ] Assign business owners and explicit human-approval boundaries.
- [ ] Define copying scope, classification, jurisdiction, validity and recall.
- [ ] Separate publication, query and business-execution permissions.
- [ ] Prove end-user identity reaches authorization; prevent shared-principal overreach.
- [ ] Test changed bytes, missing evidence, expiry, denied access and retries.
- [ ] Compare retrieval, citation accuracy and escalation on real bilingual business cases.
- [ ] Set separate budgets, timeouts, telemetry and exit plans for models, MCP and retrieval.
- [ ] Count labor, infrastructure, licenses and models rather than software fees alone.

### Primary sources and verification scope

- [S1] [Knolo handoff guide](https://github.com/HiveForensics-AI/knolo-core/blob/7e8bde7701aee7cef563b27434285b9185201667/docs/guides/agents-sharing-knowledge.md): image pins, citations and receipt limits.
- [S2] [Knolo MCP documentation](https://github.com/HiveForensics-AI/knolo-core/blob/7e8bde7701aee7cef563b27434285b9185201667/packages/mcp/README.md): stdio, identity, mounts and policy.
- [S3] [LlamaIndex RAG overview](https://developers.llamaindex.ai/python/framework/understanding/rag/): loading, indexing, storage, querying and evaluation.
- [S4] [Copilot Studio knowledge sources](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio): source-specific authentication.
- [S5] [Azure AI Search security-filter pattern](https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search): application filtering versus native ACLs.
- [S6] [APIM AI gateway capabilities](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities): remote protocols, model access, quotas and observability; availability varies by tier.
