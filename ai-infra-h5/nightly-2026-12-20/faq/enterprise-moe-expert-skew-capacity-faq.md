# 企业 MoE FAQ：EP增加不保证热点专家负载线性下降

**中文** | [English](enterprise-moe-expert-skew-capacity-faq.en.md) · [交互 H5](../enterprise-moe-expert-skew-capacity.html) · [量化容量](enterprise-quantization-effective-capacity-faq.md)

> 2026-12-21。**synthetic** 单MoE层路由/复制模型，`independently_reproduced=false`；8专家示意不是DeepSeek配置，不测LLM TPS/TPOT。

## 1. Executive Summary

默认1024Token、8逻辑专家、每Token选2个不同专家；指定专家占50%分配，每物理副本512assignments/s，每专家Payload10GiB：

| 指定专家副本 | 物理专家总数 | Payload容量 | 理想专家计算 | 单层Token容量上限 |
|---|---:|---:|---:|---:|
|1|8|80GiB|2000ms|512tokens/s|
|2|9|90GiB|1000ms|1024tokens/s|
|4|11|110GiB|500ms|2048tokens/s|
|8|15|150GiB|285.71ms|3584tokens/s|

更多副本会增加驻留；其他专家或网络成为瓶颈后，不再线性改善。所有数据是教学模型，**不是DeepSeek吞吐或完整模型显存**。

## 2. Q&A：参数、专家与并行域

**Q1：激活37B就只需放37B权重吗？** 不可以。DeepSeek-V3官方区分671B主模型与每Token37B激活，并说明模型artifact可能另含14BMTP模块。[S1] 需要按**实际全部载入权重**、精度、元数据、专家副本、KV和运行时定容。

**Q2：增加EP或复制专家总会提速吗？** 不保证。热点负载、其他专家、All-to-All、共享同步、KV与attention都可能限制。复制同一专家不增加逻辑模型参数，但增加物理驻留和路由/通信成本。

**Q3：DP×EP就是GPU数量吗？** 不能直接相乘。vLLM文档中专家组EP=TP×DP，attention采用另一种分组。[S2] SGLang还有自己的EP/TP/backend边界。[S3] 同名参数不自动跨引擎等价。

## 3. 架构：逻辑路由与物理放置分开

```mermaid
flowchart LR
  T["Token / distinct top-k"] --> L["逻辑专家分配"]
  L --> P["EP Rank / 热点物理副本"]
  P --> N["All-to-All / 网络与同步"]
  N --> C["专家计算 / Combine"]
  C --> A["其余模型层 / KV / attention"]
  A --> S["用户SLO与达标成本"]
```

本页只模型化一个MoE层，不包含全模型attention、全部层数、KV或实际集合通信。8专家、top-k2和10GiB/专家均为示意，不是DeepSeek-V3路由或参数分解。

## 4. 手算：偏斜、distinct top-k与容量

T个Token、E逻辑专家、top-k K、指定专家分配比例h、r副本、每副本服务能力C：
\[
Assignments=TK,\quad A_{designated}=TKh
\]
\[
A_{other/perExpert}=TK(1-h)/(E-1)
\]
\[
T_{compute,toy}=\max(A_{designated}/r,\ A_{other/perExpert})/C
\]

默认2048分配，指定专家1024，其他每专家146.2857。r=1时2s；r=2时1s；r=8时指定副本各128，但其他专家146.2857成为瓶颈，计算约.2857s。

每Token选择**不同逻辑专家**，所以任何专家最多收到T次分配：
\[
h\le1/K,\quad (1-h)/(E-1)\le1/K
\]

H5不接受无法实现的边际比例；例如K=E时必须均匀。这里是期望分配，非整数实机路由日志。

单层服务容量上限：
\[
TPS_{layer}\le\frac1K\min\left(rC/h,\ (E-1)C/(1-h)\right)
\]
无流量的约束不参与最小值。再取网络约束；但依然**不是LLM输出TPS**。

通信只估算示意payload：Dispatch+Combine为 \(2TK×hiddenWidth×bytes×remoteFraction\)。默认4096维、2bytes、50%远端 →16MiB，25GB/s序列化下界.6711ms。未计控制、复制、拥塞、同步与重叠，不能拿来预测All-to-All P99。

物理Payload容量 \((E-1+r)×ExpertGiB\)。这不包含共享权重、attention、KV、元数据和完整模型其他专家/层。

## 5. 方案比较与可验证部署候选

| 对象 | 候选/官方依据 | 必须保留的边界 |
|---|---|---|
| Dense70B/405B | TP/PP，再按Goodput加DP | 权重/KV先放得下；机内/跨域通信和质量SLO |
| V3-0324 | vLLM文档单8GPUH200/H20例：TP1、attention-DP8、EP8 | 这是指定模型/版本的文档候选，不是普适最优；GPU总8，不是DP×EP=64 |
| MoE热点 | EP放置、专家复制/均衡候选 | 真实路由、复制空间、同步、网络和attention |
| vLLM vs SGLang | 按各自模型/平台/并行/backend组合选择 | 不复制参数数字；固定版本后测同质量Goodput/GPU与TCO |

V3原始README的671B/14BMTP计数与V3-0324部署例来自不同资料，必须按实际checkpoint和运行配置核验，不能直接拼接成任何版本的保证。

TCO包括完整常驻权重、热点副本、网络、平台、低负载碎片及质量验收；不按激活参数比例推GPU卡数，也不把本层TPS作为全系统收益。

## 6. Checklist、来源与每日雷达

- [ ] checkpoint确认主模型、可选MTP、shared/专家、精度与元数据。
- [ ] 采集真实distinct top-k分配、偏斜、Rank映射和复制量。
- [ ] 分开attention-DP/TP与专家EP、完整服务组和同步故障域。
- [ ] 测实际All-to-All、KV、队列、P99、质量与Goodput。
- [ ] 模型/代码许可证分开核验；本专题不下载权重。

每日雷达：本轮核验vLLM/SGLang的EP分组与弹性通信文档，以及DeepSeek的主模型/MTP容量边界。不复制上游评测表或提速数字。

[S1: DeepSeek-V3](https://github.com/deepseek-ai/DeepSeek-V3) · [S2: vLLM EP](https://docs.vllm.ai/en/stable/serving/expert_parallel_deployment/) · [S3: SGLang EP](https://docs.sglang.io/docs/advanced_features/expert_parallelism.md) · [S4: vLLM DP](https://docs.vllm.ai/en/stable/serving/data_parallel_deployment/)。

[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
