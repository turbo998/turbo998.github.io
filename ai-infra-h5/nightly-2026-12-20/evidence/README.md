# 企业推理容量、PD 与成本学习实验室

**中文** | [English](README.en.md) · [全景精学馆](../index.html)

面向 Cloud & AI Solution Architect 的独立精读专题，不包含底层算子、框架源码或内核研发。每个专题配有中英双语 FAQ、单文件双语 H5、内联 SVG 架构图、动态计算图与滑块沙盘。

| 精读顺序 | 核心结论 | FAQ / H5 |
|---|---|---|
| 1. 容量契约 | 区分请求速度、系统吞吐和显存下界 | [中文 FAQ](../faq/enterprise-tps-kv-capacity-contract-faq.md) · [English](../faq/enterprise-tps-kv-capacity-contract-faq.en.md) · [H5](../enterprise-tps-kv-capacity-contract.html) |
| 2. PD 网络预算 | 先算 KV 体积与 TTFT 关键路径，再比较 PD | [中文 FAQ](../faq/enterprise-pd-transfer-budget-faq.md) · [English](../faq/enterprise-pd-transfer-budget-faq.en.md) · [H5](../enterprise-pd-transfer-budget.html) |
| 3. 成本拐点 | 先验证质量/SLO/峰值容量，再比较平均成本 | [中文 FAQ](../faq/enterprise-paygo-reserved-goodput-cost-faq.md) · [English](../faq/enterprise-paygo-reserved-goodput-cost-faq.en.md) · [H5](../enterprise-paygo-reserved-goodput-cost.html) |
| 4. 投机与 Prefix | 接受率、验证成本和 Prefill 分阶段计算 | [中文 FAQ](../faq/enterprise-speculation-prefix-break-even-faq.md) · [English](../faq/enterprise-speculation-prefix-break-even-faq.en.md) · [H5](../enterprise-speculation-prefix-break-even.html) |
| 5. 联合 SLO | 相同边际分布可有不同请求/Token Goodput | [中文 FAQ](../faq/enterprise-joint-slo-goodput-faq.md) · [English](../faq/enterprise-joint-slo-goodput-faq.en.md) · [H5](../enterprise-joint-slo-goodput.html) |
| 6. 并行通信 | 区分计算切分、Ring 成本、PP 气泡与 busbw | [中文 FAQ](../faq/enterprise-parallel-communication-budget-faq.md) · [English](../faq/enterprise-parallel-communication-budget-faq.en.md) · [H5](../enterprise-parallel-communication-budget.html) |
| 7. P:D 池规划 | 分开角色吞吐、Worker比与GPU比 | [中文 FAQ](../faq/enterprise-pd-pool-ratio-capacity-faq.md) · [English](../faq/enterprise-pd-pool-ratio-capacity-faq.en.md) · [H5](../enterprise-pd-pool-ratio-capacity.html) |
| 8. 准入与排队 | 显式M/M/1假设，接近饱和与N/A | [中文 FAQ](../faq/enterprise-admission-queue-headroom-faq.md) · [English](../faq/enterprise-admission-queue-headroom-faq.en.md) · [H5](../enterprise-admission-queue-headroom.html) |
| 9. AI Gateway | 多维契约、预算与地域计数分开 | [中文 FAQ](../faq/enterprise-ai-gateway-quota-contract-faq.md) · [English](../faq/enterprise-ai-gateway-quota-contract-faq.en.md) · [H5](../enterprise-ai-gateway-quota-contract.html) |
| 10. 分层KV | L1/L2私有、共享L3与恢复/重算预算 | [中文 FAQ](../faq/enterprise-tiered-kv-residency-budget-faq.md) · [English](../faq/enterprise-tiered-kv-residency-budget-faq.en.md) · [H5](../enterprise-tiered-kv-residency-budget.html) |
| 11. 量化容量 | Payload/元数据/未量化权重与KV独立 | [中文 FAQ](../faq/enterprise-quantization-effective-capacity-faq.md) · [English](../faq/enterprise-quantization-effective-capacity-faq.en.md) · [H5](../enterprise-quantization-effective-capacity.html) |
| 12. 多轨与故障 | Rail/Fat-Tree可组合、割带宽与路径完整性 | [中文 FAQ](../faq/enterprise-multirail-cut-failure-budget-faq.md) · [English](../faq/enterprise-multirail-cut-failure-budget-faq.en.md) · [H5](../enterprise-multirail-cut-failure-budget.html) |
| 13. Serving HA | 完整独立组、故障预算与剩余容量 | [中文 FAQ](../faq/enterprise-serving-ha-group-capacity-faq.md) · [English](../faq/enterprise-serving-ha-group-capacity-faq.en.md) · [H5](../enterprise-serving-ha-group-capacity.html) |
| 14. 重试/溢出 | 总截止、尝试、相关故障与费用分开 | [中文 FAQ](../faq/enterprise-deadline-retry-spillover-budget-faq.md) · [English](../faq/enterprise-deadline-retry-spillover-budget-faq.en.md) · [H5](../enterprise-deadline-retry-spillover-budget.html) |
| 15. Chunked Prefill | 总工作、粒度、插入Decode与阻塞分开 | [中文 FAQ](../faq/enterprise-chunked-prefill-granularity-faq.md) · [English](../faq/enterprise-chunked-prefill-granularity-faq.en.md) · [H5](../enterprise-chunked-prefill-granularity.html) |
| 16. MoE/EP偏斜 | 逻辑专家、物理复制、distinct top-k与层级容量 | [中文 FAQ](../faq/enterprise-moe-expert-skew-capacity-faq.md) · [English](../faq/enterprise-moe-expert-skew-capacity-faq.en.md) · [H5](../enterprise-moe-expert-skew-capacity.html) |
| 17. 互联方向 | bit/byte、单双向、aggregate与端点预算 | [中文 FAQ](../faq/enterprise-interconnect-directional-budget-faq.md) · [English](../faq/enterprise-interconnect-directional-budget-faq.en.md) · [H5](../enterprise-interconnect-directional-budget.html) |
| 18. Dense Roofline | 显存可行、HBM/算力、Batch与单请求/系统TPS边界 | [中文 FAQ](../faq/enterprise-dense-decode-roofline-faq.md) · [English](../faq/enterprise-dense-decode-roofline-faq.en.md) · [H5](../enterprise-dense-decode-roofline.html) |
| 19. Agent调用放大 | 业务/模型QPS、用户首响应、TPM与Runtime选型 | [中文 FAQ](../faq/enterprise-agent-call-amplification-faq.md) · [English](../faq/enterprise-agent-call-amplification-faq.en.md) · [H5](../enterprise-agent-call-amplification.html) |
| 20. RAG搜索预算 | 外部Fanout/上下文、Replica/Partition与DedicatedSU/ServerlessCU独立 | [中文 FAQ](../faq/enterprise-rag-fanout-search-budget-faq.md) · [English](../faq/enterprise-rag-fanout-search-budget-faq.en.md) · [H5](../enterprise-rag-fanout-search-budget.html) |
| 21. 混合业务隔离 | 请求份额、Token/在途需求与共享/隔离整数资源候选 | [中文 FAQ](../faq/enterprise-workload-mix-isolation-faq.md) · [English](../faq/enterprise-workload-mix-isolation-faq.en.md) · [H5](../enterprise-workload-mix-isolation.html) |
| 22. 响应/Prefix缓存 | 合格答案Hit、Miss内Prefix、上游Token与Cold容量分开 | [中文 FAQ](../faq/enterprise-response-cache-workload-contract-faq.md) · [English](../faq/enterprise-response-cache-workload-contract-faq.en.md) · [H5](../enterprise-response-cache-workload-contract.html) |
| 23. POC证据预算 | 零违规IID单侧界、样本/时间计划与SLA边界 | [中文 FAQ](../faq/enterprise-poc-slo-evidence-budget-faq.md) · [English](../faq/enterprise-poc-slo-evidence-budget-faq.en.md) · [H5](../enterprise-poc-slo-evidence-budget.html) |

