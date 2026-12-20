# Mirabase manufacturing ECN: version-bound context and stale-memory controls

Independent overnight **Round 4** · Research date 2026-12-20 · Primary sources checked 2026-12-21 BJT. This study concerns **revision consistency and the context lifecycle** of engineering change notices (ECNs), not knowledge handoff, procurement approval or incident investigation. The workflow resembles common enterprise practice; the customer, records and economics are synthetic, not a delivered customer system.

[中文 FAQ](2026-12-20-r4-mirabase-ecn-context.md) · [Standalone interactive H5](../deep-dives/2026-12-20-r4-mirabase-ecn-context.en.html) · [Sealed sources and inputs](../evidence/2026-12-20-r4-mirabase-ecn-context.json) · [High-resolution SVG](../../../assets/github-ai-radar-2026-12-20-r4-mirabase-ecn-context.en.svg)

## 1. Executive decision: use Mirabase as controlled context, not the PLM release authority

**Recommendation: pilot a read-only “released ECN impact evidence pack” for one product project.** Mirabase combines files, immutable versions, derived knowledge/memory and cited task context. The useful question is whether a change can still produce an obsolete citation. However, “write committed,” “retrieval updated,” “old memory retired,” and “engineering release approved” are four different events. A citation must not authorize an agent to alter a BOM, process parameter or production order.[M-CON] [M-ARCH]

**Enterprise application shape: supplier specification revision in manufacturing.** The product lifecycle management (PLM) system releases an ECN with specifications, test records and affected-part lists. An assistant identifies changed released requirements, links each finding to a document revision, exposes inconsistent copies or old memories, and lists questions for engineers. Its output is an evidence manifest and draft difference summary; release authority remains in PLM. Synthetic fastening parameters illustrate provenance, not engineering instructions.

| Main enterprise gap | Preferred path | Invalid inference |
|---|---|---|
| Agents mix revisions; file-to-memory provenance is needed | Controlled self-hosted Mirabase pilot | Correct citation means correct engineering judgment |
| Existing Microsoft 365 document governance, missing context adaptation | SharePoint Online + Microsoft Graph + application revision gate | A replacement document repository is automatically better |
| Self-hosted collaboration and version download/restore come first | Nextcloud + separate context adapter | File version history already governs derived memory |
| No engine operations team; a new managed data boundary is acceptable | Also assess Mirabase Cloud contracts and edition differences | OSS source proves hosted SLA, geography or production isolation |

**Deployment boundary: one business domain, one project Space, one-machine topology, read-only released sources and human approval.** No multi-tenant SaaS, automatic design release or official archive migration. Enterprise reviewers own containers, backup, access and model egress. The root license is Apache-2.0; “same hosted engine” is an upstream statement, not a local deployment finding.[M-LIC] [M-ED] [M-HOST]

## 2. Customer Q&A: govern versions, memory, permissions and engineering approval separately

### Q1: When choose open-source Mirabase rather than Nextcloud or a cloud service?
Test Mirabase when repeated agent reads, obsolete revisions and unexplained memory provenance are the primary pain, and the team can operate stateful services. For human file collaboration and version recovery, Nextcloud is closer to the original requirement. With existing Microsoft 365 governance, first add a context gate around SharePoint to avoid copying permissions and archives. None replaces PLM. Compare the ability to deliver a reliable **released-revision evidence pack**, not feature counts.[M-ARCH] [N-VER] [S-VER]

### Q2: What is the end-to-end integration?
A trusted PLM release event enters an ingestion service after source/signature validation. The connector rereads current release status, stable document IDs, revision IDs and attachment hashes, then maps the project to a Space. A durable queue separates committed attachments from retrieval readiness. The identity backend selects the Space using the authenticated principal and project membership, not a browser-supplied projectId.

Mirabase handles source versions, processing and context compilation. An application release registry maps authoritative PLM revisions to Entry/version IDs. After retrieval, a deterministic gate rereads the release registry and checks citation versions, excerpts and source access. Engineers receive conflicts and pending-processing reasons rather than silently downgraded old answers. Final release still needs a conditional PLM API operation or human workflow. A final read is not a distributed transaction; the cross-system race remains a design responsibility.

