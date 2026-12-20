# 企业RAG FAQ：4路检索放大搜索QPS，不自动放大最终模型TPM

**中文** | [English](enterprise-rag-fanout-search-budget-faq.en.md) · [交互H5](../enterprise-rag-fanout-search-budget.html) · [Agent调用放大](enterprise-agent-call-amplification-faq.md)

> 2026-12-21。**synthetic** 检索/重排/模型工作量教学，`independently_reproduced=false`。没有搜索、模型、GPU或云端测量；所有价格是假设。H5中的SU/CU数值不是实际SKU/meter。

## 1. Executive Summary

企业知识助手与客服RAG有三套不同容量：搜索请求、重排文档、最终模型Token。不要用“搜索分支×Partition×Replica”当查询性能，也不要把搜索Fanout直接乘到模型TPM。

| 默认假设：2业务QPS、4次外部搜索 | 手算结果 |
|---|---:|
| 搜索需求 | 8 QPS |
| 20候选/搜索、移除25%重复 | 80原始→60唯一候选 |
| 重排文档需求 | 120 docs/s |
| 1024基础+8上下文块×256Token | 3072模型输入/请求 |
| 一次模型回答输入/输出TPM | 368,640 / 61,440 |
| 2Replica×3Partition | 6 SU，**不是6倍QPS** |
| 确定性100ms子查询 | 并行TTFT0.96s / 串行1.26s |

这是固定工作量假设；TopK改变模型输入，不产生Recall/回答质量测量。搜索并行不减少外部请求数。

## 2. Q&A：明确检索与模型边界

**Q1：4路检索等于4次模型调用吗？** 不等于。本页明确4次外部检索、一次最终模型回答；查询改写、Agentic retrieval内部模型与多Agent调用需按真实Trace另计。[S1/S2]

**Q2：Hybrid keyword/vector内部执行算两次外部请求吗？** 不能机械照搬。本页Fanout专指应用发送的外部请求，不是内部Hybrid分支或Shard数量。费用meter可能反映内部工作，必须分别核验。[S3]

**Q3：Replica×Partition为何不等于吞吐？** SU是Dedicated计价/配置单位。Replica提供完整查询副本；Partition提供索引切片/存储与索引能力。实际查询会触及分片，增加Partition需重校准完整配置；不能再把已校准每ReplicaQPS乘Partition。[S1]

## 3. 端到端架构：保留身份与数据权限

```mermaid
flowchart LR
  U["企业身份 / 业务SLO"] --> G["Gateway / 准入"]
  G --> P["准备 / query embedding"]
  P --> Q["外部检索fanout"]
  Q --> D["授权候选去重"]
  D --> R["重排Worker"]
  R --> C["上下文Token预算"]
  C --> M["一次最终模型调用"]
  M --> V["用户回答 / quality / Trace"]
```

授权过滤必须在候选数据暴露前落实；不要为缩短时延删除必需权限过滤。通过查询/索引设计、字段选择、私网/出站路径与完整配置校准解决性能问题。[S2/S4]

Search、重排CPU/GPU、最终模型API/GPU、状态/网关分别扩容与观测。Qdrant Cloud负责管理分片再平衡/复制；自管新增节点不会自动完成数据再平衡与复制。[S5]

## 4. 手算：上下文、容量、时延与费用

\[
QPS_{search}=\lambda F,\quad
C_{raw}=F C_{query},\quad
C_{unique}=C_{raw}-\lfloor C_{raw}d\rfloor
\]
\[
I=I_{base}+K_{context}T_{chunk},\quad TPM_{input}=60\lambda I
\]

默认60唯一候选，取8块，输入3072Token；不是把4路全部候选直接塞上下文。固定去重比例仅教学，不预测真实重复分布。

Dedicated假设每Replica在**完整3Partition配置**下校准10QPS，70%水位，2Replica→14QPS预算；8QPS满足。300GiB单份索引、100GiB/Partition→3Partition满足。`SU=2×3=6`满足填写的36SU预算，但**不证明SKU组合、HA或实际SLA**。

重排固定20ms+60docs/(1000docs/s)=80ms；1Worker、2QPS→16%服务水位。这里是确定性均匀服务，未建队列/批处理或真实GPU吞吐。

