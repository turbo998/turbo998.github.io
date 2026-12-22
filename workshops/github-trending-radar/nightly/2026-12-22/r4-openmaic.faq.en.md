# OpenMAIC for enterprise training: integrate interactive classrooms with the LMS, not automatic certification

> Language: English | [中文](r4-openmaic.faq.md) | [H5](r4-openmaic.en.html) | [7-Card](r4-openmaic.cards.en.html)

> anonymized_reported / synthetic · product_independently_reproduced=false · source_head: `11b667b5fdb28d9f7db94ae15a8343c0089dba55`

## 01 · Executive summary

A multi-agent interactive-classroom platform that organizes topics or documents into slides, quizzes, discussions and project-based learning. Product training, onboarding and operational practice are plausible pilots, but multiple AI roles are not multiple independent experts.

Trial OpenMAIC for a new classroom interaction when platform ownership is available; improve the LMS first when distribution and learning records are the main gap; compare Copilot Studio plus the existing learning platform for managed knowledge Q&A. These can be composed rather than treated as mutually exclusive substitutes.

The day's v1.7.1 is a provider-response-limit maintenance repair, not a learning-efficacy breakthrough. This study measures neither learning gains, model quality nor classroom concurrency; it supplies architecture, pilot acceptance and synthetic TCO.

## 02 · Customer and architect Q&A

### Q1: What is a suitable first enterprise scenario?

Choose an approved introductory product course with clear answers and bounded risk. Let employees ask questions, practice and inspect references, with instructor review before group access. Do not start with compliance examinations, employment evaluation or high-risk operational certification. Discussion count, role count and generated-page count measure activity, not learning or ROI. Use independent pre/post assessment, correction effort and real task performance to assess value.

### Q2: How should it fit existing learning and permission systems?

Start with SSO and course authorization in the learning portal, resolve the approved material revision and learner group, then launch the classroom through a backend adapter. Govern model, speech and media providers through a gateway and budgets. Store classroom records under policy and synchronize only approved progress events to the LMS. A completion page is not an enterprise certification credential. Existing systems retain control of grades, retention and certificates. This is a proposed integration, not a claim that upstream supplies complete LMS/SSO connectors.

### Q3: What extra costs come with multiple agents, speech and project sandboxes?

One learner question can trigger several roles, content generation and speech calls, so chat-message count is not total model consumption. Project-based courses can also require execution sandboxes, storage, queues, export and cleanup. Track role/tool calls, instructor review, retries and media cost per class, with budgets and stopping conditions. Keep production credentials out by default. Practice projects use synthetic business systems; classroom-generated code gains no enterprise execution authority.

### Q4: Why is an open classroom not a direct replacement for Moodle or a managed agent?

OpenMAIC emphasizes generation and teaching interaction; Moodle emphasizes courses, learning activities and record governance; a managed agent is better aligned with standard conversation, connectors and platform governance. List requirements first: material access, instructor revision, record ownership, auditable assessment and operational ownership, then compose components. MIT core licensing does not cover models, voices, materials or hosted-service terms. Review Moodle GPL-3.0 obligations for the deployment/modification pattern rather than comparing only a free-software label.

### Q5: How does the current release affect production acceptance?

The pinned README distinguishes v1.7.0 classroom/workbench capabilities from v1.7.1 provider-transport repairs. The latter limits decompressed response size; it is not a model-context-window, learning-success-rate or performance-SLA claim. Validate budgets and failure handling for model lists, streamed/non-streamed answers and media, and regress material/course compatibility before upgrading. No product, real learners or external models ran in this study, so it does not claim the update eliminated risk or improved grades.

## 03 · Visual decision and architecture guide

```mermaid
flowchart TD
  A[Enterprise learning need] --> B{Main gap?}
  B -->|Courses and authoritative records| L[Improve existing LMS]
  B -->|Managed knowledge Q and A| C[Managed agent plus LMS]
  B -->|Generated interactive classroom| O[Controlled OpenMAIC pilot]
  O --> R[Instructor-approved materials and bounded providers]
  R --> E[Independent learning assessment]
  E --> L
```

```mermaid
flowchart TB
  U[Employee learning portal] --> I[SSO and course entitlement]
  I --> V[Approved content revision]
  V --> A[Enterprise classroom adapter]
  A --> O[OpenMAIC classroom and workbench]
  O --> G[Model and media gateway with budgets]
  O --> S[Synthetic practice sandbox]
  O --> D[Governed classroom records]
  D --> H[Instructor assessment]
  H --> L[Existing LMS record and certificate authority]
```

