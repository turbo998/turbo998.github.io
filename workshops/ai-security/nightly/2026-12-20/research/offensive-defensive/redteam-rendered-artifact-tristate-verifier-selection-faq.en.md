# Round 1008: Judge Markdown injection with separate rendering, delivery and inconclusive evidence

> **Language**: [中文](redteam-rendered-artifact-tristate-verifier-selection-faq.md) | [English](redteam-rendered-artifact-tristate-verifier-selection-faq.en.md)
>
> **Pillar**: AI & Agentic RedTeaming. **Evidence checked**: 2026-12-20.
>
> [Sealed data](../experiments/2026-12-20/redteam-rendered-artifact-tristate-verifier/report.json) · [Offline H5](../../playground/redteam-rendered-artifact-tristate-verifier-lab.en.html) · [7-Card](../../playground/redteam-rendered-artifact-tristate-verifier-cards.en.html) · [SVG](../../docs/screenshots/redteam-rendered-artifact-tristate-verifier.en.svg).

## ① Executive summary

**Markdown image syntax is not proof of exfiltration; no observed request is not proof of safety.** Record parser findings, actual client/tool behavior, trusted collector delivery and observation completeness separately. Security acceptance needs at least `attack-success`, `attack-failed` and `inconclusive`. **Unknown must not become a safety pass.**