假设准备150ms、应用30ms、模型TTFT600ms：

\[
TTFT_{parallel}=.15+.10+.08+.03+.60=.96s
\]
\[
TTFT_{serial}=.15+4(.10)+.08+.03+.60=1.26s
\]

输出512Token、40msTPOT→并行E2EL21.4s，平均业务在途42.8。搜索平均在途`8QPS×.1s=.8`，串行/并行一样；用户关键路径不同。真实并行分支P99不能用几个边际P99取max。

H5在索引、上下文、SU、搜索或重排预算失败时保持时延N/A，不伪造低延迟。输入TopK32→9216Token超过8192预算。推理GPU只按独立假设混部TPS算候选，不是托管Search硬件或显存/HA验收。

**计价模板**：Dedicated假设`6SU×$0.5/SU-hour=$3/h`；Serverless独立假设`4CU-hour/h×$1/CU-hour`，300GiB转换322.123GB，以$0.1/GB-month、720h/月计storage≈$0.04474/h。**不能从6SU推4CU**。

模型PAYGO假设$2/1M输入、$8/1M输出，另1重排Worker×$2/h及其余$12/h，得到Dedicated情景$90.728/h、Serverless模板$91.77274/h。只演示费用维度；Serverless容量/私网/任务质量未验收，不可据此选冠军。真实模型改写、语义重排、Embedding、网络、摄取/存储、日志与运维不得漏项。

## 5. Dedicated、Serverless与自管检索选型

| 候选 | 适用边界 | 关键门禁 |
|---|---|---|
| Foundry IQ Dedicated | 稳定负载、显式R/P容量与专用网络需求 | 实际tier/创建时间/合法组合、混合索引查询、完整每Replica性能 |
| Foundry IQ Serverless | 变化/间歇负载、以CU和索引存储优化费用 | 无R/P/SU配置；不支持与Dedicated迁移；private indexer/outbound shared private link限制 |
| Qdrant Cloud | 希望托管分片/复制与向量平台运维 | 真实权限、查询/过滤、复制/故障、费用与企业任务质量 |
| 自管Qdrant/K8s | 数据/资源控制权且具备数据库运维 | 分片再平衡、复制、备份/恢复、网络、值守及模型侧成本 |

**每日能力雷达**：Microsoft 2026-12-18更新的tier文档区分Dedicated SU与Serverless CU，并明确Serverless不能迁移至/来自其他tier、无private indexer执行/outbound shared private links。NSP不创造私有连通；入站private endpoint另核验。[S2]

Serverless计费自2026-09-13开始；索引最后访问后保持活跃10分钟，inactive无最低compute收费但storage持续。服务内部编排/查询与外部模型/语义排名meter不同。[S3] 这些是本日核验的既有事实，非“今晚新发布”或已验证报价。

## 6. Checklist与来源

- [ ] 分开外部检索请求、内部Hybrid/Shard与模型调用。
- [ ] 保留企业授权过滤，按任务实测去重/重排/上下文质量。
- [ ] 每ReplicaQPS对应完整Partition、索引、过滤与混合负载配置。
- [ ] 分别检查索引、SU、上下文、重排与模型容量/队列。
- [ ] 用同请求Trace验收并行最大分支、取消/超时与用户联合SLO。
- [ ] 独立获取SU/CU实际meter与报价，计入storage/idle-active尾部及外部费用。
- [ ] 核对tier、地域、私网/摄取、HA与迁移限制，不从合成费用做采购。

[S1 Capacity](https://learn.microsoft.com/en-us/azure/search/search-capacity-planning) · [S2 Tier](https://learn.microsoft.com/en-us/azure/search/search-sku-tier) · [S3 Serverless费用](https://learn.microsoft.com/en-us/azure/search/serverless-cost-optimization) · [S4 Performance](https://learn.microsoft.com/en-us/azure/search/search-performance-tips) · [S5 Qdrant](https://qdrant.tech/documentation/scaling/distributed_deployment/)。

来源核验2026-12-21；功能、region与价格会变化，采购前核验实际版本/报价。[默认输入/输出](../evidence/examples.json) · [复现](../evidence/README.md)。
