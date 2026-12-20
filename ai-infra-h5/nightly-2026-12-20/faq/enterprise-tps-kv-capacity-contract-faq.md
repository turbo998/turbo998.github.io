# 企业推理容量契约 FAQ：1,024 系统 TPS，不等于单请求 1,024 TPS

**中文** | [English](enterprise-tps-kv-capacity-contract-faq.en.md) · [交互 H5](../enterprise-tps-kv-capacity-contract.html) · [PD 网络预算](enterprise-pd-transfer-budget-faq.md) · [成本拐点](enterprise-paygo-reserved-goodput-cost-faq.md)

> 2026-12-20 复核。本文是原创架构决策与 **synthetic 教学算例**，`independently_reproduced=false`；没有实机模型性能测量。GPU、带宽与吞吐数值均是明确假设，不是厂商承诺。

## Executive Summary：3 分钟先记住三件事

| 结论 | 默认算例 | 架构含义 |
|---|---|---|
| 单请求速度与系统吞吐分开 | TPOT 40 ms → Decode 25 tokens/s；系统为 1,024 输出 tokens/s | 不把系统 TPS 写成用户输出速度 |
| 输入与输出 TPM 分开 | 2 QPS × 8,192 输入 × 60 = **983,040 输入 TPM**；2 × 512 × 60 = **61,440 输出 TPM** | 同时检查 Prefill 和 Decode 的服务能力 |
| 放得下不是跑得快 | 3 副本 × 每副本至少 4 张显存卡 = **条件下界 12 卡** | 仍需验证 TP/PP 拓扑、KV 复制、SLO 与故障冗余 |

## Q1：TTFT、TPOT、ITL、E2EL 与 Goodput 怎样区分？

固定同一请求的起止时间边界：网关收到请求至第一 Token 为用户 TTFT，至最后 Token 为用户 E2EL。引擎内部计时不一定包含网络或网关等待，不能直接拼接。

对输出长度 \(O>1\)：

\[
TPOT=\frac{E2EL-TTFT}{O-1},\qquad
E2EL=TTFT+(O-1)TPOT
\]

单请求稳态 Decode 速率约为 \(1/TPOT\)，不是包含 Prefill 的 \(O/E2EL\)。\(O=1\) 时 TPOT 数学上 **N/A**，不能靠除零或填零生成速度结论。

ITL 衡量相邻流式输出事件间隔；投机解码可能一次输出多个 Token。事件级 ITL 与请求级 TPOT 的权重不同，**P99 ITL ≠ P99 TPOT**。vLLM v0.30.0 的 Prometheus TPOT 直方图会把不超过一个 Token 的请求记零，而 benchmark 排除它们；看板需明确采用哪一种口径。[S1]

Goodput 是同一时间窗口内，**联合满足质量、错误条件及 TTFT/TPOT/E2EL SLO** 的完成请求或输出 Token 数。不能由几个独立的 P99 推出请求达标比例，也不能相加边际 P99 得到 E2EL P99。

## Q2：从 QPS 到 TPM/TPS，哪些量不能混用？

\[
TPS_{out}=\lambda E[O],\quad
TPM_{out}=60\lambda E[O],\quad
TPM_{in}=60\lambda E[I]
\]

这些是稳定业务的**需求**；观测吞吐应从同一窗口内计数器增量/窗口秒数计算，并处理重启、失败、取消、重试与缓存口径。输入 Token、物理 Prefill 工作量、计费 Token 不总是相同。

```mermaid
flowchart LR
  A["业务 QPS 与长度分布"] --> B["Input / Output TPS 分开"]
  B --> C["同负载副本服务曲线"]
  C --> D["Little's Law 平均在途请求"]
  D --> E["权重 + KV + 预留"]
  E --> F["并行拓扑与 P99 / Goodput 验收"]
```

## Q3：三道水位线如何手算？

**第一道：显存容量。** 用 GiB，\(1GiB=2^{30}\) bytes。权重 \(W=P_{total}b_w/2^{30}\)。MHA/GQA：

\[
KV/token=2L H_{kv}d_{head}b_{kv}
\]

MHA 使用全部 KV 头，GQA 使用分组后的 KV 头。压缩、吸收式 MLA 的教学布局为 \(L(c_{latent}+d_{rope})b_{kv}\)，不能照搬到所有实现；需核对实际存储、复制与额外状态。

