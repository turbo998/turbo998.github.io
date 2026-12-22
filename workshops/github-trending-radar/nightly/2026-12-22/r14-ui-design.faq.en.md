# Enterprise generative UI selection: design guidance, component code and business platforms are three layers

> Language: English | [中文](r14-ui-design.faq.md) | [H5](r14-ui-design.en.html) | [7-Card](r14-ui-design.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `9e49c6c9fe950f558a5f0806ad02ff81a6f61227`

## 01 · Executive summary

A coding-agent skill for design retrieval, style/type/layout guidance and delivery checks. It can assist requirements-to-interface work, but is not a business platform that automatically supplies research, implementation, identity and production operations.

Useful for prototypes of enterprise self-service, knowledge assistants, forms and analytical interfaces. Validate user tasks, missing/error/permission states and human handoff before discussing palettes and visual style.

Compose by layer: a design skill assists direction, Fluent UI/shadcn/ui supply component foundations and Power Apps offers another business-app/data-connection path. These are not identical-layer one-click substitutes; components do not automatically establish accessibility conformance.

## 02 · Customer and architect Q&A

### Q1: When is a design skill worth adopting instead of another interface tool?

Evaluate it when a development-capable team repeatedly searches for layout, typography and interaction guidance. Start with real users/tasks—for example, finding a supplier, explaining missing documents and submitting for approval—not a vague request for premium appearance. Where an enterprise design system exists, the skill should follow its components/content rules rather than invent a new style for each agent.

### Q2: How does it compose with Fluent UI, shadcn/ui and Power Apps?

Design guidance is not implemented components, and component code is not business data/runtime. Fluent UI includes React/Web Components projects; shadcn/ui provides customizable code for an owned component library. Power Apps supplies business-app/data-connection/extensibility capabilities; evaluate the data estate, team, lifecycle, connectors and actual licensing. Screenshot similarity should not decide enterprise architecture.

### Q3: What is the end-to-end path from prototype to production?

Turn user/task needs into an interaction contract; the skill proposes designs under enterprise design-system constraints. Reviewed components reach approved data through application APIs/identity. Make model state, citations, errors and human handoff understandable. After synthetic-data prototypes, validate access, completeness, actual tasks and applicable accessibility requirements. Put frontend, API/data and model changes under existing observability/rollback—not generator-owned release authority.

### Q4: Can attractive screenshots or an automated scan establish accessibility conformance?

No. Use the organization's applicable WCAG 2.2 scope to assess semantics, keyboard/focus, zoom/reflow, contrast, errors and dynamic status; complex widgets also need behavior review. Automation covers only machine-testable portions, not manual interaction, assistive technology or real user tasks. Defaults, generated ARIA or a zero-violation scan are not full conformance findings. This study did not audit the upstream products or run user testing.

### Q5: How can ROI avoid faster generation but slower delivery?

Use the same user-accepted workflow as the unit, counting drafts, component adaptation, repairs, business/accessibility review and maintenance. Gather real completion/error/help evidence; leave unmeasured outcomes unknown. Mocked success, permissions and model responses are not backend results. Skill/component code terms do not cover third-party fonts/icons; Fluent UI expressly separates asset licensing. Verify Power Apps licensing/integration cost separately; no quote or deployment occurred here.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Enterprise user task and data contract] --> B{Missing capability?}
  B -->|Design exploration| C[Evaluate reviewed design guidance]
  B -->|Owned frontend components| D[Evaluate Fluent UI or shadcn/ui]
  B -->|Business-app platform and connectors| E[Evaluate Power Apps]
  C --> F[Enterprise design-system constraints]
  D --> F
  E --> G[Data, identity and lifecycle review]
  F --> G
  G --> H[Real-task and accessibility acceptance]
```

```mermaid
flowchart TB
  U[User needs and task contract] --> D[Design guidance under enterprise rules]
  D --> C[Reviewed components and frontend]
  C --> A[Application API and identity]
  A --> B[Authorized business data and AI services]
  B --> C
  C --> V[Task, access and accessibility review]
  V --> P[Existing release and rollback workflow]
  O[Telemetry and human handoff] -.-> C
