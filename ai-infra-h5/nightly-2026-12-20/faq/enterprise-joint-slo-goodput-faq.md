# 企业联合 SLO FAQ：相同 TTFT/TPOT 分布，可以有不同 Goodput

**中文** | [English](enterprise-joint-slo-goodput-faq.en.md) · [交互 H5](../enterprise-joint-slo-goodput.html)

> 2026-12-20。20条原创确定性 **synthetic** 请求，`independently_reproduced=false`；用于解释口径，不是模型 benchmark 或生产统计置信证据。

## 1. Executive Summary

默认同向配对时联合通过 **9/20**；反向配对后 **4/20**。两种配对的 TTFT P99均1.44 s、TPOT P99均58 ms。**相同边际指标，不保证相同请求联合体验。**

假设到达2 QPS，同向请求Goodput0.9请求/s，TokenGoodput **268.8输出tokens/s**。不能用总输出需求640TPS×45%=288代替：通过请求的长度分布不同。

## 2. Q&A：指标怎样联合？

**Q1：P99都达标，为什么仍要请求记录？** 单个指标的最慢请求不一定相同；质量、错误、超时、长度又会改变集合。必须对同一个请求检查联合谓词。

**Q2：TTFT/TPOT/E2EL的P99可以相加吗？** 不可以。E2EL涉及同一请求的长度与阶段时间，边际分位数不保留这些配对信息。

**Q3：20条数据能做生产P99结论吗？** 不能。nearest-rank只演示算法，20条的P99等于最大值；生产需要足量样本、暖机、开放环到达、超时及置信说明。

## 3. 架构：用户体验记录在同一条请求上

```mermaid
flowchart LR
  A["网关/客户端请求ID"] --> B["TTFT/TPOT/E2EL/输出长度"]
  B --> C["质量与错误/超时"]
  C --> D["联合SLO谓词"]
  D --> E["请求Goodput"]
  D --> F["实际输出TokenGoodput"]
```

引擎TTFT与用户TTFT边界不同；流式事件ITL与请求TPOT也不同。[S1] 保留原始计时边界、长度、成功/错误、质量判定，按任务类型分层，不混合实时语音、代码补全和批处理来报告一个“通用SLA”。

## 4. 手算与可复核的合成样本

样本 i=0…19：

- TTFT=(30+6i)/100秒；
- TPOT=20+2i毫秒；反向则20+2(19−i)；
- 输出长度=128×(1+i mod4)；
- E2EL=TTFT+(O−1)TPOT/1000；
- i=7质量失败；i=0、13请求失败。

默认TTFT≤1s、TPOT≤45ms、E2EL≤20s，并同时质量/成功通过。

\[
Goodput_{req}=\lambda\frac{\#good}{20},\quad
Goodput_{token}=\lambda\frac{\sum_{good}O_i}{20}
\]

阈值是**教学业务目标，不是供应商SLA**；用户可拖动改变。失败行的输出长度表示合成服务需求，不是已交付Token。`outputTPS`在本实验表示总需求，不能宣称实际成功吞吐。

## 5. 场景与验收决策矩阵

| 业务 | 优先分层观察 | 不应采用的捷径 |
|---|---|---|
| 实时语音 | 首响应、连续输出/播报、任务质量与端到端交互 | 只看平均TTFT |
| 代码补全 | 截止时间、正确性与可接受建议率 | 只看系统TPS |
| 对话/推理 | 输入/输出长度分层、首Token与总等待 | 混合短回复与长推理P99 |
| 批处理 | 完成窗口、错误重试、达标单位成本 | 将在线低延迟SLO硬套批处理 |

## 6. Checklist、依据与复现

- [ ] 固定客户端/网关/引擎时间边界和请求ID。
- [ ] 联合检查质量、错误和所有业务SLO，不相乘边际通过率。
- [ ] 请求与TokenGoodput分开；按实际达标输出计费比较。
- [ ] 报告样本数、暖机、开放/闭环负载、超时、分位数算法与不确定性。

[S1: vLLM v0.30.0 metrics](https://docs.vllm.ai/en/v0.30.0/design/metrics/)只支持指标口径，不为本文合成坐标背书。

[20条默认记录与计算](../evidence/examples.json) · [生成/验证](../evidence/README.md)。本轮是指标验收深化，不宣称新的产品发布。
