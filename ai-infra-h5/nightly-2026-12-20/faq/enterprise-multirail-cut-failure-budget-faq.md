# 企业智算网络 FAQ：Rail-Optimized与Fat-Tree不是二选一

**中文** | [English](enterprise-multirail-cut-failure-budget-faq.en.md) · [交互 H5](../enterprise-multirail-cut-failure-budget.html)

> 2026-12-21。**synthetic** 割带宽/故障教学，`independently_reproduced=false`；不模拟实际重路由、交换机排队或NIC性能。

## 1. Executive Summary

Rail描述GPU/NIC流量组织与亲和；Fat-Tree/Clos描述交换连接和割带宽。NVIDIA现行参考架构**同时使用**rail-optimized与non-blocking fat-tree。[S1]

假设4轨，每轨400Gb/s、70%有效效率，Fabric割带宽100GB/s，端点路径128GB/s，平均需求80GB/s：

| 场景 | 轨合计GB/s | 可用GB/s | 80GB/s需求 |
|---|---:|---:|---|
| 健康 |140|100| 有严格余量 |
| 失1轨，假设可重路由 |105|100| 仍有余量 |
| 失2轨，假设可重路由 |70|70| 不足 |
| 无可用轨或不具备故障重路由 | 按残余物理轨计算 |0服务可用容量| 路径明确不完整，传输时间N/A |

这里的0服务容量来自**明确的路径完整性模型**，不是把未知测量填零。残余物理带宽与受影响服务可达性是不同问题。

## 2. Q&A：拓扑、带宽与协议

**Q1：Rail-Optimized会替代Fat-Tree吗？** 不会。Rail组织可放在leaf-spine/fat-tree上。先决定GPU/NIC亲和与工作量映射，再决定交换拓扑、超售和故障域；它们不是同一维度。

**Q2：四个400G端口就是200GB/s吗？** 只有标称单向端口合计是200GB/s；效率、源/目标PCIe、轨可达性、Fabric割带宽和共享流量都会限制实际有效路径。不要相加发送/接收全双工带宽。

**Q3：有残余轨就保证服务恢复吗？** 不保证。需要故障检测、流量重新分布、Rank/请求映射和端点可达。某些GPU仅能用指定轨；aggregate健康不能证明它的请求可达。

## 3. 架构：多维度联合选择

```mermaid
flowchart LR
  G["GPU/NIC/NUMA亲和"] --> R["Rail组织与映射"]
  R --> F["Leaf-Spine/Fat-Tree/Clos"]
  F --> D["目标NIC/GPU路径"]
  D --> S["用户SLO/Goodput"]
  H["故障域/重路由/共享流量"] --> R
  H --> F
```

Scale-Up NVLink/NVSwitch为高频TP提供候选交互域；Scale-Out IB/RoCE承载跨节点通信与KV。协议名字本身不能证明同负载的有效带宽或P99。

NVIDIA参考架构还区分计算、CPU融合与OOB管理网络；多Plane、Rail与多个端口不是可以不经核验互换的词。[S1] 对RoCE应关注拥塞/流控与隔离；对IB也需核验物理路径、错误、映射及共享负载。不要在未确定瓶颈前盲目调整参数。[S2]

## 4. 手算沙盘

\[
B_{rail,eff}=R_{Gb/s}/8\times\eta
\]
\[
B_{potential}=\min((N-F)B_{rail,eff},B_{fabric},B_{endpoint})
\]

默认每轨35GB/s。健康140→受Fabric限制100；失1轨105→仍100；失2轨70→70。

若假设存在完整重路由路径，则 \(B_{usable}=B_{potential}\)；无存活轨或故障后无重路由，模型明确标路径不完整。

\[
T_{payload,floor}=Payload_{GiB}\times2^{30}/(B_{usable}\times10^9)
\]

4GiB默认100GB/s →42.9497ms；失2轨70GB/s →61.3567ms。没有完整路径时**N/A**。严格余量检查为Demand&lt;Usable；这些只是必要条件，不含队列、恢复时间或P99。

**不要用AllReduce `busbw`替代这个点对点割带宽。** `algbw=S/t`与collective归一化的适用范围见[并行通信专题](enterprise-parallel-communication-budget-faq.md)。

## 5. 选型与TCO决策矩阵

| 决策维度 | 候选 | 主要验收/成本 |
|---|---|---|
| Rail组织 | GPU/NIC/Rank亲和、可聚合映射 | 每轨吞吐、热点、失效后可达；端口/光模块成本 |
| Fabric拓扑 | Leaf-Spine/Fat-Tree/Clos | 割带宽、超售、共享流量、路径与交换机成本 |
| Scale-Out协议 | IB或RoCEv2 | 同工作量下有效带宽/P99、运维、隔离与供应链 |
| 冗余 | 多Plane/多轨/备选端点 | 实际故障检测/恢复，可能存在不同故障域与恢复主体 |

瓶颈在Fabric时，增轨可能只增加成本、不改善端到端性能；瓶颈在端点时，增交换机同样可能无效。先按实测瓶颈与失败预算规划，再比较全量TCO，不引用固定协议“更快多少”结论。

## 6. Checklist、官方依据与每日雷达

- [ ] 同工作量记录aggregate、每GPU/NIC/轨、消息大小与时间窗口。
- [ ] 核对PCIe/NUMA、端点可达、Rail映射、Fabric割带宽与超售。
- [ ] 测单轨故障、双轨故障、重路由、检测/恢复及并发共享负载。
- [ ] 区分点对点、collective与用户请求指标；不把理论传输下界当P99。
- [ ] 比较IB/RoCE时保留相同容量、拓扑、负载、隔离和成本口径。

每日雷达：本轮核验现行NVL72网络参考架构中**Rail与Fat-Tree可组合**的设计，不宣称今日新增产品或实测性能。

[S1: NVIDIA physical topologies](https://docs.nvidia.com/reference-architectures/nvl72-ai-factory/networking-physical-topologies) · [S2: Performance/topology triage](https://networking-docs.nvidia.com/connnectxtriageguide/performance-topology-and-gpu-direct-triage)。

[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
