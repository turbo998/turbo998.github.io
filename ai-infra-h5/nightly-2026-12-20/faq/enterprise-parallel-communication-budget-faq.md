# 企业并行通信 FAQ：增加 TP Rank 会缩短计算，却增加小消息同步成本

**中文** | [English](enterprise-parallel-communication-budget-faq.en.md) · [交互 H5](../enterprise-parallel-communication-budget.html)

> 2026-12-20。**synthetic** 理想通信与计算模型，`independently_reproduced=false`；不预测 NCCL 真实算法，不涉及底层算子/内核实现。

## 1. Executive Summary

默认8 Rank、1 MiB消息、单向100 GB/s、效率0.7、每Ring步骤4 μs、每推理步160次集合通信、未切分计算160 ms：

| 项目 | 教学结果 | 解释 |
|---|---:|---|
| 理想计算 | 20 ms | 假设完全线性切分 |
| 串行通信 | 13.1543 ms | 无计算通信重叠 |
| 总步时 | 33.1543 ms | 不是用户 TPOT 实测 |
| PP 理想效率 | 72.73% | 4阶段、8微批的独立模型，不能直接拼接总步时 |

增加 Rank 既降低理想计算，又增加串行Ring步骤；**最小显存卡数、最低步时与最高系统吞吐可能对应不同配置**。

## 2. Q&A：四类并行分别解决什么？

**TP** 切分层内权重/计算，增加高频集合通信；优先放在低延迟 Scale-Up 域，但不把“永不跨机”当普遍定律。**PP** 切分层到多个阶段，减每卡权重但增加阶段通信与气泡。**DP** 复制服务实例以扩请求吞吐，不减少单副本权重。**EP** 分片专家，增加路由 All-to-All，与专家倾斜及网络紧密耦合。

Attention DP和EP可采用不同通信组及共享专家池；**总GPU不能未经核验直接写成 DP×EP**。要按引擎实际Rank映射与每Rank权重/KV统计。

Dense70B/405B先核验权重、KV和运行时；MoE671B的显存按**总参数**，计算按激活路径与实际专家负载。不要把“激活参数少”写成整模型只需那部分显存。

## 3. 架构域：Scale-Up与Scale-Out

```mermaid
flowchart TB
  A["企业模型 / 质量 / 用户SLO"] --> T["Scale-Up：NVLink/NVSwitch域内TP候选"]
  T --> P["跨域PP：阶段与微批"]
  T --> E["Scale-Out EP：专家路由All-to-All"]
  P --> D["DP服务副本 / 准入"]
  E --> D
  N["IB / RoCEv2：轨道、共享、超售、拥塞"] --> E
  N --> P
  D --> V["逐Rank显存、通信与Goodput验收"]
```

TP内小消息更受同步延迟影响；大消息更受有效带宽影响。Rail-Optimized保持GPU/NIC亲和；Fat-Tree/Clos考虑双向带宽、超售与拥塞。EP不能用一个AllReduce公式替代All-to-All负载；PD KV则是另一类点对点流量。

## 4. 手算：归一化带宽与Ring假设分开

NVIDIA nccl-tests说明：

\[
algbw=S/t,\quad busbw_{AllReduce}=algbw\times2(n-1)/n
\]

AllGather/ReduceScatter使用 \((n-1)/n\)，其中S是**全阵列字节**；API的每Rank count需先乘Rank数和元素字节。[S1]

归一化系数不意味着实际实现必选Ring。本文另设理想Ring模型：

\[
t_{collective}=2(n-1)\alpha+
\frac{2(n-1)}n\frac{S}{B\eta}
\]
\[
t_{step,toy}=T_{compute,unsharded}/n+
N_{collective}\,t_{collective}
\]

默认S=1 MiB=1,048,576 bytes、B=100×10⁹ bytes/s。负载项0.0262144 ms，同步项0.056 ms → 单次0.0822144 ms；160次通信13.154304 ms。

`busbw`默认22.3198 GB/s是**归一化结果**，不是测得某NIC每端口吞吐，更不是将收发带宽相加。未考虑Tree、硬件归约、重叠、拥塞、协议开销差异与分层集合通信。

PP独立理想气泡模型：
\[
\eta_{PP}=\frac m{m+p-1}
\]
仅适用于均衡阶段、足量独立微批与简化单向流水，不代表单请求低延迟能力；阶段不均、KV生命周期和实际调度需另测。

## 5. 选型决策矩阵

| 目标 | 先尝试 | 不可忽略 |
|---|---|---|
| 70B交互低延迟 | 低延迟域内最小可行TP，必要时量化 | 质量、KV头复制、小消息同步与P99 |
| 405B放置跨域 | TP/PP组合，再按Goodput加DP | 层不均、PP气泡、冷启动与故障域 |
| 671B MoE吞吐 | Attention DP + EP候选 | 总权重、专家倾斜、All-to-All与热点轨道 |
| 长输入PD | 独立P/D拓扑与比例 | KV点对点传输、目标KV就绪，不套busbw |

## 6. Checklist与公开依据

- [ ] 声明S是全阵列/每Rank/分片字节与collective类型。
- [ ] 固定GPU/NIC/轨道、Rank映射、精度、模型与工作量。
- [ ] 实测小/大消息、负载共享、重叠、P99与逐Rank显存。
- [ ] 同质量/SLO比较Goodput/GPU与总成本，不按理想曲线直接采购。

[S1: NVIDIA nccl-tests performance definitions](https://github.com/NVIDIA/nccl-tests/blob/master/doc/PERFORMANCE.md)；源码仅用于官方性能口径，不开展底层实现分析。公式图为原创；[默认算例](../evidence/examples.json) · [复现](../evidence/README.md)。本轮校准已有公开定义，不宣称新产品发布。