### Q3: Why might an assistant see an old requirement after an update?
The pinned version distinguishes `latest_version_id` (newest committed version, default file reads) from `current_version_id` (processed version used by search/context). They can differ during processing. Upstream also describes a fresh small-text lexical path; do not assume all formats and retrieval routes become consistent immediately. **Validate every source revision, rather than relying on HTTP success or one indexed flag.**[M-CON] [M-ARCH]

Memory is not necessarily rewritten immediately either. A surviving quote can move to the new version without a model call. A removed quote becomes stale; its memory may remain in use until extraction replaces it. Upstream reports a default **six-hour stale grace** before a sweep retires unreplaced memory. The proposed evidence gate therefore rejects stale or wrong-version derived memory independently of that grace period. Six hours is an upstream default, not a measured local duration.[M-ARCH]

### Q4: Do branches and proposals guarantee that agents only propose changes?
They help review file changes, not authorize engineering release. Branch files are not searchable before merge. Upstream describes all-or-none merges for up to **1,000 paths**; larger merges run as chunked jobs. Agent `write_mode: proposal` applies when editing **another member’s** file. REST needs `Prefer: handling=proposal`; otherwise the write is rejected with `403 proposal_required`. Do not assume all new or agent-owned files enter the same approval path.[M-ARCH] [M-REV]

Conflicting proposals return `409 proposal_conflict` and require a new proposal against current content; already decided proposals return `409 proposal_closed`. This design uses a distinct ingestion route for approved released documents. A context proposal and PLM approval are different approvals. The 1,000-path merge boundary is neither a system capacity result nor a performance measurement.

### Q5: If two files disagree, does the newer timestamp win?
No. Each file follows its own edit chain. A PDF and Markdown copy are separate sources: editing one does not update the other’s memory. Conflicting memories from different files can both remain current; only identical bytes are marked duplicate. **Select the authoritative PLM source and release revision first, then expose copy conflicts to an engineer.** A model cannot decide engineering authority from timestamps.[M-ARCH]

The reference rejects a ready pack when two sources provide different values for the same synthetic attribute. It compares manually supplied attributes; it does not demonstrate automatic semantic conflict extraction from PDFs. A real implementation needs normalized fields, extraction review and explicit authority rules.

### Q6: With Spaces, MCP and citations, why add application authorization?
Space is an upstream permission/path boundary. Without `space_ids`, search/context can read **all Spaces the key can read**, not only default. A project request must explicitly constrain its Space. Give each agent its own principal/key, minimal capabilities and directory roots; never put a root key in a client.[M-CON] [M-REV]

Self-hosting lacks Cloud’s MCP OAuth sign-in; clients use API keys. The enterprise identity backend must supply SSO, project mapping and revocation rather than claiming a complete built-in enterprise SSO solution. Consider `memory_exclude` or index-only for third-party attachments, withhold `memory:confirm` from agents reading untrusted content, review memory candidates, and prevent writes to `/.mirabase/skills/`. Reference labels do not eliminate prompt injection or provide a code sandbox.[M-ED] [M-SEC]

### Q7: Can `as_of` or export satisfy official engineering archive requirements?
Not by themselves. Upstream `as_of` filters the last **90 days** using **today’s permissions**; it does not replay historical permissions, and historical packs omit some present-state memory views. This is not compliance-grade time travel or historical authorization evidence.[M-ARCH]

Cross-deployment Space export primarily moves the latest versions of up to **10,000 path-based files**. Earlier versions, metadata, some pathless content, memory review/correction/forgetting, principals, keys and audit events do not all move with that export. The destination re-extracts memories. Changing address and key is not a complete archive migration. Keep official release attachments and immutable release manifests in the existing archive, and separately rehearse coordinated database/object/index recovery.[M-ED] [M-RUN]

### Q8: Where should the enterprise pilot run, and what is unverified?
Use an approved enterprise network and a one-machine Compose topology: engine/API and workers, PostgreSQL, Qdrant, SeaweedFS (S3-compatible), and an approved embedding endpoint. Upstream also offers starter, Helm and AWS templates. None was deployed here; templates do not establish tested high availability or isolation. Starter is a local evaluation path, not the default for official data.[M-HOST] [M-OPS]

