# Bob enterprise 3D asset workflow FAQ: agent drafts, Blender handoff and cloud rendering

> English | [中文](r13-bob-agent-asset-workflow.md) · Bndrwe/bob · 2026-12-31 · Round 13
> Source review and reference design; not a model benchmark. Upstream capabilities: anonymized_reported, independently_reproduced=false. All costs: synthetic.

## Executive selection conclusion

Assess Bob for agent-authored editable scripts producing simple product/training/visual drafts. Compare Blender for complex art editing and established content pipelines. Azure Batch schedules/scales rendering jobs, not modeling/aesthetic/rights/engineering acceptance. Bob is one of this shift's five selected recent-repository observations, not a global new-repository or independently measured engine-speed winner.

Training teams produce reusable equipment illustrations, merchandising or demonstration scenes for artists/frontend teams to edit and publish. Evaluate iteration/rework cost per equally accepted asset. Visual drafts are not manufacturing/structural-safety/actual-product-dimension approvals.

## Customer and architect Q&A

### Q1: Which layers do Bob, Blender, web presentation libraries and cloud rendering solve?

Bob lets an agent author scripts, receive geometry/image feedback and export models/images/animation; it is not a standalone language foundation model. Blender spans modeling/rigging/animation/rendering/compositing; reuse existing assets/skills first. GLB handoff to Blender or web presentation still needs material/camera/animation/scale checks. Batch adds job scheduling/compute pools when rendering queues/capacity are the bottleneck, with owned renderer/assets/licenses; simple drafts need not start with a render farm.

### Q2: How should agent-authored modeling enter an enterprise content pipeline?

Intake approved inputs/target platform/units-scale/version/acceptance; gateway caps model/tool budgets. An agent host launches Bob's local stdio MCP adapter in an isolated workspace with dedicated render workers, not an assumed ready enterprise HTTP service. Preview/check geometry/files before approved final rendering; version source models/textures/scripts/outputs separately. Art/business owners accept brand/visuals/scale/content/rights before web/training/demo publication. Governance owns asset access/version/budget/review/release; execution builds/previews/renders/exports.

### Q3: What do MCP, file export and upstream performance charts not establish?

Pinned MCP docs say installers place the adapter and print configuration, not edit client configs; standard FBX availability differs from special builds. Incremental geometry checks do not cover all color/material changes; previews are not finals. Writable GLB/STEP extensions do not prove arbitrary downstream fidelity or native parametric history. Upstream speed/token comparisons have workload/version limits; no engine or speed claims were reproduced here. Bob root is MIT. Blender REST returns NOASSERTION but pinned README states overall GPLv3 with possible file differences, not absent licensing. Its license webpage returned 403 without bypass; separately review output/plugin/model/commercial-renderer rights.

## Visual selection and integration

![Numbered enterprise responsibility flow](r13-bob-agent-asset-workflow.en.svg)

```mermaid
flowchart TD
 A["Enterprise requirement"] --> B{"Need Agent-scripted 3D drafts and asset export?"}
 B -->|Yes| C["Bndrwe/bob + reviewed pilot"]
 B -->|No| D["Compare Blender / Existing asset library + web viewer / Azure Batch + chosen renderer"]
 C --> E["Business, license, quality and TCO gates"]
 D --> E
```

