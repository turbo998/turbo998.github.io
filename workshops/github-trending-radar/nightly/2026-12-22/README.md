# 企业 AI 应用、架构与选型夜间研究 · 2026-12-22

[English](README.en.md) · [H5 工作台](workbench.html) · [榜单 SVG](summary.svg) · [封存数据](report.json)

本班从三个 GitHub 每日 Trending 页面筛选企业应用候选，输出 Top 15、独立 #V1–#V8 日徽标飙升榜、新仓发现池与 P0 架构师行动。范围是人工筛选池，不是完整全球排名或质量认证。

- **日徽标是上游 reported 数据**，不是精确滚动 24 小时增长。没有对齐基线时，增长率和增量保留 `null`。
- **新仓总 Star / 精确仓龄**只是发现代理，不等于近期增长斜率；另以两次 REST 总量计算[观测窗口净增速度](observed-velocity.json)（[SVG](observed-velocity.svg)），保留每行实际窗口，不外推 24h。公开可见不等于可信。
- 官方更新另列已读取的发布说明与摘要，只称能力/可靠性变化，不把维护补丁虚构为性能突破。
- [首次观测窗口](observed-velocity-initial.json) 保持不变。后续窗口可以出现净回落；负值保留，不推断回落原因，不将其改成零或正向增长。
- 每轮专题包含双语六段式 FAQ、三张 Mermaid 图、高清 SVG 架构图、开源/托管横向矩阵、明确标为 `synthetic` 的 TCO 与七张 4:5 视觉卡。
- 本次不调用产品或模型，不将本机脚本耗时伪装成产品延迟，不提供实际云报价或实测 ROI；`product_independently_reproduced=false`。

## 专题入口

[逐轮索引](round-index.json) · [Round 1：NOCA](r1-noca.html) · [Markdown / Mermaid](r1-noca.faq.md) · [7-Card](r1-noca.cards.html)

## 重建与校验

在仓库根目录执行：

```powershell
node scripts\build-enterprise-radar.cjs 2026-12-22
node --test tests\enterprise-radar.cjs tests\nightly-radar.cjs tests\gateway-study.cjs tests\skills-study.cjs tests\anarlog-study.cjs
```

`editorial.json` 只保存筛选说明和证据文件指针；各专题 JSON 保存原创分析与教学假设。生成器不会自动安装或运行研究对象。公开证据仅含 `.rows.json` 事实快照、来源与原响应摘要，不重新分发完整第三方网页。原始抓取仅保留在仓库外的本地研究目录；再次采集可通过 `RADAR_PRIVATE_EVIDENCE_DIR` 显式指定该目录。Git 属性防止换行归一化破坏公开事实快照的摘要。

所有厂商功能以链接的一手资料为依据；图中方框为组件标签，不仿造产品图标。未重新分发上游代码、截图、Logo 或模型评测数据集。上游项目、模型与目标应用的许可仍需企业单独审查。

收官抓取只复观原筛选池，不虚构一份完整替代排名。缺失徽标保持 `null`，不把初次榜单与较晚值静默混合。窗口飙升榜采用最终带时间的 REST 总量，不外推全天。

净化的私源公开导出通过 `scripts\integrate-security-export.cjs` 的显式授权配置与会话内来源禁发清单检查。`--check-only` 只核对已声明公开字节、CSP、路径和链接，不写入站点；不会读取私源，也不会解除精确源版本或独立验收门禁。卡片分别核查桌面 4:5 导出与手机可读、无裁切重排。