External OCR, embeddings and language models form a separate processing boundary, permitted or denied by document class. This round **downloads no model, deploys no cloud and uses no paid inference**. First validate lifecycle state, negative authorization, recovery, key rotation and audit ownership. SLA, RPO/RTO, production isolation, geography and support contracts have not been established; their evidence values are null.

### Q9: If SharePoint stays, how should Graph delta feed the adapter?
Consume every `@odata.nextLink` page before saving the final `@odata.deltaLink`. A `deleted` facet removes local index and derived-pack state. Delta reports an item’s **latest state, not every change event**; for repeated items use the last occurrence. `410 Gone` requires following the service’s resynchronization guidance. Delta is therefore not a complete ECN audit log; obtain release events/manifests from PLM separately.[S-DELTA]

Graph Selected permissions require administrator consent, an explicit grant on the target resource, and a token containing the corresponding scope. Verify scope compatibility with the target endpoint rather than assuming one Selected scope works everywhere. Connector access is not an end-user access grant: authorize delivery for the engineer. SharePoint version retention depends on administrator settings and does not guarantee perpetual history of every edit.[S-SCOPE] [S-VER]

### Q10: Can Nextcloud’s version API be reused?
Its official WebDAV version endpoint supports `PROPFIND` enumeration and version download/restore; servers manage file uploads and version creation. Default aging and space reclamation remove old versions. Named versions can avoid automatic expiration, but that is not immutable legal retention. Context indexing, release mapping, source ACL checks and derived-memory lifecycle still need separate implementation. Nextcloud server’s root license is AGPL-3.0 text; review app licenses, subscriptions and modified network-service obligations separately with legal counsel.[N-DAV] [N-VER] [N-RET] [N-LIC]

## 3. Three diagrams: select the responsibility boundary, then integrate the release lifecycle

These are copyable Mermaid sources. H5 includes a self-contained SVG summary. Application gates are **proposed architecture**, not prebuilt vendor PLM connectors.

```mermaid
flowchart TD
  A{"Primary gap?"} -->|"Agents cite old revisions"| B{"Can operate stateful services?"}
  B -->|"Yes; self-hosting approved"| M["Mirabase controlled context layer"]
  B -->|"No; managed boundary reviewable"| C["Assess Mirabase Cloud contract and differences"]
  A -->|"Existing M365 file governance"| S["SharePoint Online + Graph + revision gate"]
  A -->|"Self-hosted collaboration first"| N["Nextcloud + WebDAV + context adapter"]
  M --> G["Shared gate: release revision / source ACL / citations / stale"]
  C --> G
  S --> G
  N --> G
  G --> P["PLM retains release authority; humans resolve conflicts"]
```

```mermaid
flowchart LR
  subgraph CP["Enterprise control plane"]
    ID["SSO principal / project membership / revocation"]
    POL["Source authority / Space mapping / egress / retention"]
    REL[("Authoritative PLM release registry")]
    HUMAN["Engineering approval; outside agent authority"]
  end
  subgraph DP["Single-project context data plane"]
    PLM["Read-only released attachments"] --> IN["Connector: stable ID / revision / hash"]
    IN --> Q["Durable queue: commit versus indexed"]
    Q --> ENG["Context service: versions / knowledge / memory"]
    ENG --> STORE[("Primary DB + objects + search index")]
    UI["Engineer page"] --> BFF["Identity backend; explicit project access"]
    BFF --> ENG
    ENG --> GATE["Revision/citation gate; reject stale and conflicts"]
    GATE --> PACK["Evidence manifest + draft differences + pending items"]
  end
  ID --> BFF
  POL --> IN
  POL --> ENG
  REL --> GATE
  PACK --> HUMAN
  HUMAN --> REL
  ENG -. "Optional; approved data only" .-> MODEL["OCR / embedding / language-model boundary"]
```

