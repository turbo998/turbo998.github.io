# 企业 PD 分离 FAQ：2.5 GiB KV 在假设 400G 链路上至少传 76.70 ms

**中文** | [English](enterprise-pd-transfer-budget-faq.en.md) · [交互 H5](../enterprise-pd-transfer-budget.html) · [GPU 容量契约](enterprise-tps-kv-capacity-contract-faq.md)

> 2026-12-20 复核。本文图表与传输算例为 **synthetic**，`independently_reproduced=false`。公开文档说明组件职责，不提供本算例的硬件测量或收益保证。

## Executive Summary

| 默认教学条件 | 结果 | 判断 |
|---|---|---|
| GQA：80 层 × 8 KV 头 × 128 维 × BF16；输入 8,192 Token | **2.5 GiB KV/request** | 不包括布局转换、复制与额外状态 |
| 单向 100G；有效载荷效率 70% | **306.78 ms** 序列化下界 | 已超过假设的 100 ms 传输预算 |
| 单向 400G；相同效率 | **76.70 ms** 序列化下界 | 必要条件可通过，但不证明 P99 达标 |
| 同端口 2 QPS | **5.369 GB/s**，平均负载 **15.34%** | 平均空闲不代表 Incast 没有尾部排队 |

## Q1：为什么不直接把 PD 当作更快、更省卡的默认方案？

Prefill 常偏计算受限，低并发 Decode 常偏 HBM 带宽受限；大批量 Decode、长上下文 KV 扫描、MoE 通信可改变瓶颈。共池容易受到 Prefill 插入的干扰，但 **Continuous Batching + Chunked Prefill** 是必须先测的基线。

PD 可隔离干扰并分别选择 P/D 拓扑、硬件和比例，同时引入两份常驻模型、跨节点 KV 传输、更多生命周期协调与低负载碎片。vLLM 的稳定文档明确将其定位为 TTFT/ITL 分别优化与尾部控制，而不是自动吞吐提升。[S1]

**选型依据是相同质量/SLO 下的 Goodput/GPU 和总成本**，不是固定卡数门槛，也不是厂商另一模型上的提速倍数。

```mermaid
flowchart LR
  G["AI Gateway：身份 / 准入 / 路由"] --> P["Prefill Pool：计算与输入容量"]
  P --> N["GPU ↔ NIC：核验拓扑与 GPUDirect"]
  N --> F["IB / RoCEv2：单向 KV 数据面"]
  F --> D["Decode Pool：目标 KV 就绪与输出容量"]
  D --> R["用户流式输出"]
  C["编排控制面：版本 / 取消 / 超时 / 扩缩容"] -.-> P
  C -.-> D
```

## Q2：KV 带宽怎样手算，哪些单位最容易错？

\[
V=I\times2L H_{kv}d_{head}b_{kv}
\]

默认每 Token 为 \(2×80×8×128×2=327680\) bytes；8,192 Token 得 2,684,354,560 bytes = **2.5 GiB**。

\[
B_{eff}=R_{Gb/s}\times10^9/8\times\eta,\quad
t_{serialize}=V/B_{eff},\quad
\rho=\lambda V/B_{eff}
\]

400 Gb/s 是 **50 GB/s 单向标称带宽**；乘 0.7 得 35 GB/s。不能把 Gb/s 当 GB/s，不能把 GiB 当十进制 GB，也不能把全双工收发相加。

| 单向速率 | 假设有效 GB/s | 相同 2.5 GiB 的序列化下界 |
|---|---:|---:|
| 100G | 8.75 | 306.78 ms |
| 200G | 17.50 | 153.39 ms |
| 400G | 35.00 | 76.70 ms |
| 800G | 70.00 | 38.35 ms |

这些是公式坐标，**不是 NIC 压测**。多轨不能未经验证直接线性叠加；应取源 GPU-NIC、目标 NIC-GPU、路径共享及可聚合端口的实际瓶颈。

## Q3：怎样把传输放入用户 TTFT 预算？

\[
TTFT_{PD}=T_{gateway}+T_{queue,P}+T_{prefill}
+T_{handoff,critical}+T_{queue,D}+T_{first,decode}
\]

该式是**不重叠教学路径**；真实流式传输可能与 Prefill 重叠，要测关键路径，不能重复计时。`budget` 是扣除其他路径后留给传输的时间。

在 100 ms 序列化预算、70% 效率下，所需标称单向带宽下界：

\[
R_{min}=\frac{V}{0.1s}\times\frac8{\eta10^9}
=306.78Gb/s
\]

这仍不包含注册、握手、接收端等待、排队或拥塞。平均 \(\rho<1\) 仅是稳定性的必要条件；要用共享负载下 **P99 传输与请求联合 SLO** 验收，不叠加边际 P99。

## Q4：Prefix Caching 或 MLA 能把 KV 传输降到什么程度？

