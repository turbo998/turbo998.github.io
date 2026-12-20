# 企业混合负载FAQ：10%长输出请求占58.18%输出需求与75.60%在途请求

**中文** | [English](enterprise-workload-mix-isolation-faq.en.md) · [交互H5](../enterprise-workload-mix-isolation.html) · [容量契约](enterprise-tps-kv-capacity-contract-faq.md)

> 2026-12-21。**synthetic** 三类业务负载教学，`independently_reproduced=false`。没有模型/GPU/云端测量、调度器实现或实际价格。不同业务使用同一模型；图中理想资源数不证明合法并行拓扑。

## 1. Executive Summary

企业平台把客服短对话、长上下文RAG和长输出推理混到同一模型时，应按Token需求与生命周期分层，不按用户数平均分卡。

| 默认2业务QPS | 短对话 | 长输入RAG | 长输出 |
|---|---:|---:|---:|
| 互斥请求比例 | 65% | 25% | 10% |
| 输入/输出Token | 1024/256 | 8192/512 | 4096/4096 |
| 假设TTFT/TPOT | 0.5s/30ms | 0.8s/40ms | 1s/80ms |
| 输出需求TPS | 332.8 | 256 | 819.2 |
| 平均生命周期s | 8.15 | 21.24 | 328.6 |
| 平均在途 | 10.595 | 10.62 | 65.72 |

总输出需求1408TPS、输入374784TPM、平均在途86.935。长输出虽只10%请求，却占58.18%输出需求与75.60%在途；这是条件算例，不是实际用户行为或P99。

## 2. Q&A：请求份额、速度与系统需求

**Q1：能平均三个1/TPOT得到系统TPS吗？** 不能。每类单请求速度约33.33/25/12.5TPS；系统需求应算`ΣλcOc`，与单请求生成速率不同。

**Q2：长输出等于Provider隐藏推理吗？** 本例只建模声明的可见生成Token。不自动包含隐藏推理、多Agent往返、工具等待或上下文压缩；这些必须按真实usage/Trace另计。

**Q3：平均在途能直接做硬并发阈值吗？** 不能。Little's Law需要稳定系统与相同时间边界。平均不是P99或突发峰值，更不能从平均推出短请求排队尾部。[S1]

## 3. 架构：业务隔离不等于P/D隔离

```mermaid
flowchart LR
  A["客服 / RAG / 长输出SLO"] --> G["身份 / 分类 / 准入"]
  G --> P["共享池候选"]
  G --> I["独立业务池候选"]
  P --> M["同模型完整副本"]
  I --> M
  M --> K["KV / 队列 / 实际拓扑"]
  K --> O["按业务质量 / SLO / 成本"]
```

共享与业务隔离决定路由、准入及故障/发布边界；P/D分离决定阶段资源与KV网络。可以组合，但不是同一维度。独立DP组还需核验是否确为完整独立Serving故障域。[S2/S3]

## 4. 手算：需求、上取整与显存必要条件

\[
InputTPS=\sum_c\lambda_c I_c,\quad OutputTPS=\sum_c\lambda_c O_c
\]
\[
T_c=TTFT_c+(O_c-1)TPOT_c/1000,\quad L_c=\lambda_c T_c
\]

共享组数按汇总需求上取整；业务隔离分别上取整后相加。默认假设同混部完整组输入8000TPS、输出900TPS、70%水位：

\[
N_{shared}=\max(\lceil6246.4/5600\rceil,\lceil1408/630\rceil)=3
\]

隔离短对话1组、RAG1组、长输出2组，共4组。**相同校准是假设**，实际共享/隔离的缓存、Batch与干扰可能改变吞吐，不能宣称共享必然节省。

同模型70B、有效权重2bytes/参数→130.385GiB。假设每GPU80GiB、15%物理余量与12GiB运行时→56GiB可用。每Token逻辑KV327680bytes、同类均匀路由；每组活跃数分别上取整，KV保守取输入+完整输出Token：

- 共享3组，每组KV67.1875GiB；理想`ceil((130.385+67.1875)/56)=4`卡/组，共12。
- 隔离短对话/RAG各理想3卡，长输出2组各4卡，共14。

这仍是逻辑显存/吞吐必要条件，不验证TP3是否合法、逐Rank复制/布局、实时KV长度、碎片、网络、HA或SLO。真实引擎可用拓扑可能让两方案卡数完全不同。

假设$2/GPU-hour与同一$8/h其他费用，模板共享$32/h、隔离$36/h。未计入方案差异的HA/运维/缓存成本；不是厂商报价或真实TCO胜负。

## 5. 方案比较与业务验收

| 策略 | 适用边界 | 不可省略 |
|---|---|---|
| 共享混部 | 需求互补、复用模型/缓存、成熟准入 | 短请求长尾、取消、优先级、公平与真实混部校准 |
| 独立业务池 | 不同SLO/风险/故障或发布边界 | 闲置碎片、完整模型副本、独立HA与路由 |
| P/D+分类准入 | 阶段干扰显著、网络预算已验证 | 双权重、KV传输、P:D比例与Goodput/GPU |
| 托管API/PTU | 不自管GPU、已校准业务容量 | 模型/版本/地域/Token契约及尾部；不可直接换算上述理想卡数 |

低优先级长任务不自动保证客服SLO。调度器版本、网关准入、取消、容量与同请求质量/SLO需要真实开放环分层负载验收。本页不实现调度/抢占/公平算法。

每日雷达：将本班已核验的业务容量、chunked混部、完整Serving组与角色规划串成应用分层决策；没有声称新发布特性或GPU测得性能。[S2/S3/S4]

## 6. Checklist与来源

- [ ] 请求比例互斥，和>1报错；不静默归一化。
- [ ] 分业务保留真实平均长度、usage、TTFT/TPOT/E2EL与质量。
- [ ] 共享/隔离分别校准吞吐、缓存、排队与逐Rank显存。
- [ ] 短请求与长任务按开放环到达测试，不用总体均值掩盖长尾。
- [ ] 理想卡数投影到合法TP/PP/EP及完整故障域后再采购。
- [ ] 补齐网络、HA余量、平台人力、闲置与错误/重试全量成本。

[S1 vLLM指标](https://docs.vllm.ai/en/v0.30.0/design/metrics/) · [S2 vLLM混部](https://docs.vllm.ai/en/stable/configuration/optimization/) · [S3 DP部署](https://docs.vllm.ai/en/stable/serving/data_parallel_deployment/) · [S4 Dynamo Planner](https://docs.nvidia.com/dynamo/v1.8.0/knowledge-base/modular-components/planner/planner-guide)。

来源核验边界见[来源账本](../evidence/sources.json)；[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
