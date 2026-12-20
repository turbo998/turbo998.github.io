# Enterprise Agent capacity FAQ: 2 business QPS become 6 model QPS while first response waits 23.2s

[中文](enterprise-agent-call-amplification-faq.md) | **English** · [Interactive H5](../enterprise-agent-call-amplification.html?lang=en) · [Capacity contract](enterprise-tps-kv-capacity-contract-faq.en.md)

> 2026-12-21. **Synthetic** serial-workload/critical-path teaching, `independently_reproduced=false`, `measurement_status=not_measured`. No model/GPU/cloud measurements; every price is an assumption, not a three-cloud quotation.

## 1. Executive Summary

Enterprise support/RAG/coding agents cannot size model capacity using user QPS times final answer tokens alone. Intermediate model rounds, tools and application-hidden output affect spending and first response.

Assume 2 business QPS, 4096 input/256 output tokens per model call, 0.6s model TTFT and 40ms TPOT. Only the last call is displayed; two serial tools take 0.4s each and app overhead is 0.2s:

| Same tools and model-length assumptions | 1 model call | 3 model calls |
|---|---:|---:|
| Model-call QPS | 2 | 6 |
| Input TPM | 491,520 | 1,474,560 |
| Output TPM,all model calls | 30,720 | 92,160 |
| User-visible TTFT | 1.6s | 23.2s |
| Turn E2EL | 11.8s | 33.4s |
| Mean in-flight turns | 23.6 | 66.8 |

This is fixed serial-scenario sensitivity, not production agent performance. Removing unnecessary model round trips and tool critical paths can be more direct than simply upgrading GPUs; task quality must be tested separately.

## 2. Q&A:business,model and tool boundaries

**Q1:Why is0.6s modelTTFT not user first response?** The app can hide planning/intermediate calls. Two full model calls and tools already precede the final answer. Progress events,tool status and the first useful answer token differ.

**Q2:Does a managed runtime solve modelTPM?** No. Agent CPU execution,modelGPU/API capacity,tools/retrieval,state and gateway counters are independent. An owned agent loop can call managed models without self-hosting GPUs.[S1/S2/S4]

**Q3:Can outputTPM count only256final tokens?** All upstream calls produce1536TPS here; final visible output is512TPS. Billing/quotas require actual usage across every upstream call; useful output is separately judged by task quality/SLOs. Application-hidden intermediate calls are not provider-internal reasoning,which this simplified model excludes.

## 3. End-to-end reference architecture

```mermaid
flowchart LR
  U["Enterprise user / businessSLO"] --> G["Identity / gateway admission"]
  G --> A["CPU Agent Runtime / loop"]
  A --> M["Managed modelAPI or separateGPU serving"]
  M --> A
  A --> T["Authorized retrieval / enterprise tools"]
  T --> A
  A --> S["Separate state / trace / usage"]
  A --> V["Final visible answer"]
```

The Azure reference uses Application Gateway/WAF→App Service,which calls Foundry Agent Service through managed identity/private endpoints. Standard setup brings workload networking/state. Agent-owned Cosmos DB/Storage/Search resources should not be casually shared with other app components. Private tools retain private routes; public-tool egress traverses Firewall.[S1]

This is not models,agents and knowledge packed into one GPU pod. After choosing a managed/owned loop,select model serving,data permissions,state persistence,fabric and observability separately.

## 4. Hand calculation:work,first response,concurrency and cost

Business rateλ,Nmodel calls andKtools per turn;equal model lengths,no overlap,all tools before the final answer:

\[
QPS_{model}=\lambda N,\quad TPM_{input}=60\lambda NI,\quad TPM_{output}=60\lambda NO
\]
\[
T_{model}=TTFT_{model}+(O-1)TPOT/1000
\]
\[
T_{turn}=NT_{model}+KT_{tool}+T_{app}
\]
\[
TTFT_{user}=(N-1)T_{model}+KT_{tool}+T_{app}+TTFT_{model}
\]

Defaults give10.8s per model call,33.4s turnE2EL and23.2s userTTFT. The final visible tail is10.2s,so boundaries reconcile. Multiplying modelTTFT by3 does not yield userTTFT.

For stable systems and consistent boundaries,Little's Law gives `L_turn=λT_turn=66.8`. Model concurrency64.8,tools1.6 andapp0.4 sum to66.8. Means are not P99,integer admission limits or burst-memory procurement.

H5 also assumes one mixed-workload replica sustains16000inputTPS/2000outputTPS,70%planning utilization and4GPUs per complete group:input needs3groups,output2,so3groups/12GPUs. **Only assumed throughput budgets pass**;memory,rank placement,HA,quality and SLOs remain unverified. Do not assemble two isolated peaks.

\[
c_{turn}=N(Ip_{in}+Op_{out})/10^6+Kp_{tool}
\]

Assumed$2/1M input,$8/1M output,$0.001/tool and$12/h non-model/tool scenario cost give$0.03272/turn and$247.584/h at2QPS. These are not vendor prices. Refill scenario platform costs for networking,state,logs/operations when load changes;vendor billing curves are not modeled.

## 5. Cloud/open-stack selection and lifecycle

| Candidate | Suitable boundary | Cost/validation gates |
|---|---|---|
| Foundry Agent Service | Azure identity,private connectivity and managed standard setup | Independently validate models,tools,agent-owned state,fabric/logs and quality/SLOs |
| Bedrock AgentCore Harness | Managed loops with modular Memory/Gateway/Identity | Do not assume automatic Classic behavioral parity;budget models/runtime separately |
| AgentCore Runtime with owned loop | Existing frameworks or custom orchestration | Retain loop responsibility;managed infrastructure does not validate tools/tasks |
| Gemini platform Agent Runtime | Managed runtime,sessions/memory,observability andPSC candidates | Former AgentEngine URL now redirects;verify actual model,identity,region and bill |
| CPU Agent + AKS/vLLM/SGLang | Model/data control and mature GPU operations | Include full fabric,HA,state,logs,labor and model quality,not onlyGPU-hours |

**Daily radar:** AWS documents Agents Classic closed to new customers from**2026-07-30**;existing Bedrock models,Knowledge Bases and Guardrails are unaffected.[S3] New projects should not blindly select Classic from old tutorials. Harness/owned-loop migration has explicit behavioral gaps. This is a previously established lifecycle fact verified today,not today's launch. Google's former AgentEngine URL currently redirects to Gemini production runtime documentation;no rebranding date is inferred.[S4]

## 6. Checklist and sources

- [ ] Trace every model/tool span,actual usage and final visible output.
- [ ] Separate progress,useful first answer,turn completion and modelTTFT/TPOT.
- [ ] Test context growth,hidden reasoning,parallelism/retries and approvals;this model excludes them.
- [ ] Validate modelTPM/RPM/queues and tool authorization,timeouts,side effects/budgets.
- [ ] Do not add marginalP99s;retain paired complete traces and quality/SLO predicates.
- [ ] Compare clouds/self-hosting at equal task quality,full cost and actualHA capacity;no synthetic winner.

[S1 Foundry reference](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/baseline-microsoft-foundry-chat) · [S2 AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html) · [S3 Classic lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html) · [S4 Gemini Runtime](https://docs.cloud.google.com/gemini/platform/scale) · [S5 vLLM metric scopes](https://docs.vllm.ai/en/v0.30.0/design/metrics/).

Sources verified2026-12-21;features,regions and prices change. Verify actual quotes/versions before procurement. Prices and equal three-cloudSLOs remain unverified. [Examples](../evidence/examples.json) · [Reproduction](../evidence/README.en.md).
