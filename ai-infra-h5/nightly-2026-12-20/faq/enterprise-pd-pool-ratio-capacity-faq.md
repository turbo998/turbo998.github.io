# 企业 P:D 池规划 FAQ：输入与输出需求分别决定 Worker 数

**中文** | [English](enterprise-pd-pool-ratio-capacity-faq.en.md) · [交互 H5](../enterprise-pd-pool-ratio-capacity.html)

> 2026-12-20。**synthetic** 整数容量教学，`independently_reproduced=false`；不是 Dynamo Planner 实现、模型实测或生产 SLA。

## 1. Executive Summary

假设2QPS、8192输入/512输出Token；每P Worker16000输入TPS，每D Worker2000输出TPS，规划水位70%，P/D Worker各4GPU：

| 项目 | 默认结果 | 限制 |
|---|---:|---|
| Prefill Worker |2| 输入需求16384TPS |
| Decode Worker |1| 输出需求1024TPS |
| GPU |12| 两角色各4卡；不是显存/拓扑下界 |
| GPU教学成本 |24美元/h| 假设2美元/卡时，未计运维 |
| KV网络需求 |5.369GB/s| 假设327680bytes/输入Token |

这是**预算必要条件**，不是用户TTFT/TPOT或Goodput已达标。

## 2. Q&A：比例为什么随业务改变？

**Q1：全天固定P:D可以吗？** 长输入RAG与长输出推理的瓶颈不同；输入/输出长度、命中、质量约束及到达率变化时，应重新校准角色服务曲线，而非只沿用昨天的比例。

**Q2：Worker比等于GPU比吗？** 只有两角色每Worker卡数相同时才成比例。例如2P×4卡、1D×8卡，总卡比1:1，而Worker比2:1。

**Q3：低负载PD一定节省卡吗？** 不是。至少1P+1D仍持有两份模型与运行时；冷启动、低负载碎片和KV协调可能让混部更合适。

## 3. 架构：容量控制面与KV数据面分开

```mermaid
flowchart LR
  A["输入/输出工作量"] --> P["P角色性能模型"]
  A --> D["D角色性能模型"]
  P --> C["整数Worker与GPU预算"]
  D --> C
  C --> K["KV传输/目标驻留"]
  K --> S["用户SLO与达标成本"]
```

Dynamo v1.8.0文档将角色性能模型与实际部署配置对应，运行时缓存命中与投机接受长度由有效观察提供；未观察前不凭空给予缓存折扣。[S1] 本页不模拟预测、扩缩容时序或模型暖机。

## 4. 手算沙盘

\[
P=\left\lceil\frac{\lambda I}{uQ_p}\right\rceil,\quad
D=\left\lceil\frac{\lambda O}{uQ_d}\right\rceil
\]
\[
GPU=P\,g_p+D\,g_d,\quad
B_{KV}=\lambda I\,bytes_{KV/token}
\]

默认P=ceil(16384/11200)=2，D=ceil(1024/1400)=1，总GPU12。Worker数是独立角色规划；不能与混部副本公式混用。

理想可持续QPS上限取P、D与网络三个标量容量之最小：
\[
\lambda_{ceiling}=\min(PuQ_p/I,DuQ_d/O,B_{eff}/(I\,bytes_{KV/token}))
\]

它未包含尾部队列、突发、接收端等待、显存或角色重平衡。网络水位低也不证明P99传输安全。H5用16K/256、8K/512、1K/2048三个明确教学业务形状比较整数P:D，不引用实测百分比。

## 5. 选型矩阵

| 场景 | 候选 | 主要验收 |
|---|---|---|
| 短输入、低QPS | 混部+Chunked Prefill基线 | 低负载成本、冷启动、P99 |
| 长输入、交互输出 | P/D独立拓扑与角色比 | TTFT、KV传输、目标驻留 |
| 长输出推理 | 增加D角色能力与KV容量 | TPOT、输出预算、长尾 |
| 需求变化快 | 带预测/反馈的已校准Planner候选 | 指标缺失、冷启动、扩缩容稳定性、HA |

vLLM/SGLang执行模型与调度，Dynamo编排与规划，Mooncake/NIXL承担KV路径；不是同一层互相替代。[S1–S3]

## 6. Checklist与每日雷达

- [ ] 固定每角色模型、精度、TP/PP、硬件、KV布局和工作量。
- [ ] 校准角色吞吐和实际每Worker GPU，分别上取整。
- [ ] 检查显存、KV网络、TTFT/TPOT、取消、故障域及HA余量。
- [ ] 计入两份常驻模型、低负载碎片、冷启动和运维，不只比较GPU卡时。

每日雷达：本轮核验Dynamo **v1.8.0** 的角色性能模型与配置对应规则；不是新的性能测量，不能直接用Planner文档作为采购容量保证。

[S1: Dynamo Planner](https://docs.nvidia.com/dynamo/v1.8.0/knowledge-base/modular-components/planner/planner-guide) · [S2: vLLM PD](https://docs.vllm.ai/en/stable/features/disagg_prefill/) · [S3: SGLang PD](https://docs.sglang.io/docs/advanced_features/pd_disaggregation)。

[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
