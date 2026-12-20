# 企业投机解码与 Prefix FAQ：80% 条件接受率不等于 80% 提速

**中文** | [English](enterprise-speculation-prefix-break-even-faq.en.md) · [交互 H5](../enterprise-speculation-prefix-break-even.html)

> 2026-12-20 夜间研究。**synthetic** 原创教学模型，`independently_reproduced=false`。不运行模型、不引用厂商提速作为本算例系数。

## 1. Executive Summary

| 结论 | 默认手算 | 决策含义 |
|---|---|---|
| 接受率不是提速比例 | 条件概率 0.8、草拟长度 4 → 每轮期望 3.3616 Token | 还要计草拟与验证成本 |
| 低并发 TPOT 收益不等于高 QPS Goodput | 67 ms/轮 ÷ 3.3616 = 19.93 ms/Token | 2.007× 是教学模型结果，不是实测 |
| Prefix 影响 Prefill，不自动减少 Decode | 8192 输入中整块复用4096 → 假设 Prefill 1024→512 ms | 两阶段收益不能直接相乘 |

## 2. Q&A：怎样理解接受率与缓存？

**Q1：服务器 accepted/proposed 能直接填入 a 吗？** 不能。这里 \(a\) 是“前序草拟都被接受”条件下，每个位置的 IID 接受概率；服务器聚合比例没有这个独立性保证。实际应收集**每轮接受长度分布**，直接求平均输出与每轮成本。

**Q2：增加草拟长度一定更快吗？** 不一定。长草拟提高可能输出数，也增加草拟、验证、KV 与调度开销。高 QPS 下目标模型可能算力饱和；低 QPS 接受率相同也不代表验证成本相同。

**Q3：Prefix 命中等于免费输入吗？** 不等于。仅完整、连续、同版本/模板/租户可授权前缀可以复用。GPU KV 查找、保持与淘汰仍有成本；全局命中率不等于目标 PD Decode 节点已有 KV。

## 3. 架构：分阶段优化，而非相乘倍数

```mermaid
flowchart LR
  P["Prompt / 模板与租户"] --> C["完整前缀块复用"]
  C --> F["剩余 Prefill"]
  F --> D["草拟 k Token"]
  D --> V["目标模型验证"]
  V --> A["接受前缀 + 补偿/Bonus"]
  A --> U["用户 TTFT / TPOT / E2EL"]
```

Prefix 主要改变 TTFT/输入容量；投机主要改变 Decode。E2EL 应按阶段重算，而非 `Prefix加速比 × Decode加速比`。实际还需固定采样、质量、约束输出与停止条件。

## 4. 手算沙盘：从每轮成本到 TPOT

理想模型假设始终产生一个补偿/Bonus Token，不考虑 EOS、末轮截断和变量草拟长度：

\[
E[tokens/round]=1+a+a^2+\cdots+a^k
\]
\[
TPOT_{toy}=(kT_{draft}+T_{verify})/E
\]

默认 \(k=4,a=0.8,T_{draft}=3ms,T_{verify}=55ms\)，E=3.3616，每轮成本67 ms → TPOT=19.930985 ms。非投机基线40 ms → 教学比值2.006925×。

若 a=0，E=1且TPOT=67 ms，比基线更慢；a=1时E=5且TPOT=13.4 ms。**固定验证成本只适用于此条接受率曲线，不能解释改变 k 后的真实性能。**

简化完整注意力 Prefix 模型：
\[
I_{reuse}=\lfloor I_{match}/block\rfloor block,\quad
T_{prefill,toy}=(I-I_{reuse})/Q_p
\]

默认 block=16，匹配4096，输入8192，假设8000输入TPS → 512 ms。忽略长上下文注意力非线性、缓存读取与布局；不是引擎 TTFT 预测。

## 5. 选型矩阵

| 方案 | 优先目标 | 企业验收门槛 |
|---|---|---|
| 原生 MTP / EAGLE / Draft | 低至中 QPS TPOT | 模型/方法支持、每轮接受长度、质量、草拟显存与验证成本 |
| N-gram / Suffix | 可重复输出与轻量草拟 | 匹配率、无匹配时开销、真实任务分布 |
| Prefix Caching | 长共享输入与多轮对话 Prefill | 连续 Token 相同、块对齐、租户授权、淘汰与稳定性 |
| 无投机混部基线 | 高负载或收益不稳定 | 相同质量与负载下的 Goodput/GPU；不要默认关掉已有缓存 |

vLLM 官方文档提供方法与请求级接受指标，但 `metrics.speculative_decoding` 是实验结构、仅单生成序列；多个序列的聚合不能强行归给单请求。[S1–S3]

## 6. Checklist、来源与每日雷达

- [ ] 同模型/采样/质量测无投机与投机，覆盖低 QPS 和高 QPS。
- [ ] 保存每轮 proposed / verified / accepted 与实际输出长度，不把聚合率当 IID 参数。
- [ ] 检查 Draft/KV/验证显存，Prefix 生命周期和 PD 目标驻留。
- [ ] E2EL 分阶段复算；真实接受长度分布替代理想几何级数。

每日雷达：查阅的请求级接受指标文档日期为 **2026-11-13**，可把模型选择从单个聚合百分比推进到接受长度分布。它是文档与实验功能复核，不宣称新实测提速。

[S1: Speculative decoding](https://docs.vllm.ai/en/stable/features/speculative_decoding/) · [S2: Acceptance metrics](https://docs.vllm.ai/en/stable/features/speculative_decoding/acceptance_metrics/) · [S3: Prefix caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)。

[默认输入与结果](../evidence/examples.json) · [来源边界](../evidence/sources.json) · [生成与验证](../evidence/README.md)。