```mermaid
sequenceDiagram
  participant P as PLM release source
  participant C as Enterprise connector
  participant M as Context service
  participant G as Revision gate
  participant H as Engineer
  P->>C: Approved ECN-R2, attachments and release manifest
  C->>P: Reread release status and attachment hashes
  C->>M: Commit new source version, map Entry/version
  Note over C,M: latest committed, current may still be R1
  H->>M: Request released impact evidence for this project
  M->>G: Citation versions, excerpts, derived memory and state
  G->>P: Recheck current release and source access
  alt Index pending, stale, conflicting or access revoked
    G-->>H: No ready pack, disclose reason
  else All citations match authoritative released versions
    G-->>H: Version-bound evidence pack
    H->>P: Existing review workflow, conditional release submission
  end
  Note over G,P: No global transaction, final release still needs a condition or human check
```

## 4. Comparison matrix: integration responsibility, not invented product scores

| Candidate | Fit | Integration | Operations | Authorization / protocol / license | TCO focus |
|---|---|---|---|---|---|
| Self-hosted Mirabase | Agent files and derived memory need version-linked provenance | REST `/v2`, MCP, SDK; custom PLM connector and delivery gate | Engine/workers, DB/objects/index, queues, model egress, recovery and upgrades | Root Apache-2.0; principal/key + Space/root/capability; no Cloud MCP OAuth in self-hosting; isolation untested here | No source license fee does not imply low TCO; state and lifecycle operations dominate increments |
| Self-hosted Nextcloud + context adapter | Human collaboration and file version download/restore first | WebDAV file/version API; separate index, release manifest and memory policy | Files/database/apps/upgrades/backups plus adapter | Server root AGPL-3.0; source user permissions do not automatically reach external indexes; apps/subscriptions separate | Reuse can reduce migration; adapter and duplicate storage can add cost |
| SharePoint Online + Graph + gate | Existing M365 governance with an approved managed boundary | Graph delta/versions; explicit resource grants; separate PLM release log | Microsoft manages document platform; customer owns permissions, adapter, cursor/index and regression | Commercial contract; three-step Selected scopes; retention configured; SLA not verified here | Separate existing subscriptions from incremental licenses, connector/index/model/network quotes |
| Mirabase Cloud variant | API reuse without operating the engine | Same engine/SDK is upstream-reported; Cloud MCP OAuth; key/API proposal review | Upstream reports managed scaling/backup/upgrades; customer still owns business access and data policy | Separate commercial contract; Cloud console currently omits Reviews; geography/isolation/support unverified | Included models do not establish unlimited or fixed-cost usage; no price/performance quoted here |

Sources: [M-ED] [M-REV] [M-HOST] [N-DAV] [N-LIC] [N-RET] [S-DELTA] [S-SCOPE] [S-VER]. Candidates occupy different layers; compare the **same complete ECN workflow and its responsibilities**. Avoid replacing existing PLM/M365/Nextcloud before proving incremental context value.

## 5. Reproducible business/TCO: USD 2,900 is synthetic quote headroom, not vendor savings

**Evidence classes:** metadata = repository observation; upstream_reported = pinned source/documentation description; synthetic = disclosed assumptions; measured_local_reference = local deterministic example. Mirabase is pinned to `041f7c3994f2c1e564c7314235333246c9c8917c`. The other three repository SHAs and raw UTF-8 source hashes are sealed in JSON. There is no product/model benchmark or seven-card score deck.

**Synthetic monthly inputs, USD:** 300 ECNs; 18 minutes less verification/assembly per ECN; loaded labor rate 75/hour; implementation amortized over 12 months. All three paths share the **same assumed labor benefit**, not a measured product saving or relative speed claim. Mirabase: 32 operations hours/month, infrastructure placeholder 450/month, setup 160 hours. Nextcloud adaptation: 24/350/140. Existing SharePoint adaptation: 10/150/100. Every cost is an assumption, not a vendor price.

```text
benefit = changes × saved_minutes / 60 × loaded_hourly_rate
base = operations_hours × rate + infrastructure_placeholder + setup_hours × rate / months
Mirabase base = 32×75 + 450 + 160×75/12 = 3,850
Nextcloud base = 24×75 + 350 + 140×75/12 = 3,025
SharePoint adaptation base = 10×75 + 150 + 100×75/12 = 1,525
benefit = 300×18/60×75 = 6,750
pre_quote_margin = benefit - base → 2,900 / 3,725 / 5,225
after_quote_margin = pre_quote_margin - actual_remaining_quote
```