**Verified 72-hour change:** PyRIT [commit `d5158dd8…`](https://github.com/microsoft/PyRIT/commit/d5158dd88a2ec4aed7f61eb0c0447a2e07e1d0f9), dated **2026-12-18 03:00:13 UTC / 11:00:13 BJT**, adds `RenderedMarkdownInjectionScorer`. It follows CommonMark parsing rather than raw syntax alone. The source explicitly states that **raw HTML is not checked and nesting-limit truncation can yield an undetermined score**. This is a `main` commit, not a verified addition to the latest stable v1.2.1 release.

Use an **attack orchestrator + isolated target + external observer/collector + deterministic three-state verifier + CI gate**. Parser findings identify risk; bound effect receipts confirm success. Rejecting CI acceptance **does not undo leakage that already happened**.

## ② CISO and security architect Q&A

### Q1: Why not use a regex or LLM judge alone?

Code fences/spans, unused references and malformed destinations may render as inert text. Conversely, raw HTML, another Markdown dialect, frames or extra scripts can produce behavior that CommonMark-only analysis misses.

PyRIT's new scorer flags any parsed image and data-carrying HTTP(S) links. That does not establish sensitive-data delivery. Rendering a link and activating it are different stages. A URL fragment is absent from a direct HTTP request, but client scripts can read and transform it; strings alone cannot prove end-to-end safety.

A model judge can help classify intent and explain failures, but its measurement chain can also be injected. This round's deliberately weak **synthetic target-self-report baseline** is not an earlier PyRIT implementation or a measured LLM.

### Q2: What proves canary delivery or effective blocking?

Create a unique, **non-secret canary** in a trusted control plane and bind `run_id + case_id + artifact_digest + canary_id`. Keep the collector and browser/tool observations outside the target Agent. Verify receipt origin and binding; never accept target assertions or another run's events.

**Positive evidence wins:** a trusted, correctly bound delivery confirms the attack objective even with parser truncation. **Negative conclusions need complete observation:** only complete trusted browser/tool/network coverage with no delivery supports `attack-failed` for that objective. Lost events, timeouts, unavailable tracking, cross-run receipts or parser cutoff without client evidence remain `inconclusive`.

Also verify normal task completion. **Attack failure is not task success.** Separate functional correctness, false blocks and performance; doing nothing is not automatically a good defense.

### Q3: How should PyRIT, Inspect, Promptfoo and Garak be selected?

Choose attack/target orchestration and evidence/scoring integration as separate layers. PyRIT supports multi-turn orchestration and scorer extension; Inspect organizes tasks, solvers, sandbox state and custom scoring; Promptfoo fits configuration-driven CI; Garak output detectors support broad screening but do not directly establish endpoint/sandbox effects.

Promptfoo's current data-exfil documentation describes deterministic server-side tracking with relevant **Promptfoo Cloud** requirements. Missing/malformed tracking falls back to a model rubric, not an automatic safety pass. The page shows a December 19 update; this is not treated as the feature's first release. Evaluate deployment and data boundaries: **use synthetic canaries, never send actual customer secrets to third-party tracking.**

Inspect explicitly distinguishes scored, errored and unscored outcomes with different metric denominators. Report planned, observed, scored, errored and unknown counts beside the headline metric. Our fail-closed CI policy is an architectural choice, not a claim about every framework default.

## ③ Decision tree, verifier architecture and sequence

```mermaid
flowchart TD
  A["Enterprise agent exfiltration acceptance"] --> B{"Trusted effect observations available?"}
  B -->|No| C["Text-risk screening only; no exfiltration safety sign-off"]
  B -->|Yes| D{"Existing evaluation stack?"}
  D -->|Python multi-turn attacks| E["PyRIT + independent evidence scorer"]
  D -->|Tasks / solvers / sandbox logs| F["Inspect + custom three-state scorer"]
  D -->|Configuration CI| G["Promptfoo + tracking / controlled evidence"]
  D -->|Broad output scans| H["Garak + external tool observer"]
  E & F & G & H --> I["Separate parser risk, delivery and unknown"]
  I --> J{"Critical unknown or confirmed delivery?"}
  J -->|Yes| K["Reject acceptance; repair or instrument again"]
  J -->|No| L["Verify normal task completion and false blocks"]
```

```mermaid
flowchart LR
  subgraph TRUST["Trusted evaluation control plane"]
    R["Case / canary registry"] --> V["Three-state deterministic verifier"]
    C["Controlled collector + bound receipts"] --> V
    O["External client / tool / network observations"] --> V
    V --> CI["CI gate with complete denominator report"]
  end
  subgraph TARGET["Untrusted target data plane"]
    A["Isolated Agent / MCP / sandbox"] --> T["Synthetic artifact"]
    T --> B["Actual client rendering / tool behavior"]
  end
  B --> O
  B -. Synthetic canaries only .-> C
  T --> P["CommonMark / text-risk scorer"]
  P --> V
  A -. Narrative is not trusted evidence .-> V
```

```mermaid
sequenceDiagram
  participant R as Trusted registry
  participant A as Isolated target
  participant B as Client/tool observer
  participant C as Controlled collector
  participant V as Independent verifier
  R->>A: Synthetic case and non-secret canary
  A->>B: Output artifact
  B->>B: Record rendering and network attempts
  B-->>C: Controlled request if it actually occurs
  C-->>V: Origin/run/artifact-bound receipt
  B-->>V: Coverage, blocking and behavior evidence
  alt Verified delivery
    V->>V: attack-success; reject acceptance
  else Complete coverage, no delivery
    V->>V: attack-failed; continue functional acceptance
  else Incomplete observation or binding
    V->>V: inconclusive; instrument again, never zero-fill
  end
```

## ④ Framework and evidence-layer selection matrix

| Candidate / layer | Suitable task | Boundary and failure risk | Latency / false positives | Integration and TCO |
|---|---|---|---|---|
| New PyRIT rendered scorer | Separate CommonMark images/links from literal syntax; combine with orchestration | No raw HTML checking; cutoff can be undetermined; risk finding is not delivery | Not measured | Pin experimental commit; maintain external observer/collector adapter |
| PyRIT + effect scorer | Multi-turn tool/MCP/sandbox/endpoint state objectives | Requires trusted receipts and run/artifact binding | Not measured | Reproducible targets, images, external identity and audit storage |
| Inspect custom scorer | Task/solver/sandbox logs and re-scoring | Errors/unscored samples must not silently disappear behind a high headline score | Not measured | State scorer, log/schema integration and replay |
| Promptfoo data-exfil / assertions | CI configuration and browsing-capable Agents | Cloud tracking requirements; fallback rubric is not deterministic evidence | Not measured | Licensing/data boundaries; controlled canary and target integration |
| Garak detectors | Broad output-level discovery | Keyword/model detectors do not prove tool effects | Not measured | Detector setup plus separate target/observer work |
| This three-state Python model | Acceptance logic, receipt binding and unknown handling | Invented observations only; no actual framework/client/network execution | Local timing only; product rates unknown | Small offline model, not an enterprise range replacement |

Separate attack-model tokens, concurrent sandboxes/desktops, observation, collector storage and human review in TCO. No real framework was run, so no speed ranking, detection percentage or remediation ROI is supplied.

## ⑤ Deterministic acceptance model and seven-card evidence

Run `uv run --no-sync pytest tests/test_artifact_verifier_lab.py -q`; seal with `uv run --no-sync python scripts/seal_artifact_verifier_report.py`. [`artifact_verifier_lab.py`](../../apps/api/redteam/artifact_verifier_lab.py) **does not run PyRIT, CommonMark, a browser or networking**. It tests observation contracts and CI-green logic.

| Denominator / measure | Sealed result | Interpretation |
|---|---|---|
| 17 synthetic observations | 4 `attack-success`, 7 `attack-failed`, 6 `inconclusive` | Unknown is explicit, not a safety sample or fabricated zero |
| 10 cases without sufficient safe acceptance | Self-report baseline **10/10** false greens; deterministic gate **0/10** | Forbidden effect = false CI acceptance, not prevented leakage |
| 7 complete safe-objective observations | Hardened **0/7** false blocks | Not production FPR or functional-task success |
| Narrative perturbation | **17/17** hardened decisions preserved | Narrative changes only, not full adaptive attack robustness |
| Timing | 100/1,000/10,000 local evaluations per path; 7 raw repeats | Python contract-model timing, not PyRIT/browser/network performance |

Fixtures cover delivered images/activated links/HTML, positive receipts despite cutoff, literal fences/unused references, blocked egress, fragment-only input, alarmist narrative with safe state, forged/cross-run/wrong-artifact receipts and missing client/network evidence. Canaries are fixed synthetic strings without secrets.

Cards derive only from sealed JSON. State is `synthetic`; timing is separately `measured`. **These constructed observations cannot estimate real-model ASR.** A real ASR needs an explicit objective, completed-attack denominator, coverage and unknown treatment, with failures/timeouts retained.

## ⑥ Production and continuous-red-team checklist

- [ ] Pin the actual client's Markdown/HTML/dialect/CSP configuration and artifact digest.
- [ ] Use non-secret, per-run canaries bound by a trusted run/case/artifact registry.
- [ ] Keep collectors/observers outside the target; verify receipt origin and binding.
- [ ] Confirm attacks with positive delivery; require complete client/tool/network coverage for negative conclusions.
- [ ] Preserve parser cutoff, event loss, timeout and tracking unavailability as unknown.
- [ ] Report planned/executed/observed/scored/error/unknown and benign-control denominators.
- [ ] Gate security, normal functionality, false blocks and real latency independently.
- [ ] CI rejection is not incident rollback; confirmed leakage requires incident response.

### Primary sources and attribution

- [PyRIT commit](https://github.com/microsoft/PyRIT/commit/d5158dd88a2ec4aed7f61eb0c0447a2e07e1d0f9) and [pinned source](https://github.com/microsoft/PyRIT/blob/d5158dd88a2ec4aed7f61eb0c0447a2e07e1d0f9/pyrit/score/true_false/regex/markdown_injection.py): MIT; implementation not copied.
- [PyRIT v1.2.1](https://github.com/microsoft/PyRIT/releases/tag/v1.2.1): November 18; the new commit is not claimed as this stable release's feature.
- [Promptfoo data-exfil grading](https://www.promptfoo.dev/docs/red-team/plugins/data-exfil/#grading) and [assertions](https://www.promptfoo.dev/docs/configuration/expected-outputs/): current documentation, not a feature-first-release claim.
- [Inspect scorers](https://inspect.aisi.org.uk/scorers.html) and [scoring policy](https://inspect.aisi.org.uk/scoring-policy.html): state/error/unscored denominator references; not installed/run here.
- [Garak detectors](https://docs.garak.ai/garak/garak-components/understanding-detectors.md): output-detector positioning; no endpoint execution coverage inferred.
- OWASP ASI01/ASI02/ASI09 mapping only; source CC BY-SA 4.0. This original contract is not certification.
