# CodeGraph for enterprise code knowledge: graph retrieval supplements dependencies, not version or permission checks

> Language: English | [中文](r3-codegraph.faq.md) | [H5](r3-codegraph.en.html) | [7-Card](r3-codegraph.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `6b9839fe13e62d8ea2836f49dbd043b0ef05b398`

## 01 · Executive summary

It organizes source symbols, files and relationships into a local code graph and exposes source/call-path context to coding agents through MCP/CLI. Business entry points are onboarding, change-impact analysis and incident understanding, not parser implementation details.

Start with the question: use ordinary search for text, trial graph retrieval for symbols and call relationships, and evaluate permission-aware enterprise retrieval for combined code, design and business documents. Components at different layers cannot be compared only by stars or one successful lookup.

A local database and upstream automatic-sync feature establish neither zero egress nor perpetual freshness. Review model context, telemetry, backups, shared directories and cross-repository permissions separately.

## 02 · Customer and architect Q&A

### Q1: When is a code graph worth introducing instead of continuing with search?

For cross-module dependencies, interface implementations, callbacks and service-decomposition impact analysis, test whether graph context reduces manual navigation. LSP and ripgrep are often more direct for strings, logs, configuration and single-file questions. Select representative real question types, fixed revisions and human answers, then record evidence-finding effort and incorrect paths. Retrieving source is not proof of understanding complete business behavior.

### Q2: What must be pinned in the enterprise integration?

Authenticate the developer and permitted repositories before routing to a project index. Mount only approved project directories. Return repository, full commit, path, line range and index-build state with results. If uncommitted changes are allowed, mark the working tree dirty and identify the actual file snapshot; HEAD alone does not represent modified files. Prefer clean, revision-pinned CI indexes for high-risk change review.

### Q3: Why is independent authorization needed after MCP integration?

MCP provides tool interaction, not automatic inheritance of per-user repository ACLs. The upstream tools allow a projectPath to select indexed projects, so an enterprise shared service must not treat a caller-supplied path as authorization. Map trusted identity to allowed repositories server-side and reject out-of-scope directories and cross-tenant cache reuse. Even a dependency edge can reveal a restricted service name; filtering only the final code snippet is insufficient.

### Q4: How should it be selected against Azure AI Search and managed coding assistants?

CodeGraph focuses on local code relationships and agent context; managed coding assistants focus on the development experience and platform integration; Azure AI Search / Foundry IQ is managed retrieval infrastructure, not automatically a language-level call graph. Combined source/document Q&A still needs code parsing, chunking, versions and ACL metadata, and may retain a separate graph service. Microsoft documents source-, API- and preview-specific permission support; generic permission support does not prove automatic synchronization of arbitrary Git-repository ACLs.

### Q5: How should local operation and automatic synchronization be accepted?

Observe indexing, model, telemetry and download egress separately. The README documents anonymous usage telemetry and opt-out controls; that can coexist with local source storage, but enterprise policy must decide. Test edits, deletions, branch changes, watcher exit and partial-index failure, then verify correspondence with the current snapshot. Generated code, runtime injection and cross-language relationships may remain incomplete; no graph replaces actual tests. CodeGraph was not installed or run here, and performance/coverage claims were not reproduced.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Developer question] --> B{Text or exact identifier lookup?}
  B -->|Yes| C[LSP and text search]
  B -->|Relationships and impact| D[Trial project-scoped code graph]
  A --> E{Code plus enterprise documents?}
  E -->|Yes| F[Managed retrieval with explicit version and ACL metadata]
  D --> G[Verify source snapshot and evidence]
  F --> G
  G --> H[Human reasoning and tests]
```

```mermaid
flowchart TB
  U[Developer identity] --> A[Repository authorization]
  A --> R[Project-scoped MCP router]
  R --> G[CodeGraph index service]
  S[Approved clean source snapshot] --> G
  G --> E[Evidence: revision, path, range, status]
  E --> M[Approved model endpoint]
  M --> H[Developer answer with citations]
  H --> T[Independent source check and tests]
  A -.-> L[Audit and retention]
  G -.-> L
```

```mermaid
sequenceDiagram
  participant Dev as Developer
  participant Auth as Repository authority
  participant Graph as Project graph
  participant Model as Approved model
  Dev->>Auth: Question and requested repository
  Auth->>Graph: Authorized repository and fixed snapshot
  Graph-->>Auth: Code evidence and index state
  alt Revision and scope valid
    Auth->>Model: Approved context only
    Model-->>Dev: Answer with source references
  else Stale or unauthorized
    Auth-->>Dev: Deny or rebuild; no unsupported answer
  end
```

![colbymchenry/codegraph](r3-codegraph.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| CodeGraph: Project code-relationship retrieval | Dependencies, onboarding and change impact | Index, MCP and project mapping; moderate | Own local indexing, sync and revisions | MIT | Devices/index and engineering ownership; model costs separate |

| LSP + ripgrep: Symbol navigation and text-search toolchain | Exact identifiers, configuration and bounded reading | Usually reuse IDE tooling; low/moderate | Language-server and tool maintenance | Verify per server and tool | Human context organization; no new platform needed for simple queries |

| GitHub Copilot: Managed coding assistant and repository context | Broad engineering support in GitHub/IDE workflows | Organization/repository policies; environment-dependent | Less index-platform ownership; permission and review remain | Commercial service terms | Verify actual usage, seats and organization terms |

| Azure AI Search / Foundry IQ: General managed retrieval, not an automatic code call graph | Q&A spanning documentation and source | Parsing, chunking, versions and permission metadata; moderate/high | Some cloud-index operations managed; own data contracts | Azure terms; verify capability status by API/source | Include capacity, extraction, models and synchronization |

## 05 · Synthetic economics and seven-card report

A unit is one evidence-seeking code question. Times and costs are teaching assumptions, not retrieval performance or model accuracy. Residual time includes verification and wrong-path rework.

Assumptions: 200 units/month × 40 min/unit × $70.00/h. Manual baseline: $9,333.33/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Local graph (assumed) | 20 | 8 | 24 | $80.00 | $5,446.67 | $3,886.67 |

| Managed cross-source retrieval (assumed) | 22 | 12 | 64 | $400.00 | $6,746.67 | $2,586.67 |

| Managed assistant (assumed, not a quote) | 18 | 6 | 16 | $650.00 | $5,363.33 | $3,970.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Authorize users and repositories; projectPath is a selector, not authority.

- [ ] Record commit, actual file snapshot, dirty flag and index state.

- [ ] Cover edits, deletes, branch switches, watcher exit and partial indexing.

- [ ] Inspect index, model, telemetry and download egress separately.

- [ ] Apply permission isolation to cross-repository edges and caches.

- [ ] Treat graph output as evidence leads; retain human checks and real tests.

- [ ] Define code parsing, versions and ACL metadata for cross-source retrieval; do not assume inheritance.

- [ ] Verify licenses and actual costs separately; do not reuse unreproduced coverage as acceptance.

## Sources and provenance

- [Pinned CodeGraph README and telemetry declaration](https://github.com/colbymchenry/codegraph/blob/6b9839fe13e62d8ea2836f49dbd043b0ef05b398/README.md)

- [Official document-level access controls; checked 2026-12-22](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)

- [GitHub Copilot documentation](https://docs.github.com/en/copilot)

- [ripgrep upstream repository](https://github.com/BurntSushi/ripgrep)

- [Language Server Protocol overview](https://microsoft.github.io/language-server-protocol/)

[Sealed report](r3-codegraph.report.json) · 2026-12-22T23:58:05.868+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.