Model use, commercial support, incremental licensing, backup/observability/network/tax and other remaining costs are unquoted. `actual_remaining_quote=null`; complete net value remains **null**, not zero-filled. Existing M365 licenses are not priced at zero: obtain an incremental quote for new users/features when required. A hypothetical remaining cost of 3,000/month makes the Mirabase margin -100, still not an actual bill.

| ECNs/month | Minutes saved | Synthetic benefit USD | Mirabase pre-quote margin | Nextcloud pre-quote margin | SharePoint adaptation quote headroom |
|---|---|---|---|---|---|
| 100 | 6 | 750 | -3,100 | -2,275 | -775 |
| 100 | 18 | 2,250 | -1,600 | -775 | 725 |
| 100 | 30 | 3,750 | -100 | 725 | 2,225 |
| 300 | 6 | 2,250 | -1,600 | -775 | 725 |
| 300 | 18 | 6,750 | 2,900 | 3,725 | 5,225 |
| 300 | 30 | 11,250 | 7,400 | 8,225 | 9,725 |
| 600 | 6 | 4,500 | 650 | 1,475 | 2,975 |
| 600 | 18 | 13,500 | 9,650 | 10,475 | 11,975 |
| 600 | 30 | 22,500 | 18,650 | 19,475 | 20,975 |

Default pre-quote integer break-even volumes are **172 / 135 / 68 ECNs/month**. With zero saved minutes or zero labor rate the threshold is null. The H5 calculator changes volume, minutes, labor rate and remaining quote using the same equations, with no vendor performance coordinates.

**Local reference demonstration, not a Mirabase test.** A dependency-free Node program uses synthetic trusted-principal and release-registry snapshots. It checks Space, release revision, latest/current, citation excerpt hashes, stale memory and conflicts before delivery. Of 10 fixed scenarios, one is ready and nine are rejected: index pending, release changed, stale memory, revoked access, wrong Space, wrong citation version, forged excerpt, deleted source and conflicting sources. Missing evidence, unsupported memory and an unreleased newer version have additional tests.

```powershell
node workshops\github-trending-radar\tools\2026-12-20-r4-mirabase-ecn-context-reference.mjs
node --test workshops\github-trending-radar\tools\2026-12-20-r4-mirabase-ecn-context.test.mjs
```

The example uses no Mirabase SDK, real PDF, semantic model, network authentication, persistent store or concurrent transaction. Observations only establish local behavior for the stated fixtures. Product latency/quality, cloud bills, SLA, production isolation and readiness are **null**. Actual runs and environment are recorded in JSON. Upstream LoCoMo marketing results are not reused as local measurements.

## 6. Enterprise review checklist: prove revision consistency and negative access tests first

- [ ] Keep PLM authoritative; map stable document ID, released revision and attachment hash to Entry/version, not names/timestamps.
- [ ] Classify permitted sources, index-only content and prohibited OCR/model egress; third-party text is data, not instructions.
- [ ] Explicit Space per project; derive access at the identity backend; negative tests cover cross-project, revoked, directory-root and pathless content.
- [ ] Track committed, retrieval-ready and memory-updated states separately; pending/stale sources must not silently become a ready released pack.
- [ ] Test conflicting copies, identical bytes, delete/restore/purge, missing citations and excerpt mismatch; review semantic extraction separately.
- [ ] Test proposal behavior for new/owned/other files, branches, merge, conflict and reproposal; agents do not approve their own engineering release.
- [ ] No client root keys; minimal capabilities; no `memory:confirm` for untrusted agents; restricted skills writes; observable rotation/revocation.
- [ ] Graph sync covers pagination, repeated items, deletion, token expiry and permission changes; delta is not the release audit log.
- [ ] Review Nextcloud/SharePoint version-retention and official archive policies; Mirabase export/as_of is not complete historical audit evidence.
- [ ] Assign owners for one-machine state, index rebuild, coordinated recovery, migrations, keys and on-call; rehearse RPO/RTO before promises.
- [ ] For managed options, review geography, processing/deletion, isolation evidence, contracts, support and real quotes; do not infer SLA from a README.
- [ ] Replace synthetic ECN counts, verification minutes and incremental costs with field observations; track revision misuse, evidence omissions and review time.