只有目标 Decode 节点实际持有兼容、授权的匹配 KV 才能减少传输。H5 的 `hit` 是**接收端匹配 KV 驻留比例**，不是全局 prefix hit ratio；版本、tokenizer、模板、精度、布局与租户边界都要匹配。

压缩、吸收式 MLA 的教学布局可写为 \(L(c_{latent}+d_{rope})b_{kv}\)，不能照搬到所有实现。TP/PP 变化可能需要重排、复制与额外传输。命中率高也不免除一致性、回收与故障恢复成本。

## Q5：Mooncake、Dynamo、vLLM、SGLang 是同层替代品吗？

| 对象 | 职责 | 生产边界 |
|---|---|---|
| vLLM / SGLang | 模型执行、批处理、KV 布局与连接器 | 固定版本核验 PD × 量化 × 投机 × LoRA × 多模态组合；单项支持不等于任意组合 |
| NVIDIA Dynamo | 分布式编排、KV-aware routing、SLA planner | v1.8.0 文档确认 vLLM/NIXL 路径；仍需测试取消、迁移与故障域 |
| Mooncake Transfer Engine | KV 等数据移动，支持多种传输路径 | 核验 NIC/GPU 亲和、有效带宽、故障恢复与隔离 |
| Mooncake Store | 分布式缓存池与共享对象 | 核验缓存键、一致性、访问授权与回收策略；不是推理执行引擎 |

来源：[S1–S4]。本表是职责拆分，不声称某组件在所有场景更快。

## Q6：Scale-Up、IB/RoCEv2 与 `algbw/busbw` 怎么对应？

**NVLink/NVSwitch Scale-Up 域**优先承载高频 TP 交互；机内、机柜级拓扑的可达性和带宽取决于产品及配置。**IB/RoCEv2 Scale-Out 域**承载跨节点 EP、PP、KV 和存储，具体延迟不能只按协议名字决定。

传统 RoCEv2 运维重点是 ECN 标记与 DCQCN 主动拥塞控制、PFC 兜底以及 watchdog；不能把“必须无损”理解为任意流量永不排队。Rail-Optimized 保持 GPU/NIC/轨道亲和；Fat-Tree/Clos 的双向带宽、超售和路径选择决定共享瓶颈。GPUDirect RDMA 是否避开 Host staging，要以实际 PCIe/NUMA/IOMMU 与权限路径验收。

对理想 Ring All-Reduce 的归一化教学口径，`algbw = tensor_bytes / elapsed`，`busbw = algbw × 2(n−1)/n`。**`busbw` 是 collective 归一化指标，不是单端口实测线速，也不能用于替代 KV 点对点带宽。** 本文不展开底层实现。

## 每日能力雷达：追踪架构变化，不复制提速百分比

Mooncake README 记录 **2026-12-11 Infire 集成**；Cloudflare 的公开文章把 Infire 定位为参考实现，说明 Prefill/Decode 使用不同并行拓扑以及私网部署边界。[S4–S5] 不把厂商报告的另一个模型/版本的百分比套入本文。

SGLang 活文档描述 `prefill_complete`：在 Prefill 完成后分配 Decode 目标 KV，可减少提前占槽，但延长 Prefill KV 驻留并减少 Chunked Prefill/传输重叠。[S2] **本轮未锁定其发布版本**；必须检查固定镜像、限制条件、双侧策略一致性，不能宣布普遍生产可用。

## 生产 Checklist

- [ ] 同负载建立混部基线，再比较 P99 TTFT/TPOT 与 Goodput/GPU。
- [ ] 记录单向端口、KV 实际字节、共享流量、轨道及 GPU-NIC 拓扑。
- [ ] 观察 ECN/PFC、Incast、接收端等待、长尾与回退行为。
- [ ] 验证目标 KV 生命周期、版本/布局一致性、授权、取消、超时与故障恢复。
- [ ] 将重叠计时和请求联合 SLO 明确记录；不按显卡数量武断启用 PD。

## 来源与复现

- [S1: vLLM stable PD documentation](https://docs.vllm.ai/en/stable/features/disagg_prefill/)：标注 experimental；查阅时示例引用 v0.35.0。
- [S2: SGLang PD documentation](https://docs.sglang.io/docs/advanced_features/pd_disaggregation)：活文档，新增策略版本未锁定。
- [S3: Dynamo v1.8.0 vLLM integration](https://docs.nvidia.com/dynamo/v1.8.0/knowledge-base/modular-components/backends/v-llm/overview)。
- [S4: Mooncake](https://github.com/kvcache-ai/Mooncake) · [S5: Cloudflare Infire](https://blog.cloudflare.com/open-sourcing-infire/)。

公式与图表为原创；[默认算例](../evidence/examples.json) · [来源边界](../evidence/sources.json) · [复现说明](../evidence/README.md)。
