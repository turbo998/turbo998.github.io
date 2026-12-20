# 企业推理 HA FAQ：12卡稳态下界不等于可承受1组故障

**中文** | [English](enterprise-serving-ha-group-capacity-faq.en.md) · [交互 H5](../enterprise-serving-ha-group-capacity.html) · [容量契约](enterprise-tps-kv-capacity-contract-faq.md)

> 2026-12-21。**synthetic** 完整独立服务组容量模型，`independently_reproduced=false`。不模拟故障检测、年度可用性、模型性能或云端SLA。

## 1. Executive Summary

默认2QPS、8192输入/512输出Token；每完整健康组Qp8000输入TPS、Qd900输出TPS、规划水位70%、4GPU/组：

| 项目 | 默认结果 | 含义 |
|---|---:|---|
| 所需健康组 |3| 同负载两阶段容量必要条件 |
| 现配置组 |3| 12GPU稳态资源 |
| 失1组后的健康组 |2| 输入容量只够1.367QPS，不足2QPS |
| 容1组失效的条件配置 |4组/16GPU| 不等于真实高可用保证 |
| GPU教学成本 |32美元/h| 假设2美元/卡时，未计运维等 |

这是**完整独立服务组**，不是任意DP Rank。只统计故障后静态剩余容量，不保证恢复过程不中断。

## 2. Q&A：独立性与故障域

**Q1：DP=4就能失1个Rank继续服务吗？** 不一定。vLLM文档说明MoE attention-DP与专家组可能共享同步，Rank并不完全独立。[S1] 故障单元应包含模型权重/KV、通信组、前端、路由和存储依赖，而不是只按GPU或Pod数量计数。

**Q2：PDB能保证不断服务吗？** 不能。Kubernetes PDB约束部分自愿驱逐，不防止硬件、节点或网络故障；直接删除和某些更新也不由PDB限制。[S2] 它不是剩余推理容量验收工具。

**Q3：AKS控制面跨Zone就是GPU服务跨Zone吗？** 不是。Microsoft管理控制面与用户节点池是不同层；Zone-spanning/Zone-aligned/Regional放置有不同边界，具体GPU SKU、地域、配额与Zone可用性需单独验证。[S3]

## 3. 架构：从完整服务组到恢复闭环

```mermaid
flowchart LR
  B["业务质量/SLO/工作量"] --> G["完整可独立Serving组"]
  G --> D["机架/Zone/通信故障域"]
  D --> H["剩余健康组容量"]
  H --> R["检测/路由/重试/缓存恢复"]
  R --> U["用户Goodput与达标成本"]
  P["编排/Spread/PDB"] --> D
```

TP/PP可能让一个组跨多个节点，EP/Attention-DP可能让多个Rank共享专家或同步域。跨节点不等于独立，跨Zone也不自动避免共享前端、缓存Store、网关或存储故障。

## 4. 手算沙盘：N+F是条件公式

\[
N_{healthy}=\max\left(
\left\lceil\frac{\lambda I}{uQ_p}\right\rceil,
\left\lceil\frac{\lambda O}{uQ_d}\right\rceil
\right)
\]
\[
N_{configured}=N_{healthy}+F,\quad
GPU=N_{configured}\times GPU_{group}
\]

默认输入需求16384TPS，健康组输入能力5600TPS，ceil=3；输出需求1024TPS，健康组输出630TPS，ceil=2；所以需要3健康组。

容1完整组失败，配置至少4组；每组4GPU →16GPU。失败后现有3组剩2组，QPS上限：
\[
\min(2×5600/8192,\ 2×630/512)=1.3671875QPS
\]

基线12GPU，增加4GPU；假设2美元/卡时，GPU成本从24到32美元/h。未计网络、存储、平台、人力、闲置、恢复与质量成本。

**重要假设：**健康组仍具有同一服务曲线，路由已经恢复，所有组独立且模型/显存已经验证。修改每组GPU数时必须重新校准Qp/Qd，不能保持服务能力不变而宣称省卡。失效数量F应来自真实故障域/恢复目标，不是自动推导的年度故障概率。

## 5. 方案比较与TCO边界

| 候选 | 可以提供 | 必须额外验收 |
|---|---|---|
| 独立vLLM/SGLang副本 | 可独立Serving的容量候选 | 每组模型/KV/显存、路由、负载与故障域 |
| MoE attention-DP/EP部署 | 共享专家与并行性能候选 | 同步域、耦合Rank失败、完整组恢复；不能直接按Rank做N+1 |
| K8s/AKS | 编排、Spread、驱逐与恢复机制 | GPU/SKU/Zone、存储、网络与剩余容量；PDB不是故障防护罩 |
| 云端PTU/PAYGO溢出 | 不同服务容量路径 | 配额、质量/状态/数据驻留一致性，429、重试与费用 |

按同质量/SLO的**恢复后Goodput与全量TCO**比较；没有真实失效、恢复时间或服务承诺数据时，不声称99.9%/99.99%可用性。

## 6. Checklist、来源与每日雷达

- [ ] 明确定义完整组、共享同步、前端、Store与网络故障域。
- [ ] 同负载校准健康/降级容量，覆盖实际Rank与缓存状态。
- [ ] 注入节点、组、机架/Zone与共享依赖故障，测检测到恢复全过程。
- [ ] 测请求丢失、重试、缓存冷启动、限流、质量和Goodput。
- [ ] 核对具体GPU/SKU/地域/Zone与配额；不从控制面HA推GPU服务HA。

每日雷达：本轮核验vLLM的独立副本与耦合MoE-DP边界、Kubernetes PDB限制及AKS节点放置，属于架构/可靠性研究，不是新模型Benchmark。

[S1: vLLM DP](https://docs.vllm.ai/en/stable/serving/data_parallel_deployment/) · [S2: Kubernetes disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) · [S3: AKS zones](https://learn.microsoft.com/en-us/azure/aks/reliability-availability-zones-configure)。

**来源置信：**控制面/节点池/PDB定义有直接官方依据；本企业GPU放置、容量、费用与SLO未验证。**2026-12-21复核**，采购前按厂商现行文档与[Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)确认。

[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
