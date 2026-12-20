# 企业 Agent 容量 FAQ：2业务QPS变6模型QPS，用户首响应仍等23.2s

**中文** | [English](enterprise-agent-call-amplification-faq.en.md) · [交互H5](../enterprise-agent-call-amplification.html) · [容量契约](enterprise-tps-kv-capacity-contract-faq.md)

> 2026-12-21。**synthetic** 串行工作量与关键路径教学，`independently_reproduced=false`、`measurement_status=not_measured`。没有模型/GPU/云端测量，所有价格均是假设，不是三云报价。

## 1. Executive Summary

企业客服/RAG/研发Agent不能只用“用户QPS×最终回答Token”规划模型容量。模型中间轮次、工具等待与应用隐藏的输出都影响费用和首响应。

默认2业务QPS、每次模型调用4096输入/256输出、模型TTFT0.6s/TPOT40ms；最后一轮才展示回答。两个串行工具各0.4s，应用开销0.2s：

| 相同工具/模型长度假设 | 1次模型调用 | 3次模型调用 |
|---|---:|---:|
| 模型调用QPS | 2 | 6 |
| 输入TPM | 491,520 | 1,474,560 |
| 输出TPM，全部模型调用 | 30,720 | 92,160 |
| 用户可见TTFT | 1.6s | 23.2s |
| 业务轮次E2EL | 11.8s | 33.4s |
| 平均在途业务轮次 | 23.6 | 66.8 |

这是固定串行场景的敏感性比较，不是生产Agent性能。减少无效模型往返与工具关键路径，可能比只升级GPU更直接改善体验；是否维持任务质量必须另测。

## 2. Q&A：用户、模型与工具的边界

**Q1：0.6s模型TTFT为何不是用户首响应？** 应用可能隐藏规划/中间调用，最终答案前已等待两个完整模型调用与工具。进度事件、工具状态和“首个有用回答Token”不是同一事件。

**Q2：托管Agent Runtime能自动解决模型TPM吗？** 不能。Agent CPU执行、模型GPU/API容量、工具/检索、状态存储和网关计数独立。自管Agent loop也能调用托管模型，不必同时自建GPU。[S1/S2/S4]

**Q3：输出TPM可以只算256最终Token吗？** 本例上游生成1536TPS，最终展示512TPS。计费/配额需全部上游调用的真实usage；用户可用输出另按任务质量与SLO统计。应用隐藏的中间调用不同于Provider内部隐藏推理，后者不在这个简化模型中。

## 3. 端到端参考架构

```mermaid
flowchart LR
  U["企业用户 / 业务SLO"] --> G["身份 / 网关准入"]
  G --> A["CPU Agent Runtime / loop"]
  A --> M["托管模型API或独立GPU Serving"]
  M --> A
  A --> T["授权检索 / 企业工具"]
  T --> A
  A --> S["独立状态 / Trace / usage"]
  A --> V["最终可见回答"]
```

Azure生产参考采用Application Gateway/WAF→App Service；App Service通过托管身份与私有端点调用Foundry Agent Service。标准Agent部署使用BYO网络/状态资源，Agent专属Cosmos DB/Storage/Search不可随意与其他应用混用。私有工具保持私网路径，公开工具出站经过Firewall。[S1]

这不是“模型、Agent与知识库装在一个GPU Pod”。选择托管或自管loop后，仍需独立决定模型服务、数据权限、状态持久化、网络与可观测性。

## 4. 手算：工作量、首响应、并发与费用

设业务速率λ，每轮N次模型调用、K个工具；所有模型调用长度相同，工具与模型无重叠，工具均在最终回答前：

\[
QPS_{model}=\lambda N,\quad TPM_{input}=60\lambda NI,\quad TPM_{output}=60\lambda NO
\]
\[
T_{model}=TTFT_{model}+(O-1)TPOT/1000
\]
\[
T_{turn}=NT_{model}+KT_{tool}+T_{app}
\]
\[
TTFT_{user}=(N-1)T_{model}+KT_{tool}+T_{app}+TTFT_{model}
\]

