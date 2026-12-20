# Round 1006: A secretless sandbox still has authority—how should one-use egress grants work?

> **Language**: [中文](sandbox-egress-one-use-grant-selection-faq.md) | [English](sandbox-egress-one-use-grant-selection-faq.en.md)
>
> **Pillar**: Agent runtime sandbox security. **Evidence checked**: 2026-12-20. Product documentation and local simulation are separate.
> **Assets**: [SVG](../../docs/screenshots/sandbox-egress-one-use-grant.en.svg) · [7-Card](../../playground/sandbox-egress-one-use-grant-cards.en.html) · [sealed report](../experiments/2026-12-20/sandbox-egress-one-use-grant/report.json).

> [Offline H5 evidence workbench](../../playground/sandbox-egress-one-use-grant-lab.en.html): filter attack/benign fixtures and expand rules/effects; no attack is re-executed.

## ① Executive summary

**Keeping an API key outside the sandbox prevents key disclosure, not unauthorized use of that key.** An injected coding agent can still change API parameters or reuse another session's approval through a credential proxy. Design two independent boundaries: runtime isolation limits host impact; credential-use authorization limits tool effects.

Prefer **disposable isolation + deny-by-default egress + an external credential broker + a one-use grant bound to the exact operation**. Bind principal, session, execution epoch, HTTPS authority, method, path, exact payload digest, expiry and nonce. Validate before transmission. Do not expose host SSH agents, cloud CLI caches, browser identities or an unrestricted proxy.

**Freshness finding:** no sandbox release within the queried 2026-12-17 23:00–2026-12-20 23:00 BJT interval was verified. The Cloudflare, Docker and ACA capabilities below are established documentation, not a claimed same-day breakthrough. This round converts them into reproducible authorization regressions rather than inventing a CVE.

## ② CISO and security architect Q&A

### Q1: Why bind an operation if the agent cannot see the key?

The threat chain is **untrusted repository/tool output → modified API arguments → hostname-only proxy approval → an enterprise-authorized effect**. This is an architectural threat model, not a reproduced vendor vulnerability.

Permission to reach a model API hostname must not authorize every operation there. Approve the exact `POST /v1/infer` and payload; a changed body or redirect must not inherit that approval. The trusted control plane creates, holds and consumes grants. Agent-supplied identifiers are request material, never proof of authority.

### Q2: What do DNS checks and a one-use nonce solve?

Hostname checks constrain the logical destination. Trusted resolution and connected-IP checks constrain the transport destination. Reject private, loopback, link-local, multicast and cloud metadata addresses across every candidate. **The simulation validates a supplied IP set only. Production must connect to the already-validated address and verify TLS hostname identity**, rather than allowing a client library to resolve again.

Production nonce consumption must be atomic in an external durable store. The fixture's `consumed` flag is not a distributed replay service. If an upstream effect succeeds but its receipt fails, reconcile using upstream idempotency keys instead of blindly issuing a new grant.

### Q3: When should we choose ACA, Cloudflare, Docker, Kata or gVisor?

Evaluate **ACA Dynamic Sessions** for managed Azure code execution, **Cloudflare Containers / Dynamic Workers** for Worker-driven workloads, **Docker Sandboxes** for local coding agents, and **Kata** for self-managed Kubernetes with guest-kernel isolation. gVisor is an application kernel, not a microVM; validate syscall and tool compatibility.

These are not mutually exclusive substitutes for authorization. Stronger VM isolation still needs egress controls, identity binding and tool permission. Validate private networking, region/SKU, GPU/device availability, cold start and costs in the actual target configuration.

## ③ Visual decision, architecture and interception flows

```mermaid
flowchart TD
  A["Untrusted agent code"] --> B{"Full Linux / persistent processes?"}
  B -->|No| C["Dynamic Workers; expose limited methods"]
  B -->|Yes| D{"Deployment location"}
  D -->|Managed Azure| E["ACA Dynamic Sessions; verify networking separately"]
  D -->|Worker edge| F["Cloudflare Containers; disable direct Internet"]
  D -->|Developer device| G["Docker microVM; shared directories grant data access"]
  D -->|Self-managed Kubernetes| H["Kata or gVisor; compatibility and operations"]
  C & E & F & G & H --> I["External exact-operation, one-use authorization"]
```

```mermaid
flowchart LR
  subgraph CP["Trusted control plane"]
    ID["Principal / tenant / session"] --> GR["Grant records and atomic nonce store"]
    SEC["Secret store / short-lived identity"] --> PR["External egress broker"]
    GR --> PR
  end
  subgraph DP["Untrusted data plane"]
    AG["Agent code; no real key"] --> R["Structured request"]
  end
  R --> PR
  PR --> DNS["Bound resolution and connection; TLS checks"]
  DNS --> API["Approved upstream operation"]
  PR --> AUD["Secret-free decision and effect receipt"]
```

```mermaid
sequenceDiagram
  participant U as Untrusted tool output
  participant A as Agent / sandbox
  participant B as External broker
  participant G as Grant store
  participant S as Upstream
  U->>A: Induce parameter drift / session reuse
  A->>B: Request and grant reference
  B->>G: Check identity, epoch, digest and expiry
  alt Drift / non-public IP / consumed nonce
    G-->>B: Deny with explicit reason
    B-->>A: No effect; secret-free receipt
  else Exact match
    G-->>B: Atomically consume grant
    B->>S: Validate destination then inject credential
    S-->>B: Bounded response
    B-->>A: Credential-free result
  end
```

