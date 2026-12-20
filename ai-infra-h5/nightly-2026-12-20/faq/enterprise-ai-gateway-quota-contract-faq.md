# 企业 AI Gateway FAQ：120 RPM 不代表能承载 2 业务 QPS

**中文** | [English](enterprise-ai-gateway-quota-contract-faq.en.md) · [交互 H5](../enterprise-ai-gateway-quota-contract.html)

> 2026-12-21复核。**synthetic** 通用多维契约，`independently_reproduced=false`；不模拟APIM、Provider或PTU真实限额算法，不提供报价。

## 1. Executive Summary

假设每尝试4096输入/512输出Token，同时有独立输入300000TPM、输出90000TPM、合计360000TPM、120RPM契约，无重试：

| 契约 | 业务QPS上限 | 默认2QPS是否足够 |
|---|---:|---|
| 输入TPM |1.2207| 不足 |
| 输出TPM |2.9297| 足够 |
| 合计TPM |1.3021| 不足 |
| RPM |2.0000| 足够 |

这是**四个假设独立契约取最小值**，不是云服务真实参数。APIM的 `llm-token-limit` 实际按prompt+completion合计计数；美元预算、模型容量、Provider限额和PTU均是不同机制。[S1–S2]

## 2. Q&A：身份、额度与成本如何分开？

**Q1：限RPM就足以保护模型容量吗？** 不足。输入/输出长度、缓存、max_tokens、批处理和模型影响资源消耗；相同RPM可有不同TTFT/TPOT。网关契约不等于GPU容量。

**Q2：美元预算是否严格硬上限？** 不自动是。LiteLLM文档区分美元预算与TPM/RPM，并说明数据库依赖、预算预留与范围/版本限制。并发会导致估算与结算差异；“有预算功能”不保证任何配置严格不超支。[S2]

**Q3：多个地域是否共用计数？** 不一定。APIM文档明确每gateway独立跟踪，包含地域/workspace，不聚合全实例。将同一360000许可重复配置到两个独立计数器，可能合计720000；不能称全局360000硬限额。[S1]

## 3. 架构：控制面策略与推理数据面

```mermaid
flowchart LR
  T["租户身份与预算归属"] --> G["Gateway：准入/计数/审计"]
  G --> R["路由与有限重试/溢出"]
  R --> C["云Provider：自己的限额与计费"]
  R --> O["自建vLLM/SGLang：实际GPU/KV调度"]
  C --> U["联合用户SLO与达标成本"]
  O --> U
  P["控制面：配置/密钥轮换/计数scope"] -.-> G
```

把身份/租户计费归属、业务请求、上游尝试与物理推理工作量分开记录。流式转发、取消、重试、工具调用和会话状态不能因“OpenAI兼容”而默认一致。日志仅保留必要元数据，默认不记录完整Prompt/Response。

## 4. 交互契约计算

\[
\lambda_{max}=\min\left(
\frac{TPM_{in}}{60Ia},
\frac{TPM_{out}}{60Oa},
\frac{TPM_{combined}}{60(I+O)a},
\frac{RPM}{60a}
\right)
\]

a为每业务请求的平均上游尝试次数；本例假设每次尝试都消耗相同长度。真实429、超时、失败和已开始生成的重试消费不相同，应按实际Usage校准。

默认输入瓶颈 \(300000/(60×4096)=1.220703QPS\)。业务2QPS需要491520输入TPM、61440输出TPM、552960合计TPM。a=2时业务QPS上限减半，同时Token与RPM需求翻倍。

APIM streaming总会估算prompt，并估算completion；并发请求可短时超出限额。classic与v2采用不同窗口/桶算法，同counter-key跨scope也有配置约束。[S1] **不能用本静态公式宣称实现硬限流或模拟实际突发行为。**

## 5. 方案比较与TCO边界

| 方案 | 官方核验的职责 | 适用性/成本验收 |
|---|---|---|
| APIM | 企业API策略；合计LLM Token限额、配额与观测 | 核对tier、身份、地域计数、streaming及并发；具体报价未核验 |
| LiteLLM | 多层美元预算；与Token/RPM限额分开 | 数据库、预算范围、Enterprise功能及并发预留；不要视为零运维 |
| Kong AI Gateway2.0 | AI Model/Provider实体、统一端点、targets、策略与身份 | 核对2.0部署；不要混用旧AI Proxy的版本/能力表 |
| Higress | Envoy/Istio基础、多模型路由、Token限额、MCP集成 | 插件版本、云原生运维、租户计数与状态；不照搬项目提速宣称 |

\[
TCO=Gateway固定费用+数据库/计数存储+平台运维+
上游实际计费+网络+失败/重试成本
\]

先验证同质量/SLO和合规，再比较成本。既有API治理体系可能减少迁移与运营成本，但没有本企业数据时不能量化这个收益。

## 6. Checklist、来源与每日能力雷达

- [ ] 固定租户/身份、counter-key、scope、地域与共享计数假设。
- [ ] 分开业务请求与尝试；测试streaming、并发超限、取消、有限重试和溢出。
- [ ] 预算耗尽、计数存储不可读与Provider429应明确处理，不静默放行。
- [ ] 日志最小化；质量、状态、数据驻留与费用联合验收。

每日雷达：LiteLLM预算页更新时间为**2026-12-18**，本轮复核其预算预留与scope边界；Kong官方文档区分AI Gateway2.0实体与旧AI Proxy。这些是文档/能力复核，不是实测突破。

[S1: APIM llm-token-limit](https://learn.microsoft.com/azure/api-management/llm-token-limit-policy) · [S2: LiteLLM budgets](https://docs.litellm.ai/docs/proxy/budgets) · [S3: Kong AI Models](https://developer.konghq.com/ai-gateway/entities/ai-model/) · [S4: Higress](https://github.com/higress-group/higress)。

**来源置信：**APIM计数定义为官方直接证据；跨方案版次/成本比较为中等置信，尚未锁定全部部署版本或报价。**2026-12-21复核**；采购前按[Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)与对应厂商当前文档确认。无Azure登录或付费调用。

[默认输入与结果](../evidence/examples.json) · [复现](../evidence/README.md)。