默认每模型调用10.8s，业务E2EL33.4s，用户TTFT23.2s。最后可见输出尾部10.2s，两个边界一致；不能把模型TTFT乘3得到用户TTFT。

稳定、同时间边界下Little's Law：`L_turn=λT_turn=66.8`。模型在途64.8、工具1.6、应用0.4，加总66.8。平均在途不是P99、整数硬并发阈值或突发内存采购数。

H5另提供假设同混部副本输入16000TPS/输出2000TPS、70%水位、4GPU/完整组：输入需要3组，输出2组，取3组/12GPU。**只通过假设吞吐预算**，未核验显存、逐Rank布局、HA、质量/SLO；不把两项孤立峰值拼接。

\[
c_{turn}=N(Ip_{in}+Op_{out})/10^6+Kp_{tool}
\]

假设输入$2/1M、输出$8/1M、工具$0.001/次、非模型/工具情景费用$12/h：每轮$0.03272，2QPS时声明费用$247.584/h。价格不是任何厂商报价；平台费用需包含所选情景的网络、状态、日志与运维等，变化后重填。未模拟云厂商实际收费曲线。

## 5. 云/开源选型与生命周期

| 候选 | 适用边界 | 费用/验收门禁 |
|---|---|---|
| Foundry Agent Service | Azure企业身份、私网与托管Agent标准部署 | 模型、工具、Agent专属状态、网络/日志与质量/SLO分别核验 |
| Amazon Bedrock AgentCore Harness | 需要托管loop与模块化Memory/Gateway/Identity | 不假设所有Classic行为自动迁移；按模型与Runtime分别预算 |
| AgentCore Runtime自有loop | 已有框架或需要自定义编排 | 保留loop责任；管理基础设施不等于免除工具/任务正确性验证 |
| Gemini platform Agent Runtime | 托管Runtime、会话/记忆、观测与PSC接入候选 | 旧AgentEngine文档URL现重定向；核验实际模型、身份、地域与账单 |
| 自管CPU Agent + AKS/vLLM/SGLang | 更强模型/数据控制权与成熟GPU运维 | 全量网络、HA余量、状态、日志、人力及模型质量，不只看卡时 |

**每日能力雷达**：AWS官方说明Agents Classic自**2026-07-30**不接新客户，既有Bedrock模型、Knowledge Bases与Guardrails不受该生命周期变化影响。[S3] 新项目不能沿旧Classic教程直接选型；Harness与自有loop迁移有明确行为差异。此为本日核验的既有生命周期事实，不声称今天发布。Google旧AgentEngine链接当前重定向至Gemini平台生产Runtime文档，也不推断改名发布日期。[S4]

## 6. Checklist与来源

- [ ] 按业务Trace保存每模型/工具Span、实际usage与最终可见输出。
- [ ] 分开进度事件、首个有用回答、轮次完成与模型TTFT/TPOT。
- [ ] 测上下文增长、隐藏推理、并行/重试与审批；本算例不覆盖它们。
- [ ] 逐模型验收TPM/RPM/队列，逐工具验收权限、超时、副作用和预算。
- [ ] 不叠加各阶段P99；保留同一请求完整Trace与质量/SLO判断。
- [ ] 云/自建按同任务质量、完整费用和实际HA容量比较，不选合成“冠军”。

[S1 Foundry生产参考](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/baseline-microsoft-foundry-chat) · [S2 AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html) · [S3 Classic生命周期](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html) · [S4 Gemini Runtime](https://docs.cloud.google.com/gemini/platform/scale) · [S5 vLLM指标口径](https://docs.vllm.ai/en/v0.30.0/design/metrics/)。

来源核验2026-12-21；功能/地域/价格会变化，采购前核验实际报价与版本。当前未核验价格，也未建立三云同等SLO。 [默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
