# Enterprise AI gateway selection FAQ: one endpoint is not one provider contract

> 2026-12-20 shift · Round 4. For AI Solution Architects. Capabilities come from pinned upstream sources; budgets and rule fixtures are **synthetic**. No candidate product was deployed, no model was called, and no customer ROI was measured.

## ① Executive summary

**Use freellmapi for appropriately scoped personal experiments; evaluate LiteLLM/Bifrost for enterprise multi-provider integration; distinguish Microsoft's dedicated AI Gateway product from the AI capabilities in existing APIM service.**

The business problem is not simply changing a base URL. Customer support, knowledge assistants and coding copilots must retain contract, authorization, output, budget and audit guarantees when the model route changes.

| Customer need | Start with | Do not infer |
| --- | --- | --- |
| Explore models using public/synthetic data | freellmapi and each provider's terms | Summed free quotas are guaranteed production capacity |
| Existing multi-cloud models and platform operators | LiteLLM/Bifrost and edition boundaries | OSS licensing includes enterprise SSO, audits and support |
| Publish approved models and MCP tools | Microsoft AI Gateway | It is the same APIM service resource or replaces every APIM capability |
| Operate business APIs, products and developer subscriptions | Azure API Management service | The API program must migrate to adopt AI Gateway |

Microsoft's official comparison, updated 2026-11-18, distinguishes `Microsoft.ApiManagement/aigateways` from `Microsoft.ApiManagement/service`. They can coexist; existing APIM AI workloads remain supported. Recheck region, SKU, connectivity and procurement conditions for the actual deployment.

## ② Customer and architect Q&A

### Q1: When should I choose an aggregator, an enterprise proxy or managed cloud?

**Check permitted data egress before integration convenience.** freellmapi explicitly positions itself for personal experimentation. It unifies configured provider credentials and endpoints; it does not sign each model provider's DPA, SLA or commercial-use agreement for you. Public or synthetic experiments are a more appropriate starting point than an unreviewed customer production route.

LiteLLM suits teams evaluating SDK reuse, provider adaptation and central budgets. Bifrost suits teams evaluating a separately deployed gateway and routing/governance surface. Both require testing your streaming, tool calls, error mapping and operating model. README superlatives are not acceptance criteria.

Microsoft customers primarily governing approved models and tools can evaluate dedicated AI Gateway. Customers primarily managing the API lifecycle can retain APIM's API-centered model. Coexistence does not mean every request must traverse both gateways: separate business-API and model/tool traffic to avoid duplicate authentication, retries and accounting.

### Q2: What does the enterprise integration look like?

**Clients do not receive provider master keys, and models do not assign their own permissions.** An enterprise application calls trusted identity and policy services to establish tenant, permitted models, classification and budget.

The data plane executes approved routing, streaming and bounded retries. The control plane maintains provider contracts, model bindings, secrets, price-table versions, capability contracts and attempt limits. MCP tool access still requires business authorization and data ACLs; permission to call an MCP endpoint is not sufficient.

Default logs should record request ID, tenant, actual route, model-binding version, usage and rejection reasons. Retention, redaction and storage of sensitive prompts/responses require separate approval. A self-hosted proxy can still send prompts to cloud models; it does not imply all data stays on premises.

### Q3: What are the boundaries of compatibility and automatic fallback?

Compatibility reduces SDK and format friction, not semantic differences. A fallback model may not preserve JSON schema, parallel tool calls, context limits or stream termination. **Fallback only within approved providers, models and capability contracts**, bounded by deadline, total attempts and reserved budget.

freellmapi's Anthropic-compatible endpoint illustrates another boundary: a Claude-style request alias does not prove an Anthropic-hosted Claude generated the response. Check trusted adapter route records, approved deployment bindings and successful-route metadata rather than model self-description or client aliases.

Estimated token spend is not the final invoice. Reconcile caches, retries, tools, token classes and billing units. Missing prices remain unknown, not free.

## ③ Visual explanations

![Enterprise reference architecture](architecture.svg)

```mermaid
flowchart TD
  A[Establish data and contract scope] --> B{Personal experiment with public/synthetic data?}
  B -- Yes --> C[freellmapi + provider terms]
  B -- No --> D{Primary management job?}
  D -- Multi-cloud adaptation and owned policies --> E[LiteLLM / Bifrost + operations/licensing review]
  D -- Approved models and MCP tools --> F[Microsoft AI Gateway]
  D -- Business API lifecycle --> G[APIM service + available AI capabilities]
  E --> H[Same-workload contract and budget acceptance]
  F --> H
  G --> H
```