**Pilot exit criteria, proposed rather than achieved here:** no silent revision downgrade; all access/lifecycle negative tests pass; conditional release and rollback are defined; engineering, data, legal and operations owners approve. No production configuration or design-data change without engineering authorization.

### Primary sources and asset responsibility

Every repository link is pinned to a complete commit SHA. JSON seals 23 raw sources, hashes and timestamps; the table lists the main reading entrypoints, with implementation files in evidence. SVG embeds **unmodified original bytes** of Microsoft’s official SharePoint CDN icon and Nextcloud’s official repository logo. Ordinary capability boxes are not invented service icons. AI-assisted synthesis requires enterprise engineering review; no private URLs, credentials or customer data.

Attribution: Mirabase, Nextcloud and Microsoft Graph documentation contributors. Nextcloud documentation [COPYING](https://github.com/nextcloud/documentation/blob/38e9cfb55beac3551edfe178ab104b9a57550f70/COPYING) contains CC BY 3.0 text; Graph documentation [LICENSE](https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/bb9ba2fd2eb76d168b667f522aeda0d3c22fadc1/LICENSE) contains CC BY 4.0 text, separate from product/service licensing. JSON additionally seals both notices. Source snapshots are unchanged; this FAQ is independent synthesis and translation, without vendor endorsement.

| ID | Pinned primary source |
|---|---|
| M-CON | [Mirabase concepts][M-CON] |
| M-ARCH | [Mirabase architecture][M-ARCH] |
| M-REV | [Members, Space access and reviews][M-REV] |
| M-SEC | [Security model][M-SEC] |
| M-ED | [Open-source/Cloud boundary][M-ED] |
| M-HOST | [Self-hosting overview][M-HOST] |
| M-OPS | [Self-hosting runbook][M-OPS] |
| M-RUN | [Operations][M-RUN] |
| M-LIC | [Apache-2.0 LICENSE][M-LIC] |
| N-VER | [Nextcloud version control][N-VER] |
| N-DAV | [Nextcloud WebDAV versions][N-DAV] |
| N-RET | [Nextcloud version aging][N-RET] |
| N-LIC | [Nextcloud server COPYING][N-LIC] |
| S-DELTA | [Microsoft Graph driveItem delta][S-DELTA] |
| S-VER | [Microsoft Graph versions][S-VER] |
| S-SCOPE | [Selected permissions][S-SCOPE] |

[M-CON]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/concepts.md
[M-ARCH]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/architecture.md
[M-REV]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/access-and-reviews.md
[M-SEC]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/security-model.md
[M-ED]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/editions.md
[M-HOST]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/self-hosting-overview.md
[M-OPS]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/self-hosting.md
[M-RUN]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/docs/operations.md
[M-LIC]: https://github.com/mirabase/mirabase/blob/041f7c3994f2c1e564c7314235333246c9c8917c/LICENSE
[N-VER]: https://github.com/nextcloud/documentation/blob/38e9cfb55beac3551edfe178ab104b9a57550f70/user_manual/files/version_control.rst
[N-DAV]: https://github.com/nextcloud/documentation/blob/38e9cfb55beac3551edfe178ab104b9a57550f70/developer_manual/client_apis/WebDAV/versions.rst
[N-RET]: https://github.com/nextcloud/documentation/blob/38e9cfb55beac3551edfe178ab104b9a57550f70/admin_manual/configuration_files/file_versioning.rst
[N-LIC]: https://github.com/nextcloud/server/blob/fa2d7268b60360aa93d089a25080abc4ec0495fe/COPYING
[S-DELTA]: https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/bb9ba2fd2eb76d168b667f522aeda0d3c22fadc1/api-reference/v1.0/api/driveitem-delta.md
[S-VER]: https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/bb9ba2fd2eb76d168b667f522aeda0d3c22fadc1/api-reference/v1.0/api/driveitem-list-versions.md
[S-SCOPE]: https://github.com/microsoftgraph/microsoft-graph-docs-contrib/blob/bb9ba2fd2eb76d168b667f522aeda0d3c22fadc1/concepts/permissions-selected-overview.md
