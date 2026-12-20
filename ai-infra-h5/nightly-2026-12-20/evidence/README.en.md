# Enterprise inference capacity, PD and cost learning lab

[中文](README.md) | **English** · [Learning center](../index.html)

Independent study topics for Cloud & AI Solution Architects, without low-level operators, framework internals or kernel development. Each includes Chinese/English FAQs, a standalone bilingual H5, inline SVG architecture, dynamic charts and sliders.

| Study order | Finding | FAQ / H5 |
|---|---|---|
| 1. Capacity contract | Separate request speed, system throughput and memory floors | [中文](../faq/enterprise-tps-kv-capacity-contract-faq.md) · [English](../faq/enterprise-tps-kv-capacity-contract-faq.en.md) · [H5](../enterprise-tps-kv-capacity-contract.html?lang=en) |
| 2. PD network budget | Budget KV bytes and the TTFT critical path before comparing PD | [中文](../faq/enterprise-pd-transfer-budget-faq.md) · [English](../faq/enterprise-pd-transfer-budget-faq.en.md) · [H5](../enterprise-pd-transfer-budget.html?lang=en) |
| 3. Cost break-even | Validate quality/SLOs/peak capacity before average-demand economics | [中文](../faq/enterprise-paygo-reserved-goodput-cost-faq.md) · [English](../faq/enterprise-paygo-reserved-goodput-cost-faq.en.md) · [H5](../enterprise-paygo-reserved-goodput-cost.html?lang=en) |
| 4. Speculation/prefix | Separate acceptance, verification cost and prefill work | [中文](../faq/enterprise-speculation-prefix-break-even-faq.md) · [English](../faq/enterprise-speculation-prefix-break-even-faq.en.md) · [H5](../enterprise-speculation-prefix-break-even.html?lang=en) |
| 5. Joint SLO | Identical marginals may yield different request/token goodput | [中文](../faq/enterprise-joint-slo-goodput-faq.md) · [English](../faq/enterprise-joint-slo-goodput-faq.en.md) · [H5](../enterprise-joint-slo-goodput.html?lang=en) |
| 6. Parallel communication | Separate compute sharding, Ring cost, PP bubbles and busbw | [中文](../faq/enterprise-parallel-communication-budget-faq.md) · [English](../faq/enterprise-parallel-communication-budget-faq.en.md) · [H5](../enterprise-parallel-communication-budget.html?lang=en) |
| 7. P:D pools | Separate role throughput, worker ratios and GPU ratios | [中文](../faq/enterprise-pd-pool-ratio-capacity-faq.md) · [English](../faq/enterprise-pd-pool-ratio-capacity-faq.en.md) · [H5](../enterprise-pd-pool-ratio-capacity.html?lang=en) |
| 8. Admission/queues | Explicit M/M/1 assumptions, saturation and N/A | [中文](../faq/enterprise-admission-queue-headroom-faq.md) · [English](../faq/enterprise-admission-queue-headroom-faq.en.md) · [H5](../enterprise-admission-queue-headroom.html?lang=en) |
| 9. AI gateway | Separate multidimensional contracts, budgets and regional counters | [中文](../faq/enterprise-ai-gateway-quota-contract-faq.md) · [English](../faq/enterprise-ai-gateway-quota-contract-faq.en.md) · [H5](../enterprise-ai-gateway-quota-contract.html?lang=en) |
| 10. Tiered KV | Private L1/L2, shared L3 and restore/recompute budgets | [中文](../faq/enterprise-tiered-kv-residency-budget-faq.md) · [English](../faq/enterprise-tiered-kv-residency-budget-faq.en.md) · [H5](../enterprise-tiered-kv-residency-budget.html?lang=en) |
| 11. Quantization capacity | Separate payload/metadata/unquantized weights and KV | [中文](../faq/enterprise-quantization-effective-capacity-faq.md) · [English](../faq/enterprise-quantization-effective-capacity-faq.en.md) · [H5](../enterprise-quantization-effective-capacity.html?lang=en) |
| 12. Multi-rail failure | Rails/fat-tree coexist; cut bandwidth and path completeness | [中文](../faq/enterprise-multirail-cut-failure-budget-faq.md) · [English](../faq/enterprise-multirail-cut-failure-budget-faq.en.md) · [H5](../enterprise-multirail-cut-failure-budget.html?lang=en) |
| 13. Serving HA | Complete independent groups,failure budget,residual capacity | [中文](../faq/enterprise-serving-ha-group-capacity-faq.md) · [English](../faq/enterprise-serving-ha-group-capacity-faq.en.md) · [H5](../enterprise-serving-ha-group-capacity.html?lang=en) |
| 14. Retries/spillover | Separate total deadlines,attempts,correlated failures/costs | [中文](../faq/enterprise-deadline-retry-spillover-budget-faq.md) · [English](../faq/enterprise-deadline-retry-spillover-budget-faq.en.md) · [H5](../enterprise-deadline-retry-spillover-budget.html?lang=en) |
| 15. Chunked prefill | Separate work,granularity,decode interleave/blocking | [中文](../faq/enterprise-chunked-prefill-granularity-faq.md) · [English](../faq/enterprise-chunked-prefill-granularity-faq.en.md) · [H5](../enterprise-chunked-prefill-granularity.html?lang=en) |
| 16. MoE/EP skew | Logical experts,copies,distinct top-k and layer capacity | [中文](../faq/enterprise-moe-expert-skew-capacity-faq.md) · [English](../faq/enterprise-moe-expert-skew-capacity-faq.en.md) · [H5](../enterprise-moe-expert-skew-capacity.html?lang=en) |
| 17. Interconnect direction | Bits/bytes,directions,aggregate/endpoints | [中文](../faq/enterprise-interconnect-directional-budget-faq.md) · [English](../faq/enterprise-interconnect-directional-budget-faq.en.md) · [H5](../enterprise-interconnect-directional-budget.html?lang=en) |
| 18. Dense roofline | Memory feasibility,HBM/compute,batch/request/systemTPS | [中文](../faq/enterprise-dense-decode-roofline-faq.md) · [English](../faq/enterprise-dense-decode-roofline-faq.en.md) · [H5](../enterprise-dense-decode-roofline.html?lang=en) |
| 19. Agent amplification | Business/modelQPS,user first response,TPM/runtime selection | [中文](../faq/enterprise-agent-call-amplification-faq.md) · [English](../faq/enterprise-agent-call-amplification-faq.en.md) · [H5](../enterprise-agent-call-amplification.html?lang=en) |
| 20. RAG search budgets | External fanout/context,replica/partition andDedicatedSU/ServerlessCU scopes | [中文](../faq/enterprise-rag-fanout-search-budget-faq.md) · [English](../faq/enterprise-rag-fanout-search-budget-faq.en.md) · [H5](../enterprise-rag-fanout-search-budget.html?lang=en) |
| 21. Workload isolation | Request fractions,token/concurrency demand andshared/isolated candidates | [中文](../faq/enterprise-workload-mix-isolation-faq.md) · [English](../faq/enterprise-workload-mix-isolation-faq.en.md) · [H5](../enterprise-workload-mix-isolation.html?lang=en) |
| 22. Response/prefix caches | Qualified hits,conditional prefixes,upstream tokens andcold capacity | [中文](../faq/enterprise-response-cache-workload-contract-faq.md) · [English](../faq/enterprise-response-cache-workload-contract-faq.en.md) · [H5](../enterprise-response-cache-workload-contract.html?lang=en) |
| 23. POC evidence budgets | Zero-violation IID bounds,sample/duration plans andSLA limits | [中文](../faq/enterprise-poc-slo-evidence-budget-faq.md) · [English](../faq/enterprise-poc-slo-evidence-budget-faq.en.md) · [H5](../enterprise-poc-slo-evidence-budget.html?lang=en) |