每副本使用保守上下文 \(I+O\)，活跃请求上取整 \(B\)，\(K=B(I+O)(KV/token)/2^{30}\)。每卡容量 \(H\)、运行时预留 \(R\)、安全比例 \(h\)：

\[
N_{memory}\ge\left\lceil\frac{W+K}{H(1-h)-R}\right\rceil
\]

这是**理想均匀分片的必要条件**，不是 `TP=N` 推荐。KV 头复制、PP 层不均、量化 scales、碎片、图执行池和激活必须在逐 Rank 验收中补上；有效权重字节应计量化元数据。

**第二道：Dense 权重读取带宽。** 在每步读取所假设全部 Dense 权重、理想并行与无缓存复用条件下：

\[
TPOT_{weight,floor}=\frac{P b_w}{N B_{HBM}\eta}
\]

默认 70B、2 bytes、4 卡、3 TB/s/卡、效率 0.65 → **17.95 ms**。只算权重读取，不含 KV 扫描、计算与通信；不是测得 TPOT。**不能拿 MoE 全权重读取量作为 MoE 必然延迟下界。**

**第三道：吞吐与计算水位。** 令 \(Q_p,Q_d\) 是**同配置、同长度/批处理、同混部负载**下每副本可持续输入与输出 TPS；不能拼接孤立 Prefill/Decode 峰值：

\[
N_{replica}\ge\max\left(
\left\lceil\frac{\lambda I}{uQ_p}\right\rceil,
\left\lceil\frac{\lambda O}{uQ_d}\right\rceil
\right)
\]

H5 中 \(Q_p=8000,Q_d=900,u=0.7\) 是假设校准契约，不是某 GPU 的数据。还需用联合服务曲线、算力饱和与 P99 检查，不能仅凭这两个标量完成采购。

## Q4：默认 12 卡怎样逐步复算？

TTFT 假设 0.8 s，TPOT 40 ms，输出 512：E2EL = 0.8 + 511 × 0.04 = **21.24 s**。Little's Law：\(L=\lambda E[T]=42.48\) 在途请求；3 个均衡副本，每副本向上取整 **15** 个。

80 层、8 KV 头、128 维、BF16 KV：327,680 bytes/token。保守上下文 8,704 Token → 每副本 KV **39.84375 GiB**；70B BF16 权重 **130.38516 GiB**。

每卡 80 GiB，预留 12 GiB，安全余量 15%：可放权重/KV 的空间 \(80×0.85-12=56GiB\)。\(\lceil(130.38516+39.84375)/56\rceil=4\)；3 副本 → **12 卡条件下界**。

Little's Law 仅适用于稳定系统；这里把平均 TTFT 中的排队计入生命周期，再把所有在途请求按完整上下文计 KV，属于保守教学假设。不要用 P99 替代平均，也不要从平均推导突发峰值。

## 选型决策矩阵

| 对象 | 容量口径 | 并行候选与红线 |
|---|---|---|
| Dense 70B / 405B | 总权重 + 实际 KV + 运行时 | TP 优先低延迟 Scale-Up 域；跨域评估 PP；再以 DP 扩吞吐 |
| MoE 671B | 显存按总参数，而非每 Token 激活参数 | Attention DP + EP 是候选；校准热门专家倾斜、All-to-All 与 KV 布局 |
| 投机解码 | Draft/验证开销与实际接受率 | 可能改善低并发 TPOT；不默认减少高负载所需 GPU |
| Prefix Caching / FP8 / INT4 | 复用工作量与实际量化布局 | 不把全局命中率直接变成 Decode 显存或网络节省；先评质量 |

## 生产 Checklist

- [ ] 固定网关/引擎计时边界；报告 P50/P90/P99 与单 Token 处理方式。
- [ ] 同负载校准联合 \(Q_p,Q_d\)，检查突发、排队、失败和重试。
- [ ] 核对每 Rank 显存、KV 复制、TP/PP/DP/EP 拓扑与 HA 余量。
- [ ] 联合验收用户体验、Goodput 与成本；不把教学下界写成采购承诺。

## 依据与复现

[S1: vLLM v0.30.0 Metrics](https://docs.vllm.ai/en/v0.30.0/design/metrics/)；公式与算例为原创，出处记录于 [sources.json](../evidence/sources.json)，默认参数与计算结果见 [examples.json](../evidence/examples.json)。复现命令见 [学习实验室维护说明](../evidence/README.md)。
