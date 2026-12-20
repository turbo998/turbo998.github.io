# 企业 Chunked Prefill FAQ：更小块不必让首Token更快

**中文** | [English](enterprise-chunked-prefill-granularity-faq.en.md) · [交互 H5](../enterprise-chunked-prefill-granularity.html) · [PD预算](enterprise-pd-transfer-budget-faq.md)

> 2026-12-21。**synthetic** 理想交替时序，`independently_reproduced=false`；不是vLLM调度实现、GPU性能或P99预测。

## 1. Executive Summary

输入8192Token、固定8000输入TPS、每块2ms开销、块间插入1次40msDecode步骤：

| Prefill块大小 | 块数 | 前缀完成时间 | 最长Prefill阻塞 | 模型最长Decode间隔 |
|---|---:|---:|---:|---:|
|512Token|16|1656ms|66ms|106ms|
|2048Token|4|1152ms|258ms|298ms|
|8192Token|1|1026ms|1026ms|1066ms|

这些是明确的**单Worker交替模型**：Prefill先开始，每两个块之间插入一次Decode。前缀完成不是完整用户TTFT，最长间隔不是P99 ITL。

## 2. Q&A：粒度、时延与吞吐

**Q1：小块为什么不一定更快？** 总Prefill工作不变，但块数增加、固定开销和Decode插入次数增加。单次阻塞缩短，却可能更晚完成输入；真实GPU混批具有不同的非线性。

**Q2：这就是vLLM V1默认时序吗？** 不是。官方文档描述Decode优先，将Prefill放入剩余批Token预算，并在可行时自动分块。[S1] 单请求Prefill块与整个批次Token预算不是同一个量。

**Q3：是不是应直接用PD代替混部？** 不能。先建立Continuous Batching+Chunked Prefill基线，再比较同SLO的Goodput/GPU；PD增加两份权重、网络、KV协调与低负载碎片。[S2]

## 3. 架构：先按真实调度边界验收

```mermaid
flowchart LR
  A["输入长度/并发/业务SLO"] --> B["Decode优先与批Token预算"]
  B --> C["剩余Prefill容量/粒度"]
  C --> T["TTFT/事件ITL/请求TPOT"]
  T --> G["Goodput/GPU与成本"]
  A --> P["PD候选：独立角色拓扑"]
  P --> K["KV传输/目标驻留"]
  K --> G
```

真实引擎可能把Decode与Prefill放在同一个批次，不能把本页的简单交替时间线复制成生产性能预测。还要区分不同长度、并发、缓存、精度、TP/PP与KV空间。

## 4. 手算沙盘

输入I，块C，固定Prefill吞吐Qp，块开销H，块间Decode步骤D：
\[
n=\lceil I/C\rceil,\quad T_{work}=I/Q_p
\]
\[
T_{isolated}=T_{work}+nH
\]
\[
T_{prefix,toy}=T_{isolated}+(n-1)D
\]
\[
T_{block,max}=\min(C,I)/Q_p+H,\quad
T_{decode,gap,toy}=D+T_{block,max}
\]

默认2048Token/块：n=4，工作1024ms、块开销8ms、Decode插入120ms →1152ms；最长阻塞256+2=258ms，模型Decode间隔298ms。

512Token/块：n=16，开销32ms、插入600ms →1656ms；阻塞64+2=66ms。8192Token/块无中间插入，但单块阻塞更长。

当H/D为0，粒度不一定改变总前缀完成时间；当C>I，实际最长块按I计算。模型不含排队、网络、采样、真实attention非线性或多请求混批，**不能用于采购TPS/TPOT**。

## 5. 方案比较矩阵

| 候选 | 可以优先改善的目标 | 需要校准 |
|---|---|---|
| 较小Prefill预算 | 单次Decode干扰与交互尾部候选 | TTFT、调度开销、真实批形状和吞吐 |
| 较大预算 | 长输入完成与资源利用候选 | Decode尾部、并发、缓存、KV与显存 |
| PD | 角色隔离、独立拓扑与硬件候选 | KV网络、双份权重、P:D比例与Goodput/GPU |
| 业务分池/准入 | 不同SLO、长度与成本边界 | 路由、冷启动、低负载碎片与全量TCO |

这里没有可移植的“最佳Chunk”常数。官方建议随模型/硬件/版本改变；必须对同质量、同请求分布的用户指标与成本做选择。

## 6. Checklist、来源与每日雷达

- [ ] 固定真实引擎版本，区分Prefill粒度与整个批Token预算。
- [ ] 长度/并发/缓存分层，分别统计TTFT、ITL、TPOT与E2EL。
- [ ] 监控KV空间、抢占/重算、排队与真实Goodput。
- [ ] 在混部基线之后评PD，不把隔离模型当PD提速证明。
- [ ] 以实际批形状和SLO选择，不照搬理想曲线或固定阈值。

每日雷达：本轮复核vLLM V1的Decode优先混批与分块边界；这是部署调度研究，不宣称新模型Benchmark或测量提升。

[S1: vLLM optimization](https://docs.vllm.ai/en/stable/configuration/optimization/) · [S2: vLLM PD](https://docs.vllm.ai/en/stable/features/disagg_prefill/)。

[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