```mermaid
sequenceDiagram
  participant Learner as Employee
  participant Portal as Learning portal
  participant Class as Classroom
  participant Teacher as Instructor
  participant LMS as LMS authority
  Learner->>Portal: Open assigned course
  Portal->>Class: Approved material version and learner scope
  Class-->>Learner: Discussion and practice
  Learner-->>Class: Practice response
  Class-->>Teacher: Advisory feedback and evidence
  Teacher->>LMS: Authorized assessment event
  LMS-->>Learner: Official record under existing policy
```

![THU-MAIC/OpenMAIC](r4-openmaic.architecture.en.svg)

## 04 · Decision matrix

| Option / position | Use case | Integration | Operations | License | TCO |

|---|---|---|---|---|---|

| OpenMAIC: Generated interactive classroom | Group training, onboarding and practice pilots | Identity, materials, providers and LMS adapters; moderate/high | Own app, database, providers and practice environment | MIT core; separate model/material/voice terms | Total class calls, instructor review and operations |

| Moodle / existing LMS: Courses and learning activities, not an equivalent generator | Authoritative records, course organization and assessment process | Reuse learning processes; verify plugins separately | Self-managed or provider-operated by deployment | GPL-3.0 | Platform, plugins, content and administration |

| Copilot Studio + LMS: Managed knowledge agent composed with the LMS | Standard course Q&A and governed connector workflows | Knowledge, identity, DLP and LMS events; environment-dependent | Less agent-platform ownership; enterprise content governance remains | Commercial service plus LMS terms | Verify usage and platform/connector terms; assumptions here are not quotes |

| Foundry + custom learning app: Custom AI application foundation, not a complete LMS | Proprietary teaching interactions and enterprise integration | Frontend, orchestration, retrieval and record contracts; high | Some cloud capabilities managed; own application/learning acceptance | Azure/model terms and owned-app licensing | Include models, data, app, media and engineering |

## 05 · Synthetic economics and seven-card report

A unit is a practice/question requiring instructor support, not a learner grade. All times and costs are assumed. Residual time includes instructor verification/correction; unmeasured learning-failure cost is not zero.

Assumptions: 1200 units/month × 10 min/unit × $45.00/h. Manual baseline: $9,000.00/month. Setup amortization: 12 months.

| Synthetic path | Residual minutes/unit | Operations hours/month | Setup hours | Other assumed cost/month | Monthly TCO | Opportunity vs manual |

|---|---:|---:|---:|---:|---:|---:|

| Owned classroom (assumed) | 4 | 20 | 100 | $500.00 | $5,375.00 | $3,625.00 |

| Managed Q&A plus LMS (assumed) | 5 | 8 | 40 | $900.00 | $5,910.00 | $3,090.00 |

| Existing LMS content improvement (assumed) | 6 | 6 | 24 | $200.00 | $5,960.00 | $3,040.00 |

```text
TCO = volume * residual_minutes / 60 * labor_rate
    + operations_hours * labor_rate
    + setup_hours * labor_rate / amortization_months
    + other_assumed_monthly_costs
```

These are sensitivity inputs, not vendor comparisons established by measurement. Success rate, latency, confidence, actual quote and actual savings: null.

## 06 · Enterprise introduction checklist

- [ ] Distinguish classroom, LMS and Q&A needs; do not replace authoritative records based on popularity.

- [ ] Pin material revisions and learner scope; verify model, voice and media rights.

- [ ] Treat SSO, LMS events and certificates as integrations to validate, not assumed native features.

- [ ] Have instructors review generated content; only authorized systems/people determine official grades and certification.

- [ ] Use synthetic data without production credentials in bounded practice sandboxes.

- [ ] Aggregate roles, models, media, retries and instructor time per class.

- [ ] Validate response budgets and upgrade regression within v1.7.1 scope, not as learning/performance guarantees.

- [ ] Measure learning with independent assessment and define privacy retention and employee-evaluation boundaries.

## Sources and provenance

- [Pinned OpenMAIC README](https://github.com/THU-MAIC/OpenMAIC/blob/11b667b5fdb28d9f7db94ae15a8343c0089dba55/README.md)

- [OpenMAIC v1.7.1 first-party release](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1)

- [Moodle upstream and license](https://github.com/moodle/moodle)

- [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)

[Sealed report](r4-openmaic.report.json) · 2026-12-23T00:40:39.992+08:00

Original analysis, not a redistribution of upstream code, screenshots or benchmark datasets.
