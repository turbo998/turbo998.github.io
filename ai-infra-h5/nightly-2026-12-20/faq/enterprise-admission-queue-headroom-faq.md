# 企业准入与排队 FAQ：80%利用率并不是零等待

**中文** | [English](enterprise-admission-queue-headroom-faq.en.md) · [交互 H5](../enterprise-admission-queue-headroom.html)

> 2026-12-20。**synthetic** 理想M/M/1教学，`independently_reproduced=false`；不模拟真实Continuous Batching、云限流或GPU性能。

## 1. Executive Summary

假设到达λ=8请求/s、服务μ=10请求/s，单服务器、Poisson到达、指数服务、无限队列：

| 结果 | 默认值 | 不包含什么 |
|---|---:|---|
| 利用率ρ |80%| 不是GPU硬件利用率 |
| 平均排队等待 |0.4s| 服务/网络时间 |
| 排队P95 |1.3863s| TTFT/TPOT与联合请求SLO |
| 超过0.5s排队预算比例 |29.43%| 质量、失败、服务与重试 |

ρ≥1时没有有限稳态排队指标，H5明确显示**N/A**，不制造零等待。

## 2. Q&A：为何不能固定“安全利用率”？

**Q1：70%或80%可以直接写成GPU规划水位吗？** 不可以。LLM服务时长由长度、缓存、批处理、精度、通信与模型决定；业务突发也不一定Poisson。这里仅解释随机到达下接近饱和的尾部放大。

**Q2：PTU429等于本模型排队吗？** 不同。Microsoft文档描述满利用率时立即429，按输入/缓存/max_tokens估算并在完成后修正；网关重试会增加用户等待。本页是无限队列，不是云端限流模型。[S1]

**Q3：排队P95加服务P95就是E2EL P95吗？** 不是。需要同请求配对，单独边际分位数不能相加。服务时间和质量也影响联合Goodput。

## 3. 架构：准入不能只是无限重试

```mermaid
flowchart LR
  A["业务到达/长度分层"] --> G["Gateway：准入/截止时间"]
  G --> Q["有界队列或明确拒绝"]
  Q --> S["已校准推理容量"]
  S --> U["联合请求SLO与错误"]
  G --> R["有限重试/溢出路由"]
  R --> U
```

真实系统应验证网关预算、重试放大、队列上限、背压与溢出质量一致性。云PTU限流、自己网关的队列和推理引擎队列是不同边界，不能把三个等待都叫同一个TTFT。

## 4. 手算沙盘

\[
\rho=\lambda/\mu<1,\quad E[W_q]=\rho/(\mu-\lambda)
\]
\[
P(W_q>t)=\rho e^{-(\mu-\lambda)t}
\]

排队等待有质量为 \(1-\rho\) 的零等待点质量，因此：
\[
P95(W_q)=
\begin{cases}0,&\rho\le0.05\\
\ln(\rho/0.05)/(\mu-\lambda),&\rho>0.05
\end{cases}
\]

默认ρ=.8，μ−λ=2：平均.4s，P95=ln16/2=1.386294s，超过.5s比例=.8exp(−1)=.294304。

H5固定μ，以20%、40%、60%、80%、90%、95%、99%利用率展示坐标；不是GPU压测曲线，也不是某协议或云服务的SLA。

## 5. 选型与生产验收矩阵

| 业务 | 准入目标 | 验收关注 |
|---|---|---|
| 实时交互 | 较短截止时间、明确失败/溢出 | 用户首响应、重试新增等待 |
| 长输出推理 | 输出预算与并发控制 | Decode队列、KV容量与长尾 |
| 批处理 | 完成窗口和重试预算 | 吞吐、成本与重试放大 |
| PTU+PAYGO | 质量/状态一致的溢出 | 429、Retry-After、数据驻留与费用 |

vLLM基准文档区分功能回归与生产Serving负载验收。[S2] 开放环到达有助于避免“客户端等待越长，实际到达越少”的协调遗漏；还需真实分布、暖机、足量样本与失败记录。

## 6. Checklist与来源

- [ ] 声明单服务器、到达/服务分布及队列假设。
- [ ] ρ≥1保持N/A；不把排队分位数当完整请求分位数。
- [ ] 分层测试真实输入/输出、缓存、突发、失败、有限队列与重试。
- [ ] 网关、引擎和云端边界分开；最终以用户联合Goodput验收。

[S1: Microsoft PTU production operation](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-get-started) · [S2: vLLM benchmark guidance](https://docs.vllm.ai/en/stable/benchmarking/cli/)；来源支持系统边界，不为M/M/1模型背书。

[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。本轮方法深化，不宣称新产品或实测性能。
