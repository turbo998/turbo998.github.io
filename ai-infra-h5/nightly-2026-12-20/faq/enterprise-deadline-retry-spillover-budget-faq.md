# 企业重试与溢出 FAQ：每尝试3秒不等于总请求3秒

**中文** | [English](enterprise-deadline-retry-spillover-budget-faq.en.md) · [交互 H5](../enterprise-deadline-retry-spillover-budget.html) · [Gateway契约](enterprise-ai-gateway-quota-contract-faq.md)

> 2026-12-21。**synthetic** 截止/概率/成本模型，`independently_reproduced=false`。不模拟SDK、Provider或真实故障率；不把成功概率当Goodput。

## 1. Executive Summary

| 默认假设 | 结果 | 架构含义 |
|---|---|---|
| 总10s，每尝试3s，固定退避1s，请求3次 | 只容2次，最坏尝试路径7s | 3次需要11s，不能放入预算 |
| 独立单尝试失败概率20% | 期望1.2次尝试，成功概率96% | 都是教学概率，不是实测 |
| 同样20%但完全相关失败 | 2次仍只有80%成功概率 | 持久故障不会独立消失 |
| 每次同样计费，输出512Token | 默认50美元/1M成功输出 | 假设费用与等长成功输出，不是报价或达标成本 |

## 2. Q&A：重试和备用路径

**Q1：增加重试一定提高Goodput吗？** 不一定。真实错误可能相关、不可重试或已开始输出。重试增加上游尝试、RPM/TPM、费用和尾等待；质量、TTFT、TPOT与状态一致性仍须联合验收。

**Q2：Spillover是否等于随便换模型？** 不是。Microsoft文档描述对应standard部署、同资源和匹配模型/版本等条件，备用也可能失败。[S1] 任意跨模型切换还涉及能力、质量、上下文、地域和策略差异。

**Q3：有 fallback 就能保持会话状态吗？** 不自动是。LiteLLM文档说明跨Provider/密钥的加密reasoning状态可能不可解密，某些fallback会丢弃不可兼容状态或重新推理。[S2] HTTP200不是状态/质量等价证明。

## 3. 架构：总截止时间包含完整路径

```mermaid
flowchart LR
  D["业务总截止时间"] --> A["准入与每尝试预算"]
  A --> P["原部署"]
  P --> B["有限退避/重试"]
  B --> F["兼容且授权的备用路径"]
  F --> U["用户状态/质量/SLO"]
  C["Token/RPM/费用计量"] --> P
  C --> F
```

连接、排队、生成、退避、原部署与备用路径都消耗总预算。Provider的429立即返回和客户端多次完整尝试是不同计时边界。[S3] 同时配置SDK、Gateway和业务层重试可能放大总次数，必须观察实际尝试链。

## 4. 手算：截止时间、失败相关性与成本

令单尝试硬预算T、固定间隔B、总截止D，请求A次（**含第一次**）：
\[
A_{effective}=\min\left(A,\left\lfloor\frac{D+B}{T+B}\right\rfloor\right)
\]
\[
T_{path,bound}=A_{effective}T+(A_{effective}-1)B
\]

默认A=3、D=10、T=3、B=1 →只容2次，路径上界7s。连第一次都放不下时，明确不可行，时间/单位成本**N/A**，不把未发请求视为成功。

独立、同分布失败概率f的教学模型：
\[
E[attempts]=1+f+\cdots+f^{A_{effective}-1},\quad
P(success)=1-f^{A_{effective}}
\]

完全相关情形假设20%业务请求持续失败、其他首次即成功：
\[
E[attempts]=(1-f)+fA_{effective},\quad P(success)=1-f
\]

f=.2、2次时两模型期望尝试均1.2，但成功概率分别.96/.8。更长重试时，相关失败还可能增加更多浪费；这不是实际Provider成功率预测。

假设每尝试8192输入/512输出Token，单价2/8美元每百万，成本.02048美元/尝试：
\[
Cost/business=.02048×1.2=.024576
\]
\[
Cost/1M_{successful,out}=
\frac{.024576}{.96×512/10^6}=50美元
\]

所有失败尝试也按相同完整Token计费，是明确教学假设；实际即时429或未完整生成的费用可能不同。成功输出等长，且没有质量/SLO门禁，因此**这不是$/1M Goodput**。

## 5. 方案选型矩阵

| 情况 | 建议候选 | 生产门禁 |
|---|---|---|
| 临时429/网络错误 | 按Retry-After与剩余截止有限处理 | 实际备用容量、重复计费与尝试链 |
| 输入/权限/预算/政策拒绝 | 明确错误、修复或等待已知窗口 | 不无限重试，不换Provider绕过护栏 |
| 持久部署故障 | 有条件兼容溢出或明确失败 | 模型/版本、状态、质量、地域与授权 |
| 已输出的stream失败 | 明确续接/终止策略 | 重复输出、工具副作用、会话状态与用户体验 |

Azure provisioned→standard spillover与LiteLLM模型组fallback是不同机制，不默认跨资源/模型/服务层都等价。TCO包含原/备用服务、重试、网络、Gateway、状态处理与运维；不只看一次成功调用的单价。

## 6. Checklist、来源与每日雷达

- [ ] 总deadline、各层重试与每尝试预算统一，不重复套娃。
- [ ] 保留业务请求ID、尝试、原/目标部署、退避、Usage、费用与状态。
- [ ] 区分独立/相关、可重试/不可重试；不把概率当实际Goodput。
- [ ] 明确stream中断与工具动作幂等边界，避免重复副作用。
- [ ] 备用路径保持质量、政策、身份与数据驻留，失败应可见。

每日雷达：本轮复核**2026-12-16** Microsoft spillover文档及**2026-12-18** LiteLLM fallback文档的预算和状态边界，不宣称新测得吞吐或成功率。

[S1: Microsoft spillover](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/spillover-traffic-management) · [S2: LiteLLM fallbacks](https://docs.litellm.ai/docs/proxy/reliability) · [S3: PTU operation](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-get-started)。

**来源置信：**官方描述有直接依据；本企业备用容量、价格、失败率与SLO未验证。**2026-12-21复核**；采购前按[Azure Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)与对应厂商文档确认。

[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