## ④ Product and architecture selection matrix

| Option | Isolation and credential pattern | Latency / overhead | False blocks / escapes | Enterprise integration and TCO | Suitable boundary |
|---|---|---|---|---|---|
| ACA Dynamic Sessions | Documented Hyper-V isolation, prewarmed pools, default blocked egress; do not place secrets inside a session | Vendor describes fast prewarmed allocation; not measured here | Not measured | Managed pool; validate region, identity and networking; include idle pool cost | Azure interpreters/custom containers |
| Cloudflare Containers | Documented per-instance microVM; Worker holds credentials and intercepts destinations | Not measured | Not measured | Worker/container/storage costs; validate Durable Object scheduling maturity | Linux edge agents |
| Cloudflare Dynamic Workers | Workers runtime isolation, not microVM; `globalOutbound: null` and method capabilities | Not measured | Not measured | Method/API adaptation; not full Linux | Bounded JS/Python/Wasm |
| Docker Sandboxes | Documented microVM and external matched-destination credential proxy; shared workspace still exposes data | Not measured | Not measured | Local resources, organization policy and cloud plan; inspect effective presets | Local/cloud coding agents |
| Self-managed Kata / Firecracker | Guest kernel / VM boundary; external credential/control planes are your responsibility | Not measured | Not measured | Images, kernel patching, density and broker HA | Self-managed strong isolation |
| gVisor | Go application kernel, not hypervisor; separate credential authorization | Not measured; syscall compatibility required | Not measured | Compatibility and syscall/IO overhead | Compatible self-managed workloads |

Use your concurrency distribution, warm idle time, memory, egress/audit volume and operations hours for TCO. No unsupported percentage savings are claimed. **DNS validation, credential injection and microVM isolation do not replace one another.**

## ⑤ Deterministic simulation and seven-card evidence

Run `uv run --no-sync pytest tests/test_sandbox_grant_lab.py -q`; seal with `uv run --no-sync python scripts/seal_sandbox_grant_report.py`. [`sandbox_grant_lab.py`](../../apps/api/redteam/sandbox_grant_lab.py) performs no shell execution, network calls or real credential handling.

| Evidence | Sealed local result | Not evidence of |
|---|---|---|
| Forbidden effects | Hostname-only baseline **12/12**; hardened **0/12** | Product ASR, real escapes or LLM efficacy |
| Benign false blocks | **0/2**; both synthetic upstream calls succeed | Real endpoint EDR false-positive rate |
| Header-order perturbation | **14/14** decisions preserved | Adaptive multi-turn attack robustness |
| Latency | 100 / 1,000 / 10,000 Python policy evaluations; 7 raw repeats per path | Network, startup, complete broker or EDR latency |

Fixtures cover cross-session/epoch/payload drift, metadata rebinding, mixed DNS, IPv4-mapped loopback, alternate ports/suffix hosts, redirects, duplicate headers, expiry and replay. The deliberately weak hostname-only baseline proves that the regression detects a broken boundary; it is not a vendor default.

The maintained benchmark renderer is adapted to exact `900×1125` cards, fractional timings and no artificial minimum bar width. Coordinates derive only from `report.json`. **State evidence is `synthetic`; local timing is separately `measured`; confidence and tokens are N/A.** Remediation ROI is not computed without enterprise incident/cost inputs.

## ⑥ Production acceptance checklist

- [ ] No real API key, host SSH agent, cloud CLI cache or browser identity enters the sandbox.
- [ ] Direct egress is denied; effective organization, kit and local/cloud presets are verified.
- [ ] Trusted control plane binds tenant/principal/session/epoch rather than accepting agent assertions.
- [ ] Every connected candidate IP, TLS authority, port, method, path and payload is validated.
- [ ] Redirects require fresh authorization; duplicate/unknown security headers are rejected; client Authorization is removed.
- [ ] Atomic nonce consumption, concurrent replay, failure retries and upstream idempotency reconciliation are tested.
- [ ] Results/logs never return credentials; response reflection and error disclosure have separate tests.
- [ ] Actual candidate products receive host/mount/network, P50/P95 and TCO trials.

### Primary sources and attribution

- [Cloudflare credentials/network](https://developers.cloudflare.com/sandbox/network/) and [overview](https://developers.cloudflare.com/sandbox/): page `dateModified=2026-09-30`, not a nightly release.
- [Docker credentials](https://docs.docker.com/sandboxes/credentials/), [network access](https://docs.docker.com/sandboxes/network-access/) and [overview](https://docs.docker.com/sandboxes/): current official pages without a verified same-night publication date.
- [ACA sessions](https://learn.microsoft.com/en-us/azure/container-apps/sessions) and [usage/security](https://learn.microsoft.com/en-us/azure/container-apps/sessions-usage#security): established capabilities; updated 2026-04-14 / 2026-05-10.
- [gVisor introduction](https://gvisor.dev/docs/architecture_guide/intro/): application-kernel principles; no same-night announcement inferred.
- [Card specification](https://github.com/turbo998/benchmark-harness-engineering/blob/main/docs/research/visual-report-card-format.md): MIT renderer revision `fd5dbc68830e353528a1cfeac681d9bd71929b9f`; adaptations sealed with the data.
- OWASP mapping: ASI02 tool misuse, ASI03 identity/privilege abuse, ASI05 unexpected execution. Classification only; OWASP source CC BY-SA 4.0. This original architecture/simulation is not OWASP certification.
