# 企业 Dense Decode Roofline FAQ：Batch提高系统TPS上界，不等于单请求更快

**中文** | [English](enterprise-dense-decode-roofline-faq.en.md) · [交互 H5](../enterprise-dense-decode-roofline.html) · [容量契约](enterprise-tps-kv-capacity-contract-faq.md)

> 2026-12-21。**synthetic** 三约束与Roofline模型，`independently_reproduced=false`。没有GPU、模型或云端测量；上下界只在所声明工作/流量假设内成立。

## 1. Executive Summary

默认70B Dense、有效权重2bytes/参数、每请求KV2GiB、4GPU×80GiB、每GPU运行时12GiB、安全余量15%；假设HBM3TB/s×70%、非稀疏算力500TFLOP/s×50%、不重叠通信2ms：

| Batch | 显存可行 | 步时条件下界 | 系统TPS上界 | 单请求TPS上界 |
|---|---|---:|---:|---:|
|1| 是 |18.9223ms|52.8476|52.8476|
|16| 是 |22.7571ms|703.0769|43.9423|
|32| 是 |26.8476ms|1191.9148|37.2473|
|64| 否 |N/A|N/A|N/A|

这些是教学边界，**不是实测TPOT或Goodput**。Batch增加系统工作量与复用，但单请求每步等待也可能增长；显存不可行的点不画成零性能。

## 2. Q&A：三道约束与指标

**Q1：放得下就跑得快吗？** 不够。权重/KV、运行时与余量决定显存；HBM读流量和算力决定条件步时；真实同步、网络、队列、缓存和质量再决定用户体验。

**Q2：系统TPS与单请求速率有什么关系？** 本页假设同一步每请求产1Token：系统上界=Batch/步时，单请求上界=1/步时。投机、多Token输出、请求进入/离开和不均匀调度都需重新建模。[S1]

**Q3：Roofline能推PTU或真实$/1M吗？** 不能。资源屋顶不是已校准模型服务曲线；采购需要真实质量/SLO的Goodput、忙时/平均需求和实际成本。Sparse峰值也不能当Dense算力。[S2]

## 3. 架构：容量门禁与实测服务曲线分开

```mermaid
flowchart LR
  A["模型/精度/业务SLO"] --> M["显存：权重/KV/运行时"]
  M --> H["HBM：实际读流量"]
  H --> C["算力：Dense工作与有效峰值"]
  C --> N["拓扑/同步/通信/队列"]
  N --> G["真实Goodput/成本与云容量"]
```

本模型沿用仓库“显存、带宽、算力分别检查”的原则，但使用独立通用GiB/TB/TF输入，而不是Academy的具体GPU/模型预设或MoE联合专家读流量。[S3] 不替代现有Sizer。

## 4. 手算：单位、流量与上下界

\[
W=P\times bytes_{weight},\quad
KV_{resident}=B\times KV_{request}
\]
\[
Memory_{usable}=N(HBM(1-h)-Reserve)
\]

默认权重140GB=130.38516GiB。可用模型空间4×(80×.85−12)=224GiB。Batch16 KV32GiB，可行；Batch64 KV128GiB，加权重258.38516GiB，不可行。

定义读流量系数r，**驻留大小不一定等于实际读流量**：
\[
Bytes_{step}=W+B\,KV_{request}\,r
\]
\[
FLOPs_{step,toy}=2PB
\]
\[
t_{HBM}=\frac{Bytes_{step}}{N\,BW_{HBM}\eta_{HBM}},\quad
t_{compute}=\frac{FLOPs_{step,toy}}{N\,Peak_{Dense}\eta_{compute}}
\]
\[
t_{step,floor}=\max(t_{HBM},t_{compute})+t_{comm,no-overlap}
\]

默认Batch16读174.359738GB，有效HBM8.4TB/s →20.757112ms；计算2.24TFLOPs，有效算力1000TFLOP/s →2.24ms；加2ms通信 →22.757112ms。

\[
TPS_{system,upper}=B/t_{step,floor},\quad
TPS_{request,upper}=1/t_{step,floor}
\]

2PB只近似Dense线性工作；额外attention、激活、量化/转换、缓存复用、KV布局/复制及真实同步均未模拟。权重/KV每步全读与理想均匀切分是条件，不是任何实现的必然流量。

Roofline算术强度（每读1Byte对应多少FLOPs）与ridge：
\[
AI=FLOPs/Bytes,\quad ridge=EffectiveCompute/EffectiveHBM
\]

默认AI12.8470FLOPs/byte，ridge119.0476；在教学假设下偏HBM约束。曲线是资源假设屋顶，圆点包含通信预算并只在显存可行时出现，**不是测量点**。散点也只保留可行Batch，不代表真实Pareto前沿。

## 5. 方案比较与选型边界

| 企业业务 | 本页能帮助筛查 | 不能替代 |
|---|---|---|
| 客服对话 | Decode并发、KV与Batch的资源边界 | 用户首响应、长尾与回答质量 |
| 企业RAG | 长上下文KV带来的Decode容量约束 | Prefill/检索/重排/网络TTFT |
| 研发Copilot | 低Batch单请求速度与高Batch系统容量的区别 | 建议正确性、截止时间和实际接受率 |
| 离线批处理 | 显存可行的吞吐候选 | 完成窗口、失败重试与真实单位成本 |

| 候选 | 主要可能改善 | 同时检查 |
|---|---|---|
| 增Batch | 系统吞吐与权重复用 | KV、单请求TPOT、队列与显存 |
| 权重量化 | 权重驻留/读流量 | 实际精度、元数据、质量与转换开销 |
| 增TP/PP | 权重/KV放置与并行容量 | 复制、HBM均衡、通信/气泡与实际效率 |
| 增DP副本 | 独立请求服务能力 | 完整模型常驻、路由/缓存与故障域 |
| PD | 角色隔离与独立配置 | 双权重、KV传输、P:D比例与Goodput/GPU |

这里没有“Batch越大越好”或“峰值越高成本越低”的结论。应以实际请求长度、质量、SLO和Goodput/TCO选择。

## 6. Checklist、来源与每日雷达

- [ ] 使用实际Dense精度与非稀疏峰值口径，不混营销Sparse数据。
- [ ] 逐Rank核对全部权重、KV、激活、运行时/池和安全余量。
- [ ] 实测权重/KV读流量及复制/复用，别只用逻辑大小。
- [ ] 每步输出数、拓扑、通信重叠和队列与模型假设一致。
- [ ] 显存不可行保持N/A，不补零性能或把上界当采购吞吐。
- [ ] 用户TTFT/TPOT/E2EL、Goodput与真实费用联合验收。

每日雷达：本轮将已复核的容量/调度/精度边界连接成Roofline学习页；未宣称新测得GPU或模型性能。

[S1: vLLM metrics](https://docs.vllm.ai/en/v0.30.0/design/metrics/) · [S2: H200规格/稀疏脚注](https://www.nvidia.com/en-us/data-center/h200/) · [S3: Academy sizing](https://github.com/turbo998/ai-infra-research/blob/main/docs/h5-academy/academy-math.cjs) · [S4: vLLM optimization](https://docs.vllm.ai/en/stable/configuration/optimization/)。

[默认输入与结果](../evidence/examples.json) · [复现](../evidence/README.md)。
