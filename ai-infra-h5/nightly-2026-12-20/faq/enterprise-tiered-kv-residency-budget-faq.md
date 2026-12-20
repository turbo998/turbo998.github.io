# 企业分层 KV FAQ：L2 Host命中不等于跨实例共享缓存

**中文** | [English](enterprise-tiered-kv-residency-budget-faq.en.md) · [交互 H5](../enterprise-tiered-kv-residency-budget.html)

> 2026-12-21。**synthetic** 分层前缀恢复教学，`independently_reproduced=false`。命中率、带宽、开销与副本数均为假设，不是实际系统记录。

## 1. Executive Summary

| 核心结论 | 默认算例 | 架构含义 |
|---|---|---|
| SGLang L1/L2属于实例私有 | 同节点两个实例也不自动共享L2 | 增大Host池不等于增大共享池 |
| L3命中仍需要恢复 |1.25GiB前缀、8GB/s远端、32GB/s Host→GPU →216.72ms| 计入Host空间、恢复与关键路径 |
| 命中率不是提速比例 |互斥20%GPU/30%Host/30%Remote/20%Miss →180.80ms平均前缀处理| 不是完整请求TTFT或P99 |
| 存储要计副本 |64唯一前缀×1.25GiB×2副本=160GiB| 不含元数据、碎片、写放大与分层池 |

## 2. Q&A：共享与命中的作用域

**Q1：L1/L2/L3怎样区分？** SGLang官方说明L1 GPU与L2 Host均为单实例私有；只有L3在后端/namespace配置满足共享范围时可跨实例复用。默认file后端仍可能只是节点本地。[S1]

**Q2：远端命中一定比重算快吗？** 不一定。完整路径包括远端读、网络、Host staging、Host→GPU恢复与固定开销。恢复比重算慢时，可明确选择绕过；不能把“命中”直接换成“免费Prefill”。

**Q3：三个命中率可以直接相加吗？** 只有同一请求集合上的互斥类别才能相加。条件命中率、各层统计窗口和跨实例全局命中率不能混用。H5总和>1会显式报错，不静默归一化。

## 3. 架构：容量平面与恢复数据路径

```mermaid
flowchart LR
  R["请求Prefix / 版本 / 租户"] --> G["L1：实例GPU"]
  G --> H["L2：实例Host"]
  H --> S["L3：共享后端/namespace"]
  S --> X["远端→Host staging→GPU恢复"]
  H --> X
  X --> P["剩余Prefill / Decode"]
  S --> C["Miss或慢恢复：明确重算"]
  C --> P
```

Mooncake提供分布式缓存池与传输组件。[S2] Dynamo v1.8.0发布说明包含Host-prefix-aware routing；这说明路由可考虑GPU之外的驻留，但不证明所有后端/引擎组合均有相同性能。[S3]

历史v0.8.1 KVBM图用于说明runtime connector、block management、NIXL三层职责，**不能用旧架构图宣称v1.8.0全组合兼容**。[S4]

## 4. 手算沙盘：恢复、重算与存储

\[
V=prefixTokens\times bytes_{KV/token}
\]
\[
T_{host}=L_{host}+V/B_{host},\quad
T_{remote}=L_{remote}+V/B_{remote}+T_{host}
\]
\[
T_{recompute,toy}=prefixTokens/Q_{prefill}
\]

默认4096Token×327680bytes=1,342,177,280bytes=1.25GiB。Host固定2ms、32GB/s →43.94304ms。Remote固定5ms、8GB/s，加Host恢复 →216.7152ms。重算假设8000输入TPS →512ms。

GPU查找1ms，互斥命中比例分别.2/.3/.3，Miss=.2：
\[
E[T]=.2×1+.3×43.94304+.3×216.7152+.2×512
=180.797472ms
\]

这只覆盖前缀处理；不含剩余输入、完整注意力非线性、排队、网络共享、写回或Decode。平均不等于P99。

若选择“绕过慢读”，Remote类别使用恢复与重算的较小值，并明确显示策略。临界有效远端带宽：
\[
B_{remote,min}=
\frac{V}{T_{recompute}-L_{remote}-T_{host}}
\]

默认约2.8985GB/s；分母≤0时无有限拐点，不能填0。远端读需求为 \(\lambda h_{remote}V\)，默认.8053GB/s；**只算读，未计写放大与副本流量**。

逻辑存储 \(UniquePrefixes×V×Copies\)，默认160GiB。它不是总Host/HBM采购容量，需加入staging、私有L2副本、块对齐、元数据、碎片和失败恢复余量。

## 5. 选型与TCO决策矩阵

| 候选 | 适合 | 主要成本/边界 |
|---|---|---|
| 私有GPU/Host缓存 | 高局部复用、低恢复成本 | HBM/Host占用与实例复制；不跨实例共享 |
| Mooncake等共享L3 | 多实例同版本/授权前缀复用 | 网络、Store容量、副本、回收、staging与隔离 |
| 本地file L3 | 节点内持久化/复用候选 | 节点作用域与本地I/O；不是集群共享保证 |
| 明确重算 | 远端恢复慢、命中不可授权或布局不兼容 | Prefill计算成本、TTFT、GPU占用 |

缓存TCO需计入新增内存/存储/网络、运维与写放大，再与节省的**达标Prefill工作量**比较；没有真实价格/负载时不声称降低成本多少。

## 6. Checklist、来源与每日能力雷达

- [ ] 同请求互斥命中类别、窗口与实际驻留节点一致。
- [ ] 核对版本、模板、tokenizer、精度、布局、租户授权与namespace。
- [ ] L3命中保留Host staging空间；测恢复关键路径和P99。
- [ ] 计入写回、复制、失败、回收和缓存击穿，不只测读取。
- [ ] 慢读绕过是明确策略；最终用用户SLO与达标成本验收。

每日雷达：本轮核验Dynamo **v1.8.0** 的Host-prefix-aware routing与SGLang的层级共享边界；不复制发布说明中的性能百分比作为计算系数。

[S1: SGLang HiCache](https://docs.sglang.io/docs/advanced_features/hicache_best_practices.md) · [S2: Mooncake](https://kvcache-ai.github.io/Mooncake/) · [S3: Dynamo v1.8.0](https://docs.nvidia.com/dynamo/reference/releases/v1-8-0) · [S4: Historical KVBM v0.8.1](https://docs.nvidia.com/dynamo/v-0-8-1/components/kvbm/architecture)。

[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