```

```mermaid
sequenceDiagram
  participant User as Business user
  participant UI as Frontend
  participant API as Authorized application API
  participant Review as Independent reviewers
  User->>UI: Attempt the agreed business task
  UI->>API: Request under current user authority
  alt Data and authority valid
    API-->>UI: Actual result and status
    UI-->>User: Understandable result and next action
  else Missing, denied or partial
    API-->>UI: Explicit bounded status
    UI-->>User: Explain issue and provide recovery or handoff
  end
  Review->>UI: Validate tasks, keyboard, states and applicable requirements
```

![nextlevelbuilder/ui-ux-pro-max-skill](r14-ui-design.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| UI UX Pro Max skill: Design retrieval/generation guidance | Developer-led prototypes and design exploration | Agent, design rules and stack; maturity-dependent | Review guidance, supply chain, outputs and maintenance | MIT; referenced assets separate | Design/model/adaptation/validation, not only drafts |

| Fluent UI: React/Web Components and UI foundations | Owned frontends and enterprise consistency | Framework versions, components, theme and behavior; moderate | Own app, dependency upgrades and actual behavior | React code MIT; fonts/icons have separate asset terms | Integration, application and manual review; no bundled backend |

| shadcn/ui: Customizable/extensible component code | Teams building an owned component library | Components plus engineering standards; moderate | Own modifications, updates and acceptance | MIT | Owned component maintenance and app lifecycle |

| Power Apps: Business-app development, connections and extensibility | Existing M365/Dataverse/business data and processes | Data, access, connectors and environments; app-dependent | Some platform ownership managed; app quality/governance remain yours | Verify actual Power Apps/connector terms | User/app/connection, maintenance and review; no quote |

## 05 · Synthetic economics and seven-card report

A unit is a reviewed interface-workflow revision, not a generated page or user seat. Labor/platform/model costs are assumed. No upstream timing, user completion or real license price was measured.

Assumptions: 12 units/month × 120 min/unit × $80.00/h. Manual baseline: $1,920.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Skill-assisted prototype (assumed) | 60 | 6 | 20 | $50.00 | $1,623.33 | $296.67 |

| Owned component system (assumed) | 45 | 8 | 48 | $100.00 | $1,780.00 | $140.00 |

| Business platform app (assumed) | 55 | 3 | 18 | $300.00 | $1,540.00 | $380.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Define users, real tasks, success criteria and human-handoff states.

- [ ] Prefer existing enterprise design/content rules and reviewed components.

- [ ] Pin skill/dependency/component revisions; avoid unverified assets.

- [ ] Distinguish loading, empty, partial, denied, error and actual success.

- [ ] Assess keyboard, focus, semantics, reflow, contrast and status against applicable WCAG scope.

- [ ] Retain manual, assistive-technology and user-task evidence beyond scans.

- [ ] Include identity, data, model calls and backend authority in end-to-end acceptance.

- [ ] Include adaptation, repairs, review, maintenance and actual licenses—not just generation time.

## Sources and provenance

- [Pinned UI UX Pro Max README; upstream capabilities not independently reproduced](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/9e49c6c9fe950f558a5f0806ad02ff81a6f61227/README.md)

- [Pinned Fluent UI README; code and assets have distinct terms](https://github.com/microsoft/fluentui/blob/5c5f85992e8ceef8187f985a5d7fe58bd1ddc024/README.md)

- [Pinned shadcn/ui README / MIT code](https://github.com/shadcn-ui/ui/blob/b37b8de86abf8da35698ac8a0249118959330ed6/README.md)

- [Power Apps official overview; verified 2026-12-23; actual plan/price not verified](https://learn.microsoft.com/en-us/power-apps/powerapps-overview)

- [W3C WCAG 2.2; criteria reference, not a product conformance claim](https://www.w3.org/TR/WCAG22/)

[Sealed report](r14-ui-design.report.json) · 2026-12-23T04:09:34.354+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.
