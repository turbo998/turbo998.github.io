# Enterprise retry/spillover FAQ:3seconds per attempt is not3seconds per request

[中文](enterprise-deadline-retry-spillover-budget-faq.md) | **English** · [Interactive H5](../enterprise-deadline-retry-spillover-budget.html?lang=en) · [Gateway contracts](enterprise-ai-gateway-quota-contract-faq.en.md)

> Reviewed2026-12-21. **Synthetic** deadline/probability/cost model, `independently_reproduced=false`; not SDK/provider/failure simulation. Success probability is not goodput.

## 1. Executive Summary

| Defaults | Result | Consequence |
|---|---|---|
|10s total,3s/attempt,1sbackoff,3requested|Only2fit;worst path7s|Three need11s|
|Independent20%failure|1.2expected attempts,96%success|Teaching probabilities,not observed|
|Fully correlated20%failure|Still80%success after2|Persistent failures do not vanish|
|Equal attempt cost,512token outputs|$50/1M successful output|Not a quote or compliant-goodput cost|

## 2. Q&A: retries and backup paths

**Do more retries improve goodput?** Not automatically. Errors may be correlated,non-retryable or after output begins. Retry adds attempts,RPM/TPM,cost/tails;quality,TTFT,TPOT and state still require joint validation.

**Is spillover arbitrary model switching?** No. Microsoft documents corresponding standard deployment,same resource,matching model/version conditions;backups can fail.[S1] Other models add capability,quality,context,residency/policy differences.

**Does fallback preserve conversation state?** Not automatically. LiteLLM documents encrypted reasoning incompatibility across providers/keys and possible dropping/recomputation.[S2] HTTP200 does not prove state/quality equivalence.

## 3. Architecture: total deadline covers the path

```mermaid
flowchart LR
  D["Business total deadline"] --> A["Admission/attempt budgets"]
  A --> P["Primary deployment"]
  P --> B["Bounded backoff/retries"]
  B --> F["Compatible authorized backup"]
  F --> U["User state/quality/SLO"]
  C["Token/RPM/cost accounting"] --> P
  C --> F
```

Connections,queues,generation,backoff and backup paths consume total time. Immediate provider429 differs from repeated client attempts.[S3] SDK,gateway and business retries can multiply;observe the actual chain.

## 4. Deadline,correlation and cost

Attempt budgetT,fixed intervalB,totalD,requestedA(**including original**):
\[
A_{effective}=\min\left(A,\left\lfloor\frac{D+B}{T+B}\right\rfloor\right)
\]
\[
T_{path,bound}=A_{effective}T+(A_{effective}-1)B
\]

A=3,D=10,T=3,B=1 permits2attempts and7s. If even one cannot fit,mark infeasible and time/unit cost**N/A**. No call is not success.

IID failuref:
\[
E[attempts]=1+f+\cdots+f^{A_{effective}-1},\quad P(success)=1-f^{A_{effective}}
\]

Fully correlated model:20%business requests always fail,others succeed first:
\[
E[attempts]=(1-f)+fA_{effective},\quad P(success)=1-f
\]

Atf=.2and2attempts,both expect1.2attempts,but success.96versus.8. Longer retry can add persistent-failure waste;these are not actual provider predictions.

Assume8192input/512output tokens billed per attempt,prices$2/$8per million,or$.02048/attempt:
\[
Cost/business=.02048×1.2=.024576
\]
\[
Cost/1M_{successful,out}=\frac{.024576}{.96×512/10^6}=\$50
\]

Failed attempts are assumed fully billed;immediate429/partial generation may cost differently. Outputs are equal length,without quality/SLO gates. **This is not$/1M goodput.**

## 5. Selection matrix

| Condition | Candidate | Gate |
|---|---|---|
|Transient429/network|Bounded handling underRetry-After/deadline|Backup capacity,cost,attempt chain|
|Input/auth/budget/policy rejection|Explicit failure,fix or known reset window|No unlimited retry or policy bypass|
|Persistent deployment failure|Compatible bounded spillover or failure|Model/version,state,quality,residency,authorization|
|Mid-stream failure|Explicit resume/terminate policy|Duplicate output,tool effects,state,user experience|

Azure provisioned→standard spillover and LiteLLM model-group fallback differ. Resources,models and tiers are not automatically equivalent. Include primary/backup,retries,fabric,gateway,state and operations in TCO.

## 6. Checklist,sources and radar

- [ ] Align total deadlines,layered retries and attempt budgets.
- [ ] Retain business IDs,attempts,deployment,backoff,usage,cost/state.
- [ ] Distinguish correlation/retryability;probability is not actual goodput.
- [ ] Define stream/tool-action idempotency;avoid duplicate effects.
- [ ] Preserve quality,policy,identity/residency;make backup failures visible.

Radar: reviewed Microsoft spillover(**2026-12-16**) and LiteLLM fallback(**2026-12-18**) timing/state boundaries,not measured throughput/success improvements.

[S1: Spillover](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/spillover-traffic-management) · [S2: LiteLLM](https://docs.litellm.ai/docs/proxy/reliability) · [S3: PTU](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-get-started).

**Confidence:**direct official mechanisms;organization-specific backup capacity,prices,failure rates/SLOs unverified. **Verified2026-12-21.** Recheck current vendor docs and[Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/) before commitments.

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).