## 学习方法与证据边界

3 分钟先看默认结论卡与架构图；10 分钟修改输入长度、吞吐假设、KV 布局、带宽或占空比，展开坐标表手算复核。支持手机、键盘、明暗主题、中文/English 和打印。手机架构图自动纵向排布；复杂数据图保留可读字号，在图表自身区域横向滚动，不撑宽整页。`?lang=en&scoutTheme=dark` 可直接打开英文深色页面；本地H5导航保留语言/主题，主动外站引用不修改。

所有计算与价格都标为 **synthetic**，`independently_reproduced=false`。这不是实机模型 benchmark；`examples.json` 是确定性教学输出，不是遥测。来源在 2026-12-20/21 夜班按各条说明查阅；活文档、版本限制、厂商报告和未验证功能分别标注，不把未复现提速作为计算系数。

H5 打开时无需网络、CDN、字体或第三方脚本。CSP 默认拒绝资源与连接，只允许哈希匹配的内联脚本和内联样式。主动点击来源链接会访问外站。

## 生成与验证

仓库根目录执行，仅需 Node.js 标准库，无 npm 安装：

```powershell
node docs\h5-sizing-lab\build.mjs
node --test docs\h5-sizing-lab\lab.test.mjs
node docs\h5-sizing-lab\build.mjs --check
python scripts\validate_research.py
```

`math.cjs` 是可测试公式；`build.mjs` 内联 CSS/公式/UI 并生成各专题 H5 与 `examples.json`；`ui.js` 控制交互与显式错误；`sources.json` 记录出处边界。修改源码后必须重新生成，`--check` 同时检查页面、默认算例与 CSP 哈希漂移。

实际浏览器检查应覆盖 1440px / 390px、双语、双主题、滑块边界、MLA 切换、单 Token 与零占空比，以及页面溢出、脚本错误和 CSP。它是有限验证，不是完整无障碍认证。
