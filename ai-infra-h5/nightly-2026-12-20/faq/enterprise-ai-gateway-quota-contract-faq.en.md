# Enterprise AI gateway FAQ:120 RPM does not necessarily sustain2 business QPS

[中文](enterprise-ai-gateway-quota-contract-faq.md) | **English** · [Interactive H5](../enterprise-ai-gateway-quota-contract.html?lang=en)

> Reviewed2026-12-21. **Synthetic** multidimensional contract, `independently_reproduced=false`; not actual APIM/provider/PTU algorithms or price quotations.

## 1. Executive Summary

Assume4096input/512output tokens per attempt, independent300000inputTPM,90000outputTPM,360000combinedTPM and120RPM, without retries:

| Contract | Business QPS ceiling | Enough for2QPS? |
|---|---:|---|
|InputTPM|1.2207|No|
|OutputTPM|2.9297|Yes|
|CombinedTPM|1.3021|No|
|RPM|2.0000|Yes|

This takes the minimum of **four assumed independent contracts**, not real cloud parameters. APIM `llm-token-limit` counts prompt+completion together. USD budgets,model capacity,provider quotas and PTU are distinct mechanisms.[S1–S2]

## 2. Q&A: identity,quota and cost

**Does RPM protect model capacity?** Not alone. Lengths,cache,max_tokens,batching and model change resource consumption and latency. Gateway contracts are not GPU capacity.

**Are USD budgets strict hard caps?** Not automatically. LiteLLM separates budgets from TPM/RPM,with database,scope/version and reservation constraints. Concurrent estimates/settlement can differ; having a budget feature does not prove zero overspend.[S2]

**Are regional counters shared?** Not necessarily. APIM tracks independently at each gateway,including regional/workspace gateways,without instance-wide aggregation. Repeating a360000allowance on two independent counters may permit720000combined,not a global360000hard cap.[S1]

## 3. Architecture: policy control versus inference data plane

```mermaid
flowchart LR
  T["Tenant identity/budget attribution"] --> G["Gateway: admission/counters/audit"]
  G --> R["Routing/bounded retries/overflow"]
  R --> C["Cloud provider: own quotas/billing"]
  R --> O["Self-hosted vLLM/SGLang: GPU/KV scheduling"]
  C --> U["Joint user SLO/useful-output cost"]
  O --> U
  P["Control plane: config/key rotation/counter scope"] -.-> G
```

Record identity/budget attribution,business requests,attempts and physical inference work separately. OpenAI-compatible formats do not establish equivalent streaming,cancellation,retries,tools or state. Retain necessary metadata,not complete prompts/responses by default.

## 4. Contract calculator

\[
\lambda_{max}=\min\left(
\frac{TPM_{in}}{60Ia},\frac{TPM_{out}}{60Oa},
\frac{TPM_{combined}}{60(I+O)a},\frac{RPM}{60a}
\right)
\]

a is mean attempts/business request. The example assumes equal tokens/attempt; actual429,timeouts,failures and already-started generation consume differently,so calibrate from actual usage.

Default input ceiling \(300000/(60×4096)=1.220703QPS\).2businessQPS demands491520inputTPM,61440outputTPM and552960combinedTPM. a=2 halves business capacity and doubles token/RPM demand.

APIM streaming always estimates prompts and also estimates completion tokens. Concurrent requests can temporarily overshoot. Classic/v2 use distinct window/bucket algorithms,and shared counter-key scopes have constraints.[S1] **The static formula is not hard-limit implementation or burst simulation.**

## 5. Comparison and TCO boundaries

| Option | Officially verified role | Suitability/cost validation |
|---|---|---|
|APIM|Enterprise API policy;combined token rate/quota/observability|Tier,identity,regions,streaming,overshoot;quotes unverified|
|LiteLLM|Multi-scope USD budgets separate from token/RPM|Database,scope,Enterprise features,reservations;not zero operations|
|Kong AI Gateway2.0|AI Model/Provider entities,targets,policies,identity|Verify2.0 deployment;do not mix legacy AI Proxy tables|
|Higress|Envoy/Istio,multi-model routing,token limits,MCP|Plugins,operations,tenant counters/state;no copied speedups|

\[
TCO=Gatewayfixed+Database/counters+Operations+
Actualupstreambilling+Network+Failure/retrycost
\]

Validate equivalent quality/SLO/compliance before costs. Existing governance can reduce migration/operations,but no organization-specific benefit is quantified here.

## 6. Checklist,sources and radar

- [ ] Fix tenants,identity,counter-key,scope,region and sharing assumptions.
- [ ] Separate requests/attempts;test streaming,overshoot,cancellation,bounded retries/overflow.
- [ ] Explicitly handle exhausted budgets,unreadable counter storage and provider429.
- [ ] Minimize logs;validate quality,state,residency and cost jointly.

Radar: LiteLLM budgets page updated**2026-12-18**; reviewed reservation/scope boundaries. Kong distinguishes2.0entities from legacy AI Proxy. Documentation/capability review,not a measured breakthrough.

[S1: APIM policy](https://learn.microsoft.com/azure/api-management/llm-token-limit-policy) · [S2: LiteLLM](https://docs.litellm.ai/docs/proxy/budgets) · [S3: Kong](https://developer.konghq.com/ai-gateway/entities/ai-model/) · [S4: Higress](https://github.com/higress-group/higress).

**Evidence confidence:**high for directly documented APIM counting;medium for cross-product version/cost selection,without all deployment versions or quotes pinned. **Verified2026-12-21.** Recheck current vendor documentation and[Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/) before commitments. No Azure sign-in or paid calls.

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).
