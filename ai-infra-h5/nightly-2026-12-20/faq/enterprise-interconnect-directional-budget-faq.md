# 企业互联预算 FAQ：3TB/s双向NVLink对400Gb/s链路不是60倍应用提速

**中文** | [English](enterprise-interconnect-directional-budget-faq.en.md) · [交互 H5](../enterprise-interconnect-directional-budget.html) · [多轨预算](enterprise-multirail-cut-failure-budget-faq.md)

> 2026-12-21。公开规格与**synthetic**预算分开，`independently_reproduced=false`。不测GPU/NIC、不把带宽倍数当LLM性能。

## 1. Executive Summary

| 口径 | 正确处理 | 不应得出的结论 |
|---|---|---|
|400Gb/s单链路| ÷8=50GB/s单向标称 | 不是400GB/s，也不加收发 |
|3000GB/s双向aggregate| 在对称假设下拆为1500GB/s单向预算 | 不是每个peer都能并发拥有1500 |
|NVLink每GPU、PCIe路径、NIC链路| 统一单位后仍有作用域差异 | 不能直接当应用提速比 |
|预发布/初步规格| 单独标specification，实际要测 | 不证明SKU/地域可用或SLA |

NVIDIA现行NVLink页面对第六代明确写3TB/s **bidirectional**，并标注初步规格。[S1] 本页只取公开规格作单位示例；其他滑块值均是预算假设。

## 2. Q&A：方向、aggregate与延迟

**Q1：单位换完就能比较吗？** 不够。每GPU聚合带宽、单NIC路径、机柜总量、Fabric割带宽与单流实际带宽不是同一件事。发送/接收双向总量也不等于单向可用量。

**Q2：900/1800/3000这些数字是否就是我的GPU性能？** 不是。官网按代际列每GPU标称NVLink带宽，方向、形态、拓扑和交付状态需按对应资料确认。[S1] H200官网的141GB/4.8TB/s内存规格也不能与Rubin链路拼成一个真实SKU。[S2]

**Q3：GPUDirect是不是没有延迟？** 不是。减少Host staging不免除PCIe/NIC/网络、注册/握手、拥塞、调度与目标等待。这里未测固定传输延迟，**不把未知填成0实测**。图表仅给payload序列化下界。

## 3. 架构：三类带宽不是同一层

```mermaid
flowchart LR
  M["GPU HBM：权重/KV读取"] --> U["NVLink/NVSwitch：Scale-Up"]
  M --> P["GPU/NIC/Host PCIe路径"]
  P --> N["NIC链路/多轨"]
  N --> F["IB/RoCE Fabric割带宽"]
  F --> D["目标NIC/GPU"]
  U --> S["TP/EP/collective工作量"]
  D --> S
```

NVIDIA参考架构区分计算、CPU融合与管理网络；Rail映射和交换拓扑也要联合验证。[S3] 同消息/并发/端点的受控测试，才能区分GPU/NIC/PCIe、轨与Fabric瓶颈。[S4]

## 4. 手算：归一方向后仍不能声称提速

本例假设NVLink双向3000GB/s、PCIe双向128GB/s、1条400Gb/sNIC路径、统一效率70%、有效端点上限1000GB/s、payload4GiB：

\[
B_{NVLink,oneway}=3000/2=1500GB/s
\]
\[
B_{PCIe,oneway}=128/2=64GB/s,\quad
B_{NIC,oneway}=400/8=50GB/s
\]

PCIeGen5的128GB/s总量与64GB/s每方向有NVIDIA历史架构资料支持。[S5] 对称拆分只适用于所声明的双向总量，不能凭名字一概除2。

\[
B_{usable,toy}=\min(B_{oneway}\eta,B_{endpoint})
\]
\[
T_{serialize,floor}=4×2^{30}/(B_{usable,toy}×10^9)
\]

| 示意路径 | 单向标称GB/s | 假设可用GB/s | 序列化下界 |
|---|---:|---:|---:|
|NVLinkaggregate|1500|1000|4.29497ms|
|PCIe路径|64|44.8|95.86981ms|
|NIC路径|50|35|122.71335ms|

方向不兼容的原始3000/50=60；对称单向标称比1500/50=30；加效率/端点后1000/35≈28.57。**三个都不是应用加速比。**

模型假设所有aggregate可分配给该流、NIC路径可聚合；真实单流、peer数量、共享PCIe/NUMA、割带宽、协议、collective与拥塞都可能更低。跨产品参考数值并非实际硬件配置。

## 5. 选型与TCO决策矩阵

| 决策 | 应该验证 | 成本边界 |
|---|---|---|
| Scale-Up TP/EP域 | 实际peer/collective、拓扑与组大小 | GPU/交换/机柜、故障域与供电 |
| PCIe/GPUDirect路径 | GPU/NIC/NUMA、共享与staging | 服务器/NIC、资源占用与运维 |
| IB/RoCE Scale-Out | 单轨/多轨、Fabric割带宽、共享、P99 | 端口/光模块、交换、隔离与NetOps |
| 更大aggregate | 是否当前瓶颈真在互联 | 不在瓶颈的升级可能只增加费用 |

采购按同模型/质量/SLO的Goodput/GPU与总成本，不按硬件宣传页带宽除法选型。HBM吞吐、GPU互联、RDMA和用户TPS/TPOT分开。

## 6. Checklist、来源与每日能力雷达

- [ ] 标每GPU/端口/节点/机柜/割带宽，bit/byte、GB/GiB与方向。
- [ ] 区分published specification、假设与measured，确认实际SKU/形态。
- [ ] 同消息/并发测试单流、aggregate、collective与尾部。
- [ ] 把共享PCIe/NUMA、端点、轨和Fabric纳入预算。
- [ ] 不从初步规格推地域/库存/SLA，不把带宽比推模型提速。

每日雷达：现行NVLink页面包含第六代3TB/s双向及NVLink Fusion的规模化设计，但标初步规格；本轮未验证生产交付或实际应用性能。

[S1: NVLink specifications](https://www.nvidia.com/en-us/data-center/nvlink/) · [S2: H200 specifications](https://www.nvidia.com/en-us/data-center/h200/) · [S3: NVL72 topology](https://docs.nvidia.com/reference-architectures/nvl72-ai-factory/networking-physical-topologies) · [S4: Triage](https://networking-docs.nvidia.com/connnectxtriageguide/performance-topology-and-gpu-direct-triage) · [S5: Hopper interconnect](https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/)。

[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
