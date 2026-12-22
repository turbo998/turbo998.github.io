# AIChat enterprise service selection: separate knowledge answers, lead consent and administrative authority

> Language: English | [中文](r8-aichat.faq.md) | [H5](r8-aichat.en.html) | [7-Card](r8-aichat.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `b30063db893e8c071d9e57ffbab6fb599f7163e6`

## 01 · Executive summary

A public customer-service implementation combining a website widget, standalone chat, FAQ portal, hybrid retrieval and human collaboration. It comes from the recent-repository discovery pool; enterprise positioning is not completed enterprise production acceptance.

Small teams wanting a multi-site reception/FAQ pilot can evaluate AIChat; compare Dify for a general application/workflow platform, RAGFlow for document/retrieval-centered work, and Copilot Studio plus managed retrieval when reducing platform ownership in an existing Microsoft environment matters.

Start with approved public FAQs instead of connecting internal documents, real visitor information and live-deployment privileges at once. Retrieval scores, visual isolation and marketing intent replace neither data authorization nor user consent.

## 02 · Customer and architect Q&A

### Q1: What is a measurable first business scenario?

Provide published product FAQs on a corporate site, with source-backed explanations and human handoff when evidence is insufficient. Measure resolution, human correction time, wrong answers and completed handoffs before adding optional lead capture. Chat count, phone-number requests or model-labeled intent are not revenue, and basic assistance should not depend on surrendering contact details.

### Q2: Why does multi-site support still need backend authorization?

Site identifiers and host routing select where requests are handled; they do not authorize a visitor to read every document. Anonymous requests retrieve approved public content only. Authenticate before internal access and filter tenant, document permission and publication state before retrieval, carrying the same boundaries into chunks, caches, citations and sessions. Shadow DOM primarily isolates styles/components, not a security sandbox or tenant authority.

### Q3: How should knowledge, models, human staff and CRM fit together?

Route visitor channels through a gateway to trusted site mapping and session services. Authorized retrieval supplies current evidence through approved model routes. Insufficient evidence, user requests or out-of-scope work enter a stateful handoff queue with actual staff acceptance, preventing simultaneous AI/human reply ownership. Lead capture is a separate command checking purpose, consent/applicable basis, minimal fields and retention before CRM writes. Summarization and lead cleanup are data processing too, not exemptions from permissions or egress policy.

### Q4: How should upstream confidence, hot-update and seamless-handoff claims be treated?

Treat them as acceptance items, not established SLAs. Retrieval scores or self-reported model confidence are not answer accuracy; test missing evidence, revoked materials, cross-site questions and unavailable staff separately. Device pairing, live code updates and rollback are an administrative plane that should remain separate from visitors/business agents, with approvals, versions, backups and recovery exercises. This study did not install the product, use its live demo or execute it, so zero downtime, synchronization latency and isolation efficacy are unconfirmed.

### Q5: How can public-source platforms and cloud services be compared fairly?

Align scope first: channels, retrieval, staff, CRM and governance. Do not compare a retrieval-engine unit price with an entire service application. Dify's current LICENSE modifies Apache-2.0 with multi-tenant and frontend-branding conditions; it is not unmodified Apache-2.0. RAGFlow core is Apache-2.0, with separate model/dependency review. Managed platforms can reduce operations but still require permission, consent, handoff and real-quote checks. Microsoft statements use the checked official overview and source-permission documentation, with Medium evidence confidence; tenant, region and real pricing were not verified, and this is not legal certification.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Customer-service need] --> B{Primary gap?}
  B -->|Website FAQ and handoff pilot| C[Evaluate AIChat]
  B -->|General app and workflow platform| D[Evaluate Dify and its exact license]
  B -->|Document and retrieval foundation| R[Evaluate RAGFlow]
  B -->|Managed business operations| M[Evaluate managed agent and retrieval]
  C --> G[Align identity, knowledge, consent and human ownership]
  D --> G
  R --> G
  M --> G
```

```mermaid
flowchart TB
  U[Visitor widget and FAQ portal] --> G[Gateway and trusted site mapping]
  G --> S[Session and reply ownership]
  S --> R[Retrieval with permission and publication filters]
  R --> M[Approved model route]
  M --> A[Evidence-backed answer]
  S --> H[Stateful human handoff]
  S --> C[Separate consent and lead command]
  C --> CRM[CRM with retention policy]
  P[Separate admin approval and release plane] -.-> S
  P -.-> R
```

```mermaid
sequenceDiagram
  participant Visitor as Visitor
  participant Session as Session service
  participant Knowledge as Authorized knowledge
  participant Staff as Human staff
  participant CRM as Lead service
  Visitor->>Session: Product question
  Session->>Knowledge: Approved site/public scope
  Knowledge-->>Session: Current evidence or no match
  Session-->>Visitor: Cited answer or handoff offer
  alt Human requested
    Session->>Staff: Context with actual acceptance request
    Staff-->>Session: Reply ownership accepted
  end
  alt Visitor voluntarily provides allowed lead data
    Session->>CRM: Separate purpose-bound lead command
  else Lead capture refused
    Session-->>Visitor: Continue FAQ and human assistance
  end
```

![yaojingang/AIChat](r8-aichat.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| AIChat: Website service, FAQ and human-collaboration implementation | Low-risk multi-site public-knowledge pilots | Channels, sessions, retrieval and CRM; moderate/high | Validate new-project maturity, data, models and releases | Observed source declares MIT; review dependencies/models separately | Integration, staff review, models and platform ownership |

| Dify: Public-source AI application/workflow platform | Reuse general application/workflow capabilities | Service channels, staff and enterprise authority still need integration | Evaluate owned/hosted operations by distribution | Modified Apache-2.0; check multi-tenant/frontend conditions and commercial licensing | Platform, models, integration and applicable license costs |

| RAGFlow: Document-understanding/retrieval-oriented platform | Document ingestion and knowledge-answering focus | Do not assume complete staff, CRM and business UI integration | Own documents, indexes, models and runtimes | Apache-2.0 core; separate model/component terms | Include parsing, retrieval, models and operations |

| Copilot Studio + managed retrieval: Managed agents/workflows composed with retrieval | Existing platform governance and lower self-management | Knowledge, identity, channels and handoff; environment-dependent | Some platform ownership managed; content/business operations remain | Commercial service, connector and model terms | Use tenant-specific usage/quotes; no quote here |

## 05 · Synthetic economics and seven-card report

A unit is a reviewable question interaction, not a sale or conversion. All time/cost inputs are assumed, with correction in residual labor. Comparable quality is unproven, so this cannot establish the cheapest product.

Assumptions: 3000 units/month × 5 min/unit × $30.00/h. Manual baseline: $7,500.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Service implementation pilot (assumed) | 1.8 | 24 | 120 | $500.00 | $4,220.00 | $3,280.00 |

| General platform integration (assumed) | 1.6 | 20 | 96 | $800.00 | $4,040.00 | $3,460.00 |

| Managed composition (assumed, not a quote) | 1.5 | 10 | 60 | $1,500.00 | $4,200.00 | $3,300.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Start new projects with low-risk pilots; enterprise positioning/stars are not maturity proof.

- [ ] Anonymous users retrieve approved public material only; authenticate/filter before internal retrieval.

- [ ] Carry permissions/versions into chunks, caches, summaries, FAQ portals and citations.

- [ ] Require actual staff acceptance and reply ownership, not a successful button animation.

- [ ] Review lead purpose, minimal fields, valid basis and retention separately; retain help after refusal.

- [ ] Separate admin devices, releases and rollback from visitors/business agents.

- [ ] Read licenses/additional conditions; separately review models, documents and hosted services.

- [ ] Evaluate independent outcomes/correction effort, not chats or model intent scores as revenue.

## Sources and provenance

- [Pinned AIChat README](https://github.com/yaojingang/AIChat/blob/b30063db893e8c071d9e57ffbab6fb599f7163e6/README.md)

- [Dify actual LICENSE; read 2026-12-23](https://github.com/langgenius/dify/blob/main/LICENSE)

- [RAGFlow official repository and core license](https://github.com/infiniflow/ragflow)

- [Copilot Studio official overview; checked 2026-12-23](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

- [Azure AI Search / Foundry IQ source-specific access boundaries; checked 2026-12-22](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)

- [Azure Pricing Calculator; recheck current conditions before commitment](https://azure.microsoft.com/pricing/calculator/)

[Sealed report](r8-aichat.report.json) · 2026-12-23T02:22:59.518+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.
