# 企业云与自建推理选型 FAQ：固定成本的拐点由占空比与达标输出决定

**中文** | [English](enterprise-paygo-reserved-goodput-cost-faq.en.md) · [交互 H5](../enterprise-paygo-reserved-goodput-cost.html) · [容量契约](enterprise-tps-kv-capacity-contract-faq.md) · [PD 网络预算](enterprise-pd-transfer-budget-faq.md)

> 2026-12-20 复核。**所有价格均为 synthetic 教学假设，不是当前 Azure 或 GPU 报价**。`independently_reproduced=false`；没有验证某 PTU 数量或自建配置的实机容量。

## Executive Summary

| 结论 | 手算抓手 | 采购红线 |
|---|---|---|
| 平均需求决定成本，峰值需求决定服务验收 | 忙时 QPS × 占空比 = 平均 QPS | 不能用平均 TPM 代替峰值容量 |
| 固定成本只有在工作量足够时划算 | \(d^*=F/(3600\lambda_{busy}c)\) | 拐点只对同质量、同 SLO、已验证容量有效 |
| Goodput 改变有效单位成本 | 全量成本 / 达标请求实际输出 Token | 失败、重试、闲置成本不能从分子删掉 |
| PTU 配额、部署容量、财务 Reservation 分开 | 先部署，再购买匹配折扣 | 财务 Reservation 不保证有可部署容量 |

## Q1：PAYGO、PTU 与自建分别买到什么？

PAYGO 按计费 Token 付费；PTU 部署分配处理容量并按部署时长计费，**闲置仍计费**；Azure Reservation 是财务折扣机制，不是容量分配本身。Microsoft 官方文档要求先确认部署可用，再购买与部署类型/地域/范围匹配的 Reservation。[S1–S2]

自建 K8s/AKS + vLLM/SGLang 买到模型、数据与运行时控制权，同时承担 GPU、网络、存储、平台、人力、升级、可靠性和质量评估。不能只拿一张 GPU 的卡时价与云端输出 Token 价比较。

## Q2：PTU 能统一换算成 TPM 或 GPU 张数吗？

**不能。** 模型、版本、输入/输出长度、缓存、调用速率和部署类型都会改变容量。PTU 不是 GPU 张数，也不存在跨模型通用的 `TPM/PTU` 系数。

用供应商容量计算器产生候选，固定模型/版本/地域/部署类型，按自己的负载跑稳定与突发验收，再观察利用率、吞吐、429 与用户 SLO。[S2] 本页只比较**假设固定成本**，不反推出 PTU 配额。

```mermaid
flowchart LR
  Q["质量 / 数据治理一致"] --> P["峰值与突发 SLO 验收"]
  P --> A["平均需求 / 占空比"]
  A --> C["全量成本：Token / 固定 / 运维"]
  C --> G["$/1M 达标输出 Token"]
```

## Q3：默认算例的成本拐点怎样复算？

假设每请求输入 \(I=8192\)、输出 \(O=512\)，输入 \(p_{in}=2\$/1M\)，输出 \(p_{out}=8\$/1M\)：

\[
c=(I p_{in}+O p_{out})/10^6=0.02048\$/request
\]

忙时 \(\lambda_{busy}=2QPS\)，占空比 \(d=0.5\) → 平均 1 QPS。

\[
C_{PAYGO}=3600\lambda_{busy}dc=73.728\$/h
\]

假设固定容量 \(F=12\$/h\)，假设自建 12 卡 × 1.8 \$/卡时 + 4 \$/h 非 GPU 运维 = **25.6 \$/h**。计算器按相同常开时段计费，不假设闲时可以免费暂停：

\[
d^*_{fixed}=12/(3600×2×0.02048)=8.14\%
\]
\[
d^*_{self}=25.6/(3600×2×0.02048)=17.36\%
\]

这些只说明假设价格曲线的交点，**没有证明 12 \$/h 的容量能承载 2 QPS，也没有证明 12 卡已达标**。真实采购必须先补足容量证据。若 \(d^*>1\)，当前需求范围内无拐点；价格为零时不制造除零结果。

## Q4：为什么达标输出分母比总 Token 更适合比较？

请求级 Goodput 要联合满足质量、错误条件、TTFT、TPOT 与 E2EL。各方案的达标比例必须由同一负载验收，而非从几个 P99 指标估计。

\[
Cost/1M_{good,out}=
\frac{全部成本}{\sum_{\text{达标请求}}实际输出Token/10^6}
\]

默认假设所有请求输出长度相同、达标比例均为 0.9：每小时达标输出 \(3600×1×512×0.9=1.65888M\)。PAYGO / 固定 / 自建分别约 **44.44 / 7.23 / 15.43 \$/1M 达标输出**。

真实请求长短不一时，不能直接用“请求达标比例 × 总输出 Token”；应逐请求累计。没有有效输出时显示 **N/A**，不填零成本。重试、超时和已计费失败的花费仍留在分子中。

## 选型决策矩阵

| 方案 | 优先考虑 | 验收门槛与权衡 |
|---|---|---|
| Serverless PAYGO | 低平均利用率、需求未知、快速试点 | 峰值配额、尾延迟、突发限流、重试计费与数据驻留 |
| Provisioned / PTU | 持续稳定需求、已验证部署容量 | 闲置计费、模型/版本相关容量、缩扩容可用性、财务折扣匹配 |
| K8s/AKS + vLLM/SGLang | 控制权、合规边界、成熟 GPU 团队 | 将网络/存储/平台/人力与 HA 计入成本；引擎组合与质量先验收 |
| 混合基线 + PAYGO 溢出 | 稳定基线但具有可路由突发 | 双栈质量/状态/数据治理一致性；溢出延迟和限流联动 |

AI Gateway 的选型与底层算力采购分开：APIM、LiteLLM、Kong、Higress 按企业已有身份与策略体系、路由/计费扩展、支持边界和运维能力选择。**控制面**配置身份/策略/配额；**数据面**执行路由、流式转发与观测。网关不能消除供应商配额或自动转换 PTU→GPU，也不能替代推理引擎的 KV 调度。

## 每日能力与文档雷达

本轮查阅的 Microsoft Foundry 生产操作文档更新时间为 **2026-12-16**，明确将配额、部署、Reservation、负载校准和利用率分开。[S2] 这是**文档复核信息，不是新的产品发布或测量性能突破**；新的报价与容量必须在采购时重新取得。

## 生产 Checklist

- [ ] 固定模型/版本/地域/部署类型，保存带日期的报价与容量证据。
- [ ] 先验收同质量、同 SLO 的峰值容量；平均需求仅用于成本计算。
- [ ] 计入 GPU、网络、存储、平台、人力、升级与 HA，不遗漏闲置。
- [ ] 逐请求统计达标输出与联合 Goodput；N/A 保持显式。
- [ ] 验证 429、重试、溢出路由、状态一致性及数据驻留。

## 依据与复现

- [S1: Microsoft Foundry PTU billing](https://learn.microsoft.com/azure/ai-foundry/openai/how-to/provisioned-throughput-onboarding)。
- [S2: Operate provisioned deployments](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-get-started)。

[默认输入与结果](../evidence/examples.json) · [来源边界](../evidence/sources.json) · [复现说明](../evidence/README.md)。不镜像第三方全文，不把未复现厂商提速作为成本系数。
