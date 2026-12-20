# Enterprise quantization-capacity FAQ: INT4 is not exactly4bits per total weight parameter

[中文](enterprise-quantization-effective-capacity-faq.md) | **English** · [Interactive H5](../enterprise-quantization-effective-capacity.html?lang=en) · [Useful-output cost](enterprise-paygo-reserved-goodput-cost-faq.en.md)

> Reviewed2026-12-21. **Synthetic** weight-capacity model, `independently_reproduced=false`; no quantized model run,quality assessment or performance measurement. No low-level operators,kernels or framework internals.

## 1. Executive Summary

70Btotal parameters,2%retained at16bits,W4remainder,128parameters/group,2scale+2zero bytes/group,40GiBKV baseline:

| Item | Teaching value | Interpretation |
|---|---:|---|
|Weight payload|34.5521GiB|Includes retained16bit weights|
|Metadata|1.9965GiB|Ideal aggregate grouping,not per-matrix alignment|
|Total weights|36.5486GiB|Not exactly70B×0.5bytes|
|Effective average bits|4.485bits/totalparameter|Includes metadata/unquantized weights|
|Ideal GPU-memory floor|2|80GiB/GPU,12GiBreserve,15%safety,40GiBKV|

W4/W8 rows share **generic teaching metadata assumptions**,not actual AWQ/GPTQ/FP8 checkpoint layouts.2GPUs is neither TP selection nor quality/performance assurance.

## 2. Q&A: why labels are insufficient

**Why not exactly one quarter of BF16 memory?** Scales,zeros,unquantized embeddings/output layers,packing,alignment,replication and runtime occupy space. Confirm effective bytes from checkpoints and rank residency,not just format names.

**Does W4 make KV/communication4bit?** No. Weights,activations,KV and TP/EP traffic have separate precision/layouts. All-to-All does not automatically shrink with weights. KV scales independently here.

**Can MoE memory use only active parameters?** No. A671BMoE requires total resident weights and actual expert replicas/placement. Active paths affect compute/communication without eliminating inactive expert weights.

## 3. Architecture: capacity and quality gates

```mermaid
flowchart LR
  M["Total model/checkpoint"] --> W["Payload/metadata/unquantized layers"]
  W --> K["KV/activations/runtime/replication"]
  K --> G["Per-rank memory/parallel topology"]
  G --> Q["Business quality/policy"]
  Q --> S["P99/goodput/useful-output cost"]
```

vLLM/SGLang document method/model/platform-specific support.[S1–S2] Equal labels do not establish equal engine/platform capability. Confirm actual weight/activation schemes and runtime configuration rather than planned precision.

## 4. Effective bytes and independent KV

Total parametersP,16bit fractionf,payload bitsb,ideal groupg,scale/zero bytess/z:
\[
Q=P(1-f),\quad N_{group}=\lceil Q/g\rceil
\]
\[
W_{payload}=Qb/8+(P-Q)×2,\quad W_{meta}=N_{group}(s+z)
\]
\[
b_{effective}=8(W_{payload}+W_{meta})/P
\]

DefaultsQ=68.6B,535,937,500groups,payload37.1GB,metadata2.14375GB,total39.24375GB=36.54859GiB,effective4.485bits.

Independent KV assumption:
\[
K=K_{BF16}\,bytes_{KV}/2,\quad
N_{GPU,ideal}=\left\lceil\frac{W_{GiB}+K}{HBM(1-h)-Reserve}\right\rceil
\]

Usable80×.85−12=56GiB/GPU. W4+KV76.5486GiB→2GPUs; genericW8+KV108.4930GiB→2; BF16 baseline170.3852GiB→4. **Discrete GPU counts make memory savings different from proportional GPU savings.**

KV scales/blocks/extra state are excluded. Aggregate grouping omits per-matrix/rank alignment and replication. W16 baseline has no quantization metadata.

## 5. Selection/TCO matrix

| Candidate | Validate first | Gates |
|---|---|---|
|BF16 baseline|Quality/compatibility with sufficient capacity|Memory,architecture and SLO calibration|
|FP8/W8|Smaller weights,supported low-precision path|Actual weight/activation format,KV,quality/load|
|INT4/W4|Weight-constrained private deployment|Metadata,unquantized layers,quality,conversion/runtime costs|
|671BMoE|Total-weight placement/expert parallelism|Replicas,skew,networking and KV|

Procure using **equal-quality/SLO goodput per GPU and full cost**,not bit-derived TPOT/TPS/prices. Include calibration,conversion,operations and quality regression. Verify each engine/version/platform combination.

## 6. Checklist,sources and radar

- [ ] Inspect payload,scales/zeros,unquantized layers/alignment.
- [ ] Verify per-rank weights,KV,activations,graph pools,replication/headroom.
- [ ] Confirm weights,activations,KV,communication separately;MoE memory uses total weights.
- [ ] Validate actual task quality,long context,P99,goodput,cost.
- [ ] Preserve version/hardware/format records;recalibrate after migration.

Radar: reviewed live vLLM/SGLang format/runtime boundaries. **Compatibility/capacity research,not a new model benchmark**; unverified speed/quality claims do not enter charts.

[S1: vLLM](https://docs.vllm.ai/en/stable/features/quantization/) · [S2: SGLang](https://docs.sglang.io/docs/advanced_features/quantization.md).

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md).