```mermaid
flowchart LR
 N0["Content brief / Approved inputs, formats, acceptance"]
 N1["Production governance / Asset access, versions, budgets"]
 N2["Agent host / Isolated workspace, local tool adapter"]
 N3["Scripts and previews / Geometry feedback, drafts, edits"]
 N4["Render jobs / Approved finals and cost caps"]
 N5["Asset handoff / Files, units, materials, versions"]
 N6["Human acceptance / Brand, content, visuals, rights"]
 N7["Distribution operations / Publish, rollback, storage, cost"]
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
| Bob | Agent-scripted 3D drafts and asset export | Medium host/adapter/format/workflow integration | Own workers/versions/files/resource budgets | Root MIT; review assets/dependencies separately | Accept assets first; do not reuse upstream speed multipliers |
| Blender | Full 3D authoring/manual editing/asset pipelines | Reuse skills/assets; verify automation integration | Workstations/farms plus plugin/file maintenance | Pinned README overall GPLv3; retain API NOASSERTION | Separate authoring/rework/rendering/delivery costs |
| Existing asset library + web viewer | Present existing approved assets, not recreate them | Low with approved GLB; verify target compatibility | Own assets/frontend performance/cache/releases | Separate model/texture/viewer terms | Reuse may remove generation work entirely |
| Azure Batch + chosen renderer | Rendering scheduling/elastic compute, not a modeler | Medium–high images/assets/jobs/result integration | Managed scheduling; govern apps/pools/quota/cost | Review cloud/renderer/asset terms separately | Evaluate after demonstrating queue/capacity bottlenecks |

Agents may ease script drafts and standard files may ease handoff, but brand/visuals/units/rights/target compatibility remain delivery responsibilities. Managed compute addresses only one layer.

## Planning ROI / TCO and 7-card evidence

Synthetic budget: 30 equally accepted simple visual assets monthly, retaining inspection/rework. Runtime/model amounts are assumptions, not speed/cloud-price/production-benefit measurements.

Formula: (volume × retained human hours/task + monthly operations hours + setup hours / amortization months) × hourly labor + runtime + model + license.

Inputs: 30 tasks/month; $80/h; 12 months setup amortization.

| Path | Human h/task | Ops h/month | Setup h | Runtime $ | Model $ | License $ | Monthly total $ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Manual authoring baseline | 3 | 0 | 0 | 0 | 0 | 0 | 7200.00 |
| Agent-scripted draft scenario | 0.75 | 8 | 32 | 120 | 120 | 0 | 2893.33 |
| Existing-authoring-tool automation scenario | 1 | 6 | 24 | 200 | 100 | 0 | 3340.00 |
| Cloud-batch-rendering scenario retaining authoring | 1 | 4 | 32 | 400 | 100 | 0 | 3433.33 |

Measure complexity/quality/resolution/frames/rerenders/transfers/storage/GPU/rework/commercial rights. Faster drafts do not prove faster equal-quality finals. Bob/Blender/Batch were not run.

[7-card evidence deck](r13-bob-agent-asset-workflow.cards.en.html) · [Interactive learning page](r13-bob-agent-asset-workflow.en.html) · [Sealed topic data](r13-bob-agent-asset-workflow.report.json)

## Enterprise adoption checklist

- [ ] Distinguish visual draft/display/engineering-file acceptance.
- [ ] Reuse approved models and existing Blender/asset pipelines first.
- [ ] Pin engine/adapter/client/optional export capabilities.
- [ ] Version and govern rights for inputs/scripts/textures/outputs.
- [ ] Isolate workers and limit files/resources/time/budgets.
- [ ] Check units/materials/cameras/animation/actual target imports.
- [ ] Keep geometry/preview/human brand-quality checks distinct.
- [ ] Measure equal-quality delivery cost, not upstream multipliers/assumed quotes.

**Public sources**:
- [Pinned Bob capabilities, file formats, benchmark boundaries and MIT statement](https://github.com/Bndrwe/bob/blob/7f6ec91789a6b6bdeeca2f5eba9dc5691e41cf2f/README.md)
- [Pinned Bob local stdio MCP adapter, explicit configuration and preview/check boundaries](https://github.com/Bndrwe/bob/blob/7f6ec91789a6b6bdeeca2f5eba9dc5691e41cf2f/tools/mcp/README.md)
- [Pinned Blender full authoring pipeline and overall GPLv3 declaration](https://github.com/blender/blender/blob/0b1a7e06ba6e68b1676ff6a9835ed1923fa5b18a/.github/README.md)
- [Microsoft official Azure Batch rendering scheduling/compute boundaries; accessed 2027-01-01](https://learn.microsoft.com/en-us/azure/batch/batch-rendering-service)

  AI-assisted synthesis; architecture review and pilot acceptance remain with the customer team.

> Verified on 2027-01-01 · Source-grounding confidence: Medium (current official documentation, not a runtime or model confidence score). All cost inputs are synthetic; confirm current pricing and features before commitments. [Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)
