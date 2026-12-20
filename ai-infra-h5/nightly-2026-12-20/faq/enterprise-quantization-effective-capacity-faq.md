# 企业量化容量 FAQ：INT4不等于总权重恰好4bit/参数

**中文** | [English](enterprise-quantization-effective-capacity-faq.en.md) · [交互 H5](../enterprise-quantization-effective-capacity.html) · [达标成本](enterprise-paygo-reserved-goodput-cost-faq.md)

> 2026-12-21。**synthetic** 权重容量模型，`independently_reproduced=false`；没有量化模型运行、质量评测或性能测量。不涉及底层算子、内核或框架源码。

## 1. Executive Summary

70B总参数、2%保留16bit、其余W4、128参数/组、每组2bytes scale+2bytes zero、40GiB KV基线：

| 项目 | 默认教学值 | 解释 |
|---|---:|---|
| 权重Payload |34.5521GiB| 包含保留16bit权重 |
| 分组元数据 |1.9965GiB| 理想全模型分组，不含逐矩阵对齐 |
| 权重总量 |36.5486GiB| 不是70B×0.5bytes的精确值 |
| 平均有效位宽 |4.485bit/总参数| 元数据与未量化权重进入分母 |
| 理想显存GPU下界 |2| 80GiB/卡、12GiB预留、15%安全、40GiB KV |

这里的W4/W8是**相同通用元数据假设的教学行**，不代表某AWQ、GPTQ或FP8检查点实际布局。2卡不是TP推荐，更不保证质量或性能。

## 2. Q&A：量化标签为何不够？

**Q1：INT4显存为何不一定缩到BF16的1/4？** 分组scale、zero、未量化embedding/输出层、打包、对齐、分片复制与运行时都占空间。实际应从检查点与逐Rank驻留确认有效字节，而不是只读取量化名称。

**Q2：W4权重是不是意味着KV与通信也变成4bit？** 不是。权重、激活、KV与TP/EP通信各有精度与布局；All-to-All不会因为权重变小就自动按同倍数缩减。页面KV只独立按元素字节缩放。

**Q3：MoE只用激活参数算显存吗？** 不可以。671B等MoE仍需按总权重与实际专家副本/放置算常驻容量；激活路径影响计算和通信，但不会让其余专家权重消失。

## 3. 架构：容量门禁与质量门禁分开

```mermaid
flowchart LR
  M["模型总权重/检查点"] --> W["Payload+元数据+未量化层"]
  W --> K["KV/激活/运行时/复制"]
  K --> G["逐Rank显存与并行拓扑"]
  G --> Q["业务质量与安全/合规"]
  Q --> S["P99/Goodput/达标成本"]
```

vLLM与SGLang官方文档均按方法、模型与平台说明量化支持。[S1–S2] 同一格式标签不证明两个引擎或平台具有相同能力；还需确认实际权重/激活方案与运行配置，避免用计划精度替代实际精度。

## 4. 手算：有效字节与独立KV

总参数P，保留16bit比例f，量化Payload位宽b，理想组大小g，每组scale/zero字节s/z：

\[
Q=P(1-f),\quad N_{group}=\lceil Q/g\rceil
\]
\[
W_{payload}=Qb/8+(P-Q)×2,\quad
W_{meta}=N_{group}(s+z)
\]
\[
b_{effective}=8(W_{payload}+W_{meta})/P
\]

默认Q=68.6B，组数535,937,500，Payload37.1GB，元数据2.14375GB，总39.24375GB=36.54859GiB；平均4.485bits。

KV用独立基线与精度假设：
\[
K=K_{BF16}\,bytes_{KV}/2
\]
\[
N_{GPU,ideal}=
\left\lceil\frac{W_{GiB}+K}{HBM(1-h)-Reserve}\right\rceil
\]

默认每卡可用80×.85−12=56GiB。W4+KV=76.5486GiB →2卡；W8通用行108.4930GiB →2卡；BF16基线170.3852GiB →4卡。**离散卡数会让显存节省不等于同倍数省卡。**

KV压缩模型未计scale、块对齐或额外状态。组数按全模型近似；逐矩阵/逐Rank对齐和复制可能增加实际占用。W16基线未添加量化元数据。

## 5. 方案选型与TCO边界

| 候选 | 适合先验证的目标 | 关键门禁 |
|---|---|---|
| BF16基线 | 质量/兼容基线、容量充足 | 显存、模型架构与SLO仍需校准 |
| FP8/W8候选 | 减小权重、硬件/引擎支持的低精度路径 | 实际权重/激活格式、KV、质量与负载 |
| INT4/W4候选 | 权重容量受限的私有部署 | 分组元数据、未量化层、质量、转换/运行开销 |
| MoE 671B | 总权重放置与专家并行候选 | 专家副本、负载倾斜、跨机通信与KV布局 |

采购看**同质量/SLO下Goodput/GPU与总成本**。不按位宽比例推TPOT、TPS或卡时成本；量化校准、模型转换、运维与质量回归也要进入TCO。核验每个引擎/版本/平台组合，不能从一个官方表推广到所有平台。

## 6. Checklist、来源与每日雷达

- [ ] 检查点确认Payload、scale/zero、未量化层与对齐，而非只读标签。
- [ ] 逐Rank核验权重、KV、激活、图执行池、复制与余量。
- [ ] 权重、激活、KV、通信精度独立确认；MoE按总权重算显存。
- [ ] 用真实任务质量、长上下文、P99、Goodput和成本验收。
- [ ] 保存版本/硬件/格式组合，迁移后重新校准。

每日雷达：本轮复核vLLM/SGLang活文档中的格式和实际部署方案边界。**这是兼容性/容量研究，不是新的模型性能Benchmark**，未复现的提速或质量结论不进入图表。

[S1: vLLM quantization](https://docs.vllm.ai/en/stable/features/quantization/) · [S2: SGLang quantization](https://docs.sglang.io/docs/advanced_features/quantization.md)。

[默认输入与结果](../evidence/examples.json) · [复现](../evidence/README.md)。
