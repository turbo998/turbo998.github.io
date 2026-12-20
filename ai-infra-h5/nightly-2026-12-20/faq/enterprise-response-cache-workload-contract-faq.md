# 企业响应缓存FAQ：答案命中少调用模型，Prefix KV只少做Prefill

**中文** | [English](enterprise-response-cache-workload-contract-faq.en.md) · [交互H5](../enterprise-response-cache-workload-contract.html)

> 2026-12-21。**synthetic** 条件缓存工作量教学，`independently_reproduced=false`。没有模型/GPU/云端测量，价格与命中率是假设；responseHit只计已授权、新鲜且满足任务质量的答案。

## 1. Executive Summary

默认2业务QPS、8192输入/512输出Token；合格响应Hit30%，响应Miss中PrefixHit50%，每次复用4096完整块Token：

| 指标 | 不复用 | 只Prefix | 两者组合 |
|---|---:|---:|---:|
| 模型调用QPS | 2 | 2 | 1.4 |
| 上游完整输入TPS | 16384 | 16384 | 11468.8 |
| Prefill工作TPS | 16384 | 12288 | 8601.6 |
| 上游输出TPS | 1024 | 1024 | 716.8 |
| 假设吞吐GPU候选 | 12 | 12 | 8 |

这是平均工作量教学。Prefix不自动减少RPM、完整输入Token或Decode；合格完整答案复用才跳过模型。Cold容量仍需独立验收，不能按平均30%命中永久少采购30%资源。

## 2. Q&A：两个缓存与三个分母

**Q1：响应Hit与PrefixHit同一分母吗？** responseHit按全部业务请求，prefixHit按响应Miss中的模型请求。不能直接相加。

**Q2：APIM语义相似等于正确答案吗？** 不等于。官方警告语义匹配可能错误、过时或不安全；必须独立验收业务质量、授权/租户、新鲜度与版本，不能从score阈值推Hit/正确率。[S1]

**Q3：完整缓存响应的TPOT是多少？** 本页一次交付完整答案，TPOT数学上N/A，不伪装成无限生成速度。用户交付1024TPS需求不是模型716.8TPS吞吐；真实SLO应按响应模式与实际输出统计。

## 3. 企业参考架构

```mermaid
flowchart LR
  A["企业身份 / 权限 / 知识版本"] --> C["新鲜且授权的响应查找"]
  C -->|合格Hit| V["完整答案 / Trace"]
  C -->|Miss| G["模型准入 / 限流"]
  G --> P["Prefix KV / Prefill"]
  P --> D["Decode / 新答案"]
  D --> V
```

精确或已质量验证的答案复用与Prefix KV分开。缓存Key/隔离应包括影响回答的租户/权限、模型、系统策略、知识与新鲜度条件；变更需要失效。[S1/S2] 这是架构门禁，不是APIM配置实现。

APIM语义缓存需要外部cache、Embedding backend和对应store；`vary-by`可分区用户/组。Embedding仍需容量，缓存不可用时保留后端准入/限流。[S1] 不默认跨租户相似请求能复用。

## 4. 手算：模型需求、工作与Cold

\[
\lambda_{model}=\lambda(1-h_{response})
\]
\[
InputTPS=\lambda_{model}I,\quad OutputTPS=\lambda_{model}O
\]
\[
PrefillWorkTPS=\lambda_{model}(I-h_{prefix}\lfloor Prefix/Block\rfloor Block)
\]

默认模型1.4QPS，输入688128TPM，输出43008TPM；每Miss平均复用2048输入Token，仅Prefill计算工作降至8601.6TPS。[S2] 是否有缓存输入价格折扣取决于供应商实际meter，不从计算节省自动推计费节省。

假设同混部组Prefill8000TPS/Decode900TPS、70%水位、4GPU/组：组合需2组/8GPU；Cold无响应/Prefix复用需3组/12GPU。未验证显存、拓扑、HA或SLO；缓存更新/失效/突发Miss要按Cold或明确准入策略验收。

另假设模型TTFT0.8s/TPOT40ms，Miss完整时间21.24s；缓存完整交付0.01s。固定条件时长下平均E2EL14.871s。**未模拟Prefix带来的TTFT改善，也不从平均推P99**。

计价模板独立填写普通/缓存输入与输出单价，乘真实模型请求；查找/Embedding按全部业务请求计，平台固定费用另加。所有价格是假设，非厂商报价，网络/写入/失效等成本须纳入对应维度。

## 5. 方案选型与每日雷达

| 候选 | 适用边界 | 不可省略 |
|---|---|---|
| 精确/合格响应缓存 | 稳定知识与明确授权、可复用完整答案 | 版本/新鲜度/权限、失效与Cold容量 |
| 语义响应缓存 | 已通过业务等价与风险评估的场景 | 错误/过时命中、租户分区、Embedding及审计 |
| Prefix KV | 相同前缀但需要生成新答案 | 完整块驻留、版本/布局/权限、KV空间 |
| 不做响应复用 | 实时数据、交易副作用或不满足质量复用条件 | 模型/工具容量与真实费用，不强行提高Hit |

本日核验APIM文档明确区分语义相似与正确性；vLLM APC复用已缓存的最长完整块前缀，不能把命中比例当Decode提速。[S1/S2] 未宣称今天新发布或测得性能；不采用底层实现细节。

## 6. Checklist与来源

- [ ] responseHit仅计授权、新鲜且任务质量达标的答案。
- [ ] 业务响应Hit与Miss内PrefixHit分母分开，和不直接相加。
- [ ] 完整输入/输出、Prefill工作与用户交付Token分别统计。
- [ ] 缓存响应TPOT标N/A；平均与P99/Goodput分开。
- [ ] 验收Cold、更新失效、突发、租户/策略变化及准入。
- [ ] 缓存输入折扣、Embedding/Store/网络/运维使用真实meter与报价。

[S1 APIM semantic cache](https://learn.microsoft.com/en-us/azure/api-management/llm-semantic-cache-lookup-policy) · [S2 vLLM APC](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/) · [S3 指标](https://docs.vllm.ai/en/v0.30.0/design/metrics/)。

来源核验2026-12-21；功能、region与价格会变化，采购前核验实际版本/报价。[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。