## Learning and evidence boundaries

Read default finding cards and diagrams in three minutes; spend ten minutes changing length, throughput assumptions, KV layout, bandwidth or duty cycle and checking the expanded coordinate tables. Supports mobile, keyboard, themes, languages and print. Mobile architecture diagrams stack vertically;data charts preserve readable labels and scroll within their own frame without widening the page. `?lang=en&scoutTheme=dark` opens English/dark directly;local H5 navigation retains language/theme without rewriting external references.

All calculations and prices are **synthetic**, `independently_reproduced=false`. This is not a hardware model benchmark; `examples.json` contains deterministic teaching output, not telemetry. Sources were reviewed during the 2026-12-20/21 shift as noted per entry. Mutable documentation, version limitations, vendor reports and unverified features are separated; unverified speedups are not coefficients.

Opening H5 requires no network, CDN, fonts or third-party scripts. CSP blocks resources and connections by default, permitting only hash-matching inline scripts and inline styles. Intentional reference-link visits access external sites.

## Build and checks

Run from the repository root using only Node.js standard library, without npm installation:

```powershell
node docs\h5-sizing-lab\build.mjs
node --test docs\h5-sizing-lab\lab.test.mjs
node docs\h5-sizing-lab\build.mjs --check
python scripts\validate_research.py
```

`math.cjs` contains testable formulas; `build.mjs` inlines CSS/math/UI and generates topic H5 pages and `examples.json`; `ui.js` handles interaction and explicit errors; `sources.json` records evidence boundaries. Regenerate after source changes. `--check` detects page, example and CSP-hash drift.

Real-browser checks should cover 1440px/390px, both languages/themes, slider boundaries, MLA, one-token output and zero duty, plus horizontal overflow, script errors and CSP. These are bounded checks, not comprehensive accessibility certification.