```mermaid
flowchart LR
  UI[Support / knowledge / coding assistant] --> APP[Enterprise application]
  APP --> ID[Trusted identity and tenant policy]
  ID --> GW[Selected AI gateway: routing and budget execution]
  CP[Control plane: contracts/bindings/capabilities/secrets/prices] -.approved configuration.-> GW
  GW --> MODEL[Approved model deployments]
  GW --> MCP[Approved MCP tools]
  MCP --> API[Business APIs / optional APIM]
  API --> DATA[Permission-aware enterprise data]
  GW --> OBS[Redacted telemetry and cost reconciliation]
  API --> OBS
```

```mermaid
sequenceDiagram
  participant U as Enterprise application
  participant P as Trusted policy service
  participant G as AI gateway
  participant M as Approved model deployment
  participant T as Business tools and data
  U->>P: Tenant identity, action and classification
  P->>G: Approved route, reserved budget, capability contract
  G->>M: Approved request with deadline
  M-->>G: Output, usage and route metadata
  G->>P: Check actual binding and output contract
  alt Tool action independently authorized
    P->>T: Business identity and data scope
    T-->>U: Permission-filtered business result
  else Unapproved or unknown
    P-->>U: Reject or request human completion
  end
```

## ④ Open-source and managed-service decision matrix

| Option | Position / scenario | Integration effort | Operating complexity | Protocol / license | Cost-review focus |
| --- | --- | --- | --- | --- | --- |
| freellmapi | Personal experiments, unified configured providers | Light local exploration; enterprise governance additional | Catalogs, quotas, keys and provider changes | Compatible surfaces; MIT core, provider/feed terms separate | Free quota is not SLA; no production cost ranking before qualification |
| LiteLLM | SDK or central proxy, provider adaptation | SDK migration, identity, budget, database and logs | Owned upgrades, HA, recovery and support | MIT scope excludes separately licensed `litellm/enterprise` | Verify SSO, audit, support and enterprise licenses |
| Bifrost | Deployable provider gateway and routing/governance | Version, contracts, plugins and control-plane integration | Deployment, storage, HA and secrets | Apache-2.0 core; enterprise edition scope requires verification | Quick deployment is not production operations |
| Microsoft AI Gateway | Approved models, aliases and MCP tools | Identity, model catalog and business-tool permissions | Managed foundation; customer configuration remains | Managed terms; `aigateways` resource | Current regions, capabilities, service and model fees |
| APIM service | Business API lifecycle with AI capabilities | Existing API programs may reuse processes | Policy rollout, capacity, platform operations | Managed terms; `service` resource | SKU boundaries, duplicate gateways and existing investment |

This is not a performance ranking. Incompatible upstream benchmark machines, loads and statistics were not combined.

## ⑤ Quantitative application budget and 7-card report

**Sealed illustrative budget, not vendor pricing, complete procurement TCO or realized ROI.** Assume 300,000 monthly requests, 2,000 input / 500 output tokens per request, $2 / $10 per million input/output tokens, and 1.05 attempts. Both strategies share the same model, workload and quality assumptions.

| Scoped monthly component | Self-host budget | Managed budget |
| --- | ---: | ---: |
| Model allowance: $2,700 × 1.05 | $2,835 | $2,835 |
| Gateway foundation allowance | $200 | $900 |
| Operations: 16 / 4 hours × $60 | $960 | $240 |
| Setup: 40 / 8 hours × $60, amortized over 3 months | $800 | $160 |
| **Illustrative scoped subtotal** | **$4,795** | **$4,135** |

The assumed $660 difference comes from operations and setup, not cheaper or more accurate models. Commercial add-ons, enterprise support, taxes and existing identity-platform allocations still need scoped quotes. Do not purchase from this subtotal alone. Adjust request volume in the [H5 workbench](workbench.en.html) using the same formula.

[Seven-card report](cards.en.html) / [中文卡片](cards.html) / [sealed data](report.json) / [inputs](inputs.json). Six fixtures exercise this report's allow, deny and unknown branches—not actual authorization in the five products. Product p95, throughput, recovery, quality and customer ROI remain `null / not_measured`; Card 6 does not turn missing evidence into zero-height bars.

## ⑥ Enterprise adoption checklist

- [ ] Establish business objective, classification, provider contracts and permitted egress.
- [ ] Derive tenant, model and tool allowlists from trusted identity, not model self-description.
- [ ] Verify actual served model/deployment bindings; request aliases are not proof.
- [ ] Fix streaming, tool, schema, timeout, retry and idempotency contracts.
- [ ] Assign owners for budget reservation, price versions, usage and invoice reconciliation; retain unknown prices.
- [ ] Separate business-API and model/MCP traffic rather than serializing two gateways by default.
- [ ] Check exact OSS/enterprise editions, SSO, audit, support and license scope.
- [ ] Measure quality, p95, recovery, isolation and total cost on the same approved workload before production selection.

### Sources and attribution

Original architecture analysis. Pinned source versions and official documents are in [sources.json](sources.json). Capabilities are reported, not reproduced; budgets and fixtures are synthetic. No personal keys, customer data or real model traffic were used.
